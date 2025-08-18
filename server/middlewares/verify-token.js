const jwt = require("jsonwebtoken")
const db = require("../models")

const verifyToken = async (req, res, next) => {
    if (req.headers.authorization?.startsWith("Bearer")) {
        const token = req.headers.authorization.split(" ")[1]
        jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "Token không hợp lệ" })
            }
            req.user = decoded
            next()
        })
    } else {
        return res.status(401).json({ message: "Bạn chưa đăng nhập" })
    }
}

module.exports = {
    verifyToken
}