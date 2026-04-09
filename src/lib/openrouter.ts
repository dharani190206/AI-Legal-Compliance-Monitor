export async function analyzeLegalUpdate(content: string) {
  const prompt = `
You are an expert in Indian law.
Analyze the following legal update and return raw JSON (no markdown block or text):
{
  "category": "Banking/Tax/Corporate/IT/Labour/Other",
  "summary": "Short summary",
  "affected_departments": "Finance/Accounts/Legal/IT/HR",
  "required_actions": "Actions to comply",
  "risk_level": "High/Medium/Low",
  "reason": "Brief reason"
}
Content: ${content.substring(0, 3000)}
`;

  try {
    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Legal Compliance AI",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3-8b-instruct:free",
        response_format: { type: "json_object" },
        messages: [{ role: "user", content: prompt }]
      })
    });
    const data = await res.json();
    if (!data.choices || !data.choices[0]) {
       console.error("No choice returned", data);
       return null;
    }
    const resultText = data.choices[0].message.content;
    const jsonStr = resultText.replace(/```json/gi, '').replace(/```/gi, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("OpenRouter Error:", error);
    return null;
  }
}

export async function askChatbot(query: string, contextContext?: string) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      return "System Error: Missing OpenRouter API Key in backend. Please add OPENROUTER_API_KEY in Vercel Environment Variables!";
    }

    const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Legal Compliance AI",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3-8b-instruct:free",
        messages: [
          { role: "system", content: "You are an AI chatbot for an Indian legal compliance monitoring system. Answer questions clearly." },
          { role: "user", content: query }
        ]
      })
    });

    if (!res.ok) {
      return `API Error: Received status ${res.status}. This usually means your OpenRouter API Key is invalid or rate-limited.`;
    }

    const data = await res.json();
    if (!data.choices || !data.choices[0]) {
      return `Unexpected AI response: ${JSON.stringify(data).substring(0, 50)}`;
    }

    return data.choices[0].message.content;
  } catch (e: any) {
    console.error(e);
    return "Error communicating with the AI: " + (e?.message || "Unknown error");
  }
}
