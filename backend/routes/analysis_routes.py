from flask import Blueprint, request, jsonify
from werkzeug.utils import secure_filename
from services.gemini_service import GeminiService
import traceback

analysis_bp = Blueprint("analysis", __name__)

gemini_service = GeminiService()

MAX_INPUT_LENGTH = 10000
ALLOWED_EXTENSIONS = {"txt", "log", "md"}

@analysis_bp.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    if data is None:
        return jsonify({
            "error": "Request body must be valid JSON."
        }), 400

    try:
        incident_description = validate_text_field(
            data.get("incident_description"),
            "incident_description"
        )

        logs = validate_text_field(
            data.get("logs"),
            "logs"
        )

        error_messages = validate_text_field(
            data.get("error_messages"),
            "error_messages"
        )

        deployment_notes = validate_text_field(
            data.get("deployment_notes"),
            "deployment_notes"
        )

    except ValueError as e:
        return jsonify({
            "error": str(e)
        }), 400

    if not any([
        incident_description,
        logs,
        error_messages,
        deployment_notes
    ]):
        return jsonify({
            "error": "At least one incident input is required."
        }), 400

    try:
        response = gemini_service.generate_response(
            incident_description,
            logs,
            error_messages,
            deployment_notes
        )

        return jsonify(response),200

    except Exception as e:
        print("=" * 80)
        traceback.print_exc()
        print("=" * 80)

        return jsonify({
            "error": "Failed to generate incident analysis.",
            "details": str(e)
        }), 500



@analysis_bp.route("/analyze-file", methods=["POST"])
def analyze_file():
    uploaded_file = request.files.get("incident_file")

    if uploaded_file is None:
        return jsonify({
            "error": "No file uploaded."
        }), 400

    if uploaded_file.filename == "":
        return jsonify({
            "error": "No file selected."
        }), 400

    filename = secure_filename(uploaded_file.filename)

    if not allowed_file(filename):
        return jsonify({
            "error": "Unsupported file type."
        }), 400

    try:
        content = uploaded_file.read().decode("utf-8")

    except UnicodeDecodeError:
        return jsonify({
            "error": "File must be UTF-8 encoded."
        }), 400

    try:
        response = gemini_service.generate_response(
            incident_description=content,
            logs="",
            error_messages="",
            deployment_notes=""
        )

        return jsonify(response),200

    except Exception as e:
        print("=" * 80)
        traceback.print_exc()
        print("=" * 80)
        return jsonify({
            "error": "Failed to generate incident analysis.",
            "details": str(e)
        }), 500




def validate_text_field(value, field_name):
    if value is None:
        return ""

    if not isinstance(value, str):
        raise ValueError(f"{field_name} must be a string.")

    value = value.strip()

    if len(value) > MAX_INPUT_LENGTH:
        raise ValueError(
            f"{field_name} exceeds {MAX_INPUT_LENGTH} characters."
        )

    return value


def allowed_file(filename: str) -> bool:
    """
    Check whether the uploaded file has an allowed extension.
    """

    return (
        "." in filename
        and filename.rsplit(".", 1)[1].lower()
        in ALLOWED_EXTENSIONS
    )