'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Get organisation id
    const orgs = await queryInterface.sequelize.query(
      `SELECT id FROM "Organisations" WHERE name = 'Demo Corp';`
    );
    if (orgs[0].length === 0) return;
    const orgId = orgs[0][0].id;

    await queryInterface.bulkInsert('Employees', [
      {
        organisation_id: orgId,
        first_name: 'Alice',
        last_name: 'Smith',
        email: 'alice@demo.com',
        phone: '1234567890',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        organisation_id: orgId,
        first_name: 'Bob',
        last_name: 'Johnson',
        email: 'bob@demo.com',
        phone: '2345678901',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        organisation_id: orgId,
        first_name: 'Charlie',
        last_name: 'Brown',
        email: 'charlie@demo.com',
        phone: '3456789012',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Employees', null, {});
  }
};
