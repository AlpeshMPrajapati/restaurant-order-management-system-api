const { ApiResponse } = require("../helpers/ApiResponse.helper");
const { asyncHandler } = require("../helpers/asyncHandler.helper");
const { getOrderCountByMonth, getTrendingItem, getMonthlyRevenue } = require("../repositories/dashboard.repository");

// admin route
exports.getOrderCountByMonth = asyncHandler(async(req,res)=>{
  const data = await getOrderCountByMonth();
  // console.log(data);
  return res.json(new ApiResponse(200, data, "Order Count By Month"));
})

exports.getTrendingItem = asyncHandler(async(req,res)=>{
  const data = await getTrendingItem();
  // console.log(data);
  return res.json(new ApiResponse(200, data, "Trending Item"));
})

exports.getMonthlyRevenue = asyncHandler(async(req,res)=>{
  const data = await getMonthlyRevenue();
  // console.log(data);
  return res.json(new ApiResponse(200, data, "Trending Item"));
})