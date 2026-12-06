var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var app = express();


// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());


// Public folder
app.use(express.static(path.join(__dirname, 'public')));


// Home Page
app.get('/', function(req, res){
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


// 404
app.use(function(req, res, next){
    next(createError(404));
});


// Error Handler
app.use(function(err, req, res, next){

    res.status(err.status || 500);

    res.send(err.message);

});


module.exports = app;