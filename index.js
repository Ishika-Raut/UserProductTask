const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const connectDB = require("./src/config/db.config");
const userRouter = require("./src/routes/user.routes.js");
const cookieParser = require("cookie-parser");
const productRouter = require("./src/routes/product.routes.js");

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.use(cookieParser());
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);

connectDB();

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
