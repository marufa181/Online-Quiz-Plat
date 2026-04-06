const bcrypt = require('bcryptjs');
const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { signToken } = require('../utils/jwt');
const sendSuccess = require('../utils/response');

function publicUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt
  };
}

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role = 'student' } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'Email is already registered');
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashedPassword, role });
  const token = signToken({ id: user._id, role: user.role });

  return sendSuccess(res, { user: publicUser(user), token }, 'User registered successfully', 201);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new ApiError(401, 'Invalid email or password');
  }

  const token = signToken({ id: user._id, role: user.role });
  return sendSuccess(res, { user: publicUser(user), token }, 'Login successful');
});

const me = asyncHandler(async (req, res) => {
  return sendSuccess(res, { user: publicUser(req.user) });
});

module.exports = {
  register,
  login,
  me
};
