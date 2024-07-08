const db = require("../models/index");
const { category_item, assets } = db;

exports.getCategoryItemById = async (id) => {
  try {
    const menuItem = await category_item.findByPk(id);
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
      include:[assets]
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
