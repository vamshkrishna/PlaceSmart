from flask import Flask, request, jsonify
import os

app = Flask(__name__)

@app.route("/extract-skills", methods=["POST"])
def extract_skills():
    data = request.get_json()
    file_path = data.get("filePath")

    # 🔥 Dummy skill extraction (upgrade later)
    skills = ["Python", "Java", "MongoDB", "React"]

    return jsonify({
        "skills": skills
    })

if __name__ == "__main__":
    app.run(port=8000, debug=True)