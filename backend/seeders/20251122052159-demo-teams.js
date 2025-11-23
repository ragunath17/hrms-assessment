'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Get organisation id
    const orgs = await queryInterface.sequelize.query(
      `SELECT id FROM "Organisations" WHERE name = 'Demo Corp';`
    );
    if (orgs[0].length === 0) return;
    const orgId = orgs[0][0].id;

    await queryInterface.bulkInsert('Teams', [
      {
        organisation_id: orgId,
        name: 'Development',
        description: 'Handles all software development tasks',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        organisation_id: orgId,
        name: 'Marketing',
        description: 'Handles marketing and outreach',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        organisation_id: orgId,
        name: 'HR',
        description: 'Human Resources team',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('Teams', null, {});
  }
};
