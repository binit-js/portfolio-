import { PROFILE, SERVICES } from "@/data/profile";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";

/**
 * Local answer generator used when /api/chat has no Gemini API key (or isn't reachable, e.g. on a
 * static host). Facts come straight from src/data so nothing is invented.
 */
export const localChatReply = (rawQuestion: string): string => {
  const q = rawQuestion.toLowerCase();

  // Specific projects first
  const matchedProject = projects.find((p) => {
    const key = p.slug.replace(/-/g, " ");
    const card = (p.cardTitle ?? "").toLowerCase();
    return (
      q.includes(p.slug) ||
      q.includes(key) ||
      (card && q.includes(card)) ||
      (p.slug === "prescription-reader" && /prescription|ocr|medical/.test(q)) ||
      (p.slug === "crop-prediction" && /crop|agri|farm/.test(q)) ||
      (p.slug === "weather-intelligence" && /weather|atmos|leaflet/.test(q)) ||
      (p.slug === "furniture-ecommerce" && /furniture|b&s/.test(q)) ||
      (p.slug === "ai-interviewer-simulation" && /interview/.test(q))
    );
  });

  if (matchedProject) {
    const lines = [
      `**${matchedProject.title}** — ${matchedProject.description}`,
      matchedProject.solution ? `${matchedProject.solution}` : "",
      `Stack: ${matchedProject.tags.join(", ")}.`,
      `See more on [${matchedProject.cardTitle ?? matchedProject.title}](project:${matchedProject.slug})${
        matchedProject.repo ? ` or view the [source on GitHub](${matchedProject.repo})` : ""
      }.`,
    ];
    return lines.filter(Boolean).join("\n\n");
  }

  if (/\b(contact|email|mail|reach|hire|connect|linkedin|github|resume|cv|phone)\b/.test(q)) {
    return [
      `You can reach **${PROFILE.name}** directly:`,
      `- **Email:** [${PROFILE.email}](mailto:${PROFILE.email})`,
      `- **GitHub:** [github.com/binit-js](${PROFILE.links.github})`,
      `- **LinkedIn:** [linkedin.com/in/binit-kumar-nayak](${PROFILE.links.linkedin})`,
      `You can also jump to the [Contact](section:contact) section to copy his email or download his résumé.`,
    ].join("\n");
  }

  if (/\b(education|college|university|school|study|degree|b\.?tech|giet|sriram|s\.?n)\b/.test(q)) {
    return [
      `Here is ${PROFILE.first}'s academic background:`,
      `- **${PROFILE.education.title}** — ${PROFILE.education.org} (${PROFILE.education.year})`,
      ...PROFILE.schooling.map((s) => `- **${s.title}** — ${s.org} (${s.year})`),
      `See the full timeline in [Experience](section:experience).`,
    ].join("\n");
  }

  if (/\b(certif|award|ibm|adobe|unicef|score)\b/.test(q)) {
    return [
      `${PROFILE.first}'s certifications and recognitions:`,
      `- **Python Full Stack Development** — EduSkills (Mar 2026)`,
      `- **Generative AI Professional Certification** — IBM (Dec 2025)`,
      `- **Design Fundamentals with AI (Score: 82.5%)** — Adobe × UNICEF (Feb 2026)`,
      `- Recognized by internship supervisors at **Asirudh Software** for teamwork, rapid problem-solving, and consistent delivery.`,
    ].join("\n");
  }

  if (/\b(experience|intern|work history|career|eduskills|asirudh|job|company)\b/.test(q)) {
    return [
      `${PROFILE.first}'s experience and programs:`,
      ...experiences.map((e) => `- **${e.company}** — ${e.role} (${e.period})`),
      `Full details are in the [Experience](section:experience) section.`,
    ].join("\n");
  }

  if (/\b(skill|stack|tech|language|framework|tool|python|react|django|next|ml|ai)\b/.test(q)) {
    return [
      `${PROFILE.first}'s core skills across his portfolio:`,
      ...SERVICES.map((s) => `- **${s.title}:** ${s.stack.join(", ")}`),
      `Explore how he applies them in [Work](section:work).`,
    ].join("\n");
  }

  if (/\b(project|built|portfolio|work|repo|open.?source|app)\b/.test(q)) {
    const top = projects.slice(0, 5);
    return [
      `Some of ${PROFILE.first}'s key projects:`,
      ...top.map((p) => `- [${p.cardTitle ?? p.title}](project:${p.slug}) — ${p.description}`),
      `Browse the full deck in [Work](section:work) or live repos in [Open source](section:open-source).`,
    ].join("\n");
  }

  if (/\b(hi|hello|hey|who|about|binit|tell me|intro)\b/.test(q)) {
    return [
      `**${PROFILE.name}** is a ${PROFILE.title} based in ${PROFILE.city}. ${PROFILE.intro}`,
      `Explore his [About](section:about), [Work](section:work), and [Experience](section:experience) sections — or ask me about his skills, Prescription Reader project, education, or how to contact him.`,
    ].join("\n\n");
  }

  return [
    `I can answer questions about **${PROFILE.name}**'s background, skills, projects, experience, education, and contact details.`,
    `Try asking about his **Prescription Reader** project, his **technical skills**, his **experience**, or **how to contact him** — or email him at [${PROFILE.email}](mailto:${PROFILE.email}).`,
  ].join("\n\n");
};

/** Encodes a reply as an AI SDK v7 UI message SSE stream so useChat renders it identically to Gemini. */
export const localChatResponse = (question: string): Response => {
  const reply = localChatReply(question);
  const id = `local-${Date.now()}`;
  const encoder = new TextEncoder();
  const chunks = reply.match(/\S+\s*/g) ?? [reply];

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (payload: unknown) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(payload)}\n\n`));
      send({ type: "text-start", id });
      for (let i = 0; i < chunks.length; i += 3) {
        send({ type: "text-delta", id, delta: chunks.slice(i, i + 3).join("") });
        await new Promise((r) => setTimeout(r, 18));
      }
      send({ type: "text-end", id });
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      controller.close();
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/event-stream",
      "x-vercel-ai-ui-message-stream": "v1",
      "Cache-Control": "no-cache",
    },
  });
};
