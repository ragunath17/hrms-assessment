'use strict';
module.exports = (sequelize, DataTypes) => {
    const Team = sequelize.define('Team', {
        organisation_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {});

    Team.associate = function (models) {
        Team.belongsTo(models.Organisation, { foreignKey: 'organisation_id' });

        // Team belongs to many Employees with alias 'Employees'
        Team.belongsToMany(models.Employee, {
            through: models.EmployeeTeam,
            as: 'Employees',
            foreignKey: 'team_id',
            otherKey: 'employee_id'
        });
    };

    return Team;
};
