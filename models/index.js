const Sequelize = require('sequelize');
const UserModel = require('./user');
const RoleModel = require('./role');
const BlogModel = require('./blog');

const initializeModels = (sequelize) => {
    const User = UserModel(sequelize, Sequelize);
    const Role = RoleModel(sequelize, Sequelize);
    const Blog = BlogModel(sequelize, Sequelize);    

    User.belongsTo(Role);
    Role.hasMany(User);

    return { User, Role, Blog }; 
};

module.exports = initializeModels;
