const express = require("express")
const { getTypesByCategoryId } = require("../controllers/types.controller")
const router = express.Router()

router.route("/").get(getTypesByCategoryId)

module.exports = router
