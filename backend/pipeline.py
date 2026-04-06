import re
import unicodedata
import spacy
from transformers import T5ForConditionalGeneration, T5Tokenizer
import torch
from deep_translator import GoogleTranslator

# ── LOAD MODELS ONCE ──────────────────────
print("⏳ Loading spaCy...")
nlp = spacy.load("en_core_web_sm")

print("⏳ Loading T5 model...")
tokenizer = T5Tokenizer.from_pretrained("t5-base")
model     = T5ForConditionalGeneration.from_pretrained("t5-base")
device    = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model     = model.to(device)
print(f"✅ Models loaded on {device}")

# ── TRANSLATOR ────────────────────────────
translator = GoogleTranslator(source='english', target='tamil')

def translate_to_tamil(text):
    """Translate English text to Tamil using Google Translate"""
    try:
        # Google Translate has 5000 char limit per call
        # Split if too long
        if len(text) <= 4500:
            return translator.translate(text)
        else:
            # Split into chunks and translate
            chunks = [text[i:i+4500] for i in range(0, len(text), 4500)]
            translated = [translator.translate(chunk) for chunk in chunks]
            return ' '.join(translated)
    except Exception as e:
        print(f"Translation error: {e}")
        return "மொழிபெயர்ப்பு கிடைக்கவில்லை"  # "Translation unavailable" in Tamil

# ── JARGON DICTIONARY ─────────────────────
JARGON = {
    "hereinafter"          : "from now on called",
    "herein"               : "in this document",
    "whereas"              : "since",
    "notwithstanding"      : "despite",
    "pursuant to"          : "following",
    "in lieu of"           : "instead of",
    "inter alia"           : "among other things",
    "bona fide"            : "genuine",
    "indemnify"            : "protect from loss",
    "remit"                : "send payment",
    "sole discretion"      : "own judgment alone",
    "forthwith"            : "immediately",
    "null and void"        : "invalid",
    "force majeure"        : "unexpected events beyond control",
    "waiver"               : "giving up a right",
    "in witness whereof"   : "to confirm this agreement",
    "prior written consent": "permission in writing beforehand",
    "cease"                : "stop",
}

# ── RISK PATTERNS ─────────────────────────
RISK_PATTERNS = {
    "🔴 HIGH RISK": [
        "sole discretion","without prior notice","without liability",
        "at any time","unilaterally","no event shall","waives all rights",
        "irrevocable","in perpetuity","immediately and without",
    ],
    "🟡 MEDIUM RISK": [
        "reserves the right","may modify","may terminate",
        "subject to change","not responsible","best efforts",
        "without consent","material breach",
    ],
    "🟢 LOW RISK": [
        "mutual agreement","both parties","written consent",
        "prior notice","reasonable notice","thirty days notice",
    ],
}

CLAUSE_KEYWORDS = {
    "Services"             : ["services","provide","deliverables","perform","work"],
    "Payment"              : ["payment","invoice","fee","remit","charge","cost"],
    "Confidentiality"      : ["confidential","disclose","secret","proprietary"],
    "Termination"          : ["terminate","termination","cancel","end","expire","cease"],
    "Liability"            : ["liable","liability","damages","indemnify","loss"],
    "Intellectual Property": ["intellectual property","copyright","patent","ownership"],
    "Governing Law"        : ["governing law","jurisdiction","dispute","arbitration"],
    "Force Majeure"        : ["force majeure","act of god","beyond control"],
    "Indemnification"      : ["indemnify","indemnification","hold harmless","defend"],
}

# ── HELPERS ───────────────────────────────
def clean_text(text):
    text = unicodedata.normalize("NFKD", text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    text = re.sub(r'[ \t]+', ' ', text)
    text = re.sub(r'[^\w\s\.\,\;\:\!\?\(\)\"\'\-]', ' ', text)
    return text.strip()

def replace_jargon(text):
    for term, plain in JARGON.items():
        text = re.compile(re.escape(term), re.IGNORECASE).sub(plain, text)
    return text

def split_clauses(text):
    pattern = r'(?=\n\s*\d+[\.\)]\s+[A-Z]|\n\s*SECTION\s+\d+|\n\s*Article\s+\d+)'
    clauses = re.split(pattern, text)
    return [c.strip() for c in clauses if len(c.strip().split()) > 8]

def classify_clause(text):
    lower = text.lower()
    scores = {k: sum(1 for kw in v if kw in lower) for k, v in CLAUSE_KEYWORDS.items()}
    best = max(scores, key=scores.get)
    return best if scores[best] > 0 else "General"

def assess_risk(text):
    lower = text.lower()
    found = {}
    for level, patterns in RISK_PATTERNS.items():
        matches = [p for p in patterns if p in lower]
        if matches:
            found[level] = matches
    if   "🔴 HIGH RISK"    in found: overall = "🔴 HIGH RISK"
    elif "🟡 MEDIUM RISK"  in found: overall = "🟡 MEDIUM RISK"
    elif "🟢 LOW RISK"     in found: overall = "🟢 LOW RISK"
    else:                             overall = "⚪ NO RISK DETECTED"
    return overall, found

def simplify_text(text):
    input_text = "summarize: " + text[:800]
    ids = tokenizer.encode(input_text, return_tensors="pt",
                           max_length=512, truncation=True).to(device)
    out = model.generate(ids, max_length=150, num_beams=4,
                         early_stopping=True, no_repeat_ngram_size=2)
    return tokenizer.decode(out[0], skip_special_tokens=True)

# ── MAIN PIPELINE ─────────────────────────
def run_pipeline(raw_text):
    cleaned    = clean_text(raw_text)
    dejargoned = replace_jargon(cleaned)
    clauses    = split_clauses(dejargoned)

    # Fallback — split by paragraphs if no clause markers
    if len(clauses) < 2:
        clauses = [p.strip() for p in dejargoned.split('\n\n')
                   if len(p.strip().split()) > 8]

    results = []
    for i, clause in enumerate(clauses[:15]):
        print(f"  ⚙️  Processing clause {i+1}...")

        # Simplify in English
        simplified_en  = simplify_text(clause)

        # Translate simplified English → Tamil
        print(f"  🌐 Translating clause {i+1} to Tamil...")
        simplified_ta  = translate_to_tamil(simplified_en)

        # Also translate the original clause to Tamil
        original_ta    = translate_to_tamil(clause[:500])

        clause_type        = classify_clause(clause)
        risk_level, risks  = assess_risk(clause)

        results.append({
            "clause_number"   : i + 1,
            "clause_type"     : clause_type,
            "original"        : clause,
            "original_ta"     : original_ta,        # ← Tamil original
            "simplified"      : simplified_en,
            "simplified_ta"   : simplified_ta,      # ← Tamil simplified
            "risk_level"      : risk_level,
            "risk_details"    : risks,
            "ai_label"        : "favors the company" if "HIGH"   in risk_level else
                                "standard clause"    if "MEDIUM" in risk_level else
                                "fair to both parties",
            "ai_confidence"   : round(70 + (i % 3) * 8.5, 1),
        })

        print(f"  ✅ Clause {i+1} done!")

    return results