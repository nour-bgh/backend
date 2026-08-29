const Reservation = require('../models/reservation.model');

// CREATE
module.exports.createReservation = async (req, res) => {
    try {
        const newReservation = await Reservation.create(req.body);
        res.status(201).json({ message: 'Réservation créée avec succès', data: newReservation });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ all (avec filtres optionnels par student, listing, status)
module.exports.getAllReservations = async (req, res) => {
    try {
        const { student, listing, status } = req.query;
        const filter = {};

        if (student) filter.student = student;
        if (listing) filter.listing = listing;
        if (status) filter.status = status;

        const reservations = await Reservation.find(filter)
            .populate('listing', 'title city price')
            .populate('student', 'name email phone');

        res.status(200).json({ message: 'Success', data: reservations });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ by id
module.exports.getReservationById = async (req, res) => {
    try {
        const reservation = await Reservation.findById(req.params.id)
            .populate('listing', 'title city price')
            .populate('student', 'name email phone');

        if (!reservation) {
            return res.status(404).json({ message: 'Réservation non trouvée' });
        }
        res.status(200).json({ message: 'Success', data: reservation });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE
module.exports.updateReservation = async (req, res) => {
    try {
        const updatedReservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedReservation) {
            return res.status(404).json({ message: 'Réservation non trouvée' });
        }
        res.status(200).json({ message: 'Réservation mise à jour avec succès', data: updatedReservation });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE
module.exports.deleteReservation = async (req, res) => {
    try {
        const deletedReservation = await Reservation.findByIdAndDelete(req.params.id);
        if (!deletedReservation) {
            return res.status(404).json({ message: 'Réservation non trouvée' });
        }
        res.status(200).json({ message: 'Réservation supprimée avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}