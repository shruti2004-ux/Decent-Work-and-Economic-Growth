"""
Test script to verify IBM Watsonx.ai connectivity
This script tests the connection to IBM Granite model and receives a reasoned response.
"""

import os
from dotenv import load_dotenv
from langchain_ibm import ChatWatsonx

# Load environment variables from .env file
load_dotenv()

def test_watsonx_connectivity():
    """
    Test connectivity to IBM Watsonx.ai using Granite model
    """
    try:
        # Get credentials from environment variables
        api_key = os.getenv("IBM_API_KEY")
        project_id = os.getenv("IBM_PROJECT_ID")
        url = os.getenv("IBM_URL", "https://us-south.ml.cloud.ibm.com")
        
        # Validate credentials
        if not api_key:
            print("❌ Error: IBM_API_KEY not found in environment variables")
            print("Please set IBM_API_KEY in your .env file")
            return False
            
        if not project_id:
            print("❌ Error: IBM_PROJECT_ID not found in environment variables")
            print("Please set IBM_PROJECT_ID in your .env file")
            return False
        
        print("🔗 Connecting to IBM Watsonx.ai...")
        print(f"📍 URL: {url}")
        print(f"🔑 API Key: {'*' * (len(api_key) - 4) + api_key[-4:] if len(api_key) > 4 else '****'}")
        print(f"📋 Project ID: {project_id[:8]}...")
        print()
        
        # Initialize ChatWatsonx with Granite model
        watsonx_llm = ChatWatsonx(
            model_id="ibm/granite-3-8b-instruct",  # Using Granite 3.2 8B Instruct model
            url=url,
            apikey=api_key,
            project_id=project_id,
            temperature=0.1,
        )
        
        print("✅ Successfully connected to Watsonx.ai!")
        print()
        
        # Test with a simple reasoning task
        print("🧠 Testing reasoning capability with a skill-gap analysis question...")
        test_prompt = """
        Analyze the following scenario:
        A job seeker has skills in: Python, JavaScript, HTML, CSS
        Their target job requires: Python, Docker, Kubernetes, React, AWS
        
        Identify the skill gaps and provide a brief analysis.
        """
        
        print("📤 Sending request to model...")
        response = watsonx_llm.invoke(test_prompt)
        
        print("📥 Received response:")
        print("-" * 60)
        print(response.content)
        print("-" * 60)
        print()
        print("✅ Test completed successfully!")
        print("🎉 Your IBM Watsonx.ai integration is working correctly!")
        
        return True
        
    except Exception as e:
        print(f"❌ Error occurred: {str(e)}")
        print()
        print("Troubleshooting tips:")
        print("1. Verify your API key and Project ID are correct")
        print("2. Check your internet connection")
        print("3. Ensure you have access to the Granite model in your Watsonx.ai project")
        print("4. Verify the IBM_URL is correct for your region")
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("IBM Watsonx.ai Connectivity Test")
    print("=" * 60)
    print()
    
    success = test_watsonx_connectivity()
    
    if success:
        print()
        print("=" * 60)
        print("✅ All tests passed!")
        print("=" * 60)
    else:
        print()
        print("=" * 60)
        print("❌ Tests failed. Please check the errors above.")
        print("=" * 60)
        exit(1)
