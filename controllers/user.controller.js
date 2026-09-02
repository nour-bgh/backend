const User = require('../models/user.model'); // adapte le chemin si besoin

// CREATE 
module.exports.createUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(201).json({ message: 'Utilisateur créé avec succès', data: newUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ 
module.exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ message: 'Success', data: users });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// READ by id
module.exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }
        res.status(200).json({ message: 'Success', data: user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// UPDATE 
module.exports.updateUser = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }
        res.status(200).json({ message: 'Utilisateur mis à jour avec succès', data: updatedUser });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

// DELETE 
module.exports.deleteUser = async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);
        if (!deletedUser) {
            return res.status(404).json({ message: 'Utilisateur non trouvé' });
        }
        res.status(200).json({ message: 'Utilisateur supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}
module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Identifiants invalides' });
        }

        res.status(200).json({ message: 'Connexion réussie', data: { ...user._doc, password: undefined } });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}