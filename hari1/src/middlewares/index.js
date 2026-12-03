


const checkLengthValidation = (req, res, next) => {
    const nameInput = req.body?.name

    if (typeof nameInput !== "string" || nameInput.trim().length <= 1) {
        const error = new Error("Name user must more than 2 length")
        error.statusCode = 400
        return next(error)
    }

    next()
}

const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode ?? err.status ?? 500
    const error = {
        message: err.message || "Internal Server Error",
        statusCode
    };

    res.status(statusCode).json(error)
}


module.exports = {
    checkLengthValidation,
    errorHandler
}