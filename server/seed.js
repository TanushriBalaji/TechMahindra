
import { supabase } from './services/supabaseClient.js';

const generateUsers = (count) => {
    const industries = ['Food', 'Shoes', 'Dress', 'Places', 'Tech', 'SaaS', 'Marketing', 'Crypto'];
    return Array.from({ length: count }, (_, i) => ({
        name: `User ${i + 1}`,
        role: ['CTO', 'Lead Buyer', 'Lifestyle Blogger', 'CEO', 'Founder', 'Operations Manager'][i % 6],
        company: `${industries[i % industries.length]} Entity ${i + 1}`,
        industry: industries[i % industries.length],
        relevance_score: Math.floor(Math.random() * (95 - 75 + 1) + 75),
        reason: [
            `Shares high-engagement content about ${industries[i % industries.length]}`,
            `Expanding their brand in the ${industries[i % industries.length]} vertical`,
            `Looking for new ${industries[i % industries.length]} solutions`,
            `Attended recent ${industries[i % industries.length]} expo`
        ][i % 4],
        status: "New",
        ethics_check: "Consent Verified (Public Source)",
        profile_pic: `https://ui-avatars.com/api/?name=User+${i + 1}&background=random`
    }));
};

const seed = async () => {
    console.log("Starting seed process for 200 users...");

    // 1. Clear existing (Truncate)
    await supabase.from('demo_users').delete().neq('id', 0);

    // 2. Generate Data
    const users = generateUsers(200);

    // 3. Insert into Supabase 'demo_users' table
    const { data, error } = await supabase
        .from('demo_users')
        .insert(users)
        .select();

    if (error) {
        console.error("Error seeding data:", error);
    } else {
        console.log(`Successfully inserted ${data.length} users.`);
    }
};

seed();
