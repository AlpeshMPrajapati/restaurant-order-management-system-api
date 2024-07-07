const express = require("express");
const router = express.Router();
const {
  createCategory,
  getAllCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} = require("../controllers/category.controller");

router.route("/").post(createCategory);

router.route("/").get(getAllCategories);

router.route("/:id").get(getCategoryById);

router.route("/:id").put(updateCategory);

router.route("/:id").delete(deleteCategory);

module.exports = router;
