const db = require("../models/index");
const { notification } = db;

exports.createNotification = async (notificationDetails) => {
  try {
    return await notification.create(notificationDetails);
  } catch (error) {
    throw error;
  }
};
