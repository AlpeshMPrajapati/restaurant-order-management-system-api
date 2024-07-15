const db = require("../models/index");
const { order, order_item, table, category_item, type, assets } = db;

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
      include: [
        {
          model: order_item,
          attributes: [
            "id",
            "order_id",
            "item_id",
            "type_id",
            "quantity",
            "price",
          ],
          include: [
            {
              model: category_item,
            },
            {
              model: type,
            },
          ],
        },
        {
          model: table,
        },
      ],
    });

    return res;
  } catch (error) {
    console.error("Error fetching order:", error);
    throw error;
  }
};

exports.updateOrder = async (id, updateDetails, newOrderItems) => {
  const t = await db.sequelize.transaction();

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
      const newOrderItemsId = newOrderItems.map((item) => Number(item.id));

      // Delete order items that are not in the newOrderItems array
      for (const item of existingOrderItems) {
        if (!newOrderItemsId.includes(item.id)) {
          await order_item.destroy({
            where: { id: item.id },
            transaction: t,
          });
        }
      }

      // Insert or update order items
      for (const item of newOrderItems) {
        if (existingOrderItemsId.includes(Number(item.id))) {
          await order_item.update(item, {
            where: { id: item.id },
            transaction: t,
          });
        } else {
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
      attributes: [
        "id",
        "status",
        "total",
        "table_id",
        "user_id",
        "start_time",
        "complete_time",
        "created_at",
      ],
      include: [
        {
          model: order_item,
          attributes: [
            "id",
            "order_id",
            "item_id",
            "type_id",
            "quantity",
            "price",
          ],
        },
      ],
      order: [["created_at", "DESC"]],
    });

    return orders;
  } catch (error) {
    throw error;
  }
};

exports.getOrdersByUser = async (userId) => {
  try {
    const orders = await order.findAll({
      include: [
        {
          model: order_item,
          attributes: [
            "id",
            "order_id",
            "item_id",
            "type_id",
            "quantity",
            "price",
          ],
        },
      ],
      where: { user_id: userId },
      order: [["created_at", "DESC"]],
    });
    console.log(orders);
    return orders;
  } catch (error) {
    throw error;
  }
};
