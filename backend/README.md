# Backend Setup for IBM Watsonx.ai Integration

This backend directory contains the Python scripts for integrating with IBM Watsonx.ai to analyze resumes and identify skill gaps.

## Prerequisites

1. Python 3.8 or higher
2. IBM Cloud account
3. Access to IBM Watsonx.ai

## Step 1: Generate API Credentials

### A. Create an IBM Cloud Account
1. Go to [IBM Cloud](https://cloud.ibm.com/)
2. Sign up or log in to your account

### B. Access Watsonx.ai
1. Navigate to [IBM Watsonx.ai](https://dataplatform.cloud.ibm.com/)
2. Log in with your IBM Cloud credentials

### C. Create a Project
1. Click on "Create a project" or "New project"
2. Give your project a name (e.g., "Decent Work Skill Analysis")
3. Select the appropriate region (US South, EU, etc.)
4. Click "Create"

### D. Generate API Key and Project ID

#### Getting the API Key:
1. In your Watsonx.ai project, click on the **gear icon (⚙️)** or **"Manage"** tab
2. Go to **"Access (API keys)"** or **"Service credentials"**
3. Click **"Create API key"** or **"New service credential"**
4. Give it a name and click **"Create"**
5. Copy the API key immediately (you won't be able to see it again)

#### Getting the Project ID:
1. In your Watsonx.ai project, look at the URL in your browser
2. The Project ID is typically in the format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`
3. Alternatively, go to **"Manage"** → **"General"** and find the **"Project ID"**
4. Copy the Project ID

## Step 2: Select a Model

For this project, we're using the **IBM Granite model**:
- **Model ID**: `ibm/granite-3-8b-instruct`
- **Why**: This model is designed for reasoning and task-specific workflows, making it ideal for skill-gap analysis
- **Alternative**: You can also use `ibm/granite-3-2b-instruct` for faster responses or `ibm/granite-3-20b-instruct` for more accuracy

## Step 3: Setup Environment Variables

1. Copy the `env.example` file to `.env`:
   ```bash
   # On Windows (PowerShell):
   Copy-Item env.example .env
   
   # On macOS/Linux:
   cp env.example .env
   ```

2. Open the `.env` file and fill in your credentials:
   ```env
   IBM_API_KEY=your_actual_api_key_here
   IBM_PROJECT_ID=your_actual_project_id_here
   IBM_URL=https://us-south.ml.cloud.ibm.com
   ```

3. **Important**: Never commit the `.env` file to version control!

## Step 4: Install Dependencies

1. Create a virtual environment (recommended):
   ```bash
   python -m venv venv
   
   # On Windows:
   venv\Scripts\activate
   
   # On macOS/Linux:
   source venv/bin/activate
   ```

2. Install required packages:
   ```bash
   pip install -r requirements.txt
   ```

## Step 5: Test Connectivity

Run the test script to verify your connection:

```bash
python test_watsonx.py
```

### Expected Output:
- ✅ Connection successful message
- 📥 A reasoned response from the model
- ✅ Test completion confirmation

### If you encounter errors:
1. **Invalid API Key**: Double-check your API key in the `.env` file
2. **Invalid Project ID**: Verify your Project ID is correct
3. **Region mismatch**: Ensure the `IBM_URL` matches your project's region
4. **Model access**: Verify you have access to the Granite model in your project

## Step 6: Next Steps

Once the connectivity test passes, you can proceed with:
1. Resume parsing functionality
2. Skill extraction from resumes
3. Job requirement analysis
4. Skill gap identification
5. Course recommendation system

## Additional Resources

- [IBM Watsonx.ai Documentation](https://www.ibm.com/products/watsonx-ai)
- [LangChain IBM Integration](https://python.langchain.com/docs/integrations/llms/ibm_watsonx)
- [IBM Granite Models](https://www.ibm.com/products/watsonx-ai/models)

## Support

If you encounter issues:
1. Check the IBM Cloud status page
2. Review the Watsonx.ai documentation
3. Verify your credentials are correct
4. Ensure your project has the necessary permissions
