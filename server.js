const app = require('./app');
const seedRoles = require('./seeders/roleSeeder');
const userSeeders = require('./seeders/userSeeder');

const PORT = process.env.PORT || 3000;

app.listen(PORT, async () => {
    await seedRoles();
    await userSeeders();
    console.log(`Server is running on port ${PORT}`);
});
