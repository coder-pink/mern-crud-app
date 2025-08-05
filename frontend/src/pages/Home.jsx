import { Link } from 'react-router-dom';
import ExchangeRateCard from '../components/ExchangeRateCard';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-6 py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold text-gray-800 mb-6 leading-tight">
            Simplify Your <span className="text-blue-600">Product Management</span>
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Easily create, update, and manage your products — all in one place. Intuitive, fast, and built for productivity.
          </p>
          <Link
            to="/products"
            className="inline-block px-8 py-3 bg-blue-600 text-white text-lg rounded-lg shadow-md hover:bg-blue-700 transition duration-200"
          >
            Go to Product List
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Use Product Manager?
          </h2>
          <div className="grid gap-10 md:grid-cols-3 text-center">
            <div className="p-6 border rounded-lg hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">🔧 Easy CRUD</h3>
              <p className="text-gray-600">Quickly create, edit, and delete products with a seamless interface.</p>
            </div>
            <div className="p-6 border rounded-lg hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">🎨 Clean UI</h3>
              <p className="text-gray-600">Modern, responsive design with Tailwind CSS for an optimal experience.</p>
            </div>
            <div className="p-6 border rounded-lg hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">⚡ Fast Backend</h3>
              <p className="text-gray-600">Powered by Node.js, Express, and MongoDB for robust performance.</p>
            </div>
          </div>
        </div>
      </section>


       {/* Exchange Rate Section */}
      <section className="pb-16 px-8">
        <h2 className="text-3xl px-2 font-bold text-center text-gray-800 mb-8">
          Currency Exchange Rate
        </h2>
        <ExchangeRateCard />
        
      </section>

    
    </div>
  );
}
