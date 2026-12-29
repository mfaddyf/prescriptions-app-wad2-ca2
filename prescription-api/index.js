import dotenv from 'dotenv';
import cors from 'cors';
import express from 'express';
import prescriptionsRouter from './api/prescriptions';
import medicinesRouter from './api/medicines';
import prescribersRouter from './api/prescribers';
import usersRouter from './api/users';
import authenticate from './authenticate';
import './db';

dotenv.config();

// every error thrown in a route ends up here
const errHandler = (err, req, res, next) => { // eslint-disable-line ?
  // a mongoose validation rule failed: tell the user which one
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((error) => error.message);
    return res.status(400).json({ success: false, msg: messages.join(' ') });
  }
  // in id in the url was not valid MongoDB id
  if (err.name === 'CastError') {
    return res.status(400).json({ success: false, msg: `Invalid ${err.path}.` });
  }
  console.error(err);
  res.status(500).json({ success: false, msg: 'Something went wrong!' });
};

const app = express();
const port = process.env.PORT;

// enable cors for all requests
app.use(cors());

app.use(express.static('public'));

app.use(express.json());

// public route: sign up and log in
app.use('/api/users', usersRouter);

// protected routes: authenticate runs first and checks the JWT
app.use('/api/prescriptions', authenticate, prescriptionsRouter);
app.use('/api/medicines', authenticate, medicinesRouter);
app.use('/api/prescribers', authenticate, prescribersRouter);

app.use(errHandler);

app.listen(port, () => {
  console.info(`Server running at ${port}`);
});