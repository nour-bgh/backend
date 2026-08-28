var express = require('express');
var router = express.Router();
var listingController = require('../controllers/listing.controller');

router.post('/', listingController.createListing);
router.get('/', listingController.getAllListings);
router.get('/:id', listingController.getListingById);
router.put('/:id', listingController.updateListing);
router.delete('/:id', listingController.deleteListing);

module.exports = router;