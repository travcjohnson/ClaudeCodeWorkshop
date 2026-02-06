const { GoogleGenerativeAI } = require("@google/generative-ai");

const API_KEY = "AIzaSyCELKAg3dmQD5ZxH4Mi7_CswoacTyX32VA";
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
  try {
    const models = await genAI.listModels();
    console.log("Available models:");
    models.forEach(model => {
      console.log(`- ${model.name}`);
      console.log(`  Supported methods: ${model.supportedGenerationMethods?.join(", ")}`);
    });
  } catch (error) {
    console.error("Error listing models:", error.message);
  }
}

listModels();
