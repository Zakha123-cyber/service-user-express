'use strict';

const express = require('express');
const router = express.Router();

const usersRouter = require('./users');
const refreshTokensRouter = require('./refreshTokens');

router.use('/users', usersRouter);
router.use('/refresh-tokens', refreshTokensRouter);

module.exports = router;
