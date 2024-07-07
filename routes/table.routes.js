const express = require("express");
const router = express.Router();
const { validateData } = require("../middlewares/validation.middleware");
const {
  createTableSchema,
  updateTableSchema,
} = require("../validations/table.validation");
const {
  createTable,
  getTableById,
  updateTable,
  deleteTable,
  getAllTables,
} = require("../controllers/table.controller");

router.route("/").post(validateData(createTableSchema), createTable);

router.route("/").get(getAllTables);

router.route("/:id").get(getTableById);

router.route("/:id").put(validateData(updateTableSchema), updateTable);

router.route("/:id").delete(deleteTable);

module.exports = router;
