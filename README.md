# Fraudulent Profile Detector

A web application to analyze and detect suspicious or fraudulent user profiles using Flask, MySQL, and React.

## Features

- User registration & login
- Username-based profile analysis
- Risk classification with pie chart and explanation
- Modern responsive UI with animated backgrounds.

## Tech Stack

- Frontend: React
- Backend: Python Flask
- Database: MySQL

## Database Structure

users table  
- id, username, email, password, created_at

posts table
- id, user_id, content, created_at, ip_address

## Setup Instructions

### 1. Database

Run in MySQL:
   Database has two tables: users and posts.  
     Users table columns: id, username, email, password, created_at.  
     Posts table columns: id, user_id, content, created_at, ip_address.

### 2. Backend

- Go to the backend folder.
- Install requirements:
   pip install -r requirements.txt
- Start the Flask server:
   python app.py


### 3. Frontend

- Go to the frontend folder.
- Install Node dependencies:

- Start the React app:
   npm install
   npm start
