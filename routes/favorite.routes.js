var express = require('express');
var router = express.Router();
var favoriteController = require('../controllers/favorite.controller');

router.post('/', favoriteController.createFavorite);
router.get('/', favoriteController.getAllFavorites);
router.get('/:id', favoriteController.getFavoriteById);
router.delete('/:id', favoriteController.deleteFavorite);

module.exports = router;