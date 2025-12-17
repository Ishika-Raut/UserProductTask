const Router = require("Router");
const { signup, signin } = require("../controller/user.controller");

const userRouter = Router();
userRouter.post("/signup", signup);
userRouter.post("/signin", signin);

module.exports = userRouter;
