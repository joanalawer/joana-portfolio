const express = require('express');
const nodemailer = require('nodemailer');
const { Pool } = require('pg');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(cors());

// PostgreSQL connection
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT || 5432
});

// Email transporter setup
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD // Gmail App Password
    }
});

// Create table if it doesn't exist
// const createTableQuery = `
//     CREATE TABLE IF NOT EXISTS contact_submissions (
//         id SERIAL PRIMARY KEY,
//         fullname VARCHAR(255) NOT NULL,
//         email VARCHAR(255) NOT NULL,
//         message TEXT NOT NULL,
//         created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     );
// `;

// pool.query(createTableQuery)
//     .then(() => console.log('Database table ready'))
//     .catch(err => console.error('Table creation error:', err));

// Handle form submission
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    try {
        // Save to PostgreSQL
        const insertQuery = `
            INSERT INTO contact_submissions (fullname, email, message)
            VALUES ($1, $2, $3)
            RETURNING id;
        `;
        const result = await pool.query(insertQuery, [name, email, message]);

        // Send email notification
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.RECIPIENT_EMAIL,
            subject: `New Contact Form Submission from ${name}`,
            html: `
                <h3>New Contact Form Submission</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
                <hr>
                <p><small>Submission ID: ${result.rows[0].id}</small></p>
            `,
        };

        await transporter.sendMail(mailOptions);

        res.status(200).json({
            success: true,
            message: 'Form submitted successfully',
            id: result.rows[0].id
        });
    } catch (error) {
        console.error('Error processing form:', error);
        res.status(500).json({ error: 'Failed to process form submission' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});