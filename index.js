import express from "express";
import cors from "cors";
import OpenAI from "openai";

process.loadEnvFile();
const app = express();
app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message, systemPrompt } = req.body;
    const completion = await openai.chat.completions.create({
      model: "gemini-2.0-flash-lite",
      messages: [
        {
          role: "system",
          content: systemPrompt || "You are a helpful assistant.",
        },
        { role: "user", content: message },
      ],
      max_tokens: 350,
      temperature: 0.8,
    });

    res.json({ text: completion.choices[0].message.content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(4000, () => console.log("Server running on port 4000"));


// GEMINI_API_KEY=AIzaSyBPwoOr55AQlztQQRicJ9ggQ8i_L1az1YI
// PORT=4000