
// === Telegram Bot Main Code ===
const TelegramBot = require("node-telegram-bot-api");
require("dotenv").config();

// Load ENV variables
const TOKEN = process.env.BOT_TOKEN;
const PUBLIC_CHANNEL_ID = process.env.PUBLIC_CHANNEL_ID;
const PRIVATE_CHANNEL_ID = process.env.PRIVATE_CHANNEL_ID;

if (!TOKEN) {
  console.error("❌ BOT_TOKEN not found in environment variables!");
  process.exit(1);
}

// Bot initialize
const bot = new TelegramBot(TOKEN, { polling: true });

// === Example Features (14 buttons / commands) ===
bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "🤖 Bot is running with 14 features!");
});

bot.onText(/\/buy/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "🚀 Market Buy Signal Sent!");
});

bot.onText(/\/sell/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "📉 Market Sell Signal Sent!");
});

bot.onText(/\/againbuy/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "🔄 Again Buy Signal Sent!");
});

bot.onText(/\/againsell/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "🔄 Again Sell Signal Sent!");
});

bot.onText(/\/limitbuy (.+)/, (msg, match) => {
  const price = match[1];
  bot.sendMessage(PUBLIC_CHANNEL_ID, `⏳ Limit Buy at ${price}`);
});

bot.onText(/\/limitsell (.+)/, (msg, match) => {
  const price = match[1];
  bot.sendMessage(PUBLIC_CHANNEL_ID, `⏳ Limit Sell at ${price}`);
});

bot.onText(/\/tp (.+)/, (msg, match) => {
  const tp = match[1];
  bot.sendMessage(PUBLIC_CHANNEL_ID, `🎯 TP Updated: ${tp}`);
});

bot.onText(/\/sl (.+)/, (msg, match) => {
  const sl = match[1];
  bot.sendMessage(PUBLIC_CHANNEL_ID, `🛑 SL Updated: ${sl}`);
});

bot.onText(/\/lotcalc (.+) (.+)/, (msg, match) => {
  const balance = parseFloat(match[1]);
  const risk = parseFloat(match[2]);
  const riskAmount = (balance * risk) / 100;
  const lot = (riskAmount / 100).toFixed(2);
  bot.sendMessage(msg.chat.id, `📊 Lot Size: ${lot}`);
});

bot.onText(/\/morning/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "🌅 Morning Message!");
});

bot.onText(/\/psychology/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "🧠 Psychology Tip!");
});

bot.onText(/\/daily/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "📊 Daily Report!");
});

bot.onText(/\/weekly/, (msg) => {
  bot.sendMessage(PUBLIC_CHANNEL_ID, "📈 Weekly Report!");
});

console.log("✅ Bot started successfully!");
