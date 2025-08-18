const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode ? res.statusCode : 500;
    const message = err?.message?.replaceAll(`\"`, "")
    res.status(statusCode).json({
        success: false,
        message: message || "Lỗi hệ thống",
    });
};

const notFound = (req, res, next) => {
    const error = new Error(`Không tìm thấy đường dẫn ${req.method} ${req.originalUrl} `);
    res.status(404)
    next(error);
};

module.exports = {
    errorHandler,
    notFound
};
