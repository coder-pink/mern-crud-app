import axios from 'axios';

export const fetchExchangeRate = async (base = 'USD', target = 'INR') => {
  try {
    const response = await axios.get(`https://api.frankfurter.app/latest?from=${base}&to=${target}`);
    return {
      base,
      target,
      rate: response.data.rates[target].toFixed(2),
    };
  } catch (err) {
    console.error('Exchange rate fetch error:', err);
    return { base, target, rate: 'Error' };
  }
};

