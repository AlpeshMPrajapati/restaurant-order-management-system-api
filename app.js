const express = require("express");
const app = express();
require("dotenv").config();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const router = require("./routes/index.routes");
const { cloudinaryConnect } = require("./config/cloudinary");
const PORT = process.env.PORT || 8000;
const { Server } = require("socket.io");
const db = require("./models");

const server = app.listen(PORT, () => {
  console.log("=================================");
  console.log(`🚀 App listening on the port ${PORT}`);
  console.log("=================================");
});

// socket configuration
const io = new Server(server);

io.on("connection", (socket) => {
  let req = socket.handshake;
  let url = req.headers.referer;
  let time = new Date(req.time).toLocaleString();
  let fullURL = `${time} : SOCKET :  ${url} \n`;

  socket.on("check_permission", async (orderId) => {
    const order = await db.order.findByPk(orderId);

    if (!order) {
      socket.emit("permission", {
        allowed: false,
        message: "Order not found",
      });
      return;
    }

    const startTime = new Date(order.start_time);
    const currentTime = new Date();
    const diffInMinutes = (currentTime - startTime) / (1000 * 60);
    console.log(diffInMinutes);
    if (diffInMinutes <= 5) {
      socket.emit("permission", { allowed: true });
    } else {
      socket.emit("permission", {
        allowed: false,
        message: "Edit window has passed",
      });
    }
  });

  socket.on("send_notification_to_restaurant", async (id) => {
    console.log("Alpesh : ", id);
    const order = await db.order.findByPk(id);

    const update = async () => {
      await db.table.update(
        { is_available: true },
        { where: { id: order.dataValues.table_id } }
      );
    };

    setTimeout(() => {
      update();
      socket.emit("fetchTables");
    }, 1800000);

    const users = await db.user.findAll({ where: { role_id: [2, 3] } });

    users.forEach((user) => {
      socket.emit(`notification-${user.dataValues.role_id}`, {
        user: user.dataValues.role_id,
        message: `New order #${order.id} has been placed`,
      });
    });
  });

  socket.emit("message", "hello connected");

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use("/", router);

cloudinaryConnect();
