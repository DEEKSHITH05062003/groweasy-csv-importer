# 🚀 GrowEasy AI CSV Importer

An AI-powered CSV Importer built using Next.js, Node.js, Express, and Google Gemini AI.

The application allows users to upload CSV files, preview the data, automatically convert it into the GrowEasy CRM format using AI, and download the transformed data as JSON.

---

## ✨ Features

- Upload CSV files
- Preview CSV before importing
- AI-powered CSV to CRM conversion
- Automatic field mapping using Google Gemini AI
- Display converted CRM records
- Download CRM data as JSON
- Responsive modern UI
- Loading indicator while AI processes data

---

## 🛠 Tech Stack

### Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- Axios
- PapaParse

### Backend

- Node.js
- Express.js
- Multer
- Google Gemini AI API
- dotenv

---

## 📁 Project Structure

```
groweasy-csv-importer/

├── app/
│   └── page.tsx
│
├── components/
│   ├── PreviewTable.tsx
│   └── CRMTable.tsx
│
├── backend/
│   ├── controllers/
│   │     uploadController.js
│   │
│   ├── routes/
│   │     uploads.js
│   │
│   ├── services/
│   │     csvService.js
│   │     aiService.js
│   │
│   ├── uploads/
│   ├── .env
│   └── server.js
│
├── package.json
└── README.md
```

---

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/DEEKSHITH05062003/groweasy-csv-importer.git
```

Move into the project

```bash
cd groweasy-csv-importer
```

Install frontend dependencies

```bash
npm install
```

Install backend dependencies

```bash
cd backend
npm install
```

---

## ▶ Running the Project

### Start Backend

```bash
cd backend
node server.js
```

Backend runs on:

```
http://localhost:5000
```

### Start Frontend

Open another terminal

```bash
npm run dev
```

Frontend runs on

```
http://localhost:3000
```

---

## 🤖 AI Workflow

1. Upload CSV
2. Preview Data
3. Send CSV to Backend
4. Gemini AI maps fields
5. CRM JSON is returned
6. Display CRM Table
7. Download CRM JSON

---

## 📸 Screenshots

Add screenshots of:

- Home Page
- CSV Preview
- AI CRM Output

---

## 👨‍💻 Author

**Deekshith Naik**

GitHub:
https://github.com/DEEKSHITH05062003
