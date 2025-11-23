const { Log, User } = require('../../models');
const { Op } = require('sequelize');

// Get logs for the organisation
exports.getLogs = async (req, res) => {
  try {
    const { userId, action, fromDate, toDate } = req.query;

    const where = { organisation_id: req.user.orgId };

    if (userId) where.user_id = userId;
    if (action) where.action = { [Op.iLike]: `%${action}%` };

    if (fromDate || toDate) {
      where.timestamp = {};
      if (fromDate) where.timestamp[Op.gte] = new Date(fromDate);
      if (toDate) where.timestamp[Op.lte] = new Date(toDate);
    }

    const logs = await Log.findAll({
      where,
      order: [["timestamp", "DESC"]],
      include: [
        {
          model: User,
          as: "User",
          attributes: ["id", "name", "email"]
        }
      ]
    });

    // Format logs for frontend
    const mapped = logs.map(log => ({
      id: log.id,
      action: log.action,
      user: log.User ? log.User.name : "System",
      date: log.timestamp ? log.timestamp.toISOString().split("T")[0] : "N/A"
    }));

    res.json(mapped);
  } catch (error) {
    console.error("Log fetch error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
