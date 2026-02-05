
import express from 'express';
import multer from 'multer';
import { loginToInstagram, searchUsersByHashtag, sendVideoDM, getStatus } from '../services/instagramService.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "Missing credentials" });
    const result = await loginToInstagram(username, password);
    if (!result.success) return res.status(401).json(result);
    res.json(result);
});

router.post('/verify', async (req, res) => {
    const { code } = req.body;
    if (!code) return res.status(400).json({ message: "Missing verification code" });

    // Import dynamically to avoid circular deps if any, or assume exported
    const { verifyInstagramCode } = await import('../services/instagramService.js');
    const result = await verifyInstagramCode(code);

    if (!result.success) return res.status(401).json(result);
    res.json(result);
});

router.get('/status', (req, res) => {
    res.json({ isLoggedIn: getStatus() });
});

router.get('/search', async (req, res) => {
    const { hashtag } = req.query;
    try {
        const users = await searchUsersByHashtag(hashtag);
        res.json({ data: users });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/dm/video/:userId', upload.single('video'), async (req, res) => {
    const { userId } = req.params;
    if (!req.file) return res.status(400).json({ error: "No video file provided" });

    try {
        await sendVideoDM(userId, req.file.path);
        res.json({ success: true, message: "Video sent!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
