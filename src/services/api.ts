export async function mockChatResponse(message: string): Promise<{ reply: string }> {
  // Check if user has provided a Gemini API Key in the .env file
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

  if (apiKey) {
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `You are Botanica, an expert plant care assistant. Keep your answer brief, warm, and highly accurate. Provide advice formatted in markdown. The user says: ${message}` }] }]
        })
      });

      const data = await response.json();
      if (data.candidates && data.candidates[0].content.parts[0].text) {
        return { reply: data.candidates[0].content.parts[0].text };
      } else if (data.error && data.error.message) {
        throw new Error(`Google API Error: ${data.error.message}`);
      } else {
        throw new Error("Invalid response from AI");
      }
    } catch (error: any) {
      console.error("AI API Error:", error);
      return { reply: `AI Error: ${error.message || "Please check your API key or connection!"}` };
    }
  }

  // FALLBACK MOCK LOGIC (used when no API key is present)
  const delay = Math.floor(Math.random() * 1500) + 1500;
  await new Promise(resolve => setTimeout(resolve, delay));
  
  if (message.toLowerCase().includes('error')) {
    throw new Error('Simulated network connection failure.');
  }

  const lowerMsg = message.toLowerCase();

  if (lowerMsg.includes('water') && lowerMsg.includes('snake plant')) {
    return { reply: "Snake plants (Sansevieria) are incredibly drought-tolerant succulents.\n\nYou should water them only when the soil is completely dry. In a typical indoor environment, this means watering every **2 to 4 weeks**. Overwatering is the easiest way to harm them, as they are susceptible to root rot." };
  } else if (lowerMsg.includes('yellow') && lowerMsg.includes('pothos')) {
    return { reply: "Yellowing leaves on a Pothos are usually a sign of one of two things:\n\n1. **Overwatering:** This is the most common cause. Check if the soil feels very wet or soggy.\n2. **Too Little Light:** While they tolerate low light, completely dark corners can cause older leaves to yellow and drop.\n\nLet the top inch of soil dry out before watering again and ensure it has adequate drainage." };
  } else if (lowerMsg.includes('low-light') || lowerMsg.includes('low light')) {
    return { reply: "Here are my top recommendations for plants that thrive in lower light conditions:\n\n- **ZZ Plant (Zamioculcas zamiifolia):** Almost indestructible and needs very little water.\n- **Snake Plant (Sansevieria):** Tolerates extremely low light and purifies the air.\n- **Cast Iron Plant (Aspidistra elatior):** As the name implies, it's very tough and handles shade well.\n- **Pothos (Epipremnum aureum):** A beautiful trailing vine that tolerates low light, though it will grow slower." };
  } else if (lowerMsg.includes('spider mites')) {
    return { reply: "Spider mites are a common and annoying indoor plant pest! Here is an organic way to treat them:\n\n1. **Isolate the plant** to prevent them from spreading.\n2. **Shower the plant** by taking it to a sink or shower and gently washing the leaves to physically remove the mites.\n3. **Neem Oil mix:** Mix 1 teaspoon of neem oil and 1/2 teaspoon of mild dish soap into a quart of water. Spray this liberally on all leaves (especially the undersides).\n\nRepeat this treatment every 7 days until they are gone." };
  }
  
  return { reply: "That's a great question!\n\nI am currently running in **Mock Mode** because no `VITE_GEMINI_API_KEY` was found in the environment variables.\n\nTo make me truly intelligent and answer anything, please create a `.env` file in the project and add your Gemini API Key!" };
}
