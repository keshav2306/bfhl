const { GoogleGenerativeAI } = require("@google/generative-ai");

const getAIResponse = async (question) => {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error("Gemini API Key is missing");
            return "Error: API Key missing";
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `You are a helpful assistant. Please answer the following question with a SINGLE WORD only. If the answer requires more than one word, provide the most significant word. Question: ${question}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        
        return text.trim();
    } catch (error) {
        console.error("Error generating AI response:", error);
        return "Error: AI generation failed";
    }
};

module.exports = { getAIResponse };
