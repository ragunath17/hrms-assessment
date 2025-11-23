'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Get employees and teams
    const employees = await queryInterface.sequelize.query(
      `SELECT id FROM "Employees";`
    );
    const teams = await queryInterface.sequelize.query(
      `SELECT id FROM "Teams";`
    );
    if (!employees[0].length || !teams[0].length) return;

    // Assign employees to teams
    await queryInterface.bulkInsert('EmployeeTeams', [
      {
        employee_id: employees[0][0].id,
        team_id: teams[0][0].id, // Alice -> Development
        assigned_at: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        employee_id: employees[0][1].id,
        team_id: teams[0][1].id, // Bob -> Marketing
        assigned_at: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        employee_id: employees[0][2].id,
        team_id: teams[0][2].id, // Charlie -> HR
        assigned_at: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        employee_id: employees[0][0].id,
        team_id: teams[0][1].id, // Alice also in Marketing
        assigned_at: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('EmployeeTeams', null, {});
  }
};
