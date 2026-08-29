const JoinRequest = require('../models/joinRequest.model');
const Notification = require('../models/notification.model');
const Reservation = require('../models/reservation.model');

// CREATE — l'étudiant envoie une demande pour rejoindre
module.exports.createJoinRequest = async (req, res) => {
    try {
        const { reservation, requester, message } = req.body;

        // Récupère la réservation pour connaître le propriétaire (celui qui a réservé)
        const reservationDoc = await Reservation.findById(reservation);
        if (!reservationDoc) {
            return res.status(404).json({ message: 'Réservation non trouvée' });
        }

        const newJoinRequest = await JoinRequest.create({
            reservation,
            requester,
            owner: reservationDoc.student, // celui qui a réservé le logement
            message
        });

        // Notification envoyée à l'étudiant qui a réservé
        await Notification.create({
            recipient: reservationDoc.student,
            type: 'join_request',
            content: `Un étudiant souhaite rejoindre votre logement en colocation.`,
            relatedJoinRequest: newJoinRequest._id
        });

        res.status(201).json({ message: 'Demande envoyée avec succès', data: newJoinRequest });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ message: 'Vous avez déjà envoyé une demande pour ce logement' });
        }
        res.status(500).json({ message: error.message });
    }
}

// READ all (filtrable par owner ou requester)
module.exports.getAllJoinRequests = async (req, res) => {
    try {
        const { owner, requester, status } = req.query;
        const filter = {};
        if (owner) filter.owner = owner;
        if (requester) filter.requester = requester;
        if (status) filter.status = status;

        const joinRequests = await JoinRequest.find(filter)
            .populate('requester', 'name email phone')
            .populate('owner', 'name email')
            .populate('reservation');

        res.status(200).json({ message: 'Success', data: joinRequests });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ by id
module.exports.getJoinRequestById = async (req, res) => {
    try {
        const joinRequest = await JoinRequest.findById(req.params.id)
            .populate('requester', 'name email phone')
            .populate('owner', 'name email')
            .populate('reservation');

        if (!joinRequest) {
            return res.status(404).json({ message: 'Demande non trouvée' });
        }
        res.status(200).json({ message: 'Success', data: joinRequest });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE — le propriétaire accepte ou refuse
module.exports.respondToJoinRequest = async (req, res) => {
    try {
        const { status } = req.body; // 'acceptée' ou 'refusée'

        if (!['acceptée', 'refusée'].includes(status)) {
            return res.status(400).json({ message: 'Statut invalide (acceptée ou refusée uniquement)' });
        }

        const joinRequest = await JoinRequest.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!joinRequest) {
            return res.status(404).json({ message: 'Demande non trouvée' });
        }

        // Notification envoyée à celui qui a fait la demande
        await Notification.create({
            recipient: joinRequest.requester,
            type: 'join_response',
            content: status === 'acceptée'
                ? 'Votre demande de colocation a été acceptée !'
                : 'Votre demande de colocation a été refusée.',
            relatedJoinRequest: joinRequest._id
        });

        res.status(200).json({ message: `Demande ${status} avec succès`, data: joinRequest });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE
module.exports.deleteJoinRequest = async (req, res) => {
    try {
        const deleted = await JoinRequest.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Demande non trouvée' });
        }
        res.status(200).json({ message: 'Demande supprimée avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}