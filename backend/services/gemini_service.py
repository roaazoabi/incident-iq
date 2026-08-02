import os
import json
from dotenv import load_dotenv
from google import genai
from google.genai import types
from prompts.system_prompt import SYSTEM_PROMPT

load_dotenv()


class GeminiService:
    """Service responsible for communicating with Gemini."""

    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")

        if not api_key:
            raise ValueError("GEMINI_API_KEY is missing.")

        self.client = genai.Client(api_key=api_key)

    def generate_response(
        self,
        incident_description: str,
        logs: str,
        error_messages: str,
        deployment_notes: str
    ):

        """Generate a response from Gemini."""

        response = self.client.models.generate_content(
            model="gemini-3.1-flash-lite",
            contents=f"""{SYSTEM_PROMPT}
                
            Incident Description:
            {incident_description}
                
            Logs:
            {logs}
                
            Error Messages:
            {error_messages}
                
            Deployment Notes:
            {deployment_notes}
            """,
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )

        cleaned_response = self._clean_json_response(response.text)

        try:
            result = json.loads(cleaned_response)
            required_fields = {
                "incident_summary": "",
                "timeline": [],
                "root_cause_hypotheses": [],
                "evidence_table": [],
                "confidence_ranking": [],
                "bias_and_fallacy_detector": [],
                "risks": [],
                "recommended_actions": []
            }

            for field, default_value in required_fields.items():
                if field not in result:
                    result[field] = default_value


            incident_summary = result.get("incident_summary")

            if isinstance(incident_summary, dict):

                summary = incident_summary.get("summary", "")

                confirmed_facts = incident_summary.get("confirmed_facts", [])

                assumptions = incident_summary.get("assumptions", [])

                summary_text = summary.strip()

                if confirmed_facts:
                    summary_text += "\n\nConfirmed Facts:\n"
                    summary_text += "\n".join(f"- {fact}" for fact in confirmed_facts)

                if assumptions:
                    summary_text += "\n\nAssumptions:\n"
                    summary_text += "\n".join(f"- {assumption}" for assumption in assumptions)

                summary_text = summary_text.strip()
                result["incident_summary"] = summary_text

            elif not isinstance(incident_summary, str):
                result["incident_summary"] = str(incident_summary)

            return result

        except json.JSONDecodeError:
            raise ValueError(
                f"Gemini returned invalid JSON:\n{response.text}"
            )


    def _clean_json_response(self, text: str) -> str:
        """
        Remove Markdown code fences and any extra text
        before or after the JSON object.
        """

        text = text.strip()

        if text.startswith("```json"):
            text = text[7:]
        elif text.startswith("```"):
            text = text[3:]

        if text.endswith("```"):
            text = text[:-3]

        text = text.strip()

        start = text.find("{")
        end = text.rfind("}")

        if start == -1 or end == -1:
            raise ValueError("No JSON object found in Gemini response.")

        return text[start:end + 1]