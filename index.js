// Import Telegram Bot API
const { TelegramBot } = require("node-telegram-bot-api");

// Import dotenv
const dotenv = require("dotenv");

// Import axios for API requests
const axios = require("axios");

// Load environment variables
dotenv.config();

// Create Telegram Bot
const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, {
    polling: true
});


// ======================================================
// START COMMAND
// ======================================================

bot.onText(/\/start/, (msg) => {

    const chatId = msg.chat.id;

    // Get user's first name
    const firstName = msg.from.first_name || "Human";

    const welcomeMessage = `
😂 Hey ${firstName}!

Welcome to JokeBot 🤖

My job is simple:
I tell jokes... you pretend they're funny. 😎

Choose what you want to do 👇
`;

    bot.sendMessage(chatId, welcomeMessage, {

        reply_markup: {

            keyboard: [
                ["😂 Tell me a Joke"],
                ["❓ Help", "👋 Exit"]
            ],

            resize_keyboard: true
        }

    });

});


// ======================================================
// JOKE FUNCTION
// ======================================================

async function sendJoke(chatId) {

    try {

        const response = await axios.get(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const setup = response.data.setup;
        const punchline = response.data.punchline;

        await bot.sendMessage(chatId, `😂 ${setup}`);

        // Small delay before punchline
        setTimeout(() => {

            bot.sendMessage(
                chatId,
                `🥁 ${punchline} 😂`
            );

        }, 1500);

    } catch (error) {

        console.log("Error fetching joke:", error.message);

        bot.sendMessage(
            chatId,
            "😵 My joke machine broke! Try again later."
        );

    }

}


// ======================================================
// /joke COMMAND
// ======================================================

bot.onText(/\/joke/, (msg) => {

    sendJoke(msg.chat.id);

});


// ======================================================
// BUTTON HANDLING
// ======================================================

bot.on("message", (msg) => {

    const chatId = msg.chat.id;
    const text = msg.text;


    // Joke Button
    if (text === "😂 Tell me a Joke") {
        sendJoke(chatId);
    }


    // Help Button
    else if (text === "❓ Help") {

        bot.sendMessage(
            chatId,
            `🤖 JokeBot Help

/start - Start the bot
/joke - Get a random joke
/help - Show help

Or simply use the buttons below. 😄`
        );

    }


    // Exit Button
    else if (text === "👋 Exit") {

        bot.sendMessage(
            chatId,
            "👋 Bye! Come back when you need another terrible joke. 😂",
            {
                reply_markup: {
                    remove_keyboard: true
                }
            }
        );

    }

});


// ======================================================
// /help COMMAND
// ======================================================

bot.onText(/\/help/, (msg) => {

    bot.sendMessage(
        msg.chat.id,
        `❓ JokeBot Help

😂 /joke
Get a random joke.

🏠 /start
Open the main menu.

❓ /help
Show available commands.

Have fun! 😄`
    );

});