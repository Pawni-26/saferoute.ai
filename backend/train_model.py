import pandas as pd
from sklearn.tree import DecisionTreeClassifier
import pickle

df = pd.read_csv("rajpura_preprocessed.csv")

X = df[[
    "Weather",
    "Road_Condition",
    "Traffic_Density",
    "Light_Condition",
    "Hour",
    "Driver_Fault",
    "Speed_Violation",
    "Vehicle_Type"
]]

y = df["Risk_Label"]

model = DecisionTreeClassifier()
model.fit(X, y)

pickle.dump(model, open("model.pkl", "wb"))

print("Model trained")