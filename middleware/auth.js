const jwt = require('jsonwebtoken');
const { createDatabase } = require('../config/dbConfig');
const initializeModels = require('../models');

const authMiddleware = async (req, res, next) => {
    const token = req.headers['authorization'];
    try {
        const decoded = jwt.verify(token, 'developbysuleman');

        let TempSequelize;
        TempSequelize = await createDatabase('main_db'); 
        let { User, Role } = initializeModels(TempSequelize);

        const user = await User.findByPk(decoded.id, {
            include: [{ model: Role }]
        }); 

        if (!user) {
            return res.status(404).send('User not found.');
        }

        if (user.Role.name === 'admin') {
            sequelize = await createDatabase('main_db'); 
        } else {
            const dbName = user.dbName;
            sequelize = await createDatabase(dbName); 
        }
        
        
        req.models = initializeModels(sequelize);
        await sequelize.sync(); 
        req.user = { id: user.id, role: user.Role.name }; 
        next();
    } catch (error) {
        console.log(error);

        res.status(500).send('Failed to authenticate token.');
    }
};

module.exports = authMiddleware;
