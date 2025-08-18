'use strict';
const { enumData } = require('../utils/constanst');
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Pricings', enumData.pricingSeed, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Pricings', null, {});
  }
};
