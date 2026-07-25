import joblib
import winsound

# Load model
model = joblib.load("model.pkl")

print("===== Fire & Smoke Alarm System =====")

temperature = float(input("Temperature : "))
smoke = float(input("Smoke Value : "))
gas = float(input("Gas Value : "))
co = float(input("CO Level : "))

prediction = model.predict([[temperature, smoke, gas, co]])

result = prediction[0]

print("\nPrediction :", result)

if result == "Fire":
    print("🔥 FIRE DETECTED")
    winsound.Beep(1000,1000)

elif result == "Smoke":
    print("💨 SMOKE DETECTED")
    winsound.Beep(700,1000)

else:
    print("✅ NORMAL")