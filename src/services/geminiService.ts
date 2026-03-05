import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function enhanceSummary(summary: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Melhore o seguinte resumo profissional para um currículo, tornando-o mais impactante e otimizado para sistemas ATS. Mantenha o idioma em Português: "${summary}"`,
      config: {
        temperature: 0.7,
      },
    });
    return response.text || summary;
  } catch (error) {
    console.error("Error enhancing summary:", error);
    return summary;
  }
}

export async function generateSkillsSuggestions(title: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Sugira 5 habilidades técnicas essenciais para um profissional com o cargo de "${title}". Retorne apenas uma lista separada por vírgulas.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skills: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      },
    });
    const data = JSON.parse(response.text || '{"skills": []}');
    return data.skills;
  } catch (error) {
    console.error("Error generating skills:", error);
    return [];
  }
}
