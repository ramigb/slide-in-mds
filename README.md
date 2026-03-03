# Slide in MDs 🚀

An AI-powered markdown presentation assistant that transforms your standard markdown files into beautiful, animated, and interactive presentations.

## 🌟 How it Works

Slide in MDs acts as an orchestrator for AI CLI tools (like Claude Code, Gemini CLI, or Codex CLI). It reads your markdown notes and metadata, instructs an LLM to generate styled HTML presentations based on your configurations, and automatically opens the final animated presentation in your browser.

## 🤖 Agent Skill Usage (New)

Slide in MDs can now be used as an Agent Skill for AI agents like Gemini CLI, Cursor, or Claude Code. By installing the provided `SKILL.md` file, you can instruct your favorite AI agent to generate your presentation directly!

1. **Install the skill**: Copy the `SKILL.md` file from the repository root into your agent's skills directory. For Gemini CLI, this is typically `~/.gemini/skills/slide-in-mds/SKILL.md`.
2. **Invoke the agent**: Run your agent in the folder containing your markdown slides (e.g., `data/decks/my-deck`).
3. **Prompt the agent**: "Use the slide-in-mds skill to generate a presentation from the markdown files in this directory."

The AI agent will parse your markdown files and directly output the `index.html` presentation in your workspace.

## 🛠️ Installation

You can run this project locally, or directly via `npx` (if published or linked).

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/your-username/slide-in-mds.git
   cd slide-in-mds
   npm install
   ```
2. Build the tool:
   ```bash
   npm run build
   ```
3. Run the CLI tool:
   ```bash
   npx slide-in-mds --deck <DECK_NAME>
   ```

## 📖 Usage

### Folder Structure
1. Create a folder with your markdown slides inside `data/decks/<DECK_NAME>`.
2. Slides should be numbered sequentially with the `.md` extension (e.g., `1.md`, `2.md`, `3.md`).

### Generating a Presentation
Run the CLI within the project:
```bash
npx slide-in-mds -d <DECK_NAME>
```

**Options**:
- `-d, --deck <name>` **(Required)**: Name of the deck folder inside `data/decks/`
- `-c, --config <path>`: Path to a configuration YAML file (default: `config.yaml`)
- `-j, --json`: Generate presentation directly from an existing `slides.json` file inside the deck folder, bypassing the LLM step! Useful for fast tweaking or skipping LLM invocations.

## 🧩 Slide File Formatting (Markdown + YAML Frontmatter)

Each Markdown slide file can optionally define how it transitions and looks using standard YAML frontmatter `---`.

### Metadata Customizations (All Optional):
- `title`: Title of the slide.
- `transition`: A natural language description of how the slide should transition.
- `transition_delay`: A natural language description of how long the transition should take.
- `design`: A natural language description of the slide's visual formatting.

### Example Markdown file (`1.md`):

```markdown
---
title: Welcome Slide
transition: Fade in slowly from the bottom
transition_delay: 1 second
design: Dark theme with neon blue accents and a futuristic font
---
# Welcome to Slide in MDs
## Let's revolutionize presentations!

- Effortless content generation
- AI-tailored animations
- Plain markdown under the hood
```

## ⚙️ Configuration

You can configure which AI CLI tool to use via `config.yaml` located at the root of the project:

```yaml
cli_command: "claude -p \"{{PROMPT_PATH}}\""
```

If not specified, the assistant relies on the `claude` CLI by default. Ensure whichever CLI tool you use allows execution via a prompt file argument (`-p`).

## 🔬 How it actually works under the hood

1. **System Prompt**: Built on a crafted prompt in `src/prompts/system_prompt.md`.
2. **AI Action**: `slide-in-mds` passes the text and prompt to `claude-code`/`gemini-cli`/`codex`.
3. **Data Generation**: The AI tool generates a structured `slides.json` output containing parsed content, CSS designs, and JS animation code.
4. **Stitching**: The app uses `slides.json` with a template (`src/generics/template.html`) to output a final `index.html`.
5. **Display**: The generated browser presentation automatically opens.
