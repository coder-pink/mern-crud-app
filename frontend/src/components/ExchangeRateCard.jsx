
import { useEffect, useState } from 'react';
import { fetchExchangeRate } from '../api/currencyApi';

export default function ExchangeRateCard() {
  const [exchange, setExchange] = useState({ base: '', target: '', rate: '' });
  const [amount, setAmount] = useState(1); // default amount
  const [converted, setConverted] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadRate = async () => {
      setLoading(true);
      setError(null);
      const data = await fetchExchangeRate('USD', 'INR');
      if (data.rate === 'Error' || data.rate === 'N/A') {
        setError('Failed to load exchange rate.');
      } else {
        setExchange(data);
        setConverted((amount * parseFloat(data.rate)).toFixed(2));
      }
      setLoading(false);
    };
    loadRate();
  }, []);

  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    if (exchange.rate && !isNaN(value)) {
      setConverted((parseFloat(value) * parseFloat(exchange.rate)).toFixed(2));
    } else {
      setConverted(null);
    }
  };

  if (loading) return <p className="text-center">Loading exchange rate...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="bg-white shadow p-6 rounded-xl max-w-md mx-auto mt-8 text-center">
      <h2 className="text-2xl font-semibold mb-2">💱 USD to INR Converter</h2>

      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Enter amount in {exchange.base}:</label>
        <input
          type="number"
          value={amount}
          onChange={handleAmountChange}
          className="w-full p-2 border border-gray-300 rounded"
          placeholder="Enter USD amount"
        />
      </div>

      {converted && (
        <p className="text-3xl font-bold">
          {amount} {exchange.base} = {converted} {exchange.target}
        </p>
      )}

      <p className="text-sm text-gray-500 mt-2">Rate: 1 {exchange.base} = {exchange.rate} {exchange.target}</p>
    </div>
  );
}
