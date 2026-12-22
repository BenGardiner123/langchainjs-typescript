import type { BaseChatModel } from "@langchain/core/language_models/chat_models";
import { ChatOpenAI } from "@langchain/openai";

export const createModel = (apiKey = process.env.OPENAI_API_KEY) => {
  if (!apiKey) {
    // if you are missing the OPENAI_API_KEY environment variable you probably need to create your .env file in the root of the project
    throw new Error("Missing OPENAI_API_KEY environment variable");
  }

  // Always name the model: the library's own default is an old one that OpenAI can switch off.
  return new ChatOpenAI({ apiKey, model: "gpt-6-luna" });
};

export const run = async (model: BaseChatModel) => {
  const res = await model.invoke("What is the meaning of life?");
  return res.text;
};

// Only call OpenAI when this file is run directly, so tests can import it without spending money.
if (import.meta.main) {
  console.log({ res: await run(createModel()) });
}
