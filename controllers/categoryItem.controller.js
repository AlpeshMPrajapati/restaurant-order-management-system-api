const { asyncHandler } = require("../helpers/asyncHandler.helper");
const { ApiError } = require("../helpers/ApiError.helper");
const { ApiResponse } = require("../helpers/ApiResponse.helper");
const {
  getCategoryItemById,
  createCategoryItem,
  updateCategoryItem,
  deleteCategoryItem,
  getAllCategoryItemsByCategory,
} = require("../repositories/categoryItem.repository");

// Create Menu Item
exports.createCategoryItem = asyncHandler(async (req, res) => {
  const { name, description, price, categoryId, isAvailable } = req.body;

  const newMenuItem = await createCategoryItem({
    name,
    description,
    price,
    category_id: categoryId,
    is_available: isAvailable || true,
  });

  return res
    .status(201)
    .json(new ApiResponse(201, newMenuItem, "Menu item created successfully"));
});

// Get All Menu Items by Category
exports.getAllCategoryItemsByCategory = asyncHandler(async (req, res) => {
  const categoryId = req.params.categoryId;
  const menuItems = await getAllCategoryItemsByCategory(categoryId);

  return res.json(
    new ApiResponse(200, menuItems, "Menu items retrieved successfully")
  );
});

// Get Menu Item By ID
exports.getCategoryItemById = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const menuItem = await getCategoryItemById(id);

  if (!menuItem) {
    throw new ApiError(404, "Menu item not found");
  }

  return res.json(
    new ApiResponse(200, menuItem, "Menu item retrieved successfully")
  );
});

// Update Menu Item
exports.updateCategoryItem = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const { name, description, price, categoryId, isAvailable } = req.body;

  const updatedMenuItem = await updateCategoryItem(id, {
    name,
    description,
    price,
    category_id: categoryId,
    is_available: isAvailable,
  });

  if (!updatedMenuItem) {
    throw new ApiError(404, "Menu item not found");
  }

  return res.json(
    new ApiResponse(200, updatedMenuItem, "Menu item updated successfully")
  );
});

// Delete Menu Item
exports.deleteCategoryItem = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const deleted = await deleteCategoryItem(id);

  if (!deleted) {
    throw new ApiError(404, "Menu item not found");
  }

  return res.json(new ApiResponse(200, null, "Menu item deleted successfully"));
});
