const Notification = require('../models/notification.model');

module.exports.getAllNotifications = async (req, res) => {
    try {
        const { recipient, isRead } = req.query;
        const filter = {};
        if (recipient) filter.recipient = recipient;
        if (isRead !== undefined) filter.isRead = isRead === 'true';

        const notifications = await Notification.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ message: 'Success', data: notifications });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports.markAsRead = async (req, res) => {
    try {
        const notification = await Notification.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
        if (!notification) {
            return res.status(404).json({ message: 'Notification non trouvée' });
        }
        res.status(200).json({ message: 'Notification marquée comme lue', data: notification });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

module.exports.deleteNotification = async (req, res) => {
    try {
        const deleted = await Notification.findByIdAndDelete(req.params.id);
        if (!deleted) {
            return res.status(404).json({ message: 'Notification non trouvée' });
        }
        res.status(200).json({ message: 'Notification supprimée avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}