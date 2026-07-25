from flask import Flask, render_template, request
import joblib

app = Flask(__name__)

model = joblib.load("model.pkl")

@app.route('/')
def home():
    return render_template("index.html")

@app.route('/predict', methods=['POST'])
def predict():

    temperature = float(request.form['temperature'])
    smoke = float(request.form['smoke'])
    gas = float(request.form['gas'])
    co = float(request.form['co'])

    result = model.predict([[temperature, smoke, gas, co]])[0]

    if result == "Fire":
        message = "🔥 FIRE DETECTED"
        color = "red"

    elif result == "Smoke":
        message = "💨 SMOKE DETECTED"
        color = "orange"

    else:
        message = "✅ NORMAL"
        color = "green"

    return render_template(
        "index.html",
        prediction=message,
        color=color
    )

if __name__ == "__main__":
    app.run(debug=True)