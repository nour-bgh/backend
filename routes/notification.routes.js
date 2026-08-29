var express = require('express');
var router = express.Router();
var notificationController = require('../controllers/notification.controller');

router.get('/', notificationController.getAllNotifications);
router.put('/:id/read', notificationController.markAsRead);
router.delete('/:id', notificationController.deleteNotification);

module.exports = router;