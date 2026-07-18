require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

async function main() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    try {
        const models = await genAI.listModels();

        console.log(models);
    } catch (err) {
        console.error(err);
    }
}

main(); 