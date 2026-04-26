'use strict';

const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const handler = require('./handler/users');

const registerValidator = [
  body('name').notEmpty().withMessage('Name is required').trim(),
  body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email format').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['admin', 'student']).withMessage('Role must be admin or student'),
  body('profession').optional().trim(),
  body('avatar').optional().trim(),
];

const loginValidator = [
  body('email').notEmpty().withMessage('Email is required').isEmail().withMessage('Invalid email format').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
];

const updateValidator = [
  body('name').optional().notEmpty().withMessage('Name cannot be empty').trim(),
  body('email').optional().isEmail().withMessage('Invalid email format').normalizeEmail(),
  body('password').optional().isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('role').optional().isIn(['admin', 'student']).withMessage('Role must be admin or student'),
  body('profession').optional().trim(),
  body('avatar').optional().trim(),
];

router.get('/', handler.getAllUsers);
router.get('/:id', handler.getUserById);
router.post('/register', registerValidator, handler.registerUser);
router.post('/login', loginValidator, handler.loginUser);
router.post('/logout', handler.logoutUser);
router.put('/:id', updateValidator, handler.updateUser);
router.delete('/:id', handler.deleteUser);

module.exports = router;
