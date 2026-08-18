import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { GoogleGenAI } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
const ai = new GoogleGenAI({ apiKey });

app.post('/api/generate-nail-art', async (req, res) => {
  try {
    const { prompt, vibe } = req.body;
    
    if (!apiKey) {
      return res.json({
        title: `${vibe || 'Bespoke'} Luxury Manicure`,
        description: `An exquisite custom nail creation tailored to your vision: "${prompt}". Featuring flawless apex structure, hand-painted detailing, and a mirror-shine ultra-durable finish.`,
        colors: ["#C5A059", "#F4D9DF", "#1A1A1A", "#FDFBF7"],
        techniques: ["Builder Gel Foundation", "Custom Pigment Blending", "High-Gloss Top Seal"],
        recommendedArtist: "Elena Rostova (Creative Director)"
      });
    }

    const systemPrompt = `You are a master luxury nail artist and creative director at Velvet & Varnish, an ultra-luxury nail studio in Manhattan.
A client has requested a custom nail art concept based on this description/vibe: "${prompt}" (Vibe category: ${vibe || 'Editorial'}).
Return ONLY a valid JSON object with the following structure:
{
  "title": "A sophisticated poetic title for this nail look",
  "description": "A 2-3 sentence luxury description of the technique, finish, and aesthetic appeal.",
  "colors": ["#hex1", "#hex2", "#hex3", "#hex4"],
  "techniques": ["Technique 1", "Technique 2", "Technique 3"],
  "recommendedArtist": "Artist name (e.g., Elena Rostova, Chloe Chen, Sienna Miller)"
}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: systemPrompt,
    });

    const text = response.text || '';
    const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const data = JSON.parse(cleanJson);
    res.json(data);
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({
      title: "Signature Couture Set",
      description: `Custom luxury manicure inspired by "${prompt}". Crafted with meticulous attention to detail and high-fashion finish.`,
      colors: ["#D4AF37", "#F7F2EC", "#1A1A1A"],
      techniques: ["Custom Shaping", "Glossy Seal"],
      recommendedArtist: "Elena Rostova"
    });
  }
});

const PORT = process.env.PORT || 3001;

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
