import fs from "fs";
import axios from "axios";
require("dotenv").config();

const diff = fs.readFileSync(0, "utf-8");

if (!diff.trim()) {
  console.log("No changes to review");
  process.exit(0);
}

const prompt = `
You are a senior backend engineer.

Review the following git diff and give feedback.
Focus on:
- Bugs
- Missing validations
- Security issues
- Code quality
- Best practices

Respond in bullet points.

Diff:
${diff}
`;

const response = await axios.post(
  "https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent",
  {
    contents: [{ parts: [{ text: prompt }] }]
  },
  {
    params: { key: process.env.GEMINI_API_KEY }
  }
);

const feedback =
  response.data.candidates?.[0]?.content?.parts?.[0]?.text;

console.log("\n🤖 AI Review Feedback:\n");
console.log(feedback || "No feedback generated");
