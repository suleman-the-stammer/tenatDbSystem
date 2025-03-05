const bcrypt = require('bcrypt');
const generateUniqueString = require("../utils/UniqueStringGen");
const jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
    const { username, password, roleId } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        let dbName = generateUniqueString(4);
        const GetRoleName = await req.models.Role.findOne({ where: { id: roleId } });
        if (!GetRoleName) {
            return res.status(400).json({ error: 'Role not found' });
        }
        const user = await req.models.User.create({ username, password: hashedPassword, dbName: dbName, role: GetRoleName.name, RoleId: roleId });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

const loginUser = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await req.models.User.findOne({ where: { username } });
        if (!user) {
            return res.status(400).json({ error: 'Invalid username or password' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Invalid username or password' });
        }
        const token = jwt.sign({ id: user.id, username: user.username, roleId: user.RoleId }, 'developbysuleman', { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { createUser, loginUser };
