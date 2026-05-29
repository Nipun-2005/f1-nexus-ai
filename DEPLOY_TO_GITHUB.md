# Deploy This Project With Your GitHub Account

This is a full-stack app. GitHub can store the code, but GitHub Pages can host only the React frontend. The Express backend must be hosted on a backend platform such as Render, Railway, or Fly.io.

## 1. Prepare Local Environment Files

Create backend env file:

```bash
cp backend/.env.example backend/.env
```

Fill `backend/.env` with your real values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/f1-nexus-ai
JWT_SECRET=replace_with_a_long_random_secret
OPENAI_API_KEY=replace_with_your_openai_api_key
RAPIDAPI_KEY=replace_with_your_rapidapi_key
RAPIDAPI_HOST=api-formula-1.p.rapidapi.com
```

Create frontend env file for local development:

```bash
cp frontend/.env.example frontend/.env
```

Local frontend value:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## 2. Create A Clean Git Repository

Run these commands from the project root:

```bash
git init
git add .
git commit -m "Initial commit"
```

Create a new empty repository on GitHub, then connect it:

```bash
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace:

```text
YOUR_GITHUB_USERNAME
YOUR_REPO_NAME
```

with your GitHub ID and repository name.

## 3. Deploy Backend

Recommended: Render.

Use these settings:

```text
Root Directory: backend
Build Command: npm install
Start Command: npm start
```

Add these environment variables on Render:

```text
MONGODB_URI
JWT_SECRET
OPENAI_API_KEY
RAPIDAPI_KEY
RAPIDAPI_HOST
```

After deploy, copy your backend URL. It will look similar to:

```text
https://your-app-name.onrender.com
```

## 4. Deploy Frontend

Recommended: Vercel or Netlify connected to your GitHub repository.

Use these settings:

```text
Root Directory: frontend
Build Command: npm run build
Output Directory: dist
```

Add this frontend environment variable:

```text
VITE_API_BASE_URL=https://your-app-name.onrender.com/api
```

Replace the URL with your deployed backend URL.

## 5. Verify Before Final Submission

Run locally:

```bash
cd backend
npm install
npm run dev
```

In another terminal:

```bash
cd frontend
npm install
npm run build
npm run dev
```

Open:

```text
http://localhost:5173
```

Do not push `.env` files or `node_modules` to GitHub.

