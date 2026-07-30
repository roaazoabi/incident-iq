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
            return json.loads(cleaned_response)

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