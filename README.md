# Author: Roaa Zoabi

## Demo Video

The project demonstration video is available here:
https://drive.google.com/file/d/1IXs5GMDlPxqdYYziEWqqpUuvKPT3vsl1/view?usp=sharing
---

# IncidentIQ

IncidentIQ is an AI-powered incident analysis system designed to assist software engineers and DevOps teams in investigating production incidents.

The application accepts either structured incident information (Incident Description, Logs, Error Messages and Deployment Notes) or an uploaded incident file (.txt, .log or .md), analyzes the incident using Google's Gemini API, and generates a structured incident investigation report.

---

# Scenario

The project focuses on production software incidents.

Example scenario:

- Version **2.4.1** was deployed.
- The deployment introduced a new payment gateway.
- Immediately after deployment, the checkout page started returning **HTTP 500 Internal Server Errors**.

IncidentIQ analyzes the available information and produces:

- Incident Summary
- Timeline
- Root Cause Hypotheses
- Evidence Table
- Confidence Ranking
- Bias & Fallacy Detection
- Risks
- Recommended Actions

---

# Project Structure

```
incident-iq/

├── backend/
│   ├── prompts/
│   │   └── system_prompt.py
│   ├── routes/
│   │   └── analysis_routes.py
│   ├── services/
│   │   └── gemini_service.py
│   ├── models/
│   ├── utils/
│   ├── app.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .env
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── sample_data/
├── README.md
└── .gitignore
```

---

# Installation

## 1. Clone the repository

```bash
git clone <repository-url>

cd incident-iq
```

---

## 2. Create a Python virtual environment

```bash
python -m venv .venv
```

Activate it.

Windows:

```powershell
.venv\Scripts\activate
```

Linux/macOS:

```bash
source .venv/bin/activate
```

---

## 3. Install Backend Dependencies

```bash
cd backend

pip install -r requirements.txt
```

---

## 4. Install Frontend Dependencies

Open another terminal.

```bash
cd frontend

npm install
```

---

# Environment Variables

Move to the backend directory:

```bash
cd backend
```

Create a copy of the example file.

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Linux/macOS:

```bash
cp .env.example .env
```

Open the newly created **.env** file and replace

```text
GEMINI_API_KEY=your_gemini_api_key_here
```

with your own Gemini API key.

---

# Gemini Model

The Gemini model can be changed inside:

```
backend/services/gemini_service.py
```

If the selected model is unavailable for your API key or becomes deprecated, simply replace it with another supported Gemini model.

---

# Running the Project

## Backend

Open a terminal.

```bash
cd backend

python app.py
```

Backend URL:

```
http://localhost:5000
```

---

## Frontend

Open a second terminal.

```bash
cd frontend

npm run dev
```

Frontend URL:

```
http://localhost:5173
```

Open your browser and navigate to:

```
http://localhost:5173
```

---

# Features

IncidentIQ supports:

- Incident Description analysis
- Log analysis
- Error Message analysis
- Deployment Note analysis
- Uploading incident files (.txt, .log and .md)
- Root Cause Hypothesis generation
- Evidence analysis
- Confidence Ranking
- Bias and Logical Fallacy detection
- Risk assessment
- Evidence-based Recommended Actions
- Export report as Markdown

---

# Example Input

The application supports two input methods.

## Option 1 – Text Fields

Incident Description

```
The checkout page stopped working after deploying version 2.4.1.
```

Logs

```
ERROR 500 at CheckoutController
```

Error Messages

```
Internal Server Error
```

Deployment Notes

```
Added a new payment gateway integration.
```

---

## Option 2 – Upload File

Upload one supported file:

- .txt
- .log
- .md

Only one input method should be used at a time.

---

# Example Output

The generated report includes:

- Incident Summary
- Timeline
- Root Cause Hypotheses
- Evidence Table
- Confidence Ranking
- Bias & Fallacy Detector
- Risks
- Recommended Actions

The report can also be exported as a Markdown document.

---

# AI Tools / APIs Used

- Google Gemini API
- Google GenAI Python SDK
- Flask
- React
- Axios
- Vite

---

# Important Prompts Used by the System

The system relies on two main prompts.

## 1. System Prompt

Located in:

```
backend/prompts/system_prompt.py
```

The System Prompt instructs Gemini to:

- Analyze software production incidents
- Produce a structured JSON report
- Generate evidence-based root cause hypotheses
- Build an evidence table
- Rank hypotheses by confidence
- Detect logical fallacies and cognitive biases
- Recommend debugging actions supported by the available evidence
- Avoid unsupported assumptions

---

## 2. User Prompt

The application dynamically builds a prompt using the user input.

Possible inputs include:

- Incident Description
- Logs
- Error Messages
- Deployment Notes

or

- Uploaded incident file

The collected information is sent to Gemini for analysis.

---
