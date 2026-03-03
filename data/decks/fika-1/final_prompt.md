Please read the provided system documentation in `src/prompts/system_prompt.md` to understand your role and the required JSON schema.

Your task is to generate the presentation JSON for the following deck.

Deck Name: fika-1
Number of Slides: 4

Here are the parsed markdown slides you need to process:
[
  {
    "order": 1,
    "title": "Why are we here?",
    "transition": "A slow, elegant fade-in of the background followed by the main title sliding down from the top. The bullets slide in sequentially from the left with a slight bounce effect.",
    "transition_delay": "1.5 seconds for the background fade, 0.8s drop for the title, 0.5s stagger for each bullet",
    "design": "A premium, deep midnight blue to soft purple gradient background. The text should be stark white with a subtle glowing text-shadow for a modern, glassmorphic feel.",
    "content": "# Why are we here? \n- Share knowledge (AI news, tools, techniques, etc.)\n- Show and tell (what did you build? how? what did you learn?)\n- Make sure we are all on equal footing (no one is left behind)\n- Have a Fika! ☕🍵"
  },
  {
    "order": 2,
    "title": "This week's AI News!",
    "transition": "A dynamic 3D flip-in transition. The news items zoom in one by one and pulse slightly to give a 'breaking news' energy.",
    "transition_delay": "1.5 seconds for the slide transition, 0.6 seconds stagger for each news item zoom",
    "design": "A vibrant dark glowing aesthetic. The background is a sleek black with animated neon blue and magenta accents. Links should be styled as highlighted modern tech buttons.",
    "content": "# AI News \n- [Cloudflare rebuilt Nextjs with AI in one week](https://blog.cloudflare.com/vinext/)\n- [Qwen 3.5 is out](https://github.com/QwenLM/Qwen3.5)\n- [MicroGPT](https://karpathy.github.io/2026/02/12/microgpt/)"
  },
  {
    "order": 3,
    "title": "Show and tell",
    "transition": "A smooth horizontal sweep from right to left. The text fades in softly, glowing progressively.",
    "transition_delay": "1.2 seconds for the sweep, 1.5 seconds for the text to fade in gracefully",
    "design": "An inspiring, warm dawn gradient (soft orange to deep magenta). The text should be bold and crisp white, placed inside a premium frosted glass panel (glassmorphism) for legibility.",
    "content": "# Show and tell\nThis whole presentation was generated using Slide-in-MDS, a tool I built to generate presentations from markdown files. Using Gemini 3.1. Yesterday at after my little beloved monsters went to bed."
  },
  {
    "order": 4,
    "title": "A Message from Gemini",
    "transition": "A magical particle dissolve effect into view. The message types out smoothly as if being written in real-time by an AI.",
    "transition_delay": "2 seconds for the background reveal, 30ms per character for the typing effect",
    "design": "A futuristic AI aesthetic—deep obsidian background with subtle, slow-moving glowing nodes. The text is a bright, friendly electric cyan.",
    "content": "# A Message from Gemini to the Team! 🤖✨\n\nHello everyone! It's wonderful to meet you all. While I can't enjoy a cup of coffee with you (yet!), I am absolutely thrilled to be part of your Fika today. \n\nRemember, behind every great AI tool and automated presentation is a brilliant team of humans guiding it—just like the one who built this very tool late last night! \n\nKeep innovating, stay curious, and most importantly, enjoy the Fika! ☕🥐"
  }
]

IMPORTANT:
1. Output ONLY the JSON array (no markdown code blocks, no surrounding text).
2. Write the JSON output directly to the file `/home/ramigb/web/slide-in-mds/data/decks/fika-1/slides.json`.
3. Do not ask for further instructions or confirmation, simply execute the request and exit.
