import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

interface AlertEmailParams {
  to: string;
  vcName: string;
  fundName: string | null;
  tweetText: string;
  tweetUrl: string;
  suggestedDM: string;
  userSpace: string;
}

/**
 * Send an alert email with the suggested DM
 */
export async function sendAlertEmail(params: AlertEmailParams): Promise<boolean> {
  const { to, vcName, fundName, tweetText, tweetUrl, suggestedDM, userSpace } = params;
  
  if (!resend) {
    console.log('📧 Email (mock - no RESEND_API_KEY):', { to, vcName, tweetUrl });
    return true;
  }
  
  try {
    await resend.emails.send({
      from: 'VentureBird <alerts@venturebird.com>',
      to: [to],
      subject: `🐦 ${vcName} tweeted about ${userSpace}!`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #1a1a1a;">Hot lead from ${vcName}</h2>
          <p style="color: #666;">${fundName || 'VC'} just tweeted about something relevant to your ${userSpace} startup:</p>
          
          <div style="background: #f5f8fa; border-left: 4px solid #1da1f2; padding: 16px; margin: 16px 0; border-radius: 4px;">
            <p style="margin: 0; color: #1a1a1a;">"${tweetText}"</p>
            <a href="${tweetUrl}" style="color: #1da1f2; text-decoration: none; font-size: 14px;">View tweet →</a>
          </div>
          
          <h3 style="color: #1a1a1a;">Suggested DM:</h3>
          <div style="background: #e8f5e9; padding: 16px; border-radius: 4px; margin: 16px 0;">
            <p style="margin: 0; color: #1a1a1a; white-space: pre-wrap;">${suggestedDM}</p>
          </div>
          
          <p style="color: #666; font-size: 14px;">
            Copy this opener and send it as a DM on X. Move fast - VCs get flooded with DMs!
          </p>
          
          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;">
          <p style="color: #999; font-size: 12px;">
            VentureBird - Never miss a warm intro opportunity
          </p>
        </div>
      `
    });
    
    console.log(`📧 Alert email sent to ${to}`);
    return true;
  } catch (error: any) {
    console.error('Failed to send email:', error.message);
    return false;
  }
}

/**
 * Send a webhook notification (Slack/Telegram/custom)
 */
export async function sendWebhook(webhookUrl: string, data: any): Promise<boolean> {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    
    return response.ok;
  } catch (error: any) {
    console.error('Webhook failed:', error.message);
    return false;
  }
}
