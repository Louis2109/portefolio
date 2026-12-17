import express from 'express';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const upload = multer();
const PORT = Number(process.env.PORT) || 3000;

// In-memory store for submitted contact messages (replaces forms/contact.php)
const contactMessages = [];

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static assets
app.use('/assets', express.static(path.join(__dirname, 'assets')));

app.get(['/', '/index.html'], (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/portfolio-details.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'portfolio-details.html'));
});

app.get('/service-details.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'service-details.html'));
});

app.get('/starter-page.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'starter-page.html'));
});

function handleContactSubmit(req, res) {
  const { name, email, subject, message, phone } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).send('Please fill in all required fields.');
  }

  if (String(message).trim().length < 10) {
    return res.status(400).send('Message must be at least 10 characters long.');
  }

  contactMessages.push({
    name: String(name).trim(),
    email: String(email).trim(),
    subject: String(subject).trim(),
    phone: phone ? String(phone).trim() : undefined,
    message: String(message).trim(),
    receivedAt: new Date().toISOString(),
  });

  // assets/vendor/php-email-form/validate.js expects exact text 'OK'
  res.status(200).send('OK');
}

app.post('/api/contact', upload.none(), handleContactSubmit);
app.post('/forms/contact.php', upload.none(), handleContactSubmit);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});
