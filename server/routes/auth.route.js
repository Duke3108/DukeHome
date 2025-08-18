const router = require('express').Router()
const authController = require('../controllers/auth.controller')

router.post('/login/google', authController.loginWithGoogle)

module.exports = router
