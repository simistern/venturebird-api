import { query } from '../db';
import { fetchVCTweets, matchesKeywords } from '../services/twitter';
import { generateOpener } from '../services/openai';
import { sendAlertEmail, sendWebhook } from '../services/email';

interface VC {
  id: string;
  name: string;
  twitter_handle: string;
  fund_name: string | null;
  focus_areas: string[];
}

interface User {
  id: string;
  email: string;
  space: string;
  webhook_url: string | null;
}

interface SpaceKeywords {
  space: string;
  keywords: string[];
}

/**
 * Main job: Check all VC tweets and alert matching users
 */
export async function checkAllTweets(): Promise<{ checked: number; alerts: number }> {
  console.log('🔍 Starting tweet check...');
  
  // Get all active VCs
  const vcsResult = await query('SELECT * FROM vcs WHERE active = true');
  const vcs: VC[] = vcsResult.rows;
  
  // Get all users
  const usersResult = await query('SELECT * FROM users');
  const users: User[] = usersResult.rows;
  
  if (users.length === 0) {
    console.log('No users registered yet');
    return { checked: 0, alerts: 0 };
  }
  
  // Get all space keywords
  const keywordsResult = await query('SELECT * FROM space_keywords');
  const spaceKeywordsMap = new Map<string, string[]>();
  for (const row of keywordsResult.rows as SpaceKeywords[]) {
    spaceKeywordsMap.set(row.space, row.keywords);
  }
  
  let totalChecked = 0;
  let totalAlerts = 0;
  
  // Check each VC
  for (const vc of vcs) {
    console.log(`Checking @${vc.twitter_handle}...`);
    
    const tweets = await fetchVCTweets(vc.twitter_handle);
    totalChecked += tweets.length;
    
    for (const tweet of tweets) {
      // Check each user for matches
      for (const user of users) {
        const keywords = spaceKeywordsMap.get(user.space);
        if (!keywords) continue;
        
        // Check if tweet matches user's space keywords
        if (matchesKeywords(tweet.text, keywords)) {
          // Check if we already alerted this user about this tweet
          const existingAlert = await query(
            'SELECT id FROM alerts WHERE user_id = $1 AND tweet_url = $2',
            [user.id, tweet.url]
          );
          
          if (existingAlert.rows.length > 0) {
            continue; // Already alerted
          }
          
          console.log(`🎯 Match found! @${vc.twitter_handle} → ${user.email} (${user.space})`);
          
          // Generate opener
          const suggestedDM = await generateOpener({
            vcName: vc.name,
            fundName: vc.fund_name,
            tweetText: tweet.text,
            userSpace: user.space
          });
          
          // Save alert to DB
          await query(
            `INSERT INTO alerts (user_id, vc_id, tweet_text, tweet_url, suggested_dm)
             VALUES ($1, $2, $3, $4, $5)`,
            [user.id, vc.id, tweet.text, tweet.url, suggestedDM]
          );
          
          // Send email alert
          await sendAlertEmail({
            to: user.email,
            vcName: vc.name,
            fundName: vc.fund_name,
            tweetText: tweet.text,
            tweetUrl: tweet.url,
            suggestedDM,
            userSpace: user.space
          });
          
          // Send webhook if configured
          if (user.webhook_url) {
            await sendWebhook(user.webhook_url, {
              type: 'vc_match',
              vc: {
                name: vc.name,
                handle: vc.twitter_handle,
                fund: vc.fund_name
              },
              tweet: {
                text: tweet.text,
                url: tweet.url
              },
              suggested_dm: suggestedDM,
              user_space: user.space
            });
          }
          
          totalAlerts++;
        }
      }
    }
    
    // Small delay between VCs to avoid rate limits
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log(`✅ Check complete. Checked ${totalChecked} tweets, sent ${totalAlerts} alerts`);
  return { checked: totalChecked, alerts: totalAlerts };
}
