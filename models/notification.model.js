const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema({
    recipient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    type: {
        type: String,
        enum: ['join_request', 'join_response', 'reservation', 'message'],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    relatedJoinRequest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JoinRequest'
    },
    isRead: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const Notification = mongoose.model('Notification', notificationSchema);
module.exports = Notification;