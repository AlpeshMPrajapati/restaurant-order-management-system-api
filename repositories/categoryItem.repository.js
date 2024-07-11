const db = require("../models/index");
const { category, category_item, assets, like, type } = db;

exports.getCategoryItemById = async (id) => {
  const t = await db.sequelize.transaction();
  try {
    const menuItem = await category_item.findByPk(
      id,
      {
        attributes: [
          "id",
          "name",
          "description",
          "price",
          "is_available",
          [db.Sequelize.col("category.name"), "category_name"],
          [db.Sequelize.literal("COUNT(likes.id)"), "likeCount"],
        ],
        include: [
          {
            model: category,
            attributes: [],
            as: "category",
          },
          {
            model: like,
            attributes: [],
            as: "likes",
          },
        ],
        group: ["id", "likes.item_id"],
      },
      { transaction: t }
    );

    const asset = await assets.findOne(
      {
        where: { item_id: id },
        attributes: ["id", "url"],
        order: [["created_at", "DESC"]],
      },
      { transaction: t }
    );

    await t.commit();

    return { menuItem, asset };
  } catch (error) {
    await t.rollback();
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
      include: [
        {
          model: assets,
          as: "assets",
          limit: 1,
          order: [["created_at", "DESC"]],
        },
      ],
    });
    return menuItems;
  } catch (error) {
    throw error;
  }
};

exports.createAssets = async (itemId, url) => {
  try {
    const images = await assets.create({ item_id: itemId, url: url });
    return images;
  } catch (error) {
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
          order: [["created_at", "DESC"]],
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

exports.getAllCategoryItems = async () => {
  try {
    const result = await category_item.findAll({
      attributes: [
        "id",
        [db.Sequelize.col("category.name"), "category_name"],
        "name",
        "description",
        "price",
        "is_available",
      ],
      include: [
        {
          model: category,
          key: "category_id",
          attributes: [],
          required: true,
        },
        {
          model: type,
          as:"types"
        },
      ],
      order: [["id", "ASC"]],
    });

    return result;
  } catch (error) {
    throw error;
  }
};

