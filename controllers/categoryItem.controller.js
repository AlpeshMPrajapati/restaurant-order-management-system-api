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
} = require("../repositories/categoryItem.repository");
const { uploadImageToCloudinary } = require("../services/cloudinary.service");

// Create Menu Item
exports.createCategoryItem = asyncHandler(async (req, res) => {
  const { name, description, price, categoryId, isAvailable } = req.body;

  const itemImages = req.file || req.files;

  if (!itemImages && !itemImages?.length) {
    throw new ApiError(400, "Please upload item images");
  }

  //upload images on cloudinary
  const itemImagesUrls = await Promise.all(
    itemImages.map((itemImage) => {
      return new Promise((resolve, reject) => {
        uploadImageToCloudinary(itemImage.path, "itemImages")
          .then((result) => {
            resolve(result.secure_url);
          })
          .catch((err) => {
            reject(err);
          });
      });
    })
  );

  const newMenuItem = await createCategoryItem({
    name,
    description,
    price,
    category_id: categoryId,
    is_available: isAvailable || true,
  });

  const allImages = await createAssets(newMenuItem.id, itemImagesUrls);
  console.log(allImages);
  return res
    .status(201)
    .json(
      new ApiResponse(
        201,
        { newMenuItem, imageUrls: itemImagesUrls },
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

exports.getTopItem = asyncHandler(async (req, res) => {
  const topItem = await getTopItem();
  return res.json(
    new ApiResponse(200, topItem, "Top Item retrieved successfully")
  );
});
