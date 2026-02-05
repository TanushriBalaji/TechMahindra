
// Mock Data Service for Brand Intelligence
// Generates consistent but fake data for demonstration

export const generateAudience = (brandInfo) => {
    const sectors = ['Technology', 'Healthcare', 'Finance', 'Retail', 'Education'];
    // Deterministic-ish random based on brand name length
    const baseCount = brandInfo.name ? brandInfo.name.length * 150 : 1000;

    return Array.from({ length: 12 }, (_, i) => ({
        id: `user_${i + 1}`,
        name: `User ${i + 100}`,
        role: ['CTO', 'Marketing Director', 'Procurement Manager', 'CEO'][i % 4],
        company: `Company ${String.fromCharCode(65 + i)}`,
        relevanceScore: 85 + (i % 15),
        reason: [
            "Recently posted about similar tech",
            "Expanding into new markets",
            "Hiring for relevant roles",
            "Attended industry conference"
        ][i % 4],
        status: "New",
        industry: sectors[i % sectors.length],
        ethicsCheck: "Consent Verified (Public Source)",
        profilePic: `https://ui-avatars.com/api/?name=User+${i + 100}&background=random`
    }));
};

export const generateOutreach = (audienceId, brandInfo) => {
    return {
        subject: `Partnership opportunity with ${brandInfo.name}`,
        body: `Hello,\n\nI noticed your recent work in the sector and thought our solution might align with your goals.\n\nBest,\n${brandInfo.name} Team`,
        channel: "Email",
        recommendedTime: "Tuesday, 10:00 AM EST",
        tone: "Professional"
    };
};
