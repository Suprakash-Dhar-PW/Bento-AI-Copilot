require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

async function main() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`
    );

    const data = await res.json();

    data.models
        .filter(m => m.supportedGenerationMethods?.includes("generateContent"))
        .forEach(m => {
            console.log(m.name);
        });
}

main().catch(console.error);