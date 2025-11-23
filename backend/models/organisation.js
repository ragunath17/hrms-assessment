'use strict';
module.exports = (sequelize, DataTypes) => {
  const Organisation = sequelize.define('Organisation', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    domain: {
      type: DataTypes.STRING,
      allowNull: true
    },
    address: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {});

  Organisation.associate = function(models) {
    Organisation.hasMany(models.User, { foreignKey: 'organisation_id' });
    Organisation.hasMany(models.Employee, { foreignKey: 'organisation_id' });
    Organisation.hasMany(models.Team, { foreignKey: 'organisation_id' });
    Organisation.hasMany(models.Log, { foreignKey: 'organisation_id' });
  };

  return Organisation;
};
