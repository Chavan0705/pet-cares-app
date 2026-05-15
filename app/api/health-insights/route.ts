import { generateText } from 'ai';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    const { text } = await generateText({
      model: 'gpt-4o-mini',
      prompt: prompt || 'Provide a general pet health assessment',
      temperature: 0.7,
      maxTokens: 1000,
    });

    return Response.json({ text });
  } catch (error) {
    console.error('Health insights error:', error);
    return Response.json(
      { error: 'Failed to generate health insights' },
      { status: 500 }
    );
  }
}
