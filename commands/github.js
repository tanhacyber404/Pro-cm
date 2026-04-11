const moment = require('moment-timezone');
const fetch = require('node-fetch');
const fs = require('fs');
const path = require('path');

async function githubCommand(sock, chatId, message) {
  try {
    const res = await fetch('https://api.github.com/repos/nm6978/SnrDrill-MD');
    if (!res.ok) throw new Error('Error fetching repository data');
    const json = await res.json();

    let txt = `┏━━━〔 ⚡ 𝗗𝗥𝗜𝗟𝗟 𝗕𝗢𝗧 ⚡ 〕━━━┓\n\n`;
    txt += `📌 *REPOSITORY DETAILS*\n`;
    txt += `━━━━━━━━━━━━━━━\n`;
    txt += `🧾 Name: ${json.name}\n`;
    txt += `⭐ Stars: ${json.stargazers_count}\n`;
    txt += `👁 Watchers: ${json.watchers_count}\n`;
    txt += `🍴 Forks: ${json.forks_count}\n`;
    txt += `💽 Size: ${(json.size / 1024).toFixed(2)} MB\n`;
    txt += `🕒 Updated: ${moment(json.updated_at).format('DD/MM/YY • HH:mm:ss')}\n`;
    txt += `🔗 Repo: ${json.html_url}\n`;
    txt += `━━━━━━━━━━━━━━━\n\n`;

    txt += `> Powered by DRILL BOT\n`;
    txt += `> Developed by Naty\n`;
    txt += `> Inspired by Chris Gaaju`;

    const imgPath = path.join(__dirname, '../assets/repo_image.jpg');
    const imgBuffer = fs.readFileSync(imgPath);

    await sock.sendMessage(
      chatId,
      { image: imgBuffer, caption: txt },
      { quoted: message }
    );

  } catch (error) {
    await sock.sendMessage(
      chatId,
      { text: '❌ Error fetching repository information.' },
      { quoted: message }
    );
  }
}

module.exports = githubCommand;