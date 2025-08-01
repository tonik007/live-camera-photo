const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// Ensure captured folder exists
const capturedPath = './captured';
if (!fs.existsSync(capturedPath)) {
  fs.mkdirSync(capturedPath);
}

// Static files
app.use(express.static('public'));
app.use('/captured', express.static('captured'));

// Set view engine
app.set('views', path.join(__dirname, 'views'));
app.engine('html', require('ejs').renderFile);
app.set('view engine', 'html');

// Multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'captured/');
  },
  filename: function (req, file, cb) {
    const filename = `img_${Date.now()}.png`;
    cb(null, filename);
  }
});
const upload = multer({ storage: storage });

// Routes
app.get('/', (req, res) => {
  res.render('index');
});

app.get('/data.html', (req, res) => {
  const files = fs.readdirSync('captured');
  res.render('data.html', { files });
});

app.post('/upload', upload.single('image'), (req, res) => {
  res.sendStatus(200);
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
