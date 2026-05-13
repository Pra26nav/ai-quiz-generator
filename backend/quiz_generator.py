import os
import json
import anthropic
from dotenv import load_dotenv

load_dotenv()

client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

QUIZ_PROMPT = """You are an expert educator. Given the following lecture transcript, generate a quiz with exactly these sections:

1. {n} Multiple Choice Questions (MCQ) — 4 options each, one correct
2. {n} True/False Questions
3. {n} Short Answer Questions — require 2-3 sentence answers

Return ONLY valid JSON. No markdown, no explanation, no backticks. Exact format:

{{
  "topic": "short topic name inferred from transcript",
  "mcq": [
    {{
      "id": "mcq_1",
      "question": "...",
      "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
      "correct": "A",
      "explanation": "Why A is correct..."
    }}
  ],
  "true_false": [
    {{
      "id": "tf_1",
      "question": "...",
      "correct": true,
      "explanation": "..."
    }}
  ],
  "short_answer": [
    {{
      "id": "sa_1",
      "question": "...",
      "sample_answer": "A model 2-3 sentence answer..."
    }}
  ]
}}

TRANSCRIPT:
{transcript}
"""

def generate_quiz(transcript: str, num_questions: int = 5) -> dict:
    """Call Claude API, parse JSON quiz response."""

    # Truncate transcript if too long (Claude context limit safety)
    max_chars = 12000
    if len(transcript) > max_chars:
        transcript = transcript[:max_chars] + "... [truncated]"

    prompt = QUIZ_PROMPT.format(
        n=num_questions,
        transcript=transcript
    )

    print(f"Calling Claude API for quiz generation ({num_questions} per type)...")

    message = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=4096,
        messages=[{"role": "user", "content": prompt}]
    )

    raw = message.content[0].text.strip()

    # Strip accidental markdown fences
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    raw = raw.strip()

    quiz = json.loads(raw)
    print(f"Quiz generated. Topic: {quiz.get('topic', 'Unknown')}")
    return quiz
