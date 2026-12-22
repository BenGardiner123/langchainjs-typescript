import assert from "node:assert/strict";
import { test } from "node:test";
import { FakeListChatModel } from "@langchain/core/utils/testing";
import { createModel, run } from "../src/app.ts";

test("createModel throws a helpful error when the API key is missing", () => {
  assert.throws(() => createModel(""), /Missing OPENAI_API_KEY/);
});

test("createModel uses the key it is given and a named model", () => {
  const model = createModel("test-key");

  assert.equal(model.apiKey, "test-key");
  assert.equal(model.model, "gpt-6-luna");
});

test("run returns the model's reply as plain text", async () => {
  const model = new FakeListChatModel({ responses: ["42"] });

  assert.equal(await run(model), "42");
});
