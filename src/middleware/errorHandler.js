/**
 * Global error handling middleware for Express
 * @param {Error} err - Error object
 * @param {Request} req - Express request object
 * @param {Response} res - Express response object
 * @param {NextFunction} next - Express next function
 */
export const errorHandler = (err, req, res, next) => {
    // Log the error
    console.error("Error occurred:", {
        message: err.message,
        stack: err.stack,
        url: req.originalUrl,
        method: req.method,
        timestamp: new Date().toISOString(),
    });

    // Determine status code
    const statusCode = err.statusCode || 500;
    const isProduction = process.env.NODE_ENV === "production";

    // Send response
    res.status(statusCode).json({
        error: true,
        message: isProduction ? "Something went wrong!" : err.message,
        ...(isProduction ? {} : { stack: err.stack }),
    });
};

/**
 * 404 Not Found handler
 */
export const notFoundHandler = (req, res) => {
    res.status(404).json({
        error: true,
        message: `Route not found: ${req.method} ${req.originalUrl}`,
    });
};
