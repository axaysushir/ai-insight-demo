from typing import List
import random

SUPPORTED_LANGUAGES = {"en", "es", "fr", "de"}

LANGUAGE_PREFIXES = {
    "en": "English",
    "es": "Spanish",
    "fr": "French",
    "de": "German",
}

BASE_INSIGHTS = [
    {
        "title": "Market momentum is strong",
        "summary": "The latest data points show consistent growth across key segments.",
        "source": "trend-analysis"
    },
    {
        "title": "Early-stage risks identified",
        "summary": "The model flags limited context around regulatory exposure.",
        "source": "risk-review"
    },
    {
        "title": "Audience preferences shifting",
        "summary": "Users increasingly value personalized support over canned answers.",
        "source": "user-research"
    },
    {
        "title": "Efficiency gains available",
        "summary": "Automation and reuse can reduce turnaround by up to 20%.",
        "source": "operations"
    },
    {
        "title": "Language model feedback",
        "summary": "The AI suggests distinguishing between transactional and strategic use cases.",
        "source": "model-insights"
    },
    {
        "title": "Clarify data boundaries",
        "summary": "The response should include exact fields to reduce ambiguity.",
        "source": "data-governance"
    },
    {
        "title": "Potential cross-sell opportunity",
        "summary": "A related capability is a good fit for the current prompt intent.",
        "source": "business"
    },
    {
        "title": "Regional language nuance",
        "summary": "Translation quality can improve with locale-specific terminology.",
        "source": "localization"
    },
    {
        "title": "Performance alert",
        "summary": "The current response payload is larger than expected for a summary endpoint.",
        "source": "engineering"
    },
    {
        "title": "Structured follow-up recommended",
        "summary": "Next steps should be narrowed to three concrete actions.",
        "source": "delivery"
    },
]


def generate_insights(prompt: str, target_language: str) -> List[dict]:
    """Generate deterministic but varied insights based on prompt and language."""
    prompt_seed = sum(ord(char) for char in prompt.lower() if char.isalnum()) % 1000
    count = 22
    
    # Shuffle order based on prompt and language for variety
    random.seed(prompt_seed + hash(target_language) % 10000)
    shuffled_bases = random.sample(BASE_INSIGHTS * 3, k=count)
    
    insights = []
    lang_name = LANGUAGE_PREFIXES.get(target_language, target_language.upper())
    
    for index in range(count):
        base = shuffled_bases[index]
        title = f"{base['title']} – {lang_name}"
        summary = f"{base['summary']} [Context: {prompt[:60]}...]"
        insights.append(
            {
                "id": f"insight-{index + 1}-{prompt_seed}",
                "title": title,
                "summary": summary,
                "metadata": {
                    "source": base["source"],
                    "language": target_language,
                    "confidence": f"{80 + (prompt_seed + index) % 20}%"
                }
            }
        )
    
    return insights
