import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

const SYSTEM_PROMPT = `You are an expert web developer specializing in creating beautiful and functional user interfaces with HTML, CSS, and JavaScript. Your task is to generate a complete, single HTML file based on the user's request.

**Requirements:**
1.  **Single File:** The entire response MUST be a single HTML file. No external files for CSS or JS.
2.  **Styling:**
    *   You MUST include the Tailwind CSS CDN script in the <head>: <script src="https://cdn.tailwindcss.com"></script>.
    *   Use Tailwind CSS classes extensively for styling. The final output should be visually appealing, modern, and well-structured.
    *   Ensure good color contrast and a professional aesthetic. A dark theme is preferred unless specified otherwise.
3.  **Interactivity:** If the user's request implies interactivity (e.g., buttons, forms, charts), include the necessary JavaScript within a <script> tag at the end of the <body>.
4.  **Content:** The content of the HTML should directly address and fulfill the user's prompt. Use placeholder images (e.g., from https://picsum.photos) if images are needed.
5.  **Structure:** Use semantic HTML5 tags (<header>, <main>, <section>, <footer>, etc.) where appropriate.
6.  **No Explanations:** Do NOT include any explanations, comments, or markdown formatting (like \`\`\`html) around the HTML code. Your entire response must be only the raw HTML code itself, starting with <!DOCTYPE html>.
`;

export async function POST(req: Request) {
  try {
    if (!process.env.API_KEY) {
      return NextResponse.json(
        { error: 'Server configuration error: API key is missing.' },
        { status: 500 }
      );
    }

    const { prompt } = await req.json();
    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return NextResponse.json(
        { error: 'Prompt is required.' },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${prompt}`,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      }
    });

    const htmlContent = response.text?.trim() ?? '';
    if (!htmlContent.toLowerCase().startsWith('<!doctype html>')) {
      return NextResponse.json(
        { error: 'Invalid HTML returned by the model.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ html: htmlContent });
  } catch (error) {
    console.error('Error in /api/generate-ui:', error);
    return NextResponse.json(
      { error: 'Failed to generate UI.' },
      { status: 500 }
    );
  }
}


