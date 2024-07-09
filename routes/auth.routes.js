const express = require("express");
const router = express.Router();
const { upload } = require("../middlewares/multer.middleware");
const { validateData } = require("../middlewares/validation.middleware");
const {
  registerUserSchema,
  loginUserSchema,
} = require("../validations/auth.validation");
const { registerUser, loginUser, currUser, logout } = require("../controllers/auth.controller");
const {auth} = require("../middlewares/auth.middleware")
router
  .route("/register")
  .post(
    upload.single("avatar"),
    validateData(registerUserSchema),
    registerUser
  );

router.route("/login").post(validateData(loginUserSchema), loginUser);
router.route("/currUser").get(auth, currUser);
router.route("/logout").get(auth, logout);

module.exports = router;
