const { asyncHandler } = require("../helpers/asyncHandler.helper");
const { ApiError } = require("../helpers/ApiError.helper");
const { ApiResponse } = require("../helpers/ApiResponse.helper");
const {
  getCategoryItemById,
  createCategoryItem,
  updateCategoryItem,
  deleteCategoryItem,
  getAllCategoryItemsByCategory,
  createAssets,
  getTopItem,
  getAllCategoryItems,
} = require("../repositories/categoryItem.repository");
const { uploadImageToCloudinary } = require("../services/cloudinary.service");

// Create Menu Item
exports.createCategoryItem = asyncHandler(async (req, res) => {
  const { name, description, price, categoryId, isAvailable } = req.body;

  const itemImage = req.file?.path;

  if (!itemImage) {
    throw new ApiError(400, "Please upload item image");
  }

  //upload images on cloudinary
  const itemImagesUrl = await uploadImageToCloudinary(itemImage);

  const newMenuItem = await createCategoryItem({
    name,
    description,
    price: Number(price),
    category_id: categoryId,
    is_available: isAvailable || true,
  });

  const allImages = await createAssets(
    newMenuItem.id,
    itemImagesUrl.secure_url
  );

  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { newMenuItem:newMenuItem.dataValues, imageUrl: itemImagesUrl.secure_url },
        "Menu item created successfully"
      )
    );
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
  const { menuItem, asset } = await getCategoryItemById(id);

  if (!menuItem) {
    throw new ApiError(404, "Menu item not found");
  }

  const data = { ...menuItem.dataValues, url: asset.url };

  return res.json(
    new ApiResponse(200, data, "Menu item retrieved successfully")
  );
});

// Update Menu Item
exports.updateCategoryItem = asyncHandler(async (req, res) => {
  const id = req.params.id;
  const {
    name,
    description,
    price,
    categoryId,
    isAvailable,
    url: prevUrl,
  } = req.body;
  let url;
  if (req.file && req?.file?.path) {
    console.log(req.file);
    url = await uploadImageToCloudinary(req.file.path);
    await createAssets(id, url.secure_url);
  }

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

  const data = {
    ...updatedMenuItem.dataValues,
    url: url ? url.secure_url : prevUrl,
  };

  return res.json(new ApiResponse(200, data, "Menu item updated successfully"));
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

exports.getTopItem = asyncHandler(async (req, res) => {
  const topItem = await getTopItem();

  return res.json(
    new ApiResponse(200, topItem, "Top Item retrieved successfully")
  );
});

exports.getAllCategoryItems = asyncHandler(async (req, res) => {
  const categoryItems = await getAllCategoryItems();

  return res.json(
    new ApiResponse(200, categoryItems, "Category Items retrieved successfully")
  );
});

exports.getAllCategoryItems = asyncHandler(async (req, res) => {
  const categoryItems = await getAllCategoryItems();

  return res.json(
    new ApiResponse(200, categoryItems, "Category Items retrieved successfully")
  );
});
