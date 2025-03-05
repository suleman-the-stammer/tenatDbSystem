const { createDatabase } = require('../config/dbConfig');
const initializeModels = require('../models');




const authMiddleware = async (req, res, next) => {
    try {
        let sequelize;
        sequelize = await createDatabase('main_db'); 
        req.models = initializeModels(sequelize);
        next();
    } catch (error) {
        res.status(500).send('Failed to authenticate token.');
    }
};

module.exports = authMiddleware;
