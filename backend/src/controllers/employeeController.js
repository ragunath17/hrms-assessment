const { Employee, Team } = require('../../models');

// List all employees for the organisation
exports.listEmployees = async (req, res) => {
  try {
    const employees = await Employee.findAll({
      where: { organisation_id: req.user.orgId },
      include: [
        {
          model: Team,
          as: 'Teams',          // Must match default alias
          through: { attributes: [] }
        }
      ]
    });

    res.json(employees);
  } catch (error) {
    console.error('Employee fetch error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Create employee
exports.createEmployee = async (req, res) => {
  try {
    const { first_name, last_name, email, phone } = req.body;

    const employee = await Employee.create({
      first_name,
      last_name,
      email,
      phone,
      organisation_id: req.user.orgId
    });

    res.status(201).json(employee);
  } catch (error) {
    console.error('Employee create error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update employee
exports.updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findOne({
      where: { id, organisation_id: req.user.orgId }
    });

    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    const { first_name, last_name, email, phone } = req.body;

    await employee.update({ first_name, last_name, email, phone });

    res.json(employee);
  } catch (error) {
    console.error('Employee update error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findOne({
      where: { id, organisation_id: req.user.orgId }
    });

    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await employee.destroy();

    res.json({ message: 'Employee deleted successfully' });
  } catch (error) {
    console.error('Employee delete error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
