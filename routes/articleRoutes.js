const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/authMiddleware');
const articleController = require('../controllers/articleController');

// Public
router.get('/', articleController.getAllArticles);
router.get('/my-articles', verifyToken, articleController.getMyArticles);
router.get('/:id', articleController.getArticleById);

// Protected
router.post('/', verifyToken, articleController.createArticle);
router.put('/:id', verifyToken, articleController.updateArticle);
router.delete('/:id', verifyToken, articleController.deleteArticle);

module.exports = router;