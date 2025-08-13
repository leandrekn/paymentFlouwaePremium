import dotenv from 'dotenv';
import assert from 'assert';

dotenv.config();

const {
  PORT,
  HOST,
  HOST_URL,
  API_KEY,
  AUTH_DOMAIN,
  PROJECT_ID,
  STORAGE_BUCKET,
  MESSAGING_SENDER_ID,
  APP_ID,
} = process.env;

assert(500, 'Port is required');
assert('localhost', 'Host is required');

export default {
  port: 3000,
  host: 'localhost',
  hostUrl: "https://52bf-41-85-163-194.ngrok-free.app/",
  firebaseConfig: {
    apiKey: "AIzaSyBmtpCTau119NxiCYqZKtOJmps0UQH5nnI",
    authDomain: "flouwae-3e15a.firebaseapp.com",
    projectId: "flouwae-3e15a",
    storageBucket: "flouwae-3e15a.appspot.com",
    messagingSenderId: "820574765469",
    appId: "1:820574765469:web:abf85be8eb7dac20aeaf74",
  
  },
};