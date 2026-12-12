const mineflayer = require('mineflayer');
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Bot is Alive!'));
app.listen(3000, () => console.log('Web server running'));

function createBot() {
  const bot = mineflayer.createBot({
    host: 'playlapatasmpfun.aternos.mue', 
    port: 58799,
    username: 'AFK_Bot_247',
    version: '1.21.11'
  });

  bot.on('spawn', () => {
    console.log('Joined server!');
    setInterval(() => {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }, 30000);
  });

  bot.on('end', () => setTimeout(createBot, 10000));
}

createBot();
