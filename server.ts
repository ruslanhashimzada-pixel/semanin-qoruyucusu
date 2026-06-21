import express from "express";
import path from "path";
import fs from "fs";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parser with high limit for receiving base64 image editing requests
app.use(express.json({ limit: "20mb" }));

// Initialize GoogleGenAI client lazily to prevent crashes if key is missing
let aiClient: GoogleGenAI | null = null;
function getAi(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined in the environment secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// REST API endpoints
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Endpoint: Generate or Edit Image using Gemini Models
app.post("/api/generate-image", async (req, res) => {
  const { prompt, base64Image, mimeType, model } = req.body;

  if (!prompt) {
    return res.status(400).json({ error: "İllüstrasiya üçün bir təsvir (prompt) lazımdır." });
  }

  try {
    const ai = getAi();
    // Use gemini-2.5-flash-image by default or the specified model
    const selectedModel = model || "gemini-2.5-flash-image";

    console.log(`Generating/Editing image using model: ${selectedModel}`);
    
    let response;
    
    if (base64Image && mimeType) {
      // IMAGE EDITING / RE-IMAGINING (Multi-modal content input)
      console.log("Analyzing existing scene image for editing...");
      response = await ai.models.generateContent({
        model: selectedModel,
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image,
                mimeType: mimeType,
              },
            },
            {
              text: `Görünüşü bu şəkildə dəyişdir (Azerbaijani language instructions applied): ${prompt}. Please maintain the whimsical cartoon caricature storybook illustration style. Return only the newly generated image.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "4:3",
          },
        },
      });
    } else {
      // FRESH IMAGE GENERATION
      console.log("Generating fresh illustration...");
      response = await ai.models.generateContent({
        model: selectedModel,
        contents: {
          parts: [
            {
              text: `A beautiful high-quality cartoon caricature storybook illustration: ${prompt}. Whimsical, warm, detailed layout. No text overlay, no watermark.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "4:3",
          },
        },
      });
    }

    // Parse the generated part
    let base64Result = "";
    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
          base64Result = part.inlineData.data;
          break;
        }
      }
    }

    if (!base64Result) {
      // Fallback if model just returns text or no binary image was captured
      return res.status(500).json({
        error: "Model şəkil geri qaytarmadı. Zəhmət olmasa təsvirinizi daha aydın yazıb yenidən yoxlayın.",
        message: response.text || "Şəkil elementi tapılmadı."
      });
    }

    res.json({
      success: true,
      imageUrl: `data:image/png;base64,${base64Result}`,
    });

  } catch (error: any) {
    console.error("Image generation error:", error);
    res.status(500).json({
      error: "Süni intellektlə illüstrasiya hazırlayan zaman xəta baş verdi.",
      details: error.message || error
    });
  }
});

// Setup Vite Development Server or Static Build serving
async function initializeServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting in DEVELOPMENT mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    
    // Serve static frontend assets
    app.use(express.static(distPath));
    
    // Fallback all other client requests to index.html for React SPA
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port http://localhost:${PORT}`);
  });
}

initializeServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
