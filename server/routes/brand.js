
import express from 'express';
const router = express.Router();

let currentBrand = {
    name: "Demo Brand",
    description: "A placeholder brand description.",
    goals: "Increase awareness"
};

router.post('/', (req, res) => {
    const { name, description, goals } = req.body;

    // Basic AI-style analysis to find hashtags
    const combined = `${name} ${description}`.toLowerCase();
    const commonWords = ['the', 'and', 'for', 'with', 'from', 'this', 'that', 'your', 'brand', 'product'];
    const words = combined.match(/\b\w+\b/g) || [];
    const keywords = [...new Set(words)]
        .filter(w => w.length > 3 && !commonWords.includes(w))
        .slice(0, 5);

    const analysis = {
        hashtags: keywords.map(kw => kw),
        sentiment: "Highly Positive",
        targetDemographics: description.includes('tech') ? "Tech-savvy professionals" : "Mass market enthusiasts"
    };

    currentBrand = { name, description, goals, analysis };
    res.json({ message: "Brand updated and analyzed", brand: currentBrand });
});

router.get('/', (req, res) => {
    res.json(currentBrand);
});

export default router;
export { currentBrand };
