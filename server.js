
import express from "express";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.use(express.json());
app.use(express.static("."));

app.post("/generate-profile", async (req, res) => {
  try {
    const answers = req.body;

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "system",
          content: `You are a music preference profiling assistant.
Create a tentative music preference profile from the questionnaire answers.
Recommend five real, well-known songs that fit the stated preferences.
Do not infer medical conditions or diagnose anyone.
Return valid JSON with these keys:
profile_summary, preferred_genres, preferred_eras,
musical_characteristics, playlist, recommendation_reasons.
The playlist must be an array of objects with title and artist.
Do not claim that recommendations are verified or playable.`
        },
        {
          role: "user",
          content: JSON.stringify(answers)
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(completion.choices[0].message.content);

    res.json(result);

  } catch (error) {
    console.error("AI error:", error);
    res.status(500).json({
      error: "Unable to generate music profile."
    });
  }
});

app.listen(3000, () => {
  console.log("App running at http://localhost:3000");
});
