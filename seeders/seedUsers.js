require('dotenv').config();
const { connectToMongoDB } = require('../config/mongo.connection'); // adapte le chemin/nom de fichier
const User = require('../models/user.model');

const mockUsers = [
    // --- Users ---
    {
        name: 'Ahmed Ben Salah',
        email: 'ahmed.bensalah@gmail.com',
        password: '123456',
        age: 22,
        role: 'user',
        phone: 98123456,
        address: 'Rue de Marseille, Tunis'
    },
    {
        name: 'Yosra Trabelsi',
        email: 'yosra.trabelsi@gmail.com',
        password: '123456',
        age: 21,
        role: 'user',
        phone: 55234567,
        address: 'Avenue Habib Bourguiba, Sfax'
    },
    {
        name: 'Mohamed Ali Gharbi',
        email: 'mohamedali.gharbi@gmail.com',
        password: '123456',
        age: 23,
        role: 'user',
        phone: 22345678,
        address: 'Cité Ennasr, Ariana'
    },
    {
        name: 'Nour Chaabane',
        email: 'nour.chaabane@gmail.com',
        password: '123456',
        age: 20,
        role: 'user',
        phone: 29456789,
        address: 'El Menzah, Tunis'
    },
    // --- Admins ---
    {
        name: 'Sami Khedher',
        email: 'sami.khedher@dariuni.tn',
        password: '123456',
        age: 35,
        role: 'admin',
        experience: 8,
        specialization: 'Gestion des logements étudiants'
    },
    {
        name: 'Ines Mabrouk',
        email: 'ines.mabrouk@dariuni.tn',
        password: '123456',
        age: 40,
        role: 'admin',
        experience: 12,
        specialization: 'Support et relations universitaires'
    }
];

async function seedUsers() {
    try {
        await connectToMongoDB();
        console.log('Connexion établie, insertion en cours...');

        await User.deleteMany({});
        console.log('Anciennes données supprimées');

        await User.insertMany(mockUsers);
        console.log(`${mockUsers.length} utilisateurs insérés avec succès`);

        process.exit(0);
    } catch (err) {
        console.error('Erreur lors du seed :', err);
        process.exit(1);
    }
}

seedUsers();