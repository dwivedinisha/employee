const errorHandler = (
  err,
  req,
  res,
  next
) => {
  console.log(err);

  let statusCode =
    res.statusCode === 200
      ? 500
      : res.statusCode;

  let message = err.message;

  // MongoDB Duplicate Email Error
  if (err.code === 11000) {
    statusCode = 400;

    message =
      "Duplicate email already exists";
  }

  // Mongoose Validation Error
  if (err.name === "ValidationError") {
    statusCode = 400;

    message = Object.values(
      err.errors
    )
      .map((val) => val.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};

module.exports = {
  errorHandler
};