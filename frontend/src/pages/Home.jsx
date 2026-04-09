import { useState } from 'react';
import QueryInput from '../components/QueryInput';
import ResponseComparison from '../components/ResponseComparison';
import api from '../utils/api';

export default function Home() {
  const [result, setResult] = useState(null);

  const handleSelect = async (model) => {
    await api.post('/api/select', {
      historyId: result.historyId,
      selectedModel: model,
    });
    alert('Selection saved!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex flex-col items-center justify-start py-12 px-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-2xl p-8 border border-blue-100">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-8 text-center tracking-tight drop-shadow">Multi-AI SaaS Platform</h1>
        <div className="mb-8">
          <QueryInput onResult={setResult} />
        </div>
        {result && (
          <ResponseComparison
            aiResponses={result.aiResponses}
            onSelect={handleSelect}
          />
        )}
      </div>
      <footer className="mt-10 text-blue-900/60 text-sm">Powered by Gemini, ChatGPT, Claude, DeepSeek</footer>
    </div>
  );
}
