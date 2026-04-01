# FREE HOSTING GUIDE - Bharath Textiles

## Step-by-Step Deployment

---

### STEP 1: Create MongoDB Atlas Database (Free)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create free account → Create a cluster (M0 Free)
3. Click "Database Access" → Add new database user
4. Click "Network Access" → Add IP Address → Allow access from anywhere (0.0.0.0/0)
5. Click "Connect" → "Connect your application" → Copy the connection string
6. Replace `<password>` with your database user password
7. Save this string - you'll need it for Step 2

---

### STEP 2: Deploy Server on Render.com (Free)

1. Push your `server` folder to GitHub
2. Go to https://render.com → Sign up free
3. Click "New" → "Web Service"
4. Connect your GitHub repo (select server folder if monorepo)
5. Settings:
   - Name: bharath-textiles-api
   - Runtime: Node
   - Build Command: npm install
   - Start Command: npm start
6. Add Environment Variables:
   - MONGODB_URI = (paste your Atlas connection string from Step 1)
   - JWT_SECRET = (any random secret string)
   - NODE_ENV = production
7. Click "Create Web Service"
8. Wait for deploy → Copy your URL (e.g., https://bharath-textiles-api.onrender.com)

---

### STEP 3: Deploy Admin Panel on Vercel (Free)

1. Push your `client` folder to GitHub
2. Go to https://vercel.com → Sign up free
3. Click "Add New" → "Project"
4. Import your GitHub repo (select client folder)
5. Settings:
   - Framework Preset: Vite
   - Root Directory: client (if monorepo)
6. Add Environment Variable:
   - VITE_API_URL = https://bharath-textiles-api.onrender.com (from Step 2)
7. Click "Deploy"
8. Your admin URL: https://bharath-textiles-admin.vercel.app

---

### STEP 4: Deploy Online Shop on Vercel (Free)

1. Push your `shop` folder to GitHub
2. On Vercel → "Add New" → "Project"
3. Import your GitHub repo (select shop folder)
4. Settings:
   - Framework Preset: Vite
   - Root Directory: shop (if monorepo)
5. Add Environment Variable:
   - VITE_API_URL = https://bharath-textiles-api.onrender.com (from Step 2)
6. Click "Deploy"
7. Your shop URL: https://bharath-textiles-shop.vercel.app

---

### STEP 5: Update Server .env

After deploying, update `server/.env` with your real MongoDB Atlas URI:

```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/bharath_billing
JWT_SECRET=your_random_secret_here
NODE_ENV=production
```

---

### IMPORTANT NOTES

1. **Free Render server sleeps** after 15 min of inactivity. First request takes ~30 seconds to wake up.
2. **Free MongoDB Atlas** gives 512MB storage (enough for testing).
3. **Vercel** is completely free with unlimited deployments.
4. **Seed your database** after first deploy by running the seed script locally with your Atlas URI.

---

### LOCAL DEVELOPMENT

```bash
# Server
cd server
npm install
npm run dev

# Admin Panel
cd client
npm install
npm run dev

# Online Shop
cd shop
npm install
npm run dev
```

Access locally:
- Admin: http://localhost:5173
- Shop: http://localhost:5174
- API: http://localhost:5000
