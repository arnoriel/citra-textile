import Groq from "groq-sdk";
import fabricsData from "../data.json";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
  fabricIds?: number[];
}

const quickResponses: Record<string, string> = {
  "halo": "Halo! Selamat datang di Citra Textile. Ada kain yang bisa saya bantu carikan?",
  "hi": "Hi! Senang melihat Anda. Ingin mencari bahan untuk baju atau dekorasi?",
  "terima kasih": "Sama-sama! Senang bisa membantu kebutuhan tekstil Anda.",
};

export async function getSmartResponse(prompt: string, history: ChatMessage[]) {
  const lowPrompt = prompt.toLowerCase().trim();
  if (quickResponses[lowPrompt]) {
    return { text: quickResponses[lowPrompt], fabricIds: [] };
  }

  try {
    // Optimasi: Hanya kirim info penting agar hemat token
    const fabricContext = fabricsData.map((f) => ({
      id: f.id,
      n: f.name,
      c: f.category,
      p: f.price,
    }));

    const systemPrompt = `Role: Citra Textile Virtual Assistant. 
    Format JSON: {"text": "jawaban", "ids": [number_id_kain_yang_relevan]}. 
    Data Kain: ${JSON.stringify(fabricContext)}. 
    Aturan: Ramah, Bahasa Indonesia, singkat. Jika user mencari kain untuk tujuan tertentu (misal: kondangan, kaos, jas), rekomendasikan ID kain yang cocok dari data. Jika tidak ada yang cocok, biarkan "ids" kosong.`;

    const minimalHistory = history.slice(-4).map((chat) => ({
      role: chat.role,
      content: chat.content,
    }));

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        ...minimalHistory,
        { role: "user", content: prompt },
      ] as any,
      model: "llama-3.1-8b-instant",
      temperature: 0.6,
      max_tokens: 300,
      response_format: { type: "json_object" }
    });

    const parsed = JSON.parse(chatCompletion.choices[0]?.message?.content || "{}");
    return {
      text: parsed.text || "Ada lagi yang bisa saya bantu?",
      fabricIds: parsed.ids || []
    };
  } catch (error) {
    console.error("AI Error:", error);
    return { text: "Maaf, asisten kami sedang beristirahat sebentar. Silakan tanya lagi ya!", fabricIds: [] };
  }
}