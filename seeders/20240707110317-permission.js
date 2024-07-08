"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert(
      "permissions",
      [
        {
          permission: "USER.READ",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          permission: "USER.WRITE",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          permission: "USER.EDIT",
          created_at: new Date(),
          updated_at: new Date(),
        },
        {
          permission: "USER.DELETE",
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      {
        validate: true,
        ignoreDuplicates: true,
      }
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("permissions", null, {});
  },
};
