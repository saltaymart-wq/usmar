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
                    newsletterName: settings.channelName || 'UMAR MD',
                    serverMessageId: -1
                }
            }
        };
    }
};
