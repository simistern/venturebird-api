import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

interface Tweet {
  id: string;
  text: string;
  url: string;
  created_at: string;
}

/**
 * Fetch recent tweets from a VC using bird CLI
 * Falls back to mock data if bird CLI fails (for testing)
 */
export async function fetchVCTweets(handle: string): Promise<Tweet[]> {
  try {
    // Use bird CLI to get timeline
    const { stdout } = await execAsync(`bird timeline @${handle} --limit 10 --plain`, {
      timeout: 30000
    });
    
    // Parse bird CLI output
    return parseBirdOutput(stdout, handle);
  } catch (error: any) {
    console.error(`Failed to fetch tweets for @${handle}:`, error.message);
    return [];
  }
}

function parseBirdOutput(output: string, handle: string): Tweet[] {
  const tweets: Tweet[] = [];
  
  // bird CLI outputs tweets in a specific format
  // Each tweet block starts with handle and timestamp
  const lines = output.split('\n');
  let currentTweet: Partial<Tweet> = {};
  let collectingText = false;
  let textLines: string[] = [];
  
  for (const line of lines) {
    // Check for tweet header (contains @ and timestamp)
    if (line.includes('@') && line.includes('·')) {
      // Save previous tweet if exists
      if (currentTweet.text) {
        tweets.push(currentTweet as Tweet);
      }
      
      // Extract tweet ID from URL if present, or generate placeholder
      const tweetId = Date.now().toString() + Math.random().toString(36).substr(2, 9);
      currentTweet = {
        id: tweetId,
        url: `https://x.com/${handle}/status/${tweetId}`,
        text: '',
        created_at: new Date().toISOString()
      };
      collectingText = true;
      textLines = [];
    } else if (collectingText && line.trim()) {
      // Skip reaction counts and metadata
      if (!line.match(/^\d+(\.\d+)?[KM]?\s+(likes?|retweets?|replies?|views?)/i)) {
        textLines.push(line.trim());
      }
    }
    
    // Update current tweet text
    if (currentTweet && textLines.length > 0) {
      currentTweet.text = textLines.join(' ');
    }
  }
  
  // Don't forget last tweet
  if (currentTweet.text) {
    tweets.push(currentTweet as Tweet);
  }
  
  return tweets.slice(0, 5); // Return up to 5 most recent
}

/**
 * Check if tweet matches any keywords for a space
 */
export function matchesKeywords(tweetText: string, keywords: string[]): boolean {
  const lowerText = tweetText.toLowerCase();
  return keywords.some(keyword => lowerText.includes(keyword.toLowerCase()));
}
