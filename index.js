import express from "express";
import cors from "cors";
import fs from "fs";

import { ChatOllama } from "@langchain/ollama";

const app = express();

app.use(cors());
app.use(express.json());

const knowledge = fs.readFileSync("./knowledge.txt", "utf-8");

const model = new ChatOllama({
    model: "llama3.2:1b",
    temperature: 0,
});

app.post("/chat", async (req, res) => {

    try {

        const userMessage = req.body.message;

        const prompt = `
You are a customer support AI.

Answer ONLY from provided knowledge.

Knowledge:
${knowledge}

Question:
${userMessage}
`;

        const response = await model.invoke(prompt);

        res.json({
            reply: response.content
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            error: "Something went wrong"
        });

    }

});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

process.on("uncaughtException", (err) => {
    console.error("UNCAUGHT EXCEPTION:");
    console.error(err);
});

process.on("unhandledRejection", (err) => {
    console.error("UNHANDLED REJECTION:");
    console.error(err);
});