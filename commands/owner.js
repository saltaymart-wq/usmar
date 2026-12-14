'use strict';

const fs = require('fs');
const path = require('path');
const settings = require('../settings');

async function ownerCommand(sock, from, msg) {
    const rawNumber = settings.ownerNumber && !settings.ownerNumber.includes('nmbr') && !settings.ownerNumber.includes('HERE')
        ? settings.ownerNumber.replace(/[^0-9]/g, '')
        : '923319336076';

    const formattedNumber = rawNumber.length >= 10 
        ? `+${rawNumber.slice(0, 2)} ${rawNumber.slice(2, 5)} ${rawNumber.slice(5)}`
        : `+${rawNumber}`;

    const channelLink = settings.channelLink || 'https://whatsapp.com/channel/0029VbDC7GiKAwEoo54EPe2o';
    const websiteUrl = settings.websiteUrl || channelLink;

    const ownerText =
`╭━━━〔 👑 *${settings.ownerName || 'Usmar'} — DEVELOPER* 〕━━━┈⊷
┃ 👤 *Name:* ${settings.ownerName || 'Usmar'}
┃ 📱 *Number:* ${formattedNumber}
┃ 🤖 *Bot:* ${settings.botName || 'USMAR MD'} · v2.0 Premium
╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━┈⊷

⚡ *DIRECT ACTIONS (TAP TO OPEN)* ⚡

📢 *Official Channel:*
${channelLink}

🌐 *Website / Link:*
${websiteUrl}

↩ *Main Commands Menu:*
.menu

───────────────────────
🚀 *Crafted with ❤️ by ${settings.ownerName || 'Usmar'}*`;

    const channelContext = settings.newsletterJid
        ? {
            forwardingScore: 999,
            isForwarded: true,
            forwardedNewsletterMessageInfo: {
                newsletterJid: settings.newsletterJid,
                newsletterName: settings.botName || 'USMAR MD',
                serverMessageId: 1
            }
        }
        : {};

    let imagePayload = null;
    const localImgPath = path.join(__dirname, '..', 'media', 'menu.png');
    if (fs.existsSync(localImgPath)) {
        try { imagePayload = fs.readFileSync(localImgPath); } catch {}
    }
    if (!imagePayload && settings.menuImage) {
        const trimmed = settings.menuImage.trim();
        if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
            imagePayload = { url: trimmed };
        } else if (fs.existsSync(trimmed)) {
            imagePayload = fs.readFileSync(trimmed);
        }
    }

    try {
        if (imagePayload) {
            await sock.sendMessage(from, { image: imagePayload, caption: ownerText, contextInfo: channelContext }, { quoted: msg });
        } else {
            await sock.sendMessage(from, { text: ownerText, contextInfo: channelContext }, { quoted: msg });
        }
    } catch (err) {
        console.error('[ownerCommand] Send failed:', err.message);
        await sock.sendMessage(from, { text: ownerText }, { quoted: msg }).catch(() => {});
    }
}

module.exports = ownerCommand;
