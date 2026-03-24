const Article = require('../models/Article');
const { Op } = require('sequelize');

// Créer un article
exports.createArticle = async (req, res) => {
  try {
    const article = await Article.create(req.body);
    res.status(201).json({ message: 'Article créé', id: article.id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Lire tous les articles (optionnel filtres : catégorie, auteur, date)
exports.getArticles = async (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    const where = {};
    if (categorie) where.categorie = categorie;
    if (auteur) where.auteur = auteur;
    if (date) where.date = date;
    const articles = await Article.findAll({ where });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Lire un article par ID
exports.getArticleById = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article non trouvé' });
    res.json(article);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Modifier un article
exports.updateArticle = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article non trouvé' });
    await article.update(req.body);
    res.json({ message: 'Article mis à jour', article });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Supprimer un article
exports.deleteArticle = async (req, res) => {
  try {
    const article = await Article.findByPk(req.params.id);
    if (!article) return res.status(404).json({ message: 'Article non trouvé' });
    await article.destroy();
    res.json({ message: 'Article supprimé' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Rechercher un article par texte (titre ou contenu)
exports.searchArticles = async (req, res) => {
  try {
    const query = req.query.query;
    const articles = await Article.findAll({
      where: {
        [Op.or]: [
          { titre: { [Op.like]: `%${query}%` } },
          { contenu: { [Op.like]: `%${query}%` } }
        ]
      }
    });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};