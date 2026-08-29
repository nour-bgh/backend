const mongoose = require('mongoose');

const joinRequestSchema = new mongoose.Schema({
    reservation: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Reservation',
        required: true
    },
    requester: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true // l'étudiant qui veut rejoindre
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true // l'étudiant qui a réservé le logement
    },
    status: {
        type: String,
        enum: ['en attente', 'acceptée', 'refusée'],
        default: 'en attente'
    },
    message: {
        type: String,
        trim: true // ex: "Salut, je cherche une coloc pour cette année"
    }
}, { timestamps: true });

// Empêche un même étudiant d'envoyer 2 fois une demande pour la même réservation
joinRequestSchema.index({ reservation: 1, requester: 1 }, { unique: true });

const JoinRequest = mongoose.model('JoinRequest', joinRequestSchema);
module.exports = JoinRequest;