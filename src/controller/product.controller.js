const productModel = require("../model/product.model");

const createProduct = async (req, res) => {
  try {
    const { productName, productDescription, price } = req.body;
    let product = await productModel.findOne({ productName });
    if (product)
      return res.status(400), json({ message: "Product already added!" });

    product = await productModel.create({
      productName,
      productDescription,
      price,
    });

    return res.status(201).json(product);
  } catch (error) {
    return res.status(500).json({ message: "Product create error" });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productModel.findById(id);
    if (!product)
      return res.status(400), json({ message: "Product does not exist!" });

    return res.status(200).json(product);
  } catch (error) {
    return res.status(500).json(error);
  }
};

const deleteById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({ message: "Product does not exist!" });
    }

    return res.status(200).json({ message: "Product deleted!" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { createProduct, getById, deleteById };
