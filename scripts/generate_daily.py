import asyncio
import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
import edge_tts

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUT = ROOT / "out"
PUBLIC.mkdir(exist_ok=True)
OUT.mkdir(exist_ok=True)

TOPICS = [
  {
    "es": {
      "title": "¿Por qué el cielo es azul?",
      "subtitle": "La luz del Sol esconde un pequeño truco",
      "scenes": [
        "La luz del Sol parece blanca, pero contiene muchos colores.",
        "Al entrar en la atmósfera, la luz choca con moléculas del aire.",
        "La luz azul se dispersa mucho más que la luz roja.",
        "Por eso vemos el cielo azul cuando el Sol está alto."
      ],
      "fact": "El cielo no es azul por el color del océano: es por cómo se dispersa la luz."
    },
    "en": {
      "title": "Why is the sky blue?",
      "subtitle": "Sunlight hides a fascinating trick",
      "scenes": [
        "Sunlight looks white, but it contains many different colors.",
        "As it enters the atmosphere, light meets tiny air molecules.",
        "Blue light is scattered much more strongly than red light.",
        "That scattered blue light reaches our eyes from every direction."
      ],
      "fact": "The sky is not blue because of the ocean. It is about how light scatters."
    },
    "source": "https://spaceplace.nasa.gov/blue-sky/en/"
  },
  {
    "es": {
      "title": "Venus tiene un día larguísimo",
      "subtitle": "Un día allí dura más que su año",
      "scenes": [
        "Venus gira sobre sí mismo muy lentamente.",
        "Una rotación completa tarda unos 243 días terrestres.",
        "Pero tarda unos 225 días terrestres en dar la vuelta al Sol.",
        "Así que en Venus, un día sideral dura más que un año."
      ],
      "fact": "Venus tarda más en girar sobre sí mismo que en completar una órbita solar."
    },
    "en": {
      "title": "Venus has an incredibly long day",
      "subtitle": "A day there lasts longer than its year",
      "scenes": [
        "Venus spins on its axis extremely slowly.",
        "One full rotation takes about 243 Earth days.",
        "But one trip around the Sun takes about 225 Earth days.",
        "So a sidereal day on Venus is longer than its year."
      ],
      "fact": "Venus takes longer to spin once than it takes to orbit the Sun."
    },
    "source": "https://science.nasa.gov/venus/venus-facts/"
  },
  {
    "es": {
      "title": "Los pulpos tienen tres corazones",
      "subtitle": "Y su sangre es de color azul",
      "scenes": [
        "Los pulpos tienen tres corazones en lugar de uno.",
        "Dos bombean sangre hacia las branquias.",
        "El tercero la envía al resto del cuerpo.",
        "Su sangre es azulada porque utiliza hemocianina, rica en cobre."
      ],
      "fact": "La hemocianina transporta oxígeno y da a su sangre ese tono azulado."
    },
    "en": {
      "title": "Octopuses have three hearts",
      "subtitle": "And their blood is blue",
      "scenes": [
        "Octopuses have three hearts instead of one.",
        "Two hearts pump blood to the gills.",
        "The third sends blood to the rest of the body.",
        "Their blood looks blue because it uses copper-rich hemocyanin."
      ],
      "fact": "Hemocyanin carries oxygen and gives octopus blood its bluish color."
    },
    "source": "https://ocean.si.edu/ocean-life/invertebrates/cephalopods"
  },
  {
    "es": {
      "title": "El plátano es una baya",
      "subtitle": "Botánicamente, no es lo que parece",
      "scenes": [
        "En botánica, una baya es un fruto que se desarrolla de un solo ovario.",
        "El plátano cumple esa definición científica.",
        "En cambio, las fresas no son bayas verdaderas en sentido botánico.",
        "La clasificación científica no siempre coincide con la cocina."
      ],
      "en": {
        "title": "A banana is a berry",
        "subtitle": "Botany classifies fruit differently",
        "scenes": [
          "In botany, a berry develops from a single flower ovary.",
          "A banana fits that scientific definition.",
          "Strawberries, surprisingly, are not true botanical berries.",
          "Scientific fruit categories do not always match kitchen language."
        ]
      },
    "source": "https://www.kew.org/read-and-watch/what-is-a-fruit"
  }
]

def narration(item):
    return " ".join([item["title"], item["subtitle"], *item["scenes"], item["fact"]])

async def make_voice(text, voice, path):
    communicate = edge_tts.Communicate(text, voice, rate="+8%")
    await communicate.save(str(path))

async def main():
    now = datetime.now(ZoneInfo("Europe/Madrid"))
    topic = TOPICS[now.timetuple().tm_yday % len(TOPICS)]
    content = {
      "es": {**topic["es"], "accent": "#72D6FF"},
      "en": {**topic["en"], "accent": "#72D6FF"}
    }
    (ROOT / "src" / "content.json").write_text(json.dumps(content, ensure_ascii=False, indent=2), encoding="utf-8")
    await make_voice(narration(topic["es"]), "es-ES-AlvaroNeural", PUBLIC / "audio-es.mp3")
    await make_voice(narration(topic["en"]), "en-US-GuyNeural", PUBLIC / "audio-en.mp3")
    for lang in ("es", "en"):
        item = topic[lang]
        description = item["subtitle"] + "\\n\\n" + item["fact"] + "\\n\\nFuente: " + topic["source"] + "\\n\\n#DatosDiarios #Curiosidades #Shorts"
        meta = {"title": item["title"] + " | DatosDiarios", "description": description, "source": topic["source"], "language": lang, "date": now.date().isoformat()}
        (OUT / f"metadata-{lang}.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated bilingual content for {now.date().isoformat()}: {topic['es']['title']}")

if __name__ == "__main__":
    asyncio.run(main())
