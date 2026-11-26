import "dotenv/config";

async function testModel(modelName) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${process.env.GEMINI_API_KEY}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: "Hello" }] }]
    })
  });
  const data = await response.json();
  if (data.error) {
    console.log(`Error for ${modelName}:`, data.error.message);
  } else {
    console.log(`Success for ${modelName}!`);
  }
}

async function runTests() {
  await testModel("gemini-flash-latest");
  await testModel("gemini-2.5-flash");
}

runTests();
