const { asyncHandler } = require("../helpers/asyncHandler.helper");
const { ApiError } = require("../helpers/ApiError.helper");
const { ApiResponse } = require("../helpers/ApiResponse.helper");
const {
  createOrder,
  getOrderById,
  updateOrder,
  deleteOrder,
  getAllOrders,
} = require("../repositories/order.repository");

// Create Order
exports.createOrder = asyncHandler(async (req, res) => {
  const { userId, tableId, total, startTime, orderItems } = req.body;

  const newOrder = await createOrder(
    {
      user_id: userId,
      table_id: tableId,
      total,
      start_time: startTime,
    },
    orderItems
  );

  return res
    .status(201)
    .json(new ApiResponse(201, newOrder, "Order created successfully"));
});

// Get All Orders
exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await getAllOrders();

  return res.json(
    new ApiResponse(200, orders, "Orders retrieved successfully")
  );
});

// Get Order By ID
exports.getOrderById = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const order = await getOrderById(id);

  if (!order) {
    throw new ApiError(404, "Order not found");
  }

  return res.json(new ApiResponse(200, order, "Order retrieved successfully"));
});

// Update Order
exports.updateOrder = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const { total, status, completeTime } = req.body;

  const updatedOrder = await updateOrder(id, {
    total,
    status,
    complete_time: completeTime,
  });

  if (!updatedOrder) {
    throw new ApiError(404, "Order not found");
  }

  return res.json(
    new ApiResponse(200, updatedOrder, "Order updated successfully")
  );
});

// Delete Order
exports.deleteOrder = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const deleted = await deleteOrder(id);

  if (!deleted) {
    throw new ApiError(404, "Order not found");
  }

  return res.json(new ApiResponse(200, null, "Order deleted successfully"));
});
