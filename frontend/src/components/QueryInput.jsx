import { useState } from 'react';
import api from '../utils/api';

export default function QueryInput({ onResult }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const res = await api.post('/api/query', { input });
    setLoading(false);
    if (res.data.redirect) {
      window.location.href = res.data.redirect;
    } else {
      onResult(res.data);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full">
      <input
        className="flex-1 border-2 border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 rounded-lg px-4 py-3 text-lg shadow-sm transition-all duration-200 bg-blue-50 placeholder-blue-400 outline-none"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask anything..."
        required
        autoFocus
      />
      <button
        type="submit"
        className="bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        disabled={loading}
      >
        {loading ? (
          <span className="animate-spin inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full align-middle"></span>
        ) : (
          'Send'
        )}
      </button>
    </form>
  );
}
