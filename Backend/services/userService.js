const User = require('../models/User');
const HttpError = require('../utils/HttpError');

const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new HttpError(404, 'User not found');
  return user.toSafeObject();
};

const updateProfile = async (userId, { name, phone, address }) => {
  const updates = {};
  if (name !== undefined)    updates.name = name;
  if (phone !== undefined)   updates.phone = phone;
  if (address !== undefined) updates.address = address;

  const user = await User.findByIdAndUpdate(userId, updates, { new: true, runValidators: true });
  if (!user) throw new HttpError(404, 'User not found');
  return user.toSafeObject();
};

const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await User.findById(userId);
  if (!user) throw new HttpError(404, 'User not found');
  if (!(await user.comparePassword(currentPassword))) {
    throw new HttpError(401, 'Current password is incorrect');
  }
  user.password = newPassword;
  await user.save();
};

const getAllUsers = async () =>
  User.find().select('-password -refreshTokens').sort({ createdAt: -1 });

const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) throw new HttpError(404, 'User not found');
};

module.exports = { getProfile, updateProfile, changePassword, getAllUsers, deleteUser };
