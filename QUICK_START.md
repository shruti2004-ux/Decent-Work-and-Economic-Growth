# Quick Start Guide
## Fixing the Backend Connection Error

---

## The Error You're Seeing

```
⚠️ Error connecting to backend. Please ensure the server is running on port 8000.
```

This error occurs because the **backend server is not running**. Follow these steps to fix it:

---

## Step-by-Step Solution

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Create `.env` File (If Not Exists)

Create a file named `.env` in the `backend` directory with your IBM Watsonx credentials:

```env
IBM_URL=https://us-south.ml.cloud.ibm.com
IBM_PROJECT_ID=your_project_id_here
IBM_API_KEY=your_api_key_here
```

**How to get IBM Watsonx credentials:**
1. Sign up for IBM Cloud account: https://cloud.ibm.com
2. Navigate to Watsonx.ai service
3. Create a project and get your Project ID
4. Generate an API key
5. Copy the service URL

### Step 3: Install Dependencies

```bash
pip install -r requirements.txt
```

**Note:** If you get permission errors, use:
- Windows: `python -m pip install -r requirements.txt`
- Mac/Linux: `pip3 install -r requirements.txt` or `python3 -m pip install -r requirements.txt`

### Step 4: Start the Backend Server

**Option A: Using the startup script (Windows)**
```bash
start_server.bat
```

**Option B: Using the startup script (Mac/Linux)**
```bash
chmod +x start_server.sh
./start_server.sh
```

**Option C: Manual start**
```bash
uvicorn main:app --reload --port 8000
```

### Step 5: Verify Backend is Running

Open your browser and visit:
- **API Root:** http://localhost:8000
- **Health Check:** http://localhost:8000/health
- **API Docs:** http://localhost:8000/docs

You should see:
```json
{
  "message": "AI Career Insights API is running",
  "status": "healthy",
  "model_initialized": true
}
```

### Step 6: Start Frontend (In a New Terminal)

```bash
cd frontend
npm start
```

The frontend should now be able to connect to the backend!

---

## Troubleshooting

### Issue: "ModuleNotFoundError: No module named 'fastapi'"

**Solution:**
```bash
pip install fastapi uvicorn python-multipart
```

### Issue: "IBM Watsonx model is not initialized"

**Solution:**
1. Check that `.env` file exists in `backend` directory
2. Verify all three environment variables are set:
   - `IBM_URL`
   - `IBM_PROJECT_ID`
   - `IBM_API_KEY`
3. Restart the server after creating/updating `.env`

### Issue: "Port 8000 is already in use"

**Solution:**
Either:
1. Stop the process using port 8000
2. Or run on a different port:
   ```bash
   uvicorn main:app --reload --port 8001
   ```
   Then update the frontend API URL in `Dashboard.js` to `http://localhost:8001`

### Issue: "CORS errors in browser console"

**Solution:**
The CORS middleware should handle this automatically. If you still see CORS errors:
1. Verify `allow_origins=["*"]` in `backend/main.py`
2. Restart the backend server
3. Clear browser cache and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: "File upload fails"

**Solution:**
1. Ensure you're uploading a valid PDF file
2. Check file size is under 10MB
3. Verify the file is not corrupted
4. Check backend logs for specific error messages

---

## Testing the Connection

### Test 1: Backend Health Check

```bash
curl http://localhost:8000/health
```

Should return:
```json
{
  "status": "ok",
  "model_available": true
}
```

### Test 2: Upload a Test Resume

1. Go to http://localhost:3000
2. Login or create an account
3. Navigate to Dashboard
4. Enter target job: "Software Engineer"
5. Upload a PDF resume
6. Click "Analyze Resume with AI"

If everything works, you should see AI analysis results!

---

## Common Commands Reference

### Start Backend:
```bash
cd backend
uvicorn main:app --reload --port 8000
```

### Start Frontend:
```bash
cd frontend
npm start
```

### Install Python Dependencies:
```bash
cd backend
pip install -r requirements.txt
```

### Install Node Dependencies:
```bash
cd frontend
npm install
```

---

## Quick Checklist

Before submitting your project, ensure:

- [ ] Backend server runs without errors
- [ ] `.env` file contains valid IBM Watsonx credentials
- [ ] Backend health check returns `"model_initialized": true`
- [ ] Frontend can connect to backend (no connection errors)
- [ ] Resume upload works (PDF files)
- [ ] AI analysis completes successfully
- [ ] Results display correctly in dashboard

---

## Need More Help?

1. Check backend logs for specific error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Review `PROJECT_DOCUMENTATION.md` for detailed setup instructions
5. Check `README.md` for project overview

---

**Last Updated:** December 2024
