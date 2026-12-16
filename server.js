// =============================================
//  Seni's Bakery – web server
//  1. Shows the website (everything in /public)
//  2. Receives contact-form messages and saves them
// =============================================

const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const MESSAGES_FILE = path.join(__dirname, "data", "messages.json");

// Read JSON sent by the browser (limit size so nobody can send huge data)
app.use(express.json({ limit: "10kb" }));

// Share only the /public folder with visitors
app.use(express.static(path.join(__dirname, "public")));

// ----- Helpers -----

// Read all saved messages (or an empty list if the file doesn't exist yet)
async function readMessages() {
  try {
    const text = await fs.readFile(MESSAGES_FILE, "utf8");
    return JSON.parse(text);
  } catch (error) {
    if (error.code === "ENOENT") return []; // file not found = no messages yet
    throw error;
  }
}

async function saveMessages(messages) {
  await fs.mkdir(path.dirname(MESSAGES_FILE), { recursive: true });
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2));
}

// Never trust the browser: check everything again on the server
const TOPICS = ["question", "order", "catering"];

function validate(body) {
  const errors = {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const topic = String(body.topic || "");
  const message = String(body.message || "").trim();

  if (!name || name.length > 100) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) errors.email = "Please enter a valid email address.";
  if (!TOPICS.includes(topic)) errors.topic = "Please choose a topic.";
  if (message.length < 10 || message.length > 2000) errors.message = "Message must be 10–2000 characters.";

  return { errors, data: { name, email, topic, message } };
}

// ----- Routes -----

// The contact form sends its message here
app.post("/api/contact", async (req, res) => {
  const { errors, data } = validate(req.body || {});

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ ok: false, errors }); // 400 = bad request
  }

  try {
    const messages = await readMessages();
    messages.push({
      id: Date.now(),
      receivedAt: new Date().toISOString(),
      ...data,
    });
    await saveMessages(messages);

    console.log(`New message from ${data.name} (${data.topic})`);
    res.status(201).json({ ok: true }); // 201 = created
  } catch (error) {
    console.error("Could not save message:", error);
    res.status(500).json({ ok: false, errors: { server: "Sorry, something went wrong. Please call us instead." } });
  }
});

// ----- Start -----
app.listen(PORT, () => {
  console.log(`Seni's Bakery is running at http://localhost:${PORT}`);
});
