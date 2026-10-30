import React, { useState } from 'react';
import { OpenRouter } from "@openrouter/sdk";

export interface ReferenceLookupParams {
  domain: string;
  topic: string;
  subtopic?: string;
  context?: string;
  apiKey?: string;
}

export async function fetchReferenceLookup({
  domain,
  topic,
  subtopic = '',
  context = '',
  apiKey,
}: ReferenceLookupParams): Promise<string> {
  const resolvedApiKey =
    apiKey ||
    process.env.OPENROUTER_API_KEY || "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"

  const client = new OpenRouter({ apiKey: resolvedApiKey });

  const effectiveDomain = domain || 'information technology';
  const effectiveContext = context || 'software architecture and system design';
  const effectiveSubtopic = subtopic || 'general reference';

  const response = await client.chat.send({
    chatRequest: {
      model: 'openrouter/auto',
      messages: [
        {
          role: 'system',
          content: `You are an expert in the domain of ${effectiveDomain} and are providing a reference for a given topic and subtopic within the context: ${effectiveContext}. The first line of the reference response should briefly explain the subtopic, if provided.
The reference response should be in the form of a markdown formatted text, conversational in tone, with 50-60 words or 5-6 bullet points. Ensure compatiblity with MDX. Avoid code snippets when possible. This is a FYI type of reference.`,
        },
        {
          role: 'user',
          content: `domain: ${effectiveDomain} topic: ${topic}, subtopic: ${effectiveSubtopic}, context: ${effectiveContext}`,
        },
      ],
    },
  });

  const choice = response?.choices?.[0];
  const content = choice?.message?.content;
  if (!content) {
    throw new Error('No content returned from OpenRouter API');
  }

  if (typeof content === 'string') {
    return content;
  }
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === 'object' && part && 'text' in part ? (part as any).text : ''))
      .join('');
  }
  return String(content);
}

export default function ReferenceLookup({
  domain,
  topic,
  subtopic,
  context,
}: {
  domain: string;
  topic: string;
  subtopic: string;
  context: string;
}) {
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClick = async () => {
    setLoading(true);
    setError(null);
    try {
      const content = await fetchReferenceLookup({ domain, topic, subtopic, context });
      setResult(content);
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={handleClick} disabled={loading}>
        {loading ? 'Generating...' : 'Generate Reference'}
      </button>
      {error && <div style={{ color: 'red' }}>Error: {error}</div>}
      {result && <div style={{ marginTop: '10px', whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{result}</div>}
    </div>
  );
}

