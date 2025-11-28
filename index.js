const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

// ====== YOUR INFO ======
const FULL_NAME = "FERATER MIKE REYNIEL";
const CLASS_SECTION = "NT-4101";
const QUOTE = "Strive for progress, not perfection";
// =======================

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Student Info</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }

          body {
            font-family: 'Helvetica Neue', Arial, sans-serif;
            background: #1e1e2f;
            display: flex;
            justify-content: center;    
            align-items: center;
            height: 100vh;
            color: #f5f5f5;
          }

          .card {
            background: #2c2c3c;
            padding: 3rem 2.5rem;
            border-radius: 20px;
            box-shadow: 0 15px 30px rgba(0,0,0,0.5);
            text-align: center;
            max-width: 450px;
            width: 90%;
            transition: transform 0.4s ease, box-shadow 0.4s ease;
            position: relative;
            overflow: hidden;
          }

          .card::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(60deg, #ff6ec4, #7873f5, #42e695);
            animation: rotate 6s linear infinite;
            z-index: 0;
            opacity: 0.2;
          }

          @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .card-content {
            position: relative;
            z-index: 1;
          }

          .avatar {
            width: 100px;
            height: 100px;
            border-radius: 50%;
            margin-bottom: 1rem;
            border: 3px solid #ff6ec4;
            object-fit: cover;
          }

          h1 {
            font-size: 2rem;
            margin-bottom: 0.5rem;
            color: #ffffff;
          }

          p {
            font-size: 1rem;
            margin: 0.5rem 0;
            color: #cfcfcf;
          }

          .quote {
            margin-top: 1.2rem;
            font-style: italic;
            color: #ffb6c1;
            font-size: 0.95rem;
            border-left: 3px solid #ff6ec4;
            padding-left: 0.8rem;
          }

          .card:hover {
            transform: translateY(-10px) scale(1.02);
            box-shadow: 0 25px 50px rgba(0,0,0,0.7);
          }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="card-content">
            <img src="https://i.ibb.co/LD2qLh3Z/2cd3703a-b1b7-450e-b416-ce63b6f86a0c.jpg" alt="Avatar" class="avatar">
            <h1>${FULL_NAME}</h1>
            <p><strong>Class Section:</strong> ${CLASS_SECTION}</p>
            <p class="quote">"${QUOTE}"</p>
          </div>
        </div>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
