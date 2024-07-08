const { z } = require("zod");

exports.createOrderSchema = z.object({
  userId: z.number().int({ required_error: "User ID is required" }),
  tableId: z.number().int({ required_error: "Table ID is required" }),
  total: z.number().int({ required_error: "Total is required" }),
  startTime: z.string({ required_error: "Start Time is required" }).datetime(),
  orderItems: z
    .array(
      z.object({
        item_id: z.number().int({ required_error: "Item ID is required" }),
        type_id: z.number().int({ required_error: "Type ID is required" }),
        quantity: z.number().int().min(1, "Quantity must be at least 1"),
        price: z.number().int({ required_error: "Price is required" }),
      })
    )
    .nonempty({ message: "At least one order item is required" }),
});

exports.updateOrderSchema = z.object({
  total: z.number().int().optional(),
  status: z.number().int().optional(),
  completeTime: z.date().optional(),
});
