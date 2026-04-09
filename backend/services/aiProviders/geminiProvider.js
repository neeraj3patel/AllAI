const AIProvider = require('./AIProvider');
const axios = require('axios');

class GeminiProvider extends AIProvider {
  constructor(apiKey) {
    super('Gemini');
    this.apiKey = apiKey;
  }
  async generate(prompt) {
    // Replace with actual Gemini API endpoint and payload
    const response = await axios.post(
      'https://api.gemini.com/v1/generate',
      { prompt },
      { headers: { Authorization: `Bearer ${this.apiKey}` } }
    );
    return response.data.text;
  }
}
module.exports = GeminiProvider;
