const { DataTypes } = require('sequelize');
const sequelize = require('./index');

const Article = sequelize.define('Article', {
  titre: { type: DataTypes.STRING, allowNull: false },
  contenu: { type: DataTypes.TEXT, allowNull: false },
  auteur: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  categorie: { type: DataTypes.STRING },
  tags: { type: DataTypes.STRING } // stocke les tags comme "tag1,tag2"
}, {
  tableName: 'articles'
});

// Crée la table si elle n'existe pas
Article.sync()
  .then(() => console.log('Table Article prête !'))
  .catch(err => console.error('Erreur table Article :', err));

module.exports = Article;