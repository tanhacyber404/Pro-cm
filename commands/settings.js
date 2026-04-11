const fs = require('fs');

function readJsonSafe(path, fallback) {
    try {
        const txt = fs.readFileSync(path, 'utf8');
        return JSON.parse(txt);
    } catch (_) {
        return fallback;
    }
}

const isOwnerOrSudo = require('../lib/isOwner');

async function settingsCommand(sock, chatId, message) {
    try {
        const senderId = message.key.participant || message.key.remoteJid;
        const isOwner = await isOwnerOrSudo(senderId, sock, chatId);

        if (!message.key.fromMe && !isOwner) {
            await sock.sendMessage(chatId, {
                text: '❌ Only bot owner can use this command!'
            }, { quoted: message });
            return;
        }

        const isGroup = chatId.endsWith('@g.us');
        const dataDir = './data';

        const mode = readJsonSafe(`${dataDir}/messageCount.json`, { isPublic: true });
        const autoStatus = readJsonSafe(`${dataDir}/autoStatus.json`, { enabled: false });
        const autoread = readJsonSafe(`${dataDir}/autoread.json`, { enabled: false });
        const autotyping = readJsonSafe(`${dataDir}/autotyping.json`, { enabled: false });
        const pmblocker = readJsonSafe(`${dataDir}/pmblocker.json`, { enabled: false });
        const anticall = readJsonSafe(`${dataDir}/anticall.json`, { enabled: false });

        const userGroupData = readJsonSafe(`${dataDir}/userGroupData.json`, {
            antilink: {}, antibadword: {}, welcome: {}, goodbye: {}, chatbot: {}, antitag: {}
        });

        const autoReaction = Boolean(userGroupData.autoReaction);

        const groupId = isGroup ? chatId : null;

        const antilinkOn = groupId ? Boolean(userGroupData.antilink?.[groupId]) : false;
        const antibadwordOn = groupId ? Boolean(userGroupData.antibadword?.[groupId]) : false;
        const welcomeOn = groupId ? Boolean(userGroupData.welcome?.[groupId]) : false;
        const goodbyeOn = groupId ? Boolean(userGroupData.goodbye?.[groupId]) : false;
        const chatbotOn = groupId ? Boolean(userGroupData.chatbot?.[groupId]) : false;
        const antitagCfg = groupId ? userGroupData.antitag?.[groupId] : null;

        const text = `
╔═══〔 ⚙️ 𝗦𝗡𝗥𝗗𝗥𝗜𝗟𝗟-𝗠𝗗 𝗗𝗔𝗦𝗛𝗕𝗢𝗔𝗥𝗗 ⚙️ 〕═══╗

📊 *SYSTEM STATUS*
────────────────────
🔘 Mode        : ${mode.isPublic ? 'PUBLIC 🌍' : 'PRIVATE 🔒'}
📡 Auto Status : ${autoStatus.enabled ? 'ON ✅' : 'OFF ❌'}
👀 Autoread    : ${autoread.enabled ? 'ON ✅' : 'OFF ❌'}
⌨️ Autotyping  : ${autotyping.enabled ? 'ON ✅' : 'OFF ❌'}
🚫 PM Blocker  : ${pmblocker.enabled ? 'ON ✅' : 'OFF ❌'}
📞 Anticall    : ${anticall.enabled ? 'ON ✅' : 'OFF ❌'}
⚡ Auto React  : ${autoReaction ? 'ON ✅' : 'OFF ❌'}

${groupId ? `
👥 *GROUP SETTINGS*
────────────────────
🧷 Antilink    : ${antilinkOn ? 'ON ✅' : 'OFF ❌'}
💬 Antibadword : ${antibadwordOn ? 'ON ✅' : 'OFF ❌'}
👋 Welcome     : ${welcomeOn ? 'ON ✅' : 'OFF ❌'}
👋 Goodbye     : ${goodbyeOn ? 'ON ✅' : 'OFF ❌'}
🤖 Chatbot     : ${chatbotOn ? 'ON ✅' : 'OFF ❌'}
🏷 Antitag     : ${antitagCfg?.enabled ? 'ON ✅' : 'OFF ❌'}
` : `
ℹ️ Group settings appear only inside groups
`}

╚══════════════════════════════════════╝
`.trim();

        await sock.sendMessage(chatId, {
            text
        }, { quoted: message });

    } catch (error) {
        console.error('Error in settings command:', error);
        await sock.sendMessage(chatId, {
            text: '❌ Failed to read SnrDrill-MD settings.'
        }, { quoted: message });
    }
}

module.exports = settingsCommand;