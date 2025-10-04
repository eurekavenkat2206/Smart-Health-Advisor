from flask import Flask, render_template, request
import csv
import os

app = Flask(__name__)

# Load dataset
def load_dataset():
    dataset_path = os.path.join("data", "medical_data.csv")
    dataset = []
    try:
        with open(dataset_path, newline="", encoding="utf-8") as f:
            reader = csv.DictReader(f)
            for row in reader:
                cleaned_row = {k.strip(): v.strip() for k, v in row.items()}
                dataset.append(cleaned_row)
    except FileNotFoundError:
        print(f"Error: Dataset file not found at {dataset_path}")
    return dataset

dataset = load_dataset()

# ===== Index / Welcome Page =====
@app.route("/", methods=["GET", "POST"])
def index():
    if request.method == "POST":
        return render_template("personal.html")
    return render_template("index.html")  # your welcome page

# ===== Personal Details Page =====
@app.route("/personal", methods=["GET", "POST"])
def personal():
    if request.method == "POST":
        age = request.form.get("age")
        gender = request.form.get("gender")
        if gender == "Male":
            return render_template("male.html", age=age, gender=gender)
        else:
            return render_template("female.html", age=age, gender=gender)
    return render_template("personal.html")

# ===== Result Page =====
@app.route("/result", methods=["POST"])
def result():
    age = request.form.get("age")
    gender = request.form.get("gender")
    symptoms = [s.strip().lower() for s in request.form.getlist("symptoms")]

    results = []
    for data in dataset:
        csv_symptom = data.get("Symptom", "").strip().lower()
        if csv_symptom in symptoms:
            results.append({
                "symptom": data.get("Symptom", ""),
                "disease": data.get("Disease", "Unknown"),
                "advice": data.get("Advice", "No advice available"),
                "risk": data.get("Risk", "Low")
            })

    return render_template("result.html", results=results, age=age, gender=gender, symptoms=symptoms)

if __name__ == "__main__":
    app.run(debug=True)
