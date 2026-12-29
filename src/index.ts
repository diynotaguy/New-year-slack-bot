import { App } from "@slack/bolt";
import {config} from "dotenv";

config();

const app = new App({
	token: process.env.SLACK_BOT_TOKEN!,
	signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say (`Heyy there welcome <@${event.user}>! Here for the New Year's cheer?`)
        }
    })

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your slack bot is running!');
})();



app.message(':clinking_glasses:', async ({ message, say }) => {
  // Handle only newly posted messages here
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Cheers, <@${message.user}> :clinking_glasses: Happy New Year!!`);
  }
})
app.message(':champagne:', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Cheers, <@${message.user}> :clinking_glasses: Happy New Year!!`);
  }
});