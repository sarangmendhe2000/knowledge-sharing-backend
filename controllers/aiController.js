const aiService = require('../services/aiService');

// Improve Content
exports.improveArticle = async (req, res) => {
    try {
        const { content, title } = req.body;

        if (!content || !title) {
            return res.status(400).json({ message: "Title and content required" });
        }

        const result = await aiService.improveContent(content, title);

        res.json(result);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "AI processing failed" });
    }
};