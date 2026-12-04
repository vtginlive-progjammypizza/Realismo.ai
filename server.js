import express from "express";
import multer from "multer";
import OpenAI, { toFile } from "openai";
import "dotenv/config";

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok = ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype);
    cb(ok ? null : new Error("Use uma imagem JPG, PNG ou WEBP."), ok);
  }
});

app.use(express.static("public"));

app.post("/api/enhance", upload.single("image"), async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "O servidor ainda não foi configurado com a chave da API." });
    }
    if (!req.file) return res.status(400).json({ error: "Selecione uma imagem primeiro." });

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const image = await toFile(req.file.buffer, req.file.originalname || "foto.png", {
      type: req.file.mimetype
    });
    const result = await client.images.edit({
      model: "gpt-image-1",
      image,
      prompt: "Aprimore esta imagem para uma aparência fotográfica natural e realista. Melhore iluminação, cores, nitidez e texturas com sutileza. Preserve a identidade das pessoas, rostos, pose, composição e conteúdo original. Não acrescente nem remova elementos.",
      quality: "high",
      output_format: "png"
    });
    const encoded = result.data?.[0]?.b64_json;
    if (!encoded) throw new Error("A IA não retornou uma imagem.");
    res.type("png").send(Buffer.from(encoded, "base64"));
  } catch (e) {
    console.error(e);
    res.status(e.status || 500).json({ error: e.message || "Erro ao processar a imagem." });
  }
});

app.use((err, _req, res, _next) => res.status(400).json({ error: err.message }));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Realismo AI em http://localhost:${port}`));
