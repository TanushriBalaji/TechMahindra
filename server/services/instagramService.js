
import { IgApiClient, IgCheckpointError } from 'instagram-private-api';
import fs from 'fs';

const ig = new IgApiClient();
let isLoggedIn = false;

// Mock login state for now, but prepared for real creds
export const loginToInstagram = async (username, password) => {
    try {
        ig.state.generateDevice(username);

        // Attempt login
        // ig.account.login() throws CheckpointError if 2FA is needed
        await ig.account.login(username, password);

        isLoggedIn = true;
        return { success: true, message: "Logged in successfully" };
    } catch (error) {
        console.error("Instagram Login Error:", error);

        // Handle Checkpoint (2FA)
        if (error instanceof IgCheckpointError || error.message.includes('checkpoint_required')) {
            console.log("Checkpoint detected. Requesting Challenge...");
            try {
                // This triggers the SMS/Email code to be sent
                await ig.challenge.auto(true);
                return {
                    success: false,
                    requiresChallenge: true,
                    message: "Instagram requires verification. Code sent to your phone/email."
                };
            } catch (challengeError) {
                console.error("Challenge Request Error:", challengeError);
                return { success: false, message: "Failed to request verification code. Please check your app manually." };
            }
        }

        return { success: false, message: error.message };
    }
};

export const verifyInstagramCode = async (code) => {
    try {
        console.log("Submitting challenge code:", code);
        await ig.challenge.sendSecurityCode(code);
        isLoggedIn = true;
        return { success: true, message: "Verification successful! Logged in." };
    } catch (error) {
        console.error("Verification Error:", error);
        return { success: false, message: "Invalid code or verification failed." };
    }
};

export const searchUsersByHashtag = async (hashtag) => {
    if (!isLoggedIn) throw new Error("Not logged in to Instagram");

    try {
        const tagFeed = ig.feed.tags(hashtag);
        const items = await tagFeed.items();

        // Extract unique users from the feed
        const users = items.map(item => ({
            id: item.user.pk,
            username: item.user.username,
            fullName: item.user.full_name,
            profilePic: item.user.profile_pic_url,
            isPrivate: item.user.is_private,
            origin: `Hashtag #${hashtag}`
        }));

        // Filter duplicates
        const uniqueUsers = Array.from(new Set(users.map(u => u.id)))
            .map(id => users.find(u => u.id === id));

        return uniqueUsers.slice(0, 10); // Return top 10
    } catch (error) {
        console.error("Search Error:", error);
        throw error;
    }
};

export const sendVideoDM = async (userId, videoPath) => {
    if (!isLoggedIn) throw new Error("Not logged in");

    try {
        const videoBuffer = fs.readFileSync(videoPath);
        // Instagram requires specific video format; this is a simplified example
        // In prod, you'd need to ensure video is proper mp4/h264
        await ig.direct.thread.broadcastVideo({
            video: videoBuffer,
            item_type: 'video',
            form_data: {
                recipient_users: `[[${userId}]]`
            }
        });
        return { success: true };
    } catch (error) {
        console.error("DM Error:", error);
        throw error;
    }
};

export const getStatus = () => isLoggedIn;
