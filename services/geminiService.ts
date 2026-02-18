import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAssistantResponse = async (prompt: string, context: string): Promise<string> => {
  if (!apiKey) {
    return "Maaf, API Key belum dikonfigurasi. Mohon hubungi administrator sistem.";
  }

  try {
    const systemInstruction = `
      Anda adalah "Asisten Pak RT", sebuah AI cerdas yang membantu pengurus RT/RW di desa Jawa.
      Gunakan bahasa yang sopan, formal, dan mengayomi. Jika diminta membuat pengumuman atau surat,
      gunakan format yang rapi dan standar administrasi desa Indonesia.
      Anda bisa menyelipkan sedikit nuansa kearifan lokal (seperti salam "Sugeng Enjang" atau "Rahayu") jika sesuai,
      tetapi pastikan inti pesan jelas dalam Bahasa Indonesia.
      
      Konteks Data Desa Saat Ini:
      ${context}
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        thinkingConfig: { thinkingBudget: 0 } // Low latency
      }
    });

    return response.text || "Maaf, saya tidak dapat memproses permintaan saat ini.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Terjadi kesalahan saat menghubungi layanan AI. Silakan coba lagi nanti.";
  }
};
