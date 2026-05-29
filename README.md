# 🏎️ F1 Nexus AI

Where Speed Meets Intelligence. A full-stack Formula 1 web application featuring real-time data integration, AI-powered insights, and a sleek matte carbon fiber dark UI.

## 🌟 Features
- **Modern UI**: Dark matte carbon fiber aesthetic with red accents, glassmorphism panels, and smooth framer-motion animations.
- **F1 News AI Summarizer**: Reads real-time news and generates concise insights via OpenAI.
- **Driver Telemetry Compare**: Head-to-head stats using Chart.js.
- **AI Chat Assistant**: Persistent F1 Chatbot built with OpenAI.
- **FIA Rules Explainer**: AI-driven rule explanation portal.
- **Secure Architecture**: JWT Auth, MongoDB storage, protected routes, and an Admin telemetry panel.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), React Router, Framer Motion, Chart.js, Vanilla CSS.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JSON Web Tokens.
- **APIs**: RapidAPI (F1 API), OpenAI (GPT-3.5-Turbo).

## 🚀 Getting Started Locally

### 1. Database Setup
Ensure you have MongoDB installed and running locally on `mongodb://localhost:27017`.
The app will automatically create a database named `f1-nexus-ai`.

### 2. Backend Setup
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure Environment Variables:
   Open `backend/.env` and insert your actual **RapidAPI Key** and **OpenAI API Key**.
4. Start the server (using nodemon):
   ```bash
   npm run dev
   ```
   *The backend will run on `http://localhost:5000`.*

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
   *The application will open on `http://localhost:5173`.*

### 4. Admin Access Testing
To test the admin panel features:
1. Register a new user on the frontend.
2. Open MongoDB Compass (or mongosh).
3. Find your user in the `users` collection within the `f1-nexus-ai` database.
4. Change the `role` field from `"User"` to `"Admin"`.
5. Refresh the application. The Admin tab will appear securely in the navigation bar.

## 📦 Architecture Highlights
- Clean MVC separation on the Express backend.
- Context API handles JWT authentication state globally in React.
- The AI Assistant securely logs user context to the database to be audited via the Admin Panel.
