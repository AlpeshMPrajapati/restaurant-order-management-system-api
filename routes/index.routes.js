const express = require("express");
const router = express.Router();
const authRouter = require("./auth.routes");
const categoryRouter = require("./category.routes");
const categoryItemRoutes = require("./categoryItem.routes");

router.use("/", authRouter);
router.use("/categories", categoryRouter);
router.use("/api/category-items", categoryItemRoutes);

module.exports = router;
