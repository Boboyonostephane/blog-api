# Blog API

API backend simple pour gérer des articles de blog.

## Technologies utilisées
- Node.js
- Express
- MySQL
- Sequelize

## Installation

1. Cloner le projet :
git clone https://github.com/Boboyonostephane/blog-api.git

2. Installer les dépendances :
npm install

3. Lancer le serveur :
node server.js

Le serveur fonctionne sur :
http://localhost:3000

---

## Endpoints

### Créer un article
POST /api/articles

### Lire tous les articles
GET /api/articles

### Lire un article
GET /api/articles/:id

### Modifier un article
PUT /api/articles/:id

### Supprimer un article
DELETE /api/articles/:id

### Rechercher un article
GET /api/articles/search?query=texte

---

## Auteur
BOB'OYONO STEPHANE
