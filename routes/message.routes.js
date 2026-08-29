var express = require('express');
var router = express.Router();
var messageController = require('../controllers/message.controller');

router.post('/', messageController.createMessage);
router.get('/conversations', messageController.getConversations);
router.get('/between', messageController.getConversationBetween);
router.get('/:id', messageController.getMessageById);
router.put('/:id/read', messageController.markAsRead);
router.delete('/:id', messageController.deleteMessage);

module.exports = router;