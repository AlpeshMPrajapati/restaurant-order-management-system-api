const db = require("../models/index");
const { fn, col } = require("sequelize");
const { order, order_item, category_item } = db;

exports.getOrderCountByMonth = async () => {
  try {
    const results = await order.findAll({
      attributes: [
        [fn("DATE_FORMAT", col("created_at"), "%Y-%m"), "month"],
        [fn("COUNT", col("id")), "order_count"],
      ],
      group: [fn("DATE_FORMAT", col("created_at"), "%Y-%m")],
      order: [[fn("DATE_FORMAT", col("created_at"), "%Y-%m"), "ASC"]],
    });

    const formattedResults = results.map((result) => ({
      month: result.dataValues.month,
      order_count: result.dataValues.order_count,
    }));

    return formattedResults;
  } catch (error) {
    console.error("Error fetching month-wise order count:", error);
    throw error;
  }
};

exports.getTrendingItem = async () => {
  try {
    const topItems = await order_item.findAll({
      attributes: [
        "item_id",
        [
          db.Sequelize.fn("SUM", db.Sequelize.col("quantity")),
          "total_quantity",
        ],
      ],
      group: ["item_id"],
      order: [[db.Sequelize.literal("total_quantity"), "DESC"]],
      include: [
        {
          model: category_item,
          attributes: ["name", "price"],
          required: true,
        },
      ],
      limit: 5,
    });

    const items = topItems.map((item) => ({
      item_id: item.dataValues.item_id,
      name: item.dataValues.category_item.name,
      price: item.dataValues.category_item.price,
      total_quantity: item.dataValues.total_quantity,
    }));

    return items;
  } catch (error) {
    throw error;
  }
};

// monthly revenue for the chart
exports.getMonthlyRevenue = async () => {
  try {
    // in order table we have total of each order paid by user we can calculate revenue from there
    const monthlyRevenue = await order.findAll({
      attributes: [
        [
          db.Sequelize.fn(
            "date_format",
            db.Sequelize.col("created_at"),
            "%Y-%m"
          ),
          "month",
        ],
        [
          db.Sequelize.fn("sum", db.Sequelize.col("total")),
          "total_amount",
        ],
      ],
      group: ["month"],
      order: [[db.Sequelize.literal("month"), "ASC"]],
    });
    return monthlyRevenue;
  } catch (error) {
    throw error;
  }
};
