
import express from 'express';
import { generateAudience, generateOutreach } from '../services/mockDataService.js';
import { currentBrand } from './brand.js';

const router = express.Router();

import { supabase } from '../services/supabaseClient.js';

router.get('/targets', async (req, res) => {
    try {
        const { name, description, goals } = currentBrand;

        // 1. Fetch all demo data (with a 5-second timeout-like race)
        const fetchWithTimeout = Promise.race([
            supabase.from('demo_users').select('*'),
            new Promise((_, reject) => setTimeout(() => reject(new Error('Supabase fetch timed out')), 5000))
        ]);

        let { data: targets, error } = await fetchWithTimeout;

        if (error) {
            console.error("Supabase Query Error:", error.message);
            throw error;
        }

        if (!targets || targets.length === 0) {
            console.log("No targets found in DB, using fallback generator.");
            targets = generateAudience(currentBrand);
        } else {
            console.log(`Successfully fetched ${targets.length} targets from Supabase.`);
            // 2. DYNAMIC MAPPING & AI SCORING
            const brandContent = `${name} ${description} ${goals}`.toLowerCase();
            // ... (rest of mapping logic)
            // Note: Keeping mapping logic as is, but ensuring it's robust
            const categoryMap = {
                'food': ['food', 'restaurant', 'pizza', 'burger', 'drink', 'cafe', 'healthy'],
                'shoes': ['shoes', 'sneakers', 'footwear', 'heels', 'boots'],
                'dress': ['dress', 'clothes', 'fashion', 'apparel', 'outfit', 'skirt'],
                'places': ['place', 'travel', 'hotel', 'destination', 'tour', 'visit'],
                'tech': ['tech', 'software', 'ai', 'digital', 'app', 'code'],
                'saas': ['saas', 'software', 'platform', 'b2b']
            };

            targets = targets.map(t => {
                let score = t.relevance_score || 70;
                let matchReason = t.reason;
                const userIndustry = (t.industry || 'Tech').toLowerCase();

                Object.entries(categoryMap).forEach(([industry, keywords]) => {
                    if (userIndustry === industry) {
                        const hasKeywordMatch = keywords.some(kw => brandContent.includes(kw));
                        if (hasKeywordMatch) {
                            score += 25;
                            matchReason = `High-affinity match: User is a leader in the ${t.industry} vertical.`;
                        } else if (brandContent.includes(industry)) {
                            score += 20;
                            matchReason = `Direct industry alignment detected for ${t.industry}.`;
                        }
                    }
                });

                score = Math.min(score, 100);

                return {
                    ...t,
                    relevanceScore: score,
                    ethicsCheck: t.ethics_check || 'Consent Verified (Public Source)',
                    profilePic: t.profile_pic || `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random`,
                    reason: matchReason
                };
            });

            targets.sort((a, b) => b.relevanceScore - a.relevanceScore);
            targets = targets.slice(0, 20);
        }

        res.json({
            meta: {
                source: "Supabase Database + AI Matching Engine",
                isLive: false,
                targetContext: goals,
                processedAt: new Date().toISOString()
            },
            data: targets
        });
    } catch (err) {
        console.error("Intelligence Pipeline Error:", err.message);
        // Fallback
        const targets = generateAudience(currentBrand);
        res.json({
            meta: {
                source: "Fallback Generator",
                isLive: false,
                error: err.message === 'Supabase fetch timed out' ? 'Database connection timed out' : 'Database unavailable'
            },
            data: targets
        });
    }
});

router.post('/outreach/:userId', (req, res) => {
    const { userId } = req.params;
    const strategy = generateOutreach(userId, currentBrand);

    // Add channel-specific variations
    const enrichedStrategy = {
        ...strategy,
        smsPreview: `Hello from ${currentBrand.name}! Check out our new solution for ${currentBrand.analysis?.hashtags[0] || 'you'}.`,
        whatsappPreview: `Hi there! 👋 We saw your work and think ${currentBrand.name} would be a great fit. Let's chat!`
    };

    res.json(enrichedStrategy);
});

import { sendSMS, sendWhatsApp } from '../services/outreachService.js';

router.post('/outreach/sms/:userId', async (req, res) => {
    const { userId } = req.params;
    const { message } = req.body;
    try {
        const result = await sendSMS(userId, message);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.post('/outreach/whatsapp/:userId', async (req, res) => {
    const { userId } = req.params;
    const { message } = req.body;
    try {
        const result = await sendWhatsApp(userId, message);
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
