import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';
dotenv.config();

const apiKey = process.env.VITE_GEMINI_API_KEY;

async function test() {
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    console.log("Testing gemini-1.5-flash...");
    const model1 = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    let res = await model1.generateContent('Hi');
    console.log("Response 1:", res.response.text());
  } catch (e) {
    console.log("Error 1:", e.message);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    console.log("Testing gemini-pro...");
    const model2 = genAI.getGenerativeModel({ model: 'gemini-pro' });
    let res = await model2.generateContent('Hi');
    console.log("Response 2:", res.response.text());
  } catch (e) {
    console.log("Error 2:", e.message);
  }
}
test();
