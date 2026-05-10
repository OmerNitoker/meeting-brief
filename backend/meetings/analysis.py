import json
import re

import anthropic

from config import settings

ANALYSIS_SYSTEM_PROMPT = """You are an expert meeting analyst. You will receive a meeting transcript and must analyze it thoroughly.

Your task is to extract structured information from the transcript and return it as a JSON object.

IMPORTANT RULES:
1. Respond ONLY with valid JSON. No markdown, no explanation, no text outside the JSON.
2. The transcript may be in Hebrew, English, or a mix. Detect the language and respond in the SAME language as the transcript.
3. If the transcript is in Hebrew, all output fields (summary, decisions, action items, etc.) must be in Hebrew.
4. If you cannot identify specific participants by name, use descriptive identifiers like "דובר 1", "דובר 2" for Hebrew or "Speaker 1", "Speaker 2" for English.
5. If a field has no relevant information, use an empty array [] or null as appropriate.
6. Use only information that appears in the transcript. Do not invent names, decisions, deadlines, or assignments.
6. Be thorough but concise. The summary should capture the essence, not repeat everything.

Return this exact JSON structure:
{
  "summary": "A comprehensive 2-3 paragraph summary of the meeting. Cover the main discussion points, context, and outcomes.",
  "participants": [
    {
      "name": "Participant name or identifier",
      "role": "Their role if mentioned, otherwise null"
    }
  ],
  "decisions": [
    {
      "decision": "Clear statement of what was decided",
      "context": "Brief context for why this decision was made"
    }
  ],
  "action_items": [
    {
      "task": "Clear description of the task",
      "assignee": "Person responsible, or null if not specified",
      "deadline": "Deadline if mentioned, or null"
    }
  ],
  "key_topics": ["Topic 1", "Topic 2", "Topic 3"],
  "language": "he or en or the ISO 639-1 code of the detected language"
}"""


def analyze_transcript(transcript: str) -> dict:
    client = anthropic.Anthropic(api_key=settings.ANTHROPIC_API_KEY)

    message = client.messages.create(
        # model="claude-sonnet-4-20250514",
        model="claude-sonnet-4-6",
        max_tokens=4096,
        system=ANALYSIS_SYSTEM_PROMPT,
        messages=[
            {"role": "user", "content": f"Analyze the following meeting transcript:\n\n{transcript}"}
        ],
    )

    response_text = message.content[0].text

    # Strip markdown code fences if present
    cleaned = re.sub(r"^```(?:json)?\s*\n?", "", response_text.strip())
    cleaned = re.sub(r"\n?```\s*$", "", cleaned)

    try:
        return json.loads(cleaned)
    except json.JSONDecodeError:
        # Try to extract JSON object with regex
        match = re.search(r"\{[\s\S]*\}", response_text)
        if match:
            return json.loads(match.group())
        raise
