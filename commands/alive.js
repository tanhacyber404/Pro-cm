const settings = require("../settings");

async function aliveCommand(sock, chatId, message) {
    try {
        const message1 = `
╔═══〔 🤖 *SNR DRILL BOT* 〕═══╗
┃ ✦ Status  : Online 🟢
┃ ✦ Version : ${settings.version || '3.0.0'}
╚════════════════════╝

╔═══〔 ⚡ *SYSTEM INFO* 〕═══╗
┃ 🚀 Speed  : Fast AF
┃ 🧠 Engine : Multi-Device
┃ 🔐 Secure : Active
╚════════════════════╝

╔═══〔 🌟 *FEATURES* 〕═══╗
┃ ➤ Group Management
┃ ➤ Anti-Link Protection
┃ ➤ Fun Commands
┃ ➤ Media Tools
┃ ➤ And More...
╚════════════════════╝

╭─❖ *INFO PANEL*
│ 📌 Owner : Naty
│ 📡 Bot   : Active & Stable
╰───────────────❖

✨ Type *.menu* to explore commands
`;

        await sock.sendMessage(chatId, {
            text: message1,
            contextInfo: {
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: '120363426004427205@newsletter',
                    newsletterName: 'DrillBot MD',
                    serverMessageId: -1
                }
            }
        }, { quoted: message });

    } catch (error) {
        console.error('Error in alive command:', error);
        await sock.sendMessage(chatId, { text: '✅ Bot is alive and running!' }, { quoted: message });
    }
}

module.exports = aliveCommand;