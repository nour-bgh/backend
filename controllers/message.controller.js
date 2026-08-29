const Message = require('../models/message.model');

// CREATE — envoyer un message
module.exports.createMessage = async (req, res) => {
    try {
        const newMessage = await Message.create(req.body);

        // Notification pour le destinataire (réutilise ton système existant)
        const Notification = require('../models/notification.model');
        await Notification.create({
            recipient: req.body.recipient,
            type: 'message',
            content: 'Vous avez reçu un nouveau message.'
        });

        res.status(201).json({ message: 'Message envoyé avec succès', data: newMessage });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ all — liste des conversations d'un user (dernier message par contact)
module.exports.getConversations = async (req, res) => {
    try {
        const { userId } = req.query;
        if (!userId) {
            return res.status(400).json({ message: 'userId requis' });
        }

        const mongoose = require('mongoose');
        const userObjectId = new mongoose.Types.ObjectId(userId);

        const conversations = await Message.aggregate([
            {
                $match: {
                    $or: [{ sender: userObjectId }, { recipient: userObjectId }]
                }
            },
            { $sort: { createdAt: -1 } },
            {
                $group: {
                    _id: {
                        $cond: [
                            { $eq: ['$sender', userObjectId] },
                            '$recipient',
                            '$sender'
                        ]
                    },
                    lastMessage: { $first: '$$ROOT' }
                }
            }
        ]);

        res.status(200).json({ message: 'Success', data: conversations });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ — messages entre deux users précis (une conversation)
module.exports.getConversationBetween = async (req, res) => {
    try {
        const { userA, userB } = req.query;
        if (!userA || !userB) {
            return res.status(400).json({ message: 'userA et userB requis' });
        }

        const messages = await Message.find({
            $or: [
                { sender: userA, recipient: userB },
                { sender: userB, recipient: userA }
            ]
        })
            .populate('sender', 'name email')
            .populate('recipient', 'name email')
            .sort({ createdAt: 1 }); // ordre chronologique

        res.status(200).json({ message: 'Success', data: messages });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ by id
module.exports.getMessageById = async (req, res) => {
    try {
        const message = await Message.findById(req.params.id)
            .populate('sender', 'name email')
            .populate('recipient', 'name email');

        if (!message) {
            return res.status(404).json({ message: 'Message non trouvé' });
        }
        res.status(200).json({ message: 'Success', data: message });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE — marquer comme lu
module.exports.markAsRead = async (req, res) => {
    try {
        const message = await Message.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
        if (!message) {
            return res.status(404).json({ message: 'Message non trouvé' });
        }
        res.status(200).json({ message: 'Message marqué comme lu', data: message });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE
module.exports.deleteMessage = async (req, res) => {
    try {
        const deleted = await Message.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Message non trouvé' });
        }
        res.status(200).json({ message: 'Message supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}