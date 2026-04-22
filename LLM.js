// AIzaSyDYU7Tl-4RgwRyeBvKEy3VZ68lADAjrs6w
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:"AIzaSyDYU7Tl-4RgwRyeBvKEy3VZ68lADAjrs6w"});

async function run() {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: "What is array explain in details",
  });

  console.log(response.text);
}

await run();