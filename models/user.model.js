const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    age: Number,
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    // user
    phone: Number,
    address: String,
    // admin
    experience: Number,
    specialization: String
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;