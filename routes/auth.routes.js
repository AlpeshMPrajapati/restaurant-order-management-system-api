const express = require("express");
const router = express.Router();
const { upload } = require("../middlewares/multer.middleware");
const { validateData } = require("../middlewares/validation.middleware");
const { registerUserSchema } = require("../validations/auth.validation");
const { registerUser } = require("../controllers/auth.controller");
router
  .route("/register")
  .post(
    upload.single("avatar"),
    validateData(registerUserSchema),
    registerUser
  );

module.exports = router;
