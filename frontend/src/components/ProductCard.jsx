
export default function ProductCard({ product, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-5 transition hover:shadow-lg">
      {/* Header with title and action buttons */}
      <div className="flex items-start justify-between mb-3">
        <h2 className="text-xl font-semibold text-gray-800">{product.name}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
            title="Edit product"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(product._id)}
            className="text-red-600 hover:text-red-800 text-sm font-medium"
            title="Delete product"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Product info */}
      <p className="text-gray-700 mb-1 text-base">
        <span className="font-medium">Price:</span> ₹{product.price}
      </p>
      <p className="text-gray-600 text-sm">{product.description}</p>
    </div>
  );
}
