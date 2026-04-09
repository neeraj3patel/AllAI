const GeminiProvider = require('./aiProviders/geminiProvider');
const DeepSeekProvider = require('./aiProviders/deepseekProvider');
const OpenAIProvider = require('./aiProviders/openaiProvider');
const ClaudeProvider = require('./aiProviders/claudeProvider');

const gemini = new GeminiProvider(process.env.GEMINI_API_KEY);
const deepseek = new DeepSeekProvider(process.env.DEEPSEEK_API_KEY);
const openai = new OpenAIProvider(process.env.OPENAI_API_KEY);
const claude = new ClaudeProvider(process.env.CLAUDE_API_KEY);

const providers = [gemini, deepseek, openai, claude];

async function orchestrate(prompt) {
  const results = await Promise.allSettled(
    providers.map((provider) =>
      provider.generate(prompt).then((res) => ({
        model: provider.name,
        response: res,
      }))
    )
  );
  return results
    .filter((r) => r.status === 'fulfilled')
    .map((r) => r.value);
}

module.exports = { orchestrate };
