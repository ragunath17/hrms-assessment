'use strict';
module.exports = (sequelize, DataTypes) => {
    const Log = sequelize.define('Log', {
        organisation_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        user_id: {
            type: DataTypes.INTEGER,
            allowNull: true     // system logs allowed
        },
        action: {
            type: DataTypes.STRING,
            allowNull: false
        },
        meta: {
            type: DataTypes.JSONB,
            allowNull: true
        },
        timestamp: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW
        }
    }, {});

    Log.associate = (models) => {
        Log.belongsTo(models.User, {
            foreignKey: 'user_id',
            as: 'User'
        });
    };

    return Log;
};
