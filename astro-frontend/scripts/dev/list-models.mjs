import "dotenv/config";

async function listModels() {
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  const models = data.models.filter(m => m.supportedGenerationMethods.includes("generateContent")).map(m => m.name);
  console.log("Available models for generateContent:");
  console.log(models.join("\n"));
}

listModels();
