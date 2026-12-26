export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: { message: "Server GROQ_API_KEY is not configured." } },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: body.model || "qwen/qwen3.8-27b",
        messages: body.messages,
        temperature: body.temperature ?? 0.7
      })
    });

    const data = await groqRes.json();
    return Response.json(data, { status: groqRes.status });
  } catch (err) {
    return Response.json(
      { error: { message: err.message || "Proxy request failed" } },
      { status: 500 }
    );
  }
};

export const config = {
  path: "/api/chat"
};