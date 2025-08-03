# 🧠 Diabetes Prediction Frontend

This is a **React** frontend application that interacts with a hosted **Flask API** to predict diabetes risk levels using BMI and Blood Pressure inputs.

## 🚀 Features

- Input form for BMI and Blood Pressure
- Sends data to the Flask API for prediction
- Displays:
  - Predicted risk score
  - Risk category (e.g., Low, Moderate, High)
  - Explanation of how the prediction was made

## 🌐 Hosted API

Make sure your Flask API is hosted (e.g., PythonAnywhere) and update your React code with the correct endpoint:

```js
const API_URL = "https://yourusername.pythonanywhere.com/predict";
```

## 📦 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/diabetes-frontend.git
cd diabetes-frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the App

```bash
npm start
```

Visit `http://localhost:3000` to use the app.

## 🧪 How It Works

- User inputs:
  - BMI (Body Mass Index)
  - Blood Pressure
- The app sends a POST request like this:

```json
{
  "bmi": 26.5,
  "bp": 75
}
```

- API Response:

```json
{
  "coefficients": {
    "BMI": 0.73,
    "BloodPressure": 0.2
  },
  "contributions": {
    "BMI": 7.31,
    "BloodPressure": 12.84
  },
  "intercept": 83.76,
  "prediction": 103.91,
  "risk": "Moderate",
  "explanation": "Your predicted diabetes risk score is 103.91. BMI contributed 7.31 and BloodPressure contributed 12.84 to this prediction. The base risk score is 83.76. This places you in the 'Moderate' risk category."
}
```

- The app displays the `prediction`, `risk`, and `explanation` to the user.

## 🛠 Built With

- React
- Axios