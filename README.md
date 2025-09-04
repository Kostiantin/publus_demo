# Publus API Mock

This project is a code interpretation of the PUBLUS WebAPI specification. Implemented with FastAPI + Pydantic as a mock server for testing purposes, also added a small front page React+HTML+Bootstrap

## 📸 Preview

![Diabetes Prediction Screenshot](frontend/public/publus_demo.png)

## 🚀 Run


### Backend Using Docker


1. Build the Docker image:

   docker build -t publus-api .


2. Run the Docker container:

   docker run -p 8000:8000 publus-api


3. Access the API at: http://localhost:8000



### 🎨 Frontend (Publus Client Demo)

This is a very simple **React + Bootstrap frontend** to test the Publus API mock.

### 🚀 Run locally

1. Navigate into the frontend folder:

   cd frontend
   
   
2. Install dependencies:

   npm install
   
   
3. Start the development server:

   npm start
   
   
4. Open the app in your browser:

   http://localhost:3000

   