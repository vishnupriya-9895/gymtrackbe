// establish authorization and authentication (token)
// Checks whether user is logged in

const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  try {
    let authHeader = req.headers.authorization;

    if (authHeader) {
      let token = authHeader.split(" ")[1];

      if (token) {
        let decodeData = jwt.verify(token, process.env.jwtSecretKey);

        if (decodeData) {
          req.userId = decodeData.userId;
          req.userType = decodeData.userType;
          req.email = decodeData.email;
          next();
        } else {
          res.status(401).json({ message: "invalid token, please login" });
        }
      } else {
        res.status(401).json({ message: "token is required, please login" });
      }
    } else {
      res.status(401).json({ message: "authorization header missing" });
    }
  } catch (error) {
    console.log(error);
    res
      .status(401)
      .json({ message: "something went wrong while validating token, please login again" });
  }
};

module.exports = jwtMiddleware;
