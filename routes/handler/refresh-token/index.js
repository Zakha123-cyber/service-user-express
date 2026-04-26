'use strict';

const { RefreshToken, User } = require('../../../models');
const jwt = require('jsonwebtoken');

// POST /refresh-tokens/refresh — generate new access token
const refreshAccessToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({
        status: 'error',
        message: 'Refresh token is required',
      });
    }

    const storedToken = await RefreshToken.findOne({ where: { token: refreshToken } });

    if (!storedToken) {
      return res.status(403).json({
        status: 'error',
        message: 'Refresh token is invalid or has been revoked',
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch {
      await storedToken.destroy();
      return res.status(403).json({
        status: 'error',
        message: 'Refresh token is expired or invalid',
      });
    }

    const user = await User.findByPk(decoded.id);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      });
    }

    const newAccessToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );

    return res.status(200).json({
      status: 'success',
      message: 'Access token refreshed successfully',
      data: { accessToken: newAccessToken },
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// GET /refresh-tokens — get all refresh tokens (admin only)
const getAllRefreshTokens = async (req, res) => {
  try {
    const tokens = await RefreshToken.findAll({
      include: [{ association: 'user', attributes: ['id', 'name', 'email'] }],
      order: [['createdAt', 'DESC']],
    });

    return res.status(200).json({
      status: 'success',
      message: 'Refresh tokens retrieved successfully',
      data: tokens,
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

// DELETE /refresh-tokens/:id — revoke a refresh token
const revokeRefreshToken = async (req, res) => {
  try {
    const { id } = req.params;
    const token = await RefreshToken.findByPk(id);

    if (!token) {
      return res.status(404).json({
        status: 'error',
        message: `Refresh token with id ${id} not found`,
      });
    }

    await token.destroy();

    return res.status(200).json({
      status: 'success',
      message: 'Refresh token revoked successfully',
    });
  } catch (error) {
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      error: error.message,
    });
  }
};

module.exports = {
  refreshAccessToken,
  getAllRefreshTokens,
  revokeRefreshToken,
};
