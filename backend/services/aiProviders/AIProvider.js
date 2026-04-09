class AIProvider {
  constructor(name) {
    this.name = name;
  }
  async generate(prompt) {
    throw new Error('generate() must be implemented');
  }
}
module.exports = AIProvider;
