const allowedOrigins = require('./allowedOrigins');

const corsOptions = {
  origin: (origin, callback) => {
    if (allowedOrigins.indexOf(origin) !== -1 || !origin) {
      callback(null, true); // allow the request
    } else {
      callback(new Error("Not allowed by CORS")); // reject the request
    }
  },
  optionsSuccessStatus: 200,
};

module.exports = corsOptions;