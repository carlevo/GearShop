const User = require('../models/User');
const HttpError = require('../utils/HttpError');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
} = require('../utils/jwt');

const register = async ({ name, email, password }) => {
  if (await User.findOne({ email })) {
    throw new HttpError(409, 'Email already registered');
  }
  const user = await User.create({ name, email, password });
  const tokens = await issueTokens(user);
  return { user: user.toSafeObject(), ...tokens };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    throw new HttpError(401, 'Invalid credentials');
  }
  const tokens = await issueTokens(user);
  return { user: user.toSafeObject(), ...tokens };
};

const refresh = async (token) => {
  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    throw new HttpError(401, 'Invalid refresh token');
  }

  const user = await User.findById(payload.id);
  if (!user) throw new HttpError(401, 'User not found');

  const stored = user.refreshTokens.find((t) => t.token === token);
  if (!stored) throw new HttpError(401, 'Refresh token revoked');

  // Rotate: remove consumed token, issue fresh pair
  user.refreshTokens = user.refreshTokens.filter((t) => t.token !== token);
  const tokens = await issueTokens(user);
  return tokens;
};

const logout = async (userId, token) => {
  await User.findByIdAndUpdate(userId, {
    $pull: { refreshTokens: { token } },
  });
};

// ----- internal -----

const issueTokens = async (user) => {
  const payload      = { id: user._id, role: user.role };
  const accessToken  = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);
  const expiresAt    = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  user.refreshTokens.push({ token: refreshToken, expiresAt });
  if (user.refreshTokens.length > 5) {
    user.refreshTokens = user.refreshTokens.slice(-5);
  }
  await user.save();

  return { accessToken, refreshToken };
};

module.exports = { register, login, refresh, logout };
