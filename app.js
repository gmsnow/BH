const express = require('express');
const app = express();
const PORT = 1000;

// Set EJS as the template engine
app.set('view engine', 'ejs');

// Set the public folder for static files (like CSS/images)
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.render('index', { title: 'المدينه المنوره' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
