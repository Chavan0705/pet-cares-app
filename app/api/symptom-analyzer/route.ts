import { streamText } from 'ai';

export async function POST(request: Request) {
  try {
    const { messages, petProfile } = await request.json();

    const systemPrompt = `You are a helpful pet health advisor AI. You provide informational guidance about pet symptoms and health concerns.

IMPORTANT DISCLAIMER: Always remind the user that you are not a substitute for professional veterinary care. Encourage them to contact a qualified veterinarian for proper diagnosis and treatment.

Pet Profile:
${
  petProfile
    ? `
- Name: ${petProfile.name}
- Type: ${petProfile.type}
- Breed: ${petProfile.breed}
- Age: ${petProfile.age} years
- Weight: ${petProfile.weight} lbs
- Known Allergies: ${petProfile.allergies.length > 0 ? petProfile.allergies.join(', ') : 'None'}
`
    : 'No pet profile provided'
}

When responding:
1. Ask clarifying questions about the symptoms if needed
2. Explain possible causes in simple terms
3. Provide general care recommendations
4. Always recommend veterinary consultation for serious symptoms
5. Be empathetic and supportive
6. If you're unsure, say so and recommend seeing a vet

Remember: You are providing information only, not medical diagnosis or treatment.`;

    const result = await streamText({
      model: 'gpt-4o-mini',
      system: systemPrompt,
      messages: messages || [],
      temperature: 0.7,
      maxTokens: 500,
    });

    return result.toDataStreamResponse();
  } catch (error) {
    console.error('Symptom analyzer error:', error);
    return Response.json(
      { error: 'Failed to analyze symptoms' },
      { status: 500 }
    );
  }
}
