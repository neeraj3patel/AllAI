const AIProvider = require('./AIProvider');
const axios = require('axios');

class OpenAIProvider extends AIProvider {
  constructor(apiKey) {
    super('OpenAI');
    this.apiKey = apiKey;
  }
  async generate(prompt) {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo', // or 'gpt-4'
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.choices[0].message.content;
  }
}
module.exports = OpenAIProvider;
