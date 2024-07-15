const { ApiResponse } = require("../helpers/ApiResponse.helper");
const { asyncHandler } = require("../helpers/asyncHandler.helper");
const { getTypesByCategoryId, getTypes } = require("../repositories/types.repository");

exports.getTypesByCategoryId = asyncHandler(async (req, res) => {
  const id = req.query.itemId;
  const data = await getTypesByCategoryId(id);
  // console.log(data);
  return res.json(new ApiResponse(200, data, "Types By Category"));
});

exports.getTypes = asyncHandler(async (req, res) => {
  const data = await getTypes();
  // console.log(data);
  return res.json(new ApiResponse(200, data, "Types By Category"));
});
