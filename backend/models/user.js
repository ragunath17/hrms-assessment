'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    organisation_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {});

  User.associate = function (models) {
    User.belongsTo(models.Organisation, { foreignKey: 'organisation_id' });
    User.hasMany(models.Log, { foreignKey: 'user_id', as: 'Logs' });
  };

  return User;
};
