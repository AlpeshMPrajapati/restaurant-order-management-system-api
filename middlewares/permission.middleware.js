const db = require("../models/index");
const { permission, role } = db;

exports.checkPermission = (requiredPermissions) => {
  return async (req, res, next) => {
    try {
      const userRole = await role.findByPk(req.user.role_id, {
        include: [{ model: permission, as: "permissions" }],
      });

      if (!userRole) {
        return res.status(403).json({
          success: false,
          message: "Access denied",
        });
      }

      const userPermissions = userRole.permissions.map((perm) => perm.name);

      const hasPermission = requiredPermissions.every((perm) =>
        userPermissions.includes(perm)
      );

      if (!hasPermission) {
        return res.status(403).json({
          success: false,
          message: "You do not have permission to perform this action",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
};
