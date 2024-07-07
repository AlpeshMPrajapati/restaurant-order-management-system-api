const express = require("express");
const router = express.Router();
const {
  createCategoryItem,
  getAllCategoryItemsByCategory,
  getCategoryItemById,
  updateCategoryItem,
  deleteCategoryItem,
} = require("../controllers/categoryItem.controller");
const { validateData } = require("../middlewares/validation.middleware");
const {
  createCategoryItemSchema,
  updateCategoryItemSchema,
} = require("../validations/categoryItem.validation");

router
  .route("/")
  .post(validateData(createCategoryItemSchema), createCategoryItem);

router.route("/category/:categoryId").get(getAllCategoryItemsByCategory);

router.route("/:id").get(getCategoryItemById);

router
  .route("/:id")
  .put(validateData(updateCategoryItemSchema), updateCategoryItem);

router.route("/:id").delete(deleteCategoryItem);

module.exports = router;
