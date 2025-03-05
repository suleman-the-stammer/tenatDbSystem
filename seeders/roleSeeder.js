const { createDatabase } = require('../config/dbConfig');
const initializeModels = require('../models');

const seedRoles = async () => {
    const sequelize = await createDatabase('main_db');
    const { Role } = initializeModels(sequelize);

    await sequelize.sync(); 

    const roles = await Role.findAll();
    if (roles.length === 0) {
        await Role.bulkCreate([
            { name: 'admin' },
            { name: 'user' }
        ]);
        console.log('Roles seeded successfully.');
    } else {
        console.log('Roles already exist.');
    }
};

module.exports = seedRoles;
