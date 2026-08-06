// require("dotenv").config();

// const { GoogleGenAI } = require("@google/genai");

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

// async function main() {
//   try {
//     const response = await ai.models.generateContent({
//       model: "gemini-2.0-flash-001",
//       contents: "Explain React in simple words.",
//     });

//     console.log(response.text);
//   } catch (error) {
//     console.error("Error:", error.message);
//   }
// }

// main();

require("dotenv").config();

const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function main() {
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: "Explain React in simple words.",
        },
      ],
    });

    console.log(response.choices[0].message.content);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

main();