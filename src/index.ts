export default {
  async fetch(request, env) {
    // Basic test endpoint for n8n to verify Workers AI is active
    if (request.method === "POST") {
      const { prompt } = await request.json();
      const response = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        prompt: prompt || "Hello!"
      });
      return new Response(JSON.stringify(response));
    }
    return new Response("Worker AI is active!");
  },
};
