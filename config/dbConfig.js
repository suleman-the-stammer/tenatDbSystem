const Sequelize = require('sequelize');

const createDatabase = async (dbName) => {
    const sequelize = new Sequelize('', 'root', '', {
        host: 'localhost',
        dialect: 'mysql'
    });

    await sequelize.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    return new Sequelize(dbName, 'root', '', {
        host: 'localhost',
        dialect: 'mysql'
    });
};

module.exports = { createDatabase };
