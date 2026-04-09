const AIProvider = require('./AIProvider');
const axios = require('axios');

class ClaudeProvider extends AIProvider {
  constructor(apiKey) {
    super('Claude');
    this.apiKey = apiKey;
  }
  async generate(prompt) {
    const response = await axios.post(
      'https://api.anthropic.com/v1/messages',
      {
        model: 'claude-3-opus-20240229', // or other Claude model
        max_tokens: 1024,
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          'x-api-key': this.apiKey,
          'anthropic-version': '2023-06-01',
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.content[0].text;
  }
}
module.exports = ClaudeProvider;
