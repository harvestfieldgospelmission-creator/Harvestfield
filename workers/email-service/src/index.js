const RECIPIENT = "harvestfieldgospelsmission@gmail.com";
const SENDER = "website@harvestfieldgospelmission.org";
const SITE_ORIGINS = new Set([
  "https://harvestfieldgospelmission.org",
  "https://www.harvestfieldgospelmission.org",
  "https://harvestfieldgospelmisson.pages.dev",
]);

const TITLES = {
  "contact-enquiry": "New website contact enquiry",
  "prayer-request": "New prayer request",
  "join-interest": "New volunteer interest",
  "ministry-invitation": "New ministry invitation",
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

function page(message, status = 400) {
  return new Response(
    `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Message not sent</title><body style="font-family:Arial,sans-serif;max-width:620px;margin:12vh auto;padding:24px;color:#173b2d"><h1>We could not send your message</h1><p>${escapeHtml(message)}</p><p><a href="/contact">Return to the website</a></p></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "POST" } });
    }

    const origin = request.headers.get("Origin");
    if (origin && !SITE_ORIGINS.has(origin)) {
      return new Response("Forbidden", { status: 403 });
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.includes("application/x-www-form-urlencoded") && !contentType.includes("multipart/form-data")) {
      return page("Please submit the website form directly.");
    }

    const declaredLength = Number(request.headers.get("content-length") || 0);
    if (declaredLength > 20000) return page("Your message is too long. Please shorten it and try again.", 413);

    let form;
    try {
      form = await request.formData();
    } catch {
      return page("We could not read the submitted form. Please try again.");
    }

    // Quietly accept bot traps without sending spam.
    if (String(form.get("bot-field") || "").trim()) {
      return new Response(null, { status: 303, headers: { Location: "/thank-you" } });
    }

    const formName = String(form.get("form-name") || "");
    const subject = TITLES[formName];
    if (!subject) return page("This form is not recognised. Please return to the website and try again.");

    const entries = [];
    for (const [key, raw] of form.entries()) {
      if (key === "bot-field" || key === "form-name" || typeof raw !== "string") continue;
      const value = raw.trim().slice(0, 4000);
      if (value) entries.push([key, value]);
    }

    const values = Object.fromEntries(entries);
    const requiredByForm = {
      "contact-enquiry": ["name", "reply_contact", "message"],
      "prayer-request": ["prayer_request"],
      "join-interest": ["full_name", "phone", "motivation"],
      "ministry-invitation": ["organization", "coordinator-contact"],
    };
    if (requiredByForm[formName].some((key) => !values[key])) {
      return page("Please complete all required fields and submit the form again.");
    }

    const emailCandidate = values.email || values.reply_contact || values["coordinator-contact"] || "";
    const replyTo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailCandidate) ? emailCandidate : undefined;
    const lines = entries.map(([key, value]) => `${key.replace(/[_-]+/g, " ")}: ${value}`);
    const textBody = [
      "A visitor submitted a form on harvestfieldgospelmission.org.",
      "",
      ...lines,
      "",
      "This message was delivered to the Harvest Field ministry inbox.",
    ].join("\n");
    const htmlBody = `<h2>${escapeHtml(subject)}</h2><p>A visitor submitted a form on harvestfieldgospelmission.org.</p><dl>${entries.map(([key, value]) => `<dt style="font-weight:bold;margin-top:12px">${escapeHtml(key.replace(/[_-]+/g, " "))}</dt><dd style="margin:4px 0 0">${escapeHtml(value).replace(/\n/g, "<br>")}</dd>`).join("")}</dl>`;

    try {
      await env.EMAIL.send({
        from: { email: SENDER, name: "Harvest Field Gospel Mission Website" },
        to: RECIPIENT,
        subject,
        text: textBody,
        html: htmlBody,
        ...(replyTo ? { replyTo } : {}),
      });
    } catch (error) {
      console.error("Contact form email delivery failed", error?.code || error?.message || "unknown error");
      return page("Your message could not be delivered right now. Please try again in a few minutes or email the mission directly.", 502);
    }

    const redirectOrigin = origin && SITE_ORIGINS.has(origin) ? origin : "https://harvestfieldgospelmission.org";
    return new Response(null, {
      status: 303,
      headers: { Location: `${redirectOrigin}/thank-you?form=${encodeURIComponent(formName)}`, "cache-control": "no-store" },
    });
  },
};
