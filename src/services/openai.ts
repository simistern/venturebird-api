import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

interface OpenerParams {
  vcName: string;
  fundName: string | null;
  tweetText: string;
  userSpace: string;
}

/**
 * Generate a personalized DM opener based on VC's tweet
 */
export async function generateOpener(params: OpenerParams): Promise<string> {
  const { vcName, fundName, tweetText, userSpace } = params;
  
  const prompt = `You are helping a startup founder craft a warm DM to a VC.

VC: ${vcName} from ${fundName || 'their fund'}
Their tweet: "${tweetText}"
Founder's space: ${userSpace}

Write a brief, natural DM (2-3 sentences) that:
1. References their specific tweet
2. Connects it to what the founder is building
3. Asks for a quick chat

Keep it casual, not salesy. No "I hope this finds you well."`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
      temperature: 0.8
    });
    
    return response.choices[0]?.message?.content?.trim() || 'Failed to generate opener';
  } catch (error: any) {
    console.error('OpenAI error:', error.message);
    throw new Error('Failed to generate opener');
  }
}
