require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: "https://api.groq.com/openai/v1"
});

app.get("/", (req, res) => {
    res.send("TransformMath AI Running");
});

app.post("/chat", async (req, res) => {

    try {

        const question = req.body.question;

        const completion =
        await openai.chat.completions.create({

            model: "llama-3.3-70b-versatile",

            messages: [

                {
                    role: "system",
                    content: `
You are TransformMath AI Mentor.

Help secondary school students learn:
- Translation
- Reflection
- Rotation
- Enlargement
- Geometry
- Mathematics

Explain clearly and simply.
Give examples when appropriate.
Use student-friendly language.
`
                },

                {
                    role: "user",
                    content: question
                }

            ],

            temperature: 0.7,
            max_tokens: 1000

        });

        res.json({
            answer:
            completion.choices[0].message.content
        });

    }

    catch(error) {

        console.log(error);

        res.json({
            answer:
            "AI Mentor is temporarily unavailable."
        });

    }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(
        `TransformMath AI running on port ${PORT}`
    );
});