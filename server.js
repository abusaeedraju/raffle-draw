const express = require("express");
const cors = require("cors");
const morgan = require('morgan')
const { error } = require("console");
const routes = require('./router')

const app = express();

app.use([cors(), express.json(),morgan()]);

app.use(routes)
//create health route
app.get("/health", (req, res) => {
  res.status(200).json("Health is ok.");
});

//create 404 error handler
app.use((req, res, next) => {
  const error = new Error("404 Not Found");
  error.status = 400;
  next(error);
});

//create global error handler
app.use((error, req, res, next) => {
  console.log(error);
  
  if (error.status) {
    return res.status(error.status).json({ message: error.message });
  }
  res.status(500).json({ message: "Internal server error" });
});
//crete server
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log("App is listening on port", port);
});