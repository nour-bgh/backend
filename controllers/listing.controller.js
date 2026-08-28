const Listing = require('../models/listing.model');

// CREATE
module.exports.createListing = async (req, res) => {
    try {
        const newListing = await Listing.create(req.body);
        res.status(201).json({ message: 'Logement créé avec succès', data: newListing });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ all (avec filtres optionnels)
module.exports.getAllListings = async (req, res) => {
    try {
        const { city, university, minPrice, maxPrice, occupants } = req.query;
        const filter = {};

        if (city) filter.city = city;
        if (university) filter.university = university;
        if (occupants) filter.occupants = occupants;
        if (minPrice || maxPrice) {
            filter.price = {};
            if (minPrice) filter.price.$gte = Number(minPrice);
            if (maxPrice) filter.price.$lte = Number(maxPrice);
        }

        const listings = await Listing.find(filter).populate('owner', 'name email phone');
        res.status(200).json({ message: 'Success', data: listings });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ by id
module.exports.getListingById = async (req, res) => {
    try {
        const listing = await Listing.findById(req.params.id).populate('owner', 'name email phone');
        if (!listing) {
            return res.status(404).json({ message: 'Logement non trouvé' });
        }
        res.status(200).json({ message: 'Success', data: listing });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE
module.exports.updateListing = async (req, res) => {
    try {
        const updatedListing = await Listing.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedListing) {
            return res.status(404).json({ message: 'Logement non trouvé' });
        }
        res.status(200).json({ message: 'Logement mis à jour avec succès', data: updatedListing });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE
module.exports.deleteListing = async (req, res) => {
    try {
        const deletedListing = await Listing.findByIdAndDelete(req.params.id);
        if (!deletedListing) {
            return res.status(404).json({ message: 'Logement non trouvé' });
        }
        res.status(200).json({ message: 'Logement supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}