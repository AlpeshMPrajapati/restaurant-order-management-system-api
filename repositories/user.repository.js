const db = require("../models/index");
const { user } = db;

exports.getUserById = async (id) => {
  try {
    const res = await user.findByPk(id);

    return res;
  } catch (error) {
    throw error;
  }
};

exports.getUserByEmail = async (email) => {
  try {
    const res = await user.findOne({ where: { email: email } });

    return res;
  } catch (error) {
    throw error;
  }
};

exports.createUser = async (details) => {
  try {
    const res = await user.create(details);

    return res;
  } catch (error) {
    throw error;
  }
};
