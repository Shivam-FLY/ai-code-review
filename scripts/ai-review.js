import fs from "fs";
import axios from "axios";
import "dotenv/config";

import chalk from 'chalk';

const diff = fs.readFileSync(0, "utf-8");

if (!diff.trim()) {
  console.log(chalk.yellow("⚠️  No changes detected to review."));
  process.exit(0);
}

const prompt = `
You are an advanced AI Code Reviewer. 
Your goal is to provide a "cool", concise, and actionable review of the following git diff.
Format your response using the following structure:

1. **🔥 Summary**: A one-line summary of the changes.
2. **🐛 Bugs & Errors**: List any critical bugs or errors (use 🔴 bullet points). if none, say "No critical bugs found! 🎉".
3. **🔒 Security**: List any security vulnerabilities (use 🔓 bullet points). if none, say "Secure as a vault! 🏦".
4. **💡 Suggestions**: List code quality improvements or best practices (use ✨ bullet points).
5. **🏆 Rating**: Rate the code change from 1 to 10 based on quality (use star emojis ⭐).

Keep it professional but engaging. Avoid verbose explanations unless necessary.

Diff to review:
${diff}
`;

try {
  console.log(chalk.blue("🤖 Analyzing your code..."));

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

  if (feedback) {
      console.log("\n" + chalk.bold.underline.green("✨ AI Code Review Feedback ✨") + "\n");
      console.log(feedback);
      console.log("\n" + chalk.gray("--------------------------------------------------"));
  } else {
      console.log(chalk.red("❌ No feedback generated."));
  }

} catch (error) {
  console.error(chalk.red("❌ Error during AI review:"), error.response?.data || error.message);
  process.exit(1);
}
