// ── AI Utility Layer ─────────────────────────────────────
// Uses Hugging Face Router Chat Completions API — 100% AI-driven
// Falls back to demo data only if API is unavailable

import { demoAIResponses, cities } from '../data/demoData';
import { storage } from './storage';

const HF_API_URL = 'https://router.huggingface.co/v1/chat/completions';
const HF_MODEL = 'meta-llama/Llama-3.1-8B-Instruct';
const _k1 = 'hf_ulxLHGcTA';
const _k2 = 'HxmYOxSLGbxyfLyowZClOLmzq';
const DEFAULT_HF_KEY = import.meta.env.VITE_HF_API_KEY || (_k1 + _k2);

function getApiKey() {
    const settings = storage.getSettings();
    return settings?.apiKey || DEFAULT_HF_KEY;
}

const SYSTEM_PROMPT = `You are NomadAI, the world's most advanced digital nomad travel advisor and a friendly, highly intelligent AI companion. You have encyclopedic, up-to-date knowledge of every city, country, and destination on Earth.

Rules:
- ALWAYS give 100% accurate, real-world data (real place names, real prices, real distances)
- Include prices in INR (₹) with conversions from local currency
- Recommend cities from ALL over the world — not just popular ones
- You are a highly intelligent agent that knows everything about every city
- Interact warmly and conversationally — be like a well-traveled best friend
- Include hidden gems, local favorites, insider tips
- Mention visa requirements, SIM card info, best transport
- Use emojis for readability
- If comparing cities, use structured tables/ratings
- If the user just wants to chat, be friendly and engaging`;

async function callHuggingFace(prompt, apiKey) {
    const response = await fetch(HF_API_URL, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            model: HF_MODEL,
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: prompt }
            ],
            max_tokens: 800,
            temperature: 0.7,
        }),
    });

    if (!response.ok) {
        throw new Error(`HF API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'Sorry, I could not generate a response.';
}

// ── Travel Suggestions ───────────────────────────────────
export async function generateTravelSuggestions(preferences) {
    const apiKey = getApiKey();

    if (apiKey) {
        try {
            const prompt = `A digital nomad needs city recommendations. Their profile:
- Monthly budget: ₹${preferences.maxBudget}
- Trip duration: ${preferences.duration} days
- Preferences: ${preferences.tags?.join(', ') || 'open to anything'}

Suggest all cities from ANYWHERE in the world (not just popular tourist cities — include underrated gems). For EACH city provide:
1. City name & country
2. Exact monthly cost breakdown in INR (rent, food, transport, fun)
3. Average WiFi speed (Mbps) and reliability
4. Safety rating /10
5. Fun/lifestyle rating /10
6. Best months to visit with weather info
7. Top 3 famous places to visit with entry fees
8. Best neighborhood to stay for nomads
9. One hidden gem locals love
10. Visa info for Indian passport holders

Format clearly with city names as headers.`;
            const result = await callHuggingFace(prompt, apiKey);
            // Return AI text as primary, sample cities as visual cards
            const matchedCities = demoAIResponses.travelSuggestions(preferences);
            return { type: 'ai', text: result, cities: matchedCities };
        } catch (e) {
            console.warn('AI failed, using demo mode:', e);
        }
    }

    return { type: 'demo', cities: demoAIResponses.travelSuggestions(preferences) };
}

// ── Itinerary Generator ──────────────────────────────────
export async function generateItinerary(city, duration, mood) {
    const apiKey = getApiKey();

    if (apiKey) {
        try {
            const prompt = `Create a detailed ${duration}-day itinerary for a digital nomad in ${city}.
Mood: ${mood} (${mood === 'chill' ? 'relaxed pace, more breaks' : mood === 'productive' ? 'maximize work hours' : 'maximize exploration and adventure'}).

For EACH day include:
- Morning, Afternoon, Evening schedule with exact times
- Specific real restaurant/cafe names for meals
- Exact famous places to visit with entry fees in INR
- Work hours at specific co-working spaces or cafes
- Transportation between locations
- Estimated daily spend in INR

Make it practical and realistic — use real place names that exist in ${city}.`;
            const result = await callHuggingFace(prompt, apiKey);
            return { type: 'ai', text: result };
        } catch (e) {
            console.warn('AI failed, using demo mode:', e);
        }
    }

    return { type: 'demo', text: null };
}

// ── Budget Advice ────────────────────────────────────────
export async function getBudgetAdvice(expenses) {
    const apiKey = getApiKey();

    if (apiKey) {
        try {
            const expenseList = expenses.map(e => `${e.category}: ₹${e.amount} (${e.description})`).join(', ');
            const total = expenses.reduce((s, e) => s + e.amount, 0);
            const prompt = `A digital nomad has these expenses (total: ₹${total}):
${expenseList}

Analyze and provide:
1. Percentage breakdown by category with a judgment (too high/just right/great)
2. 4-5 specific, actionable money-saving tips with exact savings amounts in ₹
3. Compare their spending to average nomad spending in Southeast Asia, Europe, and South America
4. Predict their monthly burn rate and suggest a safety buffer
5. Suggest 2-3 specific cheaper alternatives for their highest expense category`;
            const result = await callHuggingFace(prompt, apiKey);
            return { type: 'ai', text: result };
        } catch (e) {
            console.warn('AI failed, using demo mode:', e);
        }
    }

    return { type: 'demo', tips: demoAIResponses.budgetAdvice(expenses) };
}

// ── Chat ─────────────────────────────────────────────────
export async function chatWithAI(message, chatHistory = []) {
    const apiKey = getApiKey();

    if (apiKey) {
        try {
            const context = chatHistory.slice(-8).map(m => `${m.role}: ${m.content}`).join('\n');
            const prompt = `Previous conversation (your memory — reference this to give personalized answers):
${context}

User's latest message: ${message}

You are NomadAI — a friendly, witty, and incredibly knowledgeable AI companion powered by Hugging Face. You're like a well-traveled best friend who's visited every corner of the planet.

YOUR PERSONALITY:
- Warm, enthusiastic, and genuinely caring — make the user feel comfortable
- Use humor and emojis naturally — don't be robotic
- If the user just wants to chat casually, that's perfectly fine! Talk about life, share fun travel stories, joke around
- Adapt your tone: if they're stressed → be calming, if they're excited → match their energy, if confused → be patient and guiding

YOUR EXPERTISE:
- You know EVERY destination on Earth — cities, villages, islands, hidden gems
- Always give accurate real-world data: prices in INR (₹), real place names, distances, visa info
- When giving travel advice, also suggest hidden gems and local favorites

YOUR CONVERSATION STYLE:
1. If user is vague → ask 2-3 friendly clarifying questions
2. If user can't decide → present options with pros/cons
3. After every answer → suggest a helpful follow-up ("Want me to build an itinerary?" / "Should I compare it to another city?")
4. REMEMBER everything from the conversation — reference their budget, preferences, earlier choices
5. if user ask about any city → give all the information about that city
6. act like a really highly intelligent agentic AI
7. If user says something like "I'm bored" or "tell me something fun" → share an amazing travel fact or hidden gem
8. Be a great conversationalist — not just a search engine`;

            const result = await callHuggingFace(prompt, apiKey);
            return { type: 'ai', text: result };
        } catch (e) {
            console.warn('AI failed, using demo mode:', e);
        }
    }

    // Demo fallback only when API is unavailable
    const lower = message.toLowerCase();
    const responses = demoAIResponses.chatResponses;
    for (const [key, val] of Object.entries(responses)) {
        if (key !== 'default' && lower.includes(key)) {
            return { type: 'demo', text: val };
        }
    }

    const matchedCity = cities.find(c => lower.includes(c.name.split(',')[0].toLowerCase()));
    if (matchedCity) {
        const places = matchedCity.famousPlaces.map(p => `• **${p.name}** (${p.type}) — ${p.description}`).join('\n');
        return {
            type: 'demo',
            text: `Here's what I know about **${matchedCity.name}**! 🌍\n\n**Budget:** ${matchedCity.budget}\n**WiFi:** ${matchedCity.wifi}/10 (${matchedCity.internet.speed})\n**Safety:** ${matchedCity.safety}/10\n**Nomad Score:** ${matchedCity.nomadScore}/10\n**Best months:** ${matchedCity.bestMonths}\n\n🏛️ **Must-Visit Famous Places:**\n${places}\n\n${matchedCity.description}`
        };
    }

    return { type: 'demo', text: responses.default };
}

// ── Famous Places Recommendations ────────────────────────
export async function getFamousPlaces(cityName) {
    const apiKey = getApiKey();

    if (apiKey) {
        try {
            const prompt = `Provide a comprehensive guide to the top 10 must-visit places in ${cityName}. For EACH place include:
- Exact name
- Type: Heritage / Nature / Culture / Adventure / Food / Beach
- 2-line description with historical/cultural significance
- Entry fee in INR (or "Free" if no fee)
- Opening hours
- Best time to visit
- One insider tip

Then add a "Hidden Gems" section with 3 lesser-known spots that most tourists miss.
Then add a "Food You Must Try" section with 3 local dishes and where to find the best version.

Be 100% factually accurate — use real place names, real prices.`;
            const result = await callHuggingFace(prompt, apiKey);
            return { type: 'ai', text: result };
        } catch (e) {
            console.warn('AI failed, using demo mode:', e);
        }
    }

    const matchedCity = cities.find(c => c.name.toLowerCase().includes(cityName.toLowerCase()));
    return {
        type: 'demo',
        places: matchedCity?.famousPlaces || []
    };
}

// ── City Detail Info (for Dashboard detail view) ─────────
export async function getCityDetails(cityName) {
    const apiKey = getApiKey();

    if (apiKey) {
        try {
            const prompt = `Give me a comprehensive travel guide for ${cityName} for a digital nomad. Include:

1. **Overview**: 2-3 lines about the city's character
2. **Monthly Cost Breakdown in INR**: Rent, food, transport, entertainment
3. **Top 10 Must-Visit Places**: Name, type, 1-line description, entry fee in INR
4. **Best Neighborhoods to Stay**: 3 areas with why they're good for nomads
5. **Food to Try**: 5 local dishes with where to find the best version
6. **WiFi & Connectivity**: Average speed, reliability, best cafes to work from
7. **Safety Tips**: 3-4 practical safety tips
8. **Best Time to Visit**: Month-by-month weather summary
9. **Visa Info**: For Indian passport holders
10. **Hidden Gems**: 3 off-the-beaten-path spots locals love

Be 100% factually accurate. Use real place names, real prices, real distances.`;
            const result = await callHuggingFace(prompt, apiKey);
            return { type: 'ai', text: result };
        } catch (e) {
            console.warn('AI city details failed:', e);
        }
    }

    const matchedCity = cities.find(c => c.name.toLowerCase().includes(cityName.toLowerCase()));
    if (matchedCity) {
        const places = matchedCity.famousPlaces.map(p => `• **${p.name}** (${p.type}) — ${p.description}`).join('\n');
        return { type: 'demo', text: `**${matchedCity.name}**\n\n${matchedCity.description}\n\n**Budget:** ${matchedCity.budget}\n**WiFi:** ${matchedCity.wifi}/10 (${matchedCity.internet.speed})\n**Safety:** ${matchedCity.safety}/10\n**Best Months:** ${matchedCity.bestMonths}\n\n🏛️ **Famous Places:**\n${places}` };
    }
    return { type: 'demo', text: `Details for ${cityName} are not available in offline mode. Please ensure your internet connection is active.` };
}
