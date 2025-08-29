const express = require('express');
const app = express();
app.use(express.json());

const USER_ID = "john_doe_17091999";
const EMAIL = "john@xyz.com";
const ROLL_NUMBER = "ABCD123";

function isNumberString(str) {
  return /^\d+$/.test(str);
}

function isAlpha(str) {
  return /^[a-zA-Z]+$/.test(str);
}

function isSpecialChar(str) {
  return !/^[a-zA-Z0-9]+$/.test(str);
}

function alternateCaps(str) {
  let result = '';
  let toUpper = true;
  for (let i = str.length - 1; i >= 0; i--) {
    const ch = str[i];
    if (toUpper) result += ch.toUpperCase();
    else result += ch.toLowerCase();
    toUpper = !toUpper;
  }
  return result;
}

app.post('/bfhl', (req, res) => {
  try {
    const data = req.body.data;
    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "'data' must be an array"
      });
    }

    const odd_numbers = [];
    const even_numbers = [];
    const alphabets = [];
    const special_characters = [];
    let sum = 0;
    let concatAlphaChars = '';

    data.forEach(item => {
      if (typeof item !== 'string') {
        item = String(item);
      }

      if (isNumberString(item)) {
        const num = parseInt(item, 10);
        sum += num;
        if (num % 2 === 0) even_numbers.push(item);
        else odd_numbers.push(item);

      } else if (isAlpha(item)) {
        alphabets.push(item.toUpperCase());
        concatAlphaChars += item;

      } else if (isSpecialChar(item)) {
        special_characters.push(item);

      } else {
        const filteredAlpha = item.replace(/[^a-zA-Z]/g, '');
        if (filteredAlpha.length > 0) {
          alphabets.push(filteredAlpha.toUpperCase());
          concatAlphaChars += filteredAlpha;
        }
      }
    });

    const concat_string = alternateCaps(concatAlphaChars);

    res.status(200).json({
      is_success: true,
      user_id: USER_ID,
      email: EMAIL,
      roll_number: ROLL_NUMBER,
      odd_numbers: odd_numbers,
      even_numbers: even_numbers,
      alphabets: alphabets,
      special_characters: special_characters,
      sum: sum.toString(),
      concat_string: concat_string
    });

  } catch (error) {
    res.status(500).json({
      is_success: false,
      message: 'Internal Server Error',
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});