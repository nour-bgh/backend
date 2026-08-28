const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true,
        trim: true
    },
    university: {
        type: String,
        trim: true
    },
    price: {
        type: Number,
        required: true // en DT
    },
    occupants: {
        type: Number,
        required: true,
        default: 1
    },
    address: {
        type: String,
        trim: true
    },
    images: [
        {
            type: String // URLs des images
        }
    ],
    amenities: [
        {
            type: String // ex: 'wifi', 'climatisation', 'parking'
        }
    ],
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;