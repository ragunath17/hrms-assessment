const { Team, Employee, EmployeeTeam, Log } = require('../../models');

// List all teams for the organisation
exports.listTeams = async (req, res) => {
  try {
    const teams = await Team.findAll({
      where: { organisation_id: req.user.orgId },
      include: [
        {
          model: Employee,
          as: 'Employees',      // Must match default alias created by Sequelize
          through: { attributes: [] }
        }
      ]
    });

    res.json(teams);
  } catch (error) {
    console.error('Team fetch error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create team
exports.createTeam = async (req, res) => {
  try {
    const { name, description } = req.body;

    const team = await Team.create({
      name,
      description,
      organisation_id: req.user.orgId
    });

    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'team_created',
      meta: { teamId: team.id, name }
    });

    res.status(201).json(team);
  } catch (error) {
    console.error('Team create error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update team
exports.updateTeam = async (req, res) => {
  try {
    const { id } = req.params;

    const team = await Team.findOne({
      where: { id, organisation_id: req.user.orgId }
    });

    if (!team) return res.status(404).json({ message: 'Team not found' });

    const { name, description } = req.body;

    await team.update({ name, description });

    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'team_updated',
      meta: { teamId: team.id }
    });

    res.json(team);
  } catch (error) {
    console.error('Team update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete team
exports.deleteTeam = async (req, res) => {
  try {
    const { id } = req.params;

    const team = await Team.findOne({
      where: { id, organisation_id: req.user.orgId }
    });

    if (!team) return res.status(404).json({ message: 'Team not found' });

    await team.destroy();

    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'team_deleted',
      meta: { teamId: id }
    });

    res.json({ message: 'Team deleted successfully' });
  } catch (error) {
    console.error('Team delete error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Assign employees
exports.assignEmployees = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { employeeIds } = req.body;

    if (!Array.isArray(employeeIds) || employeeIds.length === 0)
      return res.status(400).json({ message: 'employeeIds must be array' });

    for (const empId of employeeIds) {
      await EmployeeTeam.findOrCreate({
        where: { employee_id: empId, team_id: teamId },
        defaults: { assigned_at: new Date() }
      });
    }

    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'employees_assigned_to_team',
      meta: { teamId, employeeIds }
    });

    res.json({ message: 'Employees assigned successfully' });
  } catch (error) {
    console.error('Team assign error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Unassign employees
exports.unassignEmployees = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { employeeIds } = req.body;

    await EmployeeTeam.destroy({
      where: { team_id: teamId, employee_id: employeeIds }
    });

    await Log.create({
      organisation_id: req.user.orgId,
      user_id: req.user.userId,
      action: 'employees_unassigned_from_team',
      meta: { teamId, employeeIds }
    });

    res.json({ message: 'Employees unassigned successfully' });
  } catch (error) {
    console.error('Team unassign error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
