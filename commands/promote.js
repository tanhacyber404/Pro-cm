const { isAdmin } = require('../lib/isAdmin');

// Manual promote command
async function promoteCommand(sock, chatId, mentionedJids, message) {
    let userToPromote = [];

    if (mentionedJids && mentionedJids.length > 0) {
        userToPromote = mentionedJids;
    } else if (message.message?.extendedTextMessage?.contextInfo?.participant) {
        userToPromote = [message.message.extendedTextMessage.contextInfo.participant];
    }

    if (userToPromote.length === 0) {
        await sock.sendMessage(chatId, {
            text: '❌ Please mention or reply to a user to promote.'
        });
        return;
    }

    try {
        await sock.groupParticipantsUpdate(chatId, userToPromote, "promote");

        const users = userToPromote.map(jid => `@${jid.split('@')[0]}`).join('\n• ');

        const promoterJid = sock.user.id;

        const text = `
╔═══〔 ⚡ 𝗦𝗻𝗿𝗗𝗿𝗶𝗹𝗹-𝗠𝗗 ⚡ 〕═══╗
┃ 📌 *GROUP PROMOTION*
╚═══════════════════════╝

👥 *Promoted User${userToPromote.length > 1 ? 's' : ''}:*
• ${users}

👑 *Promoted By:* @${promoterJid.split('@')[0]}
📅 *Date:* ${new Date().toLocaleString()}

╚═══════════════════════╝
`.trim();

        await sock.sendMessage(chatId, {
            text,
            mentions: [...userToPromote, promoterJid]
        });

    } catch (error) {
        console.error('Error in promote command:', error);
        await sock.sendMessage(chatId, {
            text: '❌ Failed to promote user(s)!'
        });
    }
}

// Auto promotion event
async function handlePromotionEvent(sock, groupId, participants, author) {
    try {
        if (!Array.isArray(participants) || participants.length === 0) return;

        const promotedUsers = participants.map(jid => {
            const jidString = typeof jid === 'string' ? jid : (jid.id || jid.toString());
            return `@${jidString.split('@')[0]}`;
        });

        let promotedBy;
        let mentionList = participants.map(jid =>
            typeof jid === 'string' ? jid : (jid.id || jid.toString())
        );

        if (author) {
            const authorJid = typeof author === 'string' ? author : (author.id || author.toString());
            promotedBy = `@${authorJid.split('@')[0]}`;
            mentionList.push(authorJid);
        } else {
            promotedBy = 'System';
        }

        const text = `
╔═══〔 ⚡ 𝗦𝗻𝗿𝗗𝗿𝗶𝗹𝗹-𝗠𝗗 ⚡ 〕═══╗
┃ 📌 *AUTO GROUP PROMOTION*
╚═══════════════════════╝

👥 *Promoted User${participants.length > 1 ? 's' : ''}:*
• ${promotedUsers.join('\n• ')}

👑 *Promoted By:* ${promotedBy}
📅 *Date:* ${new Date().toLocaleString()}

╚═══════════════════════╝
`.trim();

        await sock.sendMessage(groupId, {
            text,
            mentions: mentionList
        });

    } catch (error) {
        console.error('Error handling promotion event:', error);
    }
}

module.exports = { promoteCommand, handlePromotionEvent };