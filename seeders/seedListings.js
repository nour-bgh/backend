require('dotenv').config();
const { connectToMongoDB } = require('../config/mongo.connection');
const Listing = require('../models/listing.model');
const User = require('../models/user.model');

async function seedListings() {
    try {
        await connectToMongoDB();
        console.log('Connexion établie, insertion en cours...');

        // Récupère les owners existants
        const users = await User.find();
        if (users.length === 0) {
            console.log('Aucun user trouvé — lance d\'abord seedUsers.js');
            process.exit(1);
        }

        const mockListings = [
            {
                title: 'Studio meublé proche ISET',
                description: 'Studio calme et lumineux, idéal pour étudiant, à 5 min à pied de l\'ISET.',
                city: 'Tunis',
                university: 'ISET Nabeul',
                price: 350,
                occupants: 1,
                address: 'Rue Ibn Khaldoun, Tunis',
                images: ['https://example.com/img1.jpg'],
                amenities: ['wifi', 'climatisation'],
                owner: users[0]._id
            },
            {
                title: 'Chambre double résidence universitaire',
                description: 'Chambre partagée dans résidence sécurisée, proche fac de médecine.',
                city: 'Sfax',
                university: 'Faculté de Médecine de Sfax',
                price: 250,
                occupants: 2,
                address: 'Avenue Habib Bourguiba, Sfax',
                images: ['https://example.com/img2.jpg'],
                amenities: ['wifi', 'buanderie', 'sécurité 24/7'],
                owner: users[0]._id
            },
            {
                title: 'Appartement F2 pour 3 étudiants',
                description: 'Grand appartement à partager, cuisine équipée, proche transport.',
                city: 'Ariana',
                university: 'ENIT',
                price: 600,
                occupants: 3,
                address: 'Cité Ennasr, Ariana',
                images: ['https://example.com/img3.jpg'],
                amenities: ['wifi', 'parking', 'climatisation'],
                owner: users[1] ? users[1]._id : users[0]._id
            },
            {
                title: 'Studio économique',
                description: 'Petit studio simple, parfait pour budget serré.',
                city: 'Sousse',
                university: 'ISIMS',
                price: 200,
                occupants: 1,
                address: 'El Menzah, Sousse',
                images: ['https://example.com/img4.jpg'],
                amenities: ['wifi'],
                owner: users[1] ? users[1]._id : users[0]._id
            }
        ];

        await Listing.deleteMany({});
        console.log('Anciennes données supprimées');

        await Listing.insertMany(mockListings);
        console.log(`${mockListings.length} logements insérés avec succès`);

        process.exit(0);
    } catch (err) {
        console.error('Erreur lors du seed :', err);
        process.exit(1);
    }
}

seedListings();