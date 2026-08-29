var express = require('express');
var router = express.Router();
var joinRequestController = require('../controllers/joinRequest.controller');

router.post('/', joinRequestController.createJoinRequest);
router.get('/', joinRequestController.getAllJoinRequests);
router.get('/:id', joinRequestController.getJoinRequestById);
router.put('/:id/respond', joinRequestController.respondToJoinRequest);
router.delete('/:id', joinRequestController.deleteJoinRequest);

module.exports = router;