var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var listingRouter = require('./routes/listing.routes');

const http = require('http');
require('dotenv').config();
const { connectToMongoDB } = require('./config/mongo.connection');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/listings', listingRouter); 

// catch 404
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.json({ message: err.message });
});

const server = http.createServer(app);

server.listen(process.env.port, () => {
  connectToMongoDB();
  console.log(`Serveur démarré sur le port ${process.env.port}`);
});

module.exports = app;