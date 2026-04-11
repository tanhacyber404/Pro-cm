const settings = require('../settings');
const fs = require('fs');
const path = require('path');

async function helpCommand(sock, chatId, message) {

const helpMessage = `
╔═══〔 👑 𝗦𝗻𝗿𝗗𝗿𝗶𝗹𝗹-𝗠𝗗 👑 〕═══╗
┃ 👤 Owner: ${settings.botOwner || 'Naty'}
┃ 🧩 Version: ${settings.version || '4.0.6'}
┃ 🌐 Mode: ${settings.mode || 'public'}
╚═══════════════════════╝

╭───〔 📌 GENERAL 〕───╮
│ .menu | .help | .ping | .alive
│ .tts | .owner | .joke | .quote
│ .fact | .weather | .news
│ .attp | .lyrics | .8ball
│ .groupinfo | .admins | .vv
│ .trt | .ss | .jid | .url
╰────────────────────╯

╭───〔 👮 ADMIN 〕───╮
│ .ban | .kick | .promote | .demote
│ .mute | .unmute | .delete
│ .warn | .warnings
│ .antilink | .antibadword
│ .clear | .tag | .tagall
│ .hidetag | .chatbot
│ .resetlink | .antitag
│ .welcome | .goodbye
│ .setgdesc | .setgname | .setgpp
╰────────────────────╯

╭───〔 🔒 OWNER 〕───╮
│ .mode | .clearsession | .update
│ .antidelete | .cleartmp
│ .settings | .setpp
│ .autoreact | .autotyping
│ .autoread | .anticall
│ .pmblocker | .mention
╰────────────────────╯

╭───〔 🎨 MEDIA 〕───╮
│ .blur | .sticker | .simage
│ .removebg | .remini | .crop
│ .tgsticker | .meme
│ .take | .emojimix
│ .igs | .igsc
╰────────────────────╯

╭───〔 🎮 GAMES 〕───╮
│ .tictactoe | .hangman
│ .guess | .trivia | .answer
│ .truth | .dare
╰────────────────────╯

╭───〔 🤖 AI 〕───╮
│ .gpt | .gemini
│ .imagine | .flux | .sora
╰────────────────────╯

╭───〔 🎯 FUN 〕───╮
│ .compliment | .insult | .flirt
│ .shayari | .goodnight | .roseday
│ .character | .ship | .simp
│ .stupid
╰────────────────────╯

╭───〔 🔤 TEXTMAKER 〕───╮
│ .metallic | .ice | .snow
│ .matrix | .neon | .devil
│ .purple | .thunder
│ .glitch | .fire
╰────────────────────╯

╭───〔 📥 DOWNLOAD 〕───╮
│ .play | .song | .spotify
│ .instagram | .facebook
│ .tiktok | .video | .ytmp4
╰────────────────────╯

╭───〔 🎌 ANIME 〕───╮
│ .hug | .kiss | .pat
│ .cry | .poke | .wink
│ .facepalm
╰────────────────────╯

╭───〔 💻 GITHUB 〕───╮
│ .git | .github | .repo
│ .script | .sc
╰────────────────────╯

╭───〔 🧩 EXTRA 〕───╮
│ .heart | .horny | .circle
│ .lgbt | .lolice | .namecard
│ .oogway | .tweet | .jail
│ .triggered
╰────────────────────╯

━━━━━━━━━━━━━━━━━━━━━
> Powered by DRILL BOT
> Developed by Naty
> Inspired by Chris Gaaju
`;

    try {
        const imagePath = path.join(__dirname, '../assets/bot_image.jpg');

        if (fs.existsSync(imagePath)) {
            const imageBuffer = fs.readFileSync(imagePath);

            await sock.sendMessage(chatId, {
                image: imageBuffer,
                caption: helpMessage,
                contextInfo: {
                    forwardingScore: 1,
                    isForwarded: true,
                    forwardedNewsletterMessageInfo: {
                        newsletterJid: '120363426004427205@newsletter',
                        newsletterName: 'SnrDrill-MD',
                        serverMessageId: -1
                    }
                }
            }, { quoted: message });

        } else {
            await sock.sendMessage(chatId, { text: helpMessage });
        }

    } catch (error) {
        console.error('Error in help command:', error);
        await sock.sendMessage(chatId, { text: helpMessage });
    }
}

module.exports = helpCommand;