const { createDatabase } = require('../config/dbConfig');
const initializeModels = require('../models');
const bcrypt = require('bcrypt');

const seedAdminUser = async () => {
    const sequelize = await createDatabase('main_db');
    const { User } = initializeModels(sequelize);

    await sequelize.sync(); 

    const adminUser = await User.findOne({ where: { username: 'admin' } });
    if (!adminUser) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await User.create({
            username: 'admin',
            password: hashedPassword,
            role: 'admin',
            dbName: 'main_db',
            RoleId: 1
        });
        console.log('Admin user seeded successfully.');
    } else {
        console.log('Admin user already exists.');
    }
};

module.exports = seedAdminUser;
