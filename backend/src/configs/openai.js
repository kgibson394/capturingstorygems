const OpenAI = require("openai");
const config = require("./config");

let openai;
function getOpenAI() {
  if (!config.configurations.openAiKey) {
    throw new Error("Missing OPENAI_API_KEY");
  }
  if (!openai) {
    openai = new OpenAI({
      apiKey: config.configurations.openAiKey,
    });
  }
  return openai;
}

// Reasoning models only accept a custom temperature when reasoning is off,
// and hidden reasoning tokens are billed (and count against the cap) as output.
async function createChatCompletion({
  model,
  messages,
  temperature,
  maxTokens,
  reasoningEffort,
}) {
  const params = { model, messages };

  if (reasoningEffort) params.reasoning_effort = reasoningEffort;
  if (temperature !== undefined && (!reasoningEffort || reasoningEffort === "none")) {
    params.temperature = temperature;
  }
  if (maxTokens) params.max_completion_tokens = maxTokens;

  return getOpenAI().chat.completions.create(params);
}

module.exports = {
  getOpenAI,
  createChatCompletion,
};
