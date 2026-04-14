from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    hours = float(data['hours'])
    attendance = float(data['attendance'])
    previous = float(data['previous'])

    # Prediction Logic
    prediction = (hours * 5) + (attendance * 0.3) + (previous * 0.5)
    prediction = min(100, round(prediction, 2))

    return jsonify({"prediction": prediction})

if __name__ == '__main__':
    app.run(debug=True)