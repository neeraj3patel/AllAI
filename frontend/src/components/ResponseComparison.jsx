export default function ResponseComparison({ aiResponses, onSelect }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
      {aiResponses.map((resp, idx) => (
        <div key={idx} className="border rounded p-4">
          <div className="font-bold mb-2">{resp.model}</div>
          <div className="mb-4 whitespace-pre-wrap">{resp.response}</div>
          <button
            className="bg-green-600 text-white px-3 py-1 rounded"
            onClick={() => onSelect(resp.model)}
          >
            Select as Best
          </button>
        </div>
      ))}
    </div>
  );
}
