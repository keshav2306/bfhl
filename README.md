# BFHL API

This is a REST API built with Node.js and Express for the BFHL challenge.

## Features

- **POST /bfhl**: Handles various logic based on the input key:
  - `fibonacci`: Returns the Fibonacci series up to `n`.
  - `prime`: Returns prime numbers from an array.
  - `lcm`: Calculates the LCM of an array of numbers.
  - `hcf`: Calculates the HCF (GCD) of an array of numbers.
  - `AI`: Returns a single-word response from Google Gemini AI.
- **GET /health**: Returns the health status of the API.

## Prerequisites

- Node.js installed.
- Google Gemini API Key.

## Setup

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root directory with the following content:
    ```env
    PORT=3000
    GEMINI_API_KEY=your_gemini_api_key_here
    EMAIL=your_email@chitkara.edu.in
    ```
4.  Start the server:
    ```bash
    npm start
    ```
    Or for development:
    ```bash
    npm run dev
    ```

## API Usage

### POST /bfhl

**Endpoint:** `http://localhost:3000/bfhl`

**Headers:** `Content-Type: application/json`

**Examples:**

1.  **Fibonacci**
    - Input: `{"fibonacci": 7}`
    - Output: `{"is_success": true, "official_email": "...", "data": [0, 1, 1, 2, 3, 5, 8]}`

2.  **Prime**
    - Input: `{"prime": [2, 4, 7, 9, 11]}`
    - Output: `{"is_success": true, "official_email": "...", "data": [2, 7, 11]}`

3.  **LCM**
    - Input: `{"lcm": [12, 18, 24]}`
    - Output: `{"is_success": true, "official_email": "...", "data": 72}`

4.  **HCF**
    - Input: `{"hcf": [24, 36, 60]}`
    - Output: `{"is_success": true, "official_email": "...", "data": 12}`

5.  **AI**
    - Input: `{"AI": "What is the capital of India?"}`
    - Output: `{"is_success": true, "official_email": "...", "data": "New Delhi"}`

### GET /health

**Endpoint:** `http://localhost:3000/health`

**Response:** `{"is_success": true, "official_email": "..."}`
