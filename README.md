🏠 House Price Prediction Web Application

An AI/ML-powered web application that predicts house prices based on property features such as location, square footage, number of bedrooms, and number of bathrooms.

The project combines Machine Learning, Backend APIs, and a Web Interface to deliver real-time predictions.



🚀 Project Overview

This project demonstrates how a Machine Learning model can be deployed into a real-world web application.

Users enter property details through a web interface and the system predicts the estimated house price instantly.

The project includes:

Data preprocessing

Machine learning model training

Flask backend API

Frontend user interface

Model deployment




🧠 Machine Learning Model

The house price prediction model was built using Linear Regression from scikit-learn.

Features used for prediction

Total Square Feet

Number of Bedrooms (BHK)

Number of Bathrooms

Location

Model Pipeline

Data Cleaning

Feature Engineering

One Hot Encoding for location

Model Training using Linear Regression

Model Serialization using Pickle



🖥️ Tech Stack
Machine Learning

Python

Pandas

NumPy

Scikit-learn

Backend

Python Flask

Frontend

HTML

CSS


📂 Project Structure

JavaScripthouse-price-prediction
│
├── client
│   ├── app.html
│   ├── app.css
│   └── app.js
│
├── server
│   ├── server.py
│   ├── util.py
│
├── model
│   ├── model.pickle
│   └── columns.json
│
├── dataset
│   └── homeprices.csv
│
└── README.md
