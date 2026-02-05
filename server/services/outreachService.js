
// Outreach Service for SMS and WhatsApp Simulation

export const sendSMS = async (userId, message) => {
    console.log(`[SMS SERVICE] Sending to User: ${userId}`);
    console.log(`[SMS SERVICE] Content: "${message}"`);
    console.log(`[SMS SERVICE] Status: QUEUED FOR DELIVERY`);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
        success: true,
        provider: "Twilio (Simulated)",
        messageId: `sms_${Math.random().toString(36).substr(2, 9)}`
    };
};

export const sendWhatsApp = async (userId, message) => {
    console.log(`[WHATSAPP SERVICE] Sending to User: ${userId}`);
    console.log(`[WHATSAPP SERVICE] Content: "${message}"`);
    console.log(`[WHATSAPP SERVICE] Status: ENCRYPTED & SENT`);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
        success: true,
        provider: "Meta WhatsApp API (Simulated)",
        messageId: `wa_${Math.random().toString(36).substr(2, 9)}`
    };
};
