import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import router from './route/studentRoute.js';

const app = express();

dotenv.config();

app.use(bodyParser.json());

const port = process.env.PORT || 3000;
const mongoURI = process.env.mongoURI;
app.use('/api', router);
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log('MongoDB connected Successfully..!!');
    app.listen(port, () => {
      console.log('Server started At 3000');
    });
  })
  .catch(() => {
    console.log('MongoDB connection failed!');
  });
