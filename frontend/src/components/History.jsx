import { useEffect, useState } from 'react';
import api from '../utils/api';

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get('/api/history').then((res) => setHistory(res.data.history));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">History</h2>
      <ul>
        {history.map((item) => (
          <li key={item.id} className="mb-4 border-b pb-2">
            <div>
              <span className="font-semibold">Input:</span> {item.input}
            </div>
            <div>
              <span className="font-semibold">Enhanced Prompt:</span> {item.enhancedPrompt}
            </div>
            <div>
              <span className="font-semibold">Selected Model:</span> {item.selectedModel || 'N/A'}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
