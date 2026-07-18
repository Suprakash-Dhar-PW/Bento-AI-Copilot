const authService = require('../services/auth.service');
const ApiError = require('../utils/ApiError');

class AuthController {
  async getNonce(req, res, next) {
    try {
      const { walletAddress } = req.body;
      if (!walletAddress) {
        throw new ApiError(400, 'walletAddress is required');
      }

      const messageToSign = authService.generateNonce(walletAddress);
      
      res.status(200).json({
        success: true,
        data: { messageToSign }
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { walletAddress, signature } = req.body;
      
      if (!walletAddress || !signature) {
        throw new ApiError(400, 'walletAddress and signature are required');
      }

      const isValid = authService.verifySignature(walletAddress, signature);
      
      if (!isValid) {
        throw new ApiError(401, 'Invalid signature or nonce expired');
      }

      const tokens = authService.generateTokens(walletAddress);

      res.status(200).json({
        success: true,
        data: tokens
      });
    } catch (error) {
      next(error);
    }
  }

  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.body;
      
      if (!refreshToken) {
        throw new ApiError(400, 'refreshToken is required');
      }

      const newAccessToken = authService.verifyRefreshToken(refreshToken);

      res.status(200).json({
        success: true,
        data: { accessToken: newAccessToken }
      });
    } catch (error) {
      next(new ApiError(401, error.message));
    }
  }

  async logout(req, res, next) {
    try {
      // In a real application, you might invalidate the refresh token in a database here.
      // Since it's stateless JWT for now, we just acknowledge the logout request.
      // The frontend should delete the token from its storage.
      res.status(200).json({
        success: true,
        message: 'Logged out successfully'
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new AuthController();
