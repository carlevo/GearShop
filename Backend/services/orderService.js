const Order   = require('../models/Order');
const Product = require('../models/Product');
const HttpError = require('../utils/HttpError');

const createOrder = async (userId, { items, shippingAddress, paymentMethod }) => {
  const ids      = items.map((i) => i.product);
  const products = await Product.find({ _id: { $in: ids } });
  const byId     = Object.fromEntries(products.map((p) => [p._id.toString(), p]));

  let total = 0;
  const orderItems = [];

  for (const item of items) {
    const product = byId[item.product.toString()];
    if (!product) throw new HttpError(404, `Product ${item.product} not found`);
    if (product.stock < item.quantity) {
      throw new HttpError(409, `Insufficient stock for "${product.name}"`);
    }

    orderItems.push({
      product:  product._id,
      name:     product.name,
      price:    product.price,
      quantity: item.quantity,
      image:    product.images[0] || '',
    });

    total         += product.price * item.quantity;
    product.stock -= item.quantity;
    await product.save();
  }

  const order = await Order.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    total: Math.round(total * 100) / 100,
    paymentMethod: paymentMethod || 'card',
    paymentStatus: 'paid',
  });

  return order;
};

const getUserOrders = async (userId) =>
  Order.find({ user: userId })
    .sort({ createdAt: -1 })
    .populate('items.product', 'name images');

const getAllOrders = async () =>
  Order.find()
    .sort({ createdAt: -1 })
    .populate('user', 'name email')
    .populate('items.product', 'name');

const getOrder = async (orderId, userId, userRole) => {
  const order = await Order.findById(orderId).populate('items.product', 'name images price');
  if (!order) throw new HttpError(404, 'Order not found');
  if (userRole !== 'admin' && order.user.toString() !== userId.toString()) {
    throw new HttpError(403, 'Forbidden');
  }
  return order;
};

const updateOrderStatus = async (orderId, status) => {
  const order = await Order.findByIdAndUpdate(orderId, { status }, { new: true });
  if (!order) throw new HttpError(404, 'Order not found');
  return order;
};

module.exports = { createOrder, getUserOrders, getAllOrders, getOrder, updateOrderStatus };
