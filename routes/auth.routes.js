const express = require("express");
const router = express.Router();
const { upload } = require("../middlewares/multer.middleware");
const { validateData } = require("../middlewares/validation.middleware");
const {
  registerUserSchema,
  loginUserSchema,
} = require("../validations/auth.validation");
const { registerUser, loginUser } = require("../controllers/auth.controller");
router
  .route("/register")
  .post(
    upload.single("avatar"),
    validateData(registerUserSchema),
    registerUser
  );

router.route("/login").post(validateData(loginUserSchema), loginUser);

module.exports = router;
