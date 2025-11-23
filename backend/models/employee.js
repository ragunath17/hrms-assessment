'use strict';
module.exports = (sequelize, DataTypes) => {
    const Employee = sequelize.define('Employee', {
        organisation_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        first_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        last_name: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: true
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: true
        }
    }, {});

    Employee.associate = function (models) {
        Employee.belongsTo(models.Organisation, { foreignKey: 'organisation_id' });

        // Employee belongs to many Teams with alias 'Teams'
        Employee.belongsToMany(models.Team, {
            through: models.EmployeeTeam,
            as: 'Teams',
            foreignKey: 'employee_id',
            otherKey: 'team_id'
        });
    };

    return Employee;
};
