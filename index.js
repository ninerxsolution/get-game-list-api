require('./env.js');

const express = require('express');
const app = express();

const port = process.env.PORT || 3333;
const environment = process.env.NODE_ENV;

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Server is running at ${environment} on port ${port}`);
});