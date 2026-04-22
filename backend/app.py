from flask import Flask, request, jsonify
import pickle
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model
model = pickle.load(open("model.pkl", "rb"))

@app.route("/")
def home():
    return "Backend is running"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json

    features = np.array([[
        int(data["weather"]),
        int(data["road"]),
        int(data["traffic"]),
        int(data["light"]),
        int(data["hour"]),
        int(data["driver_fault"]),
        int(data["speed"]),
        int(data["vehicle"])
    ]])

    prediction = model.predict(features)[0]

    return jsonify({
        "risk": int(prediction)
    })

if __name__ == "__main__":
    app.run(debug=True)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=10000)