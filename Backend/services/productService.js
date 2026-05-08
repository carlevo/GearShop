const Product = require('../models/Product');
const HttpError = require('../utils/HttpError');

const getProducts = async ({ page = 1, limit = 12, category, search, sort = 'createdAt' } = {}) => {
  const filter = {};
  if (category) filter.category = category;
  if (search)   filter.$text = { $search: search };

  const skip = (Number(page) - 1) * Number(limit);
  const [products, total] = await Promise.all([
    Product.find(filter).sort({ [sort]: -1 }).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter),
  ]);

  return {
    products,
    total,
    page:  Number(page),
    pages: Math.ceil(total / Number(limit)),
  };
};

const getProduct = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw new HttpError(404, 'Product not found');
  return product;
};

const createProduct = async (data) => Product.create(data);

const updateProduct = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!product) throw new HttpError(404, 'Product not found');
  return product;
};

const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (!product) throw new HttpError(404, 'Product not found');
};

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct };
