'use strict';

const express = require('express');
const router = express.Router();
const handler = require('./handler/refresh-token');

router.get('/', handler.getAllRefreshTokens);
router.post('/refresh', handler.refreshAccessToken);
router.delete('/:id', handler.revokeRefreshToken);

module.exports = router;
