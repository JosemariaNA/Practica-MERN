const express = require('express');

const{ API_VERSION } = require('./constante');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();

// Configure Body Parser
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Configure static folder
app.use(express.static('uploads')); //Convierte la carpeta en publica

// Configure Headers HTTP - CORS
app.use(cors());

// Import routings
const authRoutes = require('./router/auth');

//Configure routings
app.use(`/api/${API_VERSION}`, authRoutes);

app.get('/api/' + API_VERSION , (req, res) => {
  res.send("API is running");
});

module.exports = app;