# 😂 JokeFather - Telegram Joke Bot

<p align="center">
  <img src="./chatbotUI.png" alt="JokeFather Telegram Bot Banner" width="100%" />
</p>

<p align="center">
  A simple and fun Telegram bot that delivers random jokes instantly. 🤖😂
</p>

<p align="center">
  <a href="https://t.me/JokeFatherbot">
    <strong>🚀 Try JokeFather Live on Telegram</strong>
  </a>
</p>

---

## 🤖 About JokeFather

**JokeFather** is a simple Telegram bot built using **Node.js**.

The bot fetches random jokes from an external Joke API and sends them directly to users on Telegram.

The project was created while learning Node.js concepts such as:

- CommonJS Modules
- NPM Packages
- Environment Variables
- API Integration
- Async/Await
- Event Handling
- Telegram Bot API
- Axios
- Error Handling

The goal of this project is to learn Node.js by building something simple, interactive, and fun.

---

## 🚀 Live Bot

You can use the bot directly on Telegram:

### 👉 [@JokeFatherbot](https://t.me/JokeFatherbot)

Or search for:

```text
@JokeFatherbot
```

on Telegram.

Then press:

```text
START
```

or type:

```text
/start
```

---

## ✨ Features

### 😂 Random Jokes

Get a random joke instantly by using:

```text
/joke
```

or simply press:

```text
😂 Tell me a Joke
```

The bot fetches a joke from an external API and sends the setup followed by the punchline.

---

### 👋 Funny Welcome Message

When a user starts the bot using:

```text
/start
```

JokeFather welcomes the user with their Telegram first name.

Example:

```text
😂 Hey MD!

Welcome to JokeBot 🤖

My job is simple:
I tell jokes... you pretend they're funny. 😎

Choose what you want to do 👇
```

---

### 🎮 Interactive Buttons

Users don't always need to type commands.

JokeFather provides interactive Telegram buttons:

```text
┌──────────────────────────┐
│ 😂 Tell me a Joke        │
├────────────┬─────────────┤
│ ❓ Help    │ 👋 Exit     │
└────────────┴─────────────┘
```

---

### ❓ Help Section

Users can type:

```text
/help
```

or press:

```text
❓ Help
```

The bot displays the available commands and explains how to use them.

---

### 👋 Exit Option

Press:

```text
👋 Exit
```

and JokeFather will say goodbye and remove the custom keyboard.

You can always start the bot again using:

```text
/start
```

---

### 🛡️ Error Handling

If the Joke API fails or there is a network problem, the bot handles the error instead of crashing.

Example:

```text
😵 My joke machine broke! Try again later.
```

---

## 📋 Available Commands

| Command | Description |
|---------|-------------|
| `/start` | Start JokeFather and open the main menu |
| `/joke` | Get a random joke |
| `/help` | Display available commands and help |

You can also use the interactive buttons instead of typing commands.

---

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **JavaScript** - Programming language
- **CommonJS** - Module system
- **node-telegram-bot-api** - Telegram Bot API library
- **Axios** - HTTP requests
- **dotenv** - Environment variable management
- **Official Joke API** - Random joke data

---

## 📁 Project Structure

```text
JokeBot/
│
├── chatbotUI.png
├── index.js
├── package.json
├── package-lock.json
├── .gitignore
├── .env                 # Not uploaded to GitHub
└── README.md
```

### Important Files

**`index.js`**

Contains the main bot logic including:

- Telegram bot connection
- `/start`
- `/joke`
- `/help`
- Interactive buttons
- Joke API requests
- Error handling

**`.env`**

Stores the private Telegram Bot Token.

```env
TELEGRAM_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
```

⚠️ The `.env` file should never be committed to GitHub.

---

# 💻 Run JokeFather Locally

If you want to run or modify the project on your own computer, follow these steps.

## 1. Clone the Repository

```bash
git clone https://github.com/way2masoom/JokeBot.git
```

Move into the project:

```bash
cd JokeBot
```

---

## 2. Install Dependencies

Make sure Node.js and npm are installed.

Then run:

```bash
npm install
```

This will install the required packages from `package.json`.

---

## 3. Create a Telegram Bot

Open Telegram and search for:

```text
@BotFather
```

Create a new bot using:

```text
/newbot
```

BotFather will give you a Telegram Bot Token.

⚠️ Keep this token private.

---

## 4. Create `.env`

Create a file named:

```text
.env
```

inside the root of the project.

Add:

```env
TELEGRAM_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
```

Example:

```env
TELEGRAM_TOKEN=your_token_here
```

Never upload your real token to GitHub.

---

## 5. Run the Bot

Start JokeFather using:

```bash
node index.js
```

If everything is configured correctly, the bot will start polling for Telegram messages.

Now open your bot on Telegram and send:

```text
/start
```

🎉 Your bot should be running!

---

# 🔄 How JokeFather Works

```text
Telegram User
      │
      │ /joke
      ▼
Telegram Bot
      │
      ▼
Node.js Application
      │
      ▼
Axios HTTP Request
      │
      ▼
Official Joke API
      │
      ▼
Random Joke
      │
      ▼
Node.js
      │
      ▼
Telegram Bot
      │
      ▼
😂 Joke sent to User
```

---

# 📦 Main Dependencies

Install the Telegram Bot API library:

```bash
npm install node-telegram-bot-api
```

Install Axios:

```bash
npm install axios
```

Install dotenv:

```bash
npm install dotenv
```

Or simply run:

```bash
npm install
```

after cloning the repository.

---

# 🤝 Contributing

Contributions are welcome! ❤️

Anyone can contribute to JokeFather.

You can help by:

- Adding new commands
- Adding new joke categories
- Improving the bot messages
- Improving error handling
- Adding more interactive buttons
- Improving the README
- Fixing bugs
- Improving the code structure
- Adding new APIs
- Suggesting new features

### How to Contribute

**1. Fork the repository**

Click the **Fork** button on GitHub.

**2. Clone your fork**

```bash
git clone https://github.com/YOUR_USERNAME/JokeBot.git
```

**3. Create a new branch**

```bash
git switch -c feature/your-feature-name
```

Example:

```bash
git switch -c feature/joke-categories
```

**4. Make your changes**

Add or improve the feature.

**5. Commit your changes**

```bash
git add .
git commit -m "Add joke categories"
```

**6. Push your branch**

```bash
git push origin feature/your-feature-name
```

**7. Create a Pull Request**

Open the original repository on GitHub and create a Pull Request.

Your contribution can then be reviewed and merged into JokeFather. 🚀

---

# 💡 Future Improvements

Some features that could be added in the future:

- 😂 Joke categories
- 🤓 Programming jokes
- 🎲 Random joke types
- ❤️ Favorite jokes
- 📊 Joke counter
- ⭐ Joke rating
- 🔄 More Joke button
- 🌐 Multiple joke APIs
- 👤 User preferences
- 💾 Database integration
- 🚀 Deployment for 24/7 availability

Contributions for these features are welcome!

---

# 🔐 Security

Never expose your Telegram Bot Token.

Your `.gitignore` should contain:

```gitignore
.env
node_modules/
```

Never write your token directly inside JavaScript:

```javascript
// ❌ DON'T DO THIS
const token = "YOUR_REAL_TOKEN";
```

Instead use:

```javascript
// ✅ Correct
const token = process.env.TELEGRAM_TOKEN;
```

with:

```javascript
require("dotenv").config();
```

---

# 📚 What I Learned

This project helped me practice:

- Running JavaScript with Node.js
- CommonJS `require()`
- Installing and using NPM packages
- Working with environment variables
- Protecting API keys and tokens
- Making HTTP requests using Axios
- Working with REST APIs
- Using `async/await`
- Handling events
- Creating reusable functions
- Error handling with `try...catch`
- Telegram Bot API
- Interactive Telegram keyboards
- Git & GitHub workflow

---

# 👨‍💻 Author

**MD Masoom Alam**

GitHub: [@way2masoom](https://github.com/way2masoom)

---

# 😂 Try JokeFather

Need a quick laugh?

### 👉 [Open @JokeFatherbot on Telegram](https://t.me/JokeFatherbot)

```text
/start → Meet JokeFather
/joke  → Get a joke
/help  → Need help?
```

---

<p align="center">
  <strong>😂 Because laughing is always a good idea!</strong>
</p>

<p align="center">
  Made with ❤️, JavaScript and Node.js
</p>