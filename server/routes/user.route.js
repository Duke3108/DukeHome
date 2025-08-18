const router = require('express').Router()
const userController = require('../controllers/user.controller')
const { verifyToken } = require('../middlewares/verify-token')

router.get('/current', verifyToken, userController.getUser)

module.exports = router
