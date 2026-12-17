
# ClientLogger

ClientLogger is a consent-based client information logging system.

## Architecture

GitHub Pages
    ↓
Render (Flask API)
    ↓
Google Apps Script
    ↓
Google Sheets

## Files

- index.html : Main page
- style.css  : Design
- script.js  : Data transmission
- README.md  : Documentation

## Setup

### 1. Configure Render URL

Open script.js and replace:

https://YOUR-RENDER-URL.onrender.com/api/log

with your actual Render API URL.

### 2. Configure GitHub Pages

1. Open the GitHub repository.
2. Go to Settings.
3. Open Pages.
4. Select Deploy from a branch.
5. Select the main branch.
6. Select the / (root) folder.
7. Save.

### 3. Configure Render

Set these environment variables in Render:

- GAS_URL
- GAS_SECRET
- ALLOWED_ORIGIN

ALLOWED_ORIGIN must match the GitHub Pages
origin exactly.

Example:

https://username.github.io

Do not include the repository path or trailing slash.

### 4. Test

1. Open the published GitHub Pages URL.
2. Read the data collection notice.
3. Check the consent box.
4. Press the send button.
5. Check the Google Sheets Logs tab.

## Security

- Never put GAS_SECRET in frontend JavaScript.
- Keep the Google Spreadsheet private.
- Restrict access to the management account.
- Use an explicit consent process.
- Define a retention period and delete expired records.
- Validate incoming requests on the server.

## Version

1.0.0
