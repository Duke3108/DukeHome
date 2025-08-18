const asyncHandler = require('express-async-handler')
const db = require('../models')

module.exports = {
    getUser: asyncHandler(async (req, res) => {
        const { uid } = req.user
        const user = await db.User.findByPk(uid, {
            attributes: {
                exclude: ['password', 'resetPwdExpires', 'updatedAt', 'resetPwdToken']
            },
            include: [{
                model: db.Pricing,
                as: 'pricing',
                attributes: {
                    exclude: ['createdAt', 'updatedAt']
                }
            }]
        })
        if (!user) {
            throw new Error("Không tìm thấy người dùng")
        }
        res.json({
            success: true,
            user
        })
    })
}