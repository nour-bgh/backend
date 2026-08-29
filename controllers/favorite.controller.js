const Favorite = require('../models/favorite.model');

// CREATE
module.exports.createFavorite = async (req, res) => {
    try {
        const newFavorite = await Favorite.create(req.body);
        res.status(201).json({ message: 'Ajouté aux favoris avec succès', data: newFavorite });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Ce logement est déjà dans les favoris de cet utilisateur' });
        }
        res.status(500).json({ message: error.message });
    }
}

// READ all (avec filtre optionnel par user)
module.exports.getAllFavorites = async (req, res) => {
    try {
        const { user } = req.query;
        const filter = {};
        if (user) filter.user = user;

        const favorites = await Favorite.find(filter)
            .populate('listing')
            .populate('user', 'name email');

        res.status(200).json({ message: 'Success', data: favorites });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ by id
module.exports.getFavoriteById = async (req, res) => {
    try {
        const favorite = await Favorite.findById(req.params.id)
            .populate('listing')
            .populate('user', 'name email');

        if (!favorite) {
            return res.status(404).json({ message: 'Favori non trouvé' });
        }
        res.status(200).json({ message: 'Success', data: favorite });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE
module.exports.deleteFavorite = async (req, res) => {
    try {
        const deletedFavorite = await Favorite.findByIdAndDelete(req.params.id);
        if (!deletedFavorite) {
            return res.status(404).json({ message: 'Favori non trouvé' });
        }
        res.status(200).json({ message: 'Retiré des favoris avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}