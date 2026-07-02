let express = require('express');
let app = express();
let ejs = require('ejs');
const port = process.env.PORT || 3000;

let haikus;
try {
  haikus = require('./haikus.json');
} catch (err) {
  console.error('Failed to load haikus.json:', err.message);
  process.exit(1);
}

app.use(express.static('public'))
app.set('view engine', 'ejs');

app.get('/', (req, res, next) => {
  res.render('index', {haikus: haikus}, (err, html) => {
    if (err) {
      return next(err);
    }
    res.send(html);
  });
});

app.use((req, res) => {
  res.status(404).send('Not Found');
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack || err.message);
  res.status(500).send('Internal Server Error');
});

app.listen(port, (err) => {
  if (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
  console.log('Server running on port ' + port);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught exception:', err.stack || err.message);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled rejection:', reason);
  process.exit(1);
});