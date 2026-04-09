export default function PromptGenerator({ input, enhancedPrompt }) {
  return (
    <div className="p-4">
      <div>
        <span className="font-semibold">Original Input:</span> {input}
      </div>
      <div className="mt-2">
        <span className="font-semibold">Enhanced Prompt:</span> {enhancedPrompt}
      </div>
    </div>
  );
}
