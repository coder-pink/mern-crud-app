import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  deleteProduct,
  createProduct,
  updateProduct
} from '../redux/productSlice';
import ProductCard from '../components/ProductCard';
import ProductForm from '../components/ProductForm';

export default function ProductList() {
  const dispatch = useDispatch();
  const { products, status, error } = useSelector(state => state.product);
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAdd = (data) => {
    dispatch(createProduct(data));
  };

  const handleUpdate = (data) => {
    dispatch(updateProduct({ id: editProduct._id, data }));
    setEditProduct(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const productList = Array.isArray(products) ? products : [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800">Product Manager</h1>
        <p className="text-gray-500 mt-2">Manage your product inventory efficiently</p>
      </header>

      

      <section className="bg-white p-6 rounded shadow-md mb-10">
        <ProductForm
          onSubmit={editProduct ? handleUpdate : handleAdd}
          initialData={editProduct}
          onCancel={() => setEditProduct(null)}
        />
      </section>

      {status === 'loading' && (
        <p className="text-center text-gray-600 mt-8">Loading products...</p>
      )}

      {error && (
        <p className="text-center text-red-500 mt-8">Error: {error}</p>
      )}

      {!productList.length && status !== 'loading' && (
        <p className="text-center text-gray-500 mt-8">No products found.</p>
      )}

      {productList.length > 0 && (
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {productList.map(product => (
            <ProductCard
              key={product._id}
              product={product}
              onDelete={handleDelete}
              onEdit={() => setEditProduct(product)}
            />
          ))}
        </section>
      )}
    </div>
  );
}
