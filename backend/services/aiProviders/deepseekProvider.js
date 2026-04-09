const AIProvider = require('./AIProvider');
const axios = require('axios');

class DeepSeekProvider extends AIProvider {
  constructor(apiKey) {
    super('DeepSeek');
    this.apiKey = apiKey;
  }
  async generate(prompt) {
    // Replace with actual DeepSeek API endpoint and payload
    const response = await axios.post(
      'https://api.deepseek.com/v1/generate',
      { prompt },
      { headers: { Authorization: `Bearer ${this.apiKey}` } }
    );
    return response.data.text;
  }
}
module.exports = DeepSeekProvider;
