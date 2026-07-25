import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier

# Read dataset
data = pd.read_csv("sensor_data.csv")

# Inputs
X = data[["Temperature", "Smoke", "Gas", "CO"]]

# Output
y = data["Status"]

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)

model.fit(X, y)

# Save model
joblib.dump(model, "model.pkl")

print("Model Trained Successfully")