'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Get organisation id and user id (admin)
    const orgs = await queryInterface.sequelize.query(
      `SELECT id FROM "Organisations" WHERE name = 'Demo Corp';`
    );
    if (!orgs[0].length) return;
    const orgId = orgs[0][0].id;

    const users = await queryInterface.sequelize.query(
      `SELECT id FROM "Users" WHERE email = 'admin@demo.com';`
    );
    if (!users[0].length) return;
    const userId = users[0][0].id;

    await queryInterface.bulkInsert('Logs', [
      {
        organisation_id: orgId,
        user_id: userId,
        action: 'organisation_created',
        meta: JSON.stringify({ organisation_name: 'Demo Corp' }),
        timestamp: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        organisation_id: orgId,
        user_id: userId,
        action: 'admin_user_created',
        meta: JSON.stringify({ email: 'admin@demo.com', name: 'Admin User' }),
        timestamp: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        organisation_id: orgId,
        user_id: userId,
        action: 'seed_demo_data',
        meta: JSON.stringify({ info: 'Initial employees, teams and assignments' }),
        timestamp: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Logs', null, {});
  }
};
