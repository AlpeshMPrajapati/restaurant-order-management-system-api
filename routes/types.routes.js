const express = require("express")
const { getTypesByCategoryId, getTypes, createType, getTypeById, updateType } = require("../controllers/types.controller")
const router = express.Router()

router.route("/").get(getTypesByCategoryId).post(createType)
router.route("/all").get(getTypes)
router.route("/:id").get(getTypeById).put(updateType)

module.exports = router
