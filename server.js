const express = require("express");
const cors = require("cors");
const path = require("path");
const passport = require("passport");
require("dotenv").config();
process.env.TZ = 'Asia/Manila';
const { logger } = require("./config/logger");

const PORT = 5000;

const app = express();

require("./config/passport")(passport);

app.use(passport.initialize());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const corsOptions = {
  origin: [process.env.CLIENT_URL, "http://google.com", "https://google.com"],
  credentials: true
};
app.use(cors(corsOptions));

//app.use(express.static('/var/www/garshs.com/client/dist'));
app.use(express.static('/var/www/garshs.com/client/public'));

app.use("/api/v1", require("./routes"));

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});


//process.on('uncaughtException', (err, origin) => {
//  logger.error(`Caught exception: ${err}\n` + `Exception origin: ${origin}`);
//});

//process.on('unhandledRejection', (reason, promise) => {
//  logger.error(`Unhandled Rejection at: ${promise}\n` + `Reason: ${reason}`);
//});
