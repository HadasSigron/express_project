const express = require('express');
const app = express();

// מאפשר קריאת JSON מה־body
app.use(express.json());

// ייבוא הראוטר
const booksRouter = require('./routers/bookRouter');

// שימוש בנתיב בסיס
app.use('/books', booksRouter);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
