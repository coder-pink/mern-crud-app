import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import ProductList from './pages/ProductList';

function App() {
  return (
    <Router>
      {/* Header / Navbar */}
      <header className="bg-white shadow-md py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Product Manager</h1>
          <nav className="space-x-6">
            <Link to="/" className="text-blue-600 hover:underline">Home</Link>
            <Link to="/products" className="text-blue-600 hover:underline">Product List</Link>
          </nav>
        </div>
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<ProductList />} />
        </Routes>
      </main>

      {/* Optional Footer */}
      <footer className="bg-gray-100 text-center py-4 text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Product Manager. All rights reserved.
      </footer>
    </Router>
  );
}

export default App;
