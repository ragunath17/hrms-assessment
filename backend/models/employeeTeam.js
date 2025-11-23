'use strict';
module.exports = (sequelize, DataTypes) => {
    const EmployeeTeam = sequelize.define('EmployeeTeam', {
        employee_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        team_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        assigned_at: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {});
    return EmployeeTeam;
};
