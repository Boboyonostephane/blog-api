const express = require('express');
const bodyParser = require('body-parser');
const articleRoutes = require('./routes/articleRoutes');

const app = express();

// Middleware pour lire le JSON
app.use(bodyParser.json());

// Routes
app.use('/api', articleRoutes);

// Lancer le serveur
app.listen(3000, () => {
  console.log('Serveur démarré sur http://localhost:3000');
});