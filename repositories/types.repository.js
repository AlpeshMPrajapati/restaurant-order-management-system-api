const db = require("../models/index");
const { type, category_item } = db;

exports.getTypesByCategoryId = async (id) => {
  try {
    const res = await category_item.findOne({
      include: [
        {
          model: type,
          as: "types",
        },
      ],
      where: { id: id },
    });
    const types = res.dataValues.types.map((type) => ({
      id: type.id,
      type: type.type,
    }));
    const data = { item_id: res.dataValues.id, types: types };

    return data;
  } catch (error) {
    throw error;
  }
};
