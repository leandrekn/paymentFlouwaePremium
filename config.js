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
    apiKey: 'AIzaSyDIR4QZ0e4O1LmsOgV6LNB5srCyGnmYyio',
    appId: '1:1079394334153:web:b85a46d47b80f568efe418',
    messagingSenderId: '1079394334153',
    projectId: 'meme-moro',
    authDomain: 'meme-moro.firebaseapp.com',
    storageBucket: 'meme-moro.firebasestorage.app',
    measurementId: 'G-TRSLDM1YMW'

  },
};