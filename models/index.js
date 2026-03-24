const { Sequelize } = require('sequelize');

// Connexion à MySQL (root sans mot de passe)
const sequelize = new Sequelize('API', 'apiuser', 'apimdp', {
  host: 'localhost',
  dialect: 'mysql'
});

// Test de la connexion
sequelize.authenticate()
  .then(() => console.log('Connexion MySQL réussie !'))
  .catch(err => console.error('Erreur de connexion :', err));

module.exports = sequelize;