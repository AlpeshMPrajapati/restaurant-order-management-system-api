const db = require("../models/index");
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

exports.updateOrder = async (id, updateDetails) => {
  const t = await db.sequelize.transaction();
  try {
    const updatedOrder = await order.update(updateDetails, {
      where: { id },
      transaction: t,
    });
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
