const express = require("express");
const router = express.Router();
const { validateData } = require("../middlewares/validation.middleware");
const {
  createOrderSchema,
  updateOrderSchema,
} = require("../validations/order.validation");
const {
  createOrder,
  getOrderById,
  updateOrder,
  deleteOrder,
  getAllOrders,
} = require("../controllers/order.controller");

router.route("/").post(validateData(createOrderSchema), createOrder);

router.route("/").get(getAllOrders);

router.route("/:id").get(getOrderById);

router.route("/:id").put(validateData(updateOrderSchema), updateOrder);

router.route("/:id").delete(deleteOrder);

module.exports = router;
