require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const FULL_NAME = process.env.FULL_NAME || 'Your Name';
const DOB = process.env.DOB || '01011999'; // ddmmyyyy
const EMAIL = process.env.EMAIL || 'your@email.com';
const ROLL_NUMBER = process.env.ROLL_NUMBER || 'YOURROLL';

function makeUserId(fullName, dob) {
  const namePart = String(fullName).trim().toLowerCase().replace(/\s+/g,'_');
  return `${namePart}_${dob}`;
}

app.post('/bfhl', (req,res) => {
  try {
    const payload = req.body;
    if (!payload || !Array.isArray(payload.data)) {
      return res.status(400).json({ is_success: false, message: 'Invalid payload. Expected JSON with \"data\" array.'});
    }
    const data = payload.data;

    const even_numbers = [];
    const odd_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    const alphabetChars = [];

    for (const item of data) {
      const s = String(item);
      if (/^[0-9]+$/.test(s)) {
        const num = parseInt(s,10);
        if (num % 2 === 0) even_numbers.push(s); else odd_numbers.push(s);
        sum += num;
      } else if (/^[A-Za-z]+$/.test(s)) {
        alphabets.push(s.toUpperCase());
        for (const ch of s.split('')) alphabetChars.push(ch);
      } else {
        special_characters.push(s);
      }
    }

    const reversed = alphabetChars.reverse();
    let concat_string = '';
    for (let i = 0; i < reversed.length; i++) {
      concat_string += (i % 2 === 0) ? reversed[i].toUpperCase() : reversed[i].toLowerCase();
    }

    const response = {
      is_success: true,
      user_id: makeUserId(FULL_NAME,DOB),
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: String(sum),
      concat_string
    };

    return res.status(200).json(response);
  } catch (err) {
    return res.status(500).json({ is_success: false, message: 'Server error' });
  }
});

app.get('/', (req,res) => res.send('bfhl API is running'));
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
