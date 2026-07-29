from flask import Blueprint, request, jsonify

from services.gemini_service import GeminiService

analysis_bp = Blueprint("analysis", __name__)

gemini_service = GeminiService()


@analysis_bp.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    incident_description = data.get("incident_description", "")
    logs = data.get("logs", "")
    error_messages = data.get("error_messages", "")
    deployment_notes = data.get("deployment_notes", "")

    if not any([
        incident_description,
        logs,
        error_messages,
        deployment_notes
    ]):
        return jsonify({
            "error": "At least one incident input is required."
        }), 400

    response = gemini_service.generate_response(
        incident_description,
        logs,
        error_messages,
        deployment_notes
    )

    return jsonify(response)