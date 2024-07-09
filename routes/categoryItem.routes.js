const express = require("express");
const router = express.Router();
const {
  createCategoryItem,
  getAllCategoryItemsByCategory,
  getCategoryItemById,
  updateCategoryItem,
  deleteCategoryItem,
  getTopItem,
} = require("../controllers/categoryItem.controller");
const { validateData } = require("../middlewares/validation.middleware");
const {
  createCategoryItemSchema,
  updateCategoryItemSchema,
} = require("../validations/categoryItem.validation");
const { auth } = require("../middlewares/auth.middleware");
const { checkPermission } = require("../middlewares/permission.middleware");
const { upload } = require("../middlewares/multer.middleware");
router
  .route("/")
  .post(
    upload.any(),
    auth,
    checkPermission(["ADMIN.WRITE"]),
    validateData(createCategoryItemSchema),
    createCategoryItem
  );

router
  .route("/category/:categoryId")
  .get(
    auth,
    checkPermission(["ADMIN.READ", "USER.READ"]),
    getAllCategoryItemsByCategory
  );

router.route("/topItem").get(getTopItem);

router
  .route("/:id")
  .get(auth, checkPermission(["ADMIN.READ", "USER.READ"]), getCategoryItemById);

router
  .route("/:id")
  .put(
    auth,
    checkPermission(["ADMIN.EDIT"]),
    validateData(updateCategoryItemSchema),
    updateCategoryItem
  );

router
  .route("/:id")
  .delete(auth, checkPermission(["ADMIN.DELETE"]), deleteCategoryItem);

module.exports = router;
