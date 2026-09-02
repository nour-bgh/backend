require('dotenv').config();
const { connectToMongoDB } = require('../config/mongo.connection');
const User = require('../models/user.model');

const mockUsers = [
    // --- Students ---
    {
        firstName: 'Ahmed',
        lastName: 'Ben Salah',
        email: 'ahmed.bensalah@gmail.com',
        password: '123456',
        age: 22,
        role: 'student',
        university: 'ISET Nabeul',
        phone: '98123456',
        address: 'Rue de Marseille, Tunis'
    },
    {
        firstName: 'Yosra',
        lastName: 'Trabelsi',
        email: 'yosra.trabelsi@gmail.com',
        password: '123456',
        age: 21,
        role: 'student',
        university: 'Faculté de Médecine de Sfax',
        phone: '55234567',
        address: 'Avenue Habib Bourguiba, Sfax'
    },
    {
        firstName: 'Mohamed Ali',
        lastName: 'Gharbi',
        email: 'mohamedali.gharbi@gmail.com',
        password: '123456',
        age: 23,
        role: 'owner',
        phone: '22345678',
        address: 'Cité Ennasr, Ariana',
        company: 'Gharbi Immobilier'
    },
    {
        firstName: 'Nour',
        lastName: 'Chaabane',
        email: 'nour.chaabane@gmail.com',
        password: '123456',
        age: 20,
        role: 'student',
        university: 'ENIT',
        phone: '29456789',
        address: 'El Menzah, Tunis'
    },
    // --- Admins ---
    {
        firstName: 'Sami',
        lastName: 'Khedher',
        email: 'sami.khedher@dariuni.tn',
        password: '123456',
        age: 35,
        role: 'admin',
        experience: 8,
        specialization: 'Gestion des logements étudiants'
    },
    {
        firstName: 'Ines',
        lastName: 'Mabrouk',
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