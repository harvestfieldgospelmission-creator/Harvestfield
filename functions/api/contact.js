export async function onRequestPost({ request, env }) {
  if (!env.EMAIL_SERVICE) {
    return new Response(
      "The website email service is not connected yet. Please try again later.",
      { status: 503, headers: { "content-type": "text/plain; charset=utf-8" } },
    );
  }

  return env.EMAIL_SERVICE.fetch(request);
}
