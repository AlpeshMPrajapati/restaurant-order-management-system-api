const { asyncHandler } = require("../helpers/asyncHandler.helper");
const { ApiError } = require("../helpers/ApiErrror.helper");
const { ApiResponse } = require("../helpers/ApiResponse.helper");
const { getUserByEmail } = require("../repositories/user.repository");
const { uploadImageToCloudinary } = require("../services/cloudinary.service");

exports.registerUser = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, phoneNo, address } = req.body;

  const existedUser = await getUserByEmail(email);

  if (existedUser) {
    throw new ApiError(409, "User with email already exists");
  }

  const avatarLocalPath = req.file?.path;
  //const coverImageLocalPath = req.files?.coverImage[0]?.path;

  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar file is required");
  }

  const avatar = await uploadImageToCloudinary(avatarLocalPath);

  if (!avatar) {
    throw new ApiError(400, "Avatar file is required");
  }

  return res
    .status(201)
    .json(new ApiResponse(200,req.body, "User registered Successfully"));
});
