# Shakuntala Pawar — AI Engineer Portfolio

Professional portfolio website built with **Python (Flask)** + **HTML / CSS / JavaScript**.
Contact form sends real email notifications straight to your Gmail inbox.

---

## Quick Start

### 1. Install Python
Download from https://python.org (version 3.8+).
During install on Windows, tick **"Add Python to PATH"** before clicking Install.

### 2. Install dependencies
Open a terminal / Command Prompt **inside this folder** and run:
```
pip install -r requirements.txt
```

### 3. Set up Gmail notifications (one-time setup)
Follow the steps in **"Enable Gmail Notifications"** below, then create a `.env` file.

### 4. Run the app
**Windows:**
```
set GMAIL_USER=pawarshakuntala486@gmail.com
set GMAIL_APP_PASSWORD=your_app_password_here
python app.py
```

**Mac / Linux:**
```
GMAIL_USER=pawarshakuntala486@gmail.com GMAIL_APP_PASSWORD=your_app_password_here python app.py
```

> **Skip email for now?** Just run `python app.py` without the env vars — the site works fine,
> messages are printed to the terminal instead of emailed.

### 5. Open in browser
Go to: **http://localhost:5000**

---

## Enable Gmail Notifications

When someone fills out your contact form you'll get a formatted email in your inbox.
Follow these steps **once** to enable it:

### Step A — Turn on 2-Step Verification
1. Go to https://myaccount.google.com/security
2. Click **"2-Step Verification"** → Follow the prompts to enable it

### Step B — Create a Gmail App Password
1. Go to https://myaccount.google.com/apppasswords
   *(You must have 2-Step Verification ON for this page to appear)*
2. Under **"App name"** type: `Portfolio`
3. Click **"Create"**
4. Google shows you a **16-character password** — copy it immediately

### Step C — Create your .env file
1. Make a copy of `.env.example` and rename it to `.env`
2. Open `.env` and fill in:
```
GMAIL_USER=pawarshakuntala486@gmail.com
GMAIL_APP_PASSWORD=abcd efgh ijkl mnop
```
*(paste the 16-character password exactly as shown, spaces are fine)*

### Step D — Run with env file (easy way using python-dotenv)
Install the optional helper:
```
pip install python-dotenv
```
Then add this line at the very top of `app.py` (already included as a comment):
```python
from dotenv import load_dotenv; load_dotenv()
```

Or just use the `set` / `export` commands from Step 4 above — both work fine.

---

## Folder Structure
```
portfolio-flask/
├── app.py                  ← Python Flask backend + email logic
├── requirements.txt        ← Python packages (just Flask)
├── .env.example            ← Template for your credentials
├── templates/
│   └── index.html          ← Full portfolio HTML page
├── static/
│   ├── css/style.css       ← All styles (dark + light mode)
│   ├── js/script.js        ← Typewriter, counters, form submit
│   ├── images/profile.jpeg ← Your profile photo
│   └── resume.pdf          ← Resume — downloads on button click
└── README.md               ← This file
```

---

## Deploy to the Internet for Free

| Platform | Steps |
|---|---|
| **Render.com** | Connect GitHub → New Web Service → set env vars in dashboard |
| **Railway.app** | Connect GitHub → Add variables → Deploy |
| **PythonAnywhere** | Upload files → set env vars → point WSGI to `app.py` |

On any platform, add `GMAIL_USER` and `GMAIL_APP_PASSWORD` as environment variables
in the platform's dashboard — never put real credentials in code.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| `pip` not found | Use `pip3` instead of `pip` |
| Site not loading | Make sure you ran `python app.py` and see "Running on http://127.0.0.1:5000" |
| Email not arriving | Check spam folder; verify App Password has no extra spaces |
| `SMTPAuthenticationError` | Re-generate the App Password and update `.env` |
