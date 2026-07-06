const { z } = require("zod");

const idSchema = z.string().min(1);

function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query,
      file: req.file
    });

    if (!result.success) {
      const error = new Error(result.error.issues.map((issue) => issue.message).join(", "));
      error.statusCode = 400;
      return next(error);
    }

    req.validated = result.data;
    return next();
  };
}

module.exports = { z, validate, idSchema };
