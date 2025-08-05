import Product from '../models/Product.js';

// GET all products
export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// CREATE new product
export const createProduct = async (req, res) => {
  const { name, price, description } = req.body;
  const product = new Product({ name, price, description });
  const created = await product.save();
  res.status(201).json(created);
};

// UPDATE product
export const updateProduct = async (req, res) => {
  const { name, price, description } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name;
    product.price = price;
    product.description = description;
    const updated = await product.save();
    res.json(updated);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
};

// DELETE product
// export const deleteProduct = async (req, res) => {
//   const product = await Product.findById(req.params.id);
//   if (product) {
//     await product.remove();
//     res.json({ message: 'Product removed' });
//   } else {
//     res.status(404).json({ message: 'Product not found' });
//   }
// };


export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};