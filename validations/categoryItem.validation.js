const { z } = require("zod");

exports.createCategoryItemSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  description: z.string({ required_error: "Description is required" }),
  price: z
    .number({ required_error: "Price is required" })
    .positive("Price must be a positive number"),
  categoryId: z.string({ required_error: "Category ID is required" }),
  isAvailable: z.boolean().optional(),
});

exports.updateCategoryItemSchema = z.object({
  name: z.string({ required_error: "Name is required" }),
  description: z.string({ required_error: "Description is required" }),
  price: z
    .number({ required_error: "Price is required" })
    .positive("Price must be a positive number"),
  categoryId: z.string({ required_error: "Category ID is required" }),
  isAvailable: z.boolean().optional(),
});

