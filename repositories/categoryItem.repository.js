const db = require("../models/index");
const { category, category_item, assets, like } = db;

exports.getCategoryItemById = async (id) => {
  try {
    const menuItem = await category_item.findByPk(id, {
      attributes: [
        "id",
        "name",
        "description",
        "price",
        "is_available",
        [db.Sequelize.col("category.name"), "category_name"],
        [db.Sequelize.col("assets.url"), "url"],
        [db.Sequelize.literal("COUNT(likes.id)"),"likeCount"]
      ],
      include: [
        {
          model: category,
          attributes: [],
          as: 'category' 
        },
        {
          model: assets,
          attributes: [],
          as: 'assets'
        },
        {
          model:like,
          attributes:[],
          as:"likes"
        }
      ],
      group:["id","url","likes.item_id"]
    });
    
    return menuItem;
  } catch (error) {
    throw error;
  }
};

exports.createCategoryItem = async (details) => {
  try {
    const newMenuItem = await category_item.create(details);
    return newMenuItem;
  } catch (error) {
    throw error;
  }
};

exports.updateCategoryItem = async (id, details) => {
  try {
    const menuItem = await category_item.findByPk(id);
    if (!menuItem) return null;
    await menuItem.update(details);
    return menuItem;
  } catch (error) {
    throw error;
  }
};

exports.deleteCategoryItem = async (id) => {
  try {
    const menuItem = await category_item.findByPk(id);
    if (!menuItem) return null;
    await menuItem.destroy();
    return true;
  } catch (error) {
    throw error;
  }
};

exports.getAllCategoryItemsByCategory = async (categoryId) => {
  try {
    const menuItems = await category_item.findAll({
      where: { category_id: categoryId },
      include: [assets],
    });
    return menuItems;
  } catch (error) {
    throw error;
  }
};

exports.createAssets = async (itemId, urls) => {
  const t = await db.sequelize.transaction();
  try {
    const imagesObj = urls.map((url) => ({ item_id: itemId, url }));
    const images = await assets.bulkCreate(imagesObj, { transaction: t });
    await t.commit();
    return images;
  } catch (error) {
    t.rollback();
    throw error;
  }
};

exports.getTopItem = async () => {
  try {
    const result = await category_item.findAll({
      attributes: [
        "id",
        "category_id",
        "name",
        "description",
        "price",
        "is_available",
        [db.Sequelize.literal("COUNT(likes.id)"), "likeCount"],
        [db.Sequelize.literal("assets.url"), "url"],
      ],
      include: [
        {
          model: assets,
          key: "item_id",
          attributes: [],
          required: false,
        },
        {
          model: like,
          key: "item_id",
          attributes: [],
          required: false,
        },
      ],
      group: ["id", "likes.item_id", "assets.url"],
      order: [["likeCount", "DESC"]],
    });
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
