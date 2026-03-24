import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();

app.use(cors());
app.use(express.json());

// 🔑 PUT YOUR API KEY HERE
const genAI = new GoogleGenerativeAI("AIzaSyAsqPy9j6iiSwcmlUI7euDrTdcxh_43_Dw");

app.post("/ask", async (req, res) => {
  try {
    console.log("Question:", req.body.question);

    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest",
    });

    const result = await model.generateContent(req.body.question);

    const text = result.response.text();

    res.json({ answer: hello });

  } catch (err) {
    console.log("ERROR:", err);
    res.json({ answer: "hi." });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});