# Slide in MDs 

An AI powered markdown presentation assistant, it takes your markdown files and converts them into a beautiful animated, interactive presentation.

## How it works

- Create a folder with your markdown files inside "data/decks/<DECK_NAME>"
- Slides should be numbered (1.md, 2.md, 3.md, ...) and should be in markdown format
- Run `slide-in-mds` in the folder
- Open the generated `index.html` in your browser

## Slide file schema

- metadata contained in YAML frontmatter "---" 
- metadata keys (all keys are optional):
    - title: slide title (optional)
    - transition: describe in natural language how the slide should transition (optional)
    - transition_delay: describe in natural language how long the transition should take (optional)
    - design: describe in natural language how the slide should look (optional)

- content: the slide content in markdown format

## Example

    ---
    title: Slide title
    transition: Fade in
    transition_delay: 1 second
    design: Dark theme
    ---
    # Slide title
    ## Slide subtitle
    ### Slide subtitle
    - Bullet point 1
    - Bullet point 2
    - Bullet point 3
    
# Configuration

- Configuration is done in a YAML file named "config.yaml"  

# How does the product work actually (technical details)
    - The app has a well crafted system prompt stored in "src/prompts/system_prompt.md"
    - Once the user runs the app, it will run claude-code/gemini-cli/codex with the system prompt and the content of the slides
    - The app will generate a JSON file named "slides.json" in the "data/decks/<DECK_NAME>" folder
    - The app will generate an HTML, CSS and JS file in the "data/decks/<DECK_NAME>" folder with the help of the CLI tool of choice (default is claude-code)
    - The app will open the generated HTML file in the default browser


# Information to the agent building this app
- This is a CLI tool
- All presentations should follow the template in "src/generics/template.html": LLM should generate HTML, CSS and JS files
- Choose an animation library to animate the slides (anime.js or motion.js) 
- Update the system_prompt.md to make sure the LLM returns structured data that can be used to generate the presentation
- The tool role is
    - Run the CLI tool, give it the system prompt and the content of the slides
    - Wait for the CLI tool to finish, the CLI should output a file named "slides.json" in the "data/decks/<DECK_NAME>" folder
    - Read the "slides.json" file and generate the presentation
    - Open the generated HTML file in the default browser  

- The tool should be able to handle errors and edge cases and provide user with meaningful error and debugging messages, also should provide progress in terminal. 

