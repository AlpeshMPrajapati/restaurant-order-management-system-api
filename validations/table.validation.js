const { z } = require("zod");

exports.createTableSchema = z.object({
  tableNo: z.number().int({ required_error: "Table Number is required" }),
  capacity: z.number().int({ required_error: "Capacity is required" }),
  isAvailable: z.boolean().optional().default(true),
});

exports.updateTableSchema = z.object({
  tableNo: z.number().int().optional(),
  capacity: z.number().int().optional(),
  isAvailable: z.boolean().optional(),
});
