import Order from '../models/Order.js';

// Create Order
export const createOrder = async (req, res) => {
  const { userId, productIds, totalAmount } = req.body;

  if (!userId || !Array.isArray(productIds) || productIds.length === 0 || !totalAmount) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  try {
    const order = new Order({ userId, productIds, totalAmount });
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create order' });
  }
};

// Get Order by ID
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('productIds');

    if (!order) return res.status(404).json({ message: 'Order not found' });

    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch order' });
  }
};

// Update Order
export const updateOrder = async (req, res) => {
  const { userId, productIds, totalAmount } = req.body;

  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (userId) order.userId = userId;
    if (productIds) order.productIds = productIds;
    if (totalAmount !== undefined) order.totalAmount = totalAmount;

    const updated = await order.save();
    res.json(updated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update order' });
  }
};

// Delete Order
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ message: 'Order not found' });

    await order.remove();
    res.json({ message: 'Order deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete order' });
  }
};
