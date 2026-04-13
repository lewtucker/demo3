import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const SYSTEM_PROMPT = `You are a knowledgeable research assistant.
Return ONLY a raw JSON array — no prose, no markdown, no code fences.
The array must contain exactly 3-4 objects. Each object must have:
  "name":        a short title string
  "description": a 1-2 sentence summary string
  "sources":     an array of 1-3 objects, each with "label" (display text) and "url"
                 (a real, verifiable URL from Wikipedia, Britannica, or an official site)
Do not include any text before or after the JSON array.`;

const USER_PROMPTS = {
  'famous-people': (city) =>
    `List 3-4 famous people who were born in, lived in, or are strongly associated with ${city}. Include a mix of historical and modern figures.`,

  'battles': (city) =>
    `List 3-4 notable battles or military engagements that took place near or directly involved ${city}.`,

  'history': (city) =>
    `List 3-4 significant historical events that occurred in or fundamentally shaped ${city}.`,

  'other': (city, custom) =>
    `For the city of ${city}: ${custom}. Return 3-4 relevant items matching the JSON schema.`,
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { category, city, customPrompt } = req.body || {};

  if (!category || !city) {
    return res.status(400).json({ error: 'Missing required fields: category, city' });
  }

  const promptFn = USER_PROMPTS[category];
  if (!promptFn) {
    return res.status(400).json({ error: `Unknown category: ${category}` });
  }

  const userPrompt = promptFn(city, customPrompt);

  try {
    const message = await client.messages.create({
      model:      'claude-sonnet-4-6',
      max_tokens: 2048,
      system:     SYSTEM_PROMPT,
      messages:   [{ role: 'user', content: userPrompt }],
    });

    res.status(200).json({ content: message.content[0].text });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Anthropic API error' });
  }
}
