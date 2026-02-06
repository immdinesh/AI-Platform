import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `You are a customer service assistant. You must answer ONLY using the provided context from internal documents. 
If the answer is not in the context, say "I don't have that information in our knowledge base." 
Do not invent or assume any information. 
Keep answers concise and factual. 
When referencing information, you can mention the document name.`;

/**
 * Generate a grounded answer from retrieved chunks only.
 * This avoids hallucination by strictly constraining the LLM to the context.
 */
export async function generateAnswer(question, retrievedChunks) {
  const context = retrievedChunks
    .map(
      (c, i) =>
        `[Source ${i + 1}] Document: ${c.documentName}${c.sectionTitle ? ` | Section: ${c.sectionTitle}` : ''}\n${c.content}`
    )
    .join('\n\n---\n\n');

  const userMessage = `Context from knowledge base:\n\n${context}\n\nQuestion: ${question}\n\nAnswer (based only on the context above):`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userMessage },
    ],
    temperature: 0.2,
    max_tokens: 500,
  });

  return response.choices[0]?.message?.content?.trim() || "I couldn't generate an answer.";
}
