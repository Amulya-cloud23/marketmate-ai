import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";

interface CaptionRequestBody {
  business?: {
    businessName?: string;
    ownerName?: string;
    businessType?: string;
    city?: string;
    phone?: string;
    whatsapp?: string;
  };
  product?: {
    name?: string;
    price?: string;
    category?: string;
    description?: string;
  };
  tone?: string;
  language?: "en" | "hi" | "kn";
}

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/generate-captions", async (req, res) => {
    try {
      const body = (req.body || {}) as CaptionRequestBody;
      const businessName = body.business?.businessName?.trim() || "Apni Dukaan";
      const businessType = body.business?.businessType?.trim() || "Cafe";
      const city = body.business?.city?.trim() || "Ramanagara";
      const whatsapp = body.business?.whatsapp?.trim() || body.business?.phone?.trim() || "";
      const productName = body.product?.name?.trim() || "Masala Chai";
      const price = body.product?.price?.trim() || "20";
      const category = body.product?.category?.trim() || "Cafe";
      const description = body.product?.description?.trim() || "Garama garam fresh taste";
      const tone = body.tone?.trim() || "Funny";
      const language = body.language || "en";

      const languageInstruction =
        language === "hi"
          ? "Write ALL captions and the bestTimeReason in natural, easy-to-read Hindi (Devanagari script with simple everyday words local Indian shopkeepers use)."
          : language === "kn"
          ? "Write ALL captions and the bestTimeReason in natural, easy-to-read Kannada (Kannada script with simple everyday words local Karnataka shopkeepers use)."
          : "Write ALL captions and the bestTimeReason in friendly, simple English with warm local Indian appeal.";

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error: "Gemini API key is not configured on the server.",
        });
      }

      const prompt = `Create 3 high-converting social media marketing captions for this small business:

Business Name: ${businessName}
Business Type: ${businessType}
City: ${city}
WhatsApp Contact: ${whatsapp || "Visit our shop"}
Product / Service: ${productName}
Price: Rs.${price}
Category: ${category}
Details: ${description}
Requested Tone: ${tone}
Target Language: ${languageInstruction}

Guidelines:
- ${languageInstruction}
- Mention the price Rs.${price} and ${businessName} clearly.
- Instagram: Catchy hook, 2-4 short lines, relevant local + product hashtags.
- WhatsApp Status: Direct, personal, easy to reply on WhatsApp, crisp call-to-action.
- Facebook: Friendly neighborhood story/invite for families & locals in ${city}.
- Best Time to Post: Suggest the single best time slot for a ${category} / ${businessType} product like ${productName} with a short 1-line reason.`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are MarketMate AI, a practical marketing assistant helping Indian small shop owners write simple, high-converting Hinglish captions.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              instagram: {
                type: Type.STRING,
                description: "Hinglish Instagram caption with hashtags.",
              },
              whatsapp: {
                type: Type.STRING,
                description: "Short Hinglish WhatsApp Status message with call-to-action.",
              },
              facebook: {
                type: Type.STRING,
                description: "Friendly Hinglish Facebook post for local community.",
              },
              bestTime: {
                type: Type.STRING,
                description: "Recommended best posting time window.",
              },
              bestTimeReason: {
                type: Type.STRING,
                description: "Short 1-sentence Hinglish explanation for that posting time.",
              },
            },
            required: ["instagram", "whatsapp", "facebook", "bestTime", "bestTimeReason"],
          },
        },
      });

      const rawText = (response.text ?? "").trim();
      if (!rawText) {
        return res.status(502).json({
          error: "Gemini returned an empty response. Please try again.",
        });
      }

      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to generate AI captions.";
      console.error("Gemini API error:", message);
      return res.status(500).json({ error: message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MarketMate AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
