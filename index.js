const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { getFibonacci, getPrimes, getHCF, getLCM } = require('./utils/mathUtils');
const { getAIResponse } = require('./utils/aiUtils');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const EMAIL = process.env.EMAIL || "user@chitkara.edu.in";

app.use(cors());
app.use(express.json());

// Helper function for standard response
const sendSuccess = (res, data) => {
    res.status(200).json({
        is_success: true,
        official_email: EMAIL,
        data: data
    });
};

const sendError = (res, message, code = 400) => {
    res.status(code).json({
        is_success: false,
        official_email: EMAIL,
        message: message
    });
};

// GET /health
app.get('/health', (req, res) => {
    res.status(200).json({
        is_success: true,
        official_email: EMAIL
    });
});

// POST /bfhl
app.post('/bfhl', async (req, res) => {
    try {
        const body = req.body;
        const keys = Object.keys(body);

        // Validate that there is exactly one key
        if (keys.length !== 1) {
            return sendError(res, "Request must contain exactly one key: fibonacci, prime, lcm, hcf, or AI.");
        }

        const key = keys[0];
        const value = body[key];

        // Logic mapping
        switch (key) {
            case 'fibonacci':
                if (!Number.isInteger(value)) {
                    return sendError(res, "Input for 'fibonacci' must be an integer.");
                }
                const fibSeries = getFibonacci(value);
                return sendSuccess(res, fibSeries);

            case 'prime':
                if (!Array.isArray(value) || !value.every(Number.isInteger)) {
                    return sendError(res, "Input for 'prime' must be an array of integers.");
                }
                const primes = getPrimes(value);
                return sendSuccess(res, primes);

            case 'lcm':
                if (!Array.isArray(value) || !value.every(Number.isInteger)) {
                    return sendError(res, "Input for 'lcm' must be an array of integers.");
                }
                const lcmVal = getLCM(value);
                return sendSuccess(res, lcmVal);

            case 'hcf':
                if (!Array.isArray(value) || !value.every(Number.isInteger)) {
                    return sendError(res, "Input for 'hcf' must be an array of integers.");
                }
                const hcfVal = getHCF(value);
                return sendSuccess(res, hcfVal);

            case 'AI':
                if (typeof value !== 'string') {
                    return sendError(res, "Input for 'AI' must be a string.");
                }
                const aiResponse = await getAIResponse(value);
                return sendSuccess(res, aiResponse);

            default:
                return sendError(res, "Invalid key. Allowed keys: fibonacci, prime, lcm, hcf, AI.");
        }

    } catch (error) {
        console.error("Server Error:", error);
        return sendError(res, "Internal Server Error", 500);
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
