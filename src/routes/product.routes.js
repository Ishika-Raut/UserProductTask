const Router = require("Router");
const {
  createProduct,
  getById,
  deleteById,
} = require("../controller/product.controller");
const isAuth = require("../middlewares/isAuth");

const productRouter = Router();
productRouter.post("/add-product", isAuth, createProduct);
productRouter.get("/get-by-id/:id", isAuth, getById);
productRouter.get("/delete-by-id/:id", isAuth, deleteById);

module.exports = productRouter;
