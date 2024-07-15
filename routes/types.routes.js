const express = require("express")
const { getTypesByCategoryId, getTypes } = require("../controllers/types.controller")
const router = express.Router()

router.route("/").get(getTypesByCategoryId)
router.route("/all").get(getTypes)

module.exports = router
