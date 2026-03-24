const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');

// Endpoints
router.post('/articles', articleController.createArticle);
router.get('/articles', articleController.getArticles);
router.get('/articles/:id', articleController.getArticleById);
router.put('/articles/:id', articleController.updateArticle);
router.delete('/articles/:id', articleController.deleteArticle);
router.get('/articles/search', articleController.searchArticles);

module.exports = router;