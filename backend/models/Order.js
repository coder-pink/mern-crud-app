import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: String, // From MySQL Users table
      required: true,
    },
    productIds: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    }],
    totalAmount: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
