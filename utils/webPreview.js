'use strict';

/**
 * USMAR MD :: Web Preview Card Generator
 * ============================================================================
 * Generates rich interactive Link Previews with large hero thumbnails.
 *
 * NOTE: Never mix fake forwardedNewsletterMessageInfo (like serverMessageId: -1 or 1)
 * or forwardingScore: 999 with externalAdReply. WhatsApp's server drops fake
 * newsletter forwards resulting in "single tick" delivery failure!
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');
const settings = require('../settings');

let cachedJpegThumbnail = null;
const localJpgPath = path.join(__dirname, '..', 'media', 'menu.png');

try {
    if (fs.existsSync(localJpgPath)) {
        cachedJpegThumbnail = fs.readFileSync(localJpgPath);
    }
} catch (e) {
    console.error('[webPreview] Error reading thumb:', e.message);
}

/**
 * Creates contextInfo with clean externalAdReply web preview
 * @param {Object} custom Optional overrides
 * @returns {Object} contextInfo ready for sock.sendMessage
 */
function getWebPreviewContext(custom = {}) {
    return {
        externalAdReply: {
            title: custom.title || settings.websiteTitle || "USMAR MD | WhatsApp Multi-Device Automation Bot",
            body: custom.body || settings.websiteBody || "USMAR MD created by Usmar",
            mediaType: 1, // IMAGE
            previewType: "PHOTO",
            thumbnailUrl: custom.thumbnailUrl || (String(settings.websiteThumbnail || '').startsWith('http') ? settings.websiteThumbnail : undefined),
            thumbnail: custom.thumbnail || cachedJpegThumbnail,
            sourceUrl: custom.sourceUrl || settings.websiteUrl || settings.channelLink || "https://whatsapp.com/channel/0029VbDC7GiKAwEoo54EPe2o",
            renderLargerThumbnail: custom.renderLargerThumbnail !== false,
            showAdAttribution: true
        }
    };
}

module.exports = {
    getWebPreviewContext,
    getCachedThumbnail: () => cachedJpegThumbnail
};
