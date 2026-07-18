require("dotenv").config();

const { GoogleGenerativeAI } = require("@google/generative-ai");

const MODELS = [
    "gemini-2.5-flash",
    "gemini-flash-latest",
    "gemini-2.5-flash-lite",
    "gemini-2.5-pro",
    "gemini-pro-latest",
    "gemini-3.5-flash"
];

async function testModel(modelName) {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

        const model = genAI.getGenerativeModel({
            model: modelName
        });

        const result = await model.generateContent("Say Hello");

        console.log(`✅ ${modelName}`);
        console.log(result.response.text());
        console.log("--------------------------");

    } catch (err) {

        console.log(`❌ ${modelName}`);
        console.log(err.status);
        console.log(err.message);
        console.log("--------------------------");
    }
}

(async () => {

    for (const model of MODELS) {
        await testModel(model);
    }

})();