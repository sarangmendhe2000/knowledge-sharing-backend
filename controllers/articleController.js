const db = require('../config/db');
const aiService = require('../services/aiService');

// CREATE ARTICLE
exports.createArticle = async (req, res) => {
    try {
        const { title, content, category, tags } = req.body;

        const authorId = req.user.id;

        // For now simple summary (AI will replace later)

        if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
}
        
        const summary = await aiService.generateSummary(content);

        await db.query(
            `INSERT INTO articles (title, content, summary, category, tags, author_id)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [title, content, summary, category, tags, authorId]
        );

        res.status(201).json({ message: "Article created successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};



// GET ALL ARTICLES (with search + filter)
exports.getAllArticles = async (req, res) => {
    try {
        const { search = "", category = "" } = req.query;

        let query = `
            SELECT articles.*, users.username 
            FROM articles
            JOIN users ON articles.author_id = users.id
            WHERE (title LIKE ? OR content LIKE ? OR tags LIKE ?)
        `;

        const values = [`%${search}%`, `%${search}%`, `%${search}%`];

        if (category) {
            query += " AND category = ?";
            values.push(category);
        }

        query += " ORDER BY created_at DESC";

        const [articles] = await db.query(query, values);

        res.json(articles);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};


// GET SINGLE ARTICLE
exports.getArticleById = async (req, res) => {
    try {
        const { id } = req.params;

        const [articles] = await db.query(
            `SELECT articles.*, users.username
             FROM articles
             JOIN users ON articles.author_id = users.id
             WHERE articles.id = ?`,
            [id]
        );

        if (articles.length === 0) {
            return res.status(404).json({ message: "Article not found" });
        }

        res.json(articles[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};



// UPDATE ARTICLE
exports.updateArticle = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, category, tags } = req.body;

        if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
}

        const [articles] = await db.query(
            "SELECT * FROM articles WHERE id = ?",
            [id]
        );

        if (articles.length === 0) {
            return res.status(404).json({ message: "Article not found" });
        }

        const article = articles[0];

        if (Number(article.author_id) !== Number(req.user.id)) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        const summary = await aiService.generateSummary(content);
        await db.query(
            `UPDATE articles 
             SET title = ?, content = ?, summary = ?, category = ?, tags = ?
             WHERE id = ?`,
            [title, content, summary, category, tags, id]
        );

        res.json({ message: "Article updated successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};



// DELETE ARTICLE
exports.deleteArticle = async (req, res) => {
    try {
        const { id } = req.params;

        const [articles] = await db.query(
            "SELECT * FROM articles WHERE id = ?",
            [id]
        );

        if (articles.length === 0) {
            return res.status(404).json({ message: "Article not found" });
        }

        const article = articles[0];

        if (Number(article.author_id) !== Number(req.user.id)) {
    return res.status(403).json({ message: "Unauthorized" });
}

        await db.query("DELETE FROM articles WHERE id = ?", [id]);

        res.json({ message: "Article deleted successfully" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};



// GET MY ARTICLES (Dashboard)
exports.getMyArticles = async (req, res) => {
    try {
        const userId = req.user.id;

        const [articles] = await db.query(
            `SELECT * FROM articles
             WHERE author_id = ?
             ORDER BY created_at DESC`,
            [userId]
        );

        res.json(articles);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};