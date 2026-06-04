const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config({ path: './.env' });

const seedUser = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected...');

        const existingUser = await User.findOne({ email: 'udit@gmail.com' });
        if (existingUser) {
            await User.deleteOne({ email: 'udit@gmail.com' });
            console.log('Existing user deleted');
        }

        await User.create({
            name: 'Udit Kumar',
            email: 'udit@gmail.com',
            password: 'udit123',
            role: 'job_seeker'
        });

        console.log('User created: udit@gmail.com / udit123');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedUser();
