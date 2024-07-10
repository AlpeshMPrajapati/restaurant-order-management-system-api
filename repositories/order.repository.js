const db = require("../models/index");
const { Op, fn, col } = require('sequelize');
const { order, order_item } = db;

exports.createOrder = async (orderDetails, orderItems) => {
  const t = await db.sequelize.transaction();
  try {
    const newOrder = await order.create(orderDetails, { transaction: t });
    const orderItemsWithOrderId = orderItems.map((item) => ({
      ...item,
      order_id: newOrder.id,
    }));
    await order_item.bulkCreate(orderItemsWithOrderId, { transaction: t });
    await t.commit();
    return newOrder;
  } catch (error) {
    await t.rollback();
    throw error;
  }
};

exports.getOrderById = async (id) => {
  try {
    const res = await order.findByPk(id, {
      include: [order_item],
    });

    return res;
  } catch (error) {
    throw error;
  }
};

exports.updateOrder = async (id, updateDetails, newOrderItems) => {
  const t = await db.sequelize.transaction();
  console.log(id);
  try {
    const updatedOrder = await order.update(updateDetails, {
      where: { id },
      transaction: t,
    });

    if (!updatedOrder[0]) {
      await t.rollback();
      throw new Error("Order Not found");
    }

    if (newOrderItems && newOrderItems.length > 0) {
      const existingOrderItems = await order_item.findAll({
        where: { order_id: id },
        transaction: t,
      });

      const existingOrderItemsId = existingOrderItems.map((item) => item.id);

      for (const item of newOrderItems) {
        // update order Item
        if (existingOrderItemsId.includes(item.item_id)) {
          await order_item.update(item, {
            where: { id: item.item_id },
            transaction: t,
          });
        } else {
          // insert new Order item
          item.order_id = id;
          await order_item.create(item, {
            transaction: t,
          });
        }
      }
    }

    await t.commit();
    return updatedOrder;
  } catch (error) {
    await t.rollback();
    throw error;
  }
};

exports.deleteOrder = async (id) => {
  try {
    const deleted = await order.destroy({
      where: { id },
    });
    return deleted;
  } catch (error) {
    throw error;
  }
};

exports.getAllOrders = async () => {
  try {
    const orders = await order.findAll({
      include: [order_item],
    });
    return orders;
  } catch (error) {
    throw error;
  }
};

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
console.log(results)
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
