const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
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
        enum: ['student', 'owner', 'admin'],
        default: 'student'
    },
    // student
    university: {
        type: String,
        trim: true
    },
    phone: {
        type: String,
        trim: true
    },
    address: String,
    bio: String,
    photo: String,
    // owner
    company: String,
    experience: Number,
    specialization: String
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
module.exports = User;