from flask import Flask
from routes.analysis_routes import analysis_bp
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"])
app.register_blueprint(analysis_bp)


@app.route("/")
def home():
    return {
        "message": "IncidentIQ Backend is running"
    }


if __name__ == "__main__":
    app.run(debug=True)