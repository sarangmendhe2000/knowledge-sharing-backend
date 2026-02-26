// Simulated AI Service
const openaiKey = process.env.OPENAI_API_KEY;

console.log("OpenAI Key Loaded:", openaiKey ? "Yes" : "No");



exports.improveContent = async (content, title) => {
    return {
        improvedContent: content + "\n\n[Improved for clarity, grammar and structure.]",
        suggestedTitle: "Enhanced: " + title
    };
};

exports.generateSummary = async (content) => {
    return content.substring(0, 120) + "...";
};

exports.suggestTags = async (content) => {
    return ["javascript", "programming", "technology"];
};