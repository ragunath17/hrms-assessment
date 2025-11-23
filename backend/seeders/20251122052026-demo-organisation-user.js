'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Check if organisation exists
    const orgs = await queryInterface.sequelize.query(
      `SELECT * FROM "Organisations" WHERE name = 'Demo Corp';`
    );

    let orgId;
    if (orgs[0].length === 0) {
      const [result] = await queryInterface.bulkInsert(
        'Organisations',
        [{
          name: 'Demo Corp',
          domain: 'demo.com',        // <-- added domain
          address: '123 Demo Street', // optional
          createdAt: new Date(),
          updatedAt: new Date()
        }],
        { returning: ['id'] }
      );
      orgId = result.id;
    } else {
      orgId = orgs[0][0].id;
    }

    // Check if admin user exists
    const users = await queryInterface.sequelize.query(
      `SELECT * FROM "Users" WHERE email = 'admin@demo.com';`
    );

    if (users[0].length === 0) {
      const passwordHash = await bcrypt.hash('Admin@123', 10);
      await queryInterface.bulkInsert('Users', [
        {
          organisation_id: orgId,
          name: 'Admin User',
          email: 'admin@demo.com',
          password: passwordHash,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]);
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Users', { email: 'admin@demo.com' }, {});
    await queryInterface.bulkDelete('Organisations', { name: 'Demo Corp' }, {});
  }
};
