Please read the provided system documentation in `src/prompts/system_prompt.md` to understand your role and the required JSON schema.

Your task is to generate the presentation JSON for the following deck.

Deck Name: {{DECK_NAME}}
Number of Slides: {{NUM_SLIDES}}

Here are the parsed markdown slides you need to process:
{{SLIDES_JSON}}

IMPORTANT:
1. Output ONLY the JSON array (no markdown code blocks, no surrounding text).
2. Write the JSON output directly to the file `{{OUTPUT_PATH}}`.
3. Do not ask for further instructions or confirmation, simply execute the request and exit.
