const asyncHandler = require('express-async-handler')
const db = require('../models')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const hashPassword = (password) => bcrypt.hashSync(password, bcrypt.genSaltSync(10))

module.exports = {

    loginWithGoogle: asyncHandler(async (req, res) => {
        const { email, fullname, avatar, emailVerified } = req.body
        let uid
        const alreadyUser = await db.User.findOne({ where: { email } })

        if (!alreadyUser) {
            const newUser = await db.User.create({
                email,
                fullname,
                avatar,
                emailVerified
            });
            if (!newUser) throw new Error("Tạo tài khoản thất bại")
            uid = newUser.id
            const token = jwt.sign({ uid }, process.env.JWT_SECRET, { expiresIn: '30d' })

            return res.json({
                success: !!token,
                accessToken: token
            })
        } else {
            uid = alreadyUser.id
            const token = jwt.sign({ uid }, process.env.JWT_SECRET, { expiresIn: '30d' })

            return res.json({
                success: !!token,
                accessToken: token
            })
        }
    })

}