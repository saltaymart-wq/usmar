const settings = require('../settings');
module.exports = {
    get channelInfo() {
        if (!settings.newsletterJid) return {};
        return {
            contextInfo: {
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: settings.newsletterJid,
                    newsletterName: settings.channelName || 'USMAR MD',
                    serverMessageId: -1
                }
            }
        };
    }
};
