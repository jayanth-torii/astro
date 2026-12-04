/**
 * Shared rule for every reading the AI produces (horoscopes, Kundli, matching,
 * doshas, palm/face readings, astrologer chat).
 *
 * Readings used to be told to be "positive" / "encouraging", so every answer
 * read like good news. Real Jyotish weighs benefic and malefic influences;
 * this keeps the AI honest: favourable AND unfavourable, in proportion.
 *
 * Plain text only: it is placed inside Handlebars prompt templates, so it must
 * never contain "{{".
 */
export const BALANCED_READING = `READING STYLE (follow strictly):
- Give a balanced, honest reading like a real Vedic astrologer, not a flattering one. Do not make everything positive.
- Cover BOTH sides: the favourable influences (opportunities, strengths, good periods) AND the unfavourable ones (challenges, weaknesses, risks, delays, difficult periods, areas that need care).
- Let the chart decide the proportion. If the indications are mostly difficult, say so plainly; if mostly good, still name at least one real caution. Never invent problems or hide them.
- Be specific about the downside (for example: "a tense phase in relationships around mid-month", "money may leak through impulsive spending") instead of vague phrases like "minor challenges".
- For every caution, add one practical step or traditional remedy, so the reading is honest but not fear-mongering.
- Do not predict death, serious illness, accidents or disasters, and do not give medical, legal or financial advice. Phrase sensitive areas as tendencies to watch, not certainties.`;
