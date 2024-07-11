const express = require("express");
const router = express.Router();
const {
  getOrderCountByMonth,
  getTrendingItem,
  getMonthlyRevenue,
} = require("../controllers/dashboard.controller");
const { auth } = require("../middlewares/auth.middleware");
const { checkPermission } = require("../middlewares/permission.middleware");

router.route("/getMonthWiseData").get(auth,checkPermission(["ADMIN.READ"]),getOrderCountByMonth)
router.route("/getTrendingItem").get(auth,checkPermission(["ADMIN.READ"]),getTrendingItem)
router.route("/getMonthlyRevenue").get(auth,checkPermission(["ADMIN.READ"]),getMonthlyRevenue)

module.exports = router;
