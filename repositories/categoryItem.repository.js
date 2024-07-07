const db = require("../models/index");
const { category_item } = db;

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
    });
    return menuItems;
  } catch (error) {
    throw error;
  }
};
