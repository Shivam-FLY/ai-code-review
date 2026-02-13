import fs from "fs";
import axios from "axios";
import "dotenv/config";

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

try {
  const response = await axios.post(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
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
} catch (error) {
  console.error("Error during AI review:", error.response?.data || error.message);
  process.exit(1);
}
