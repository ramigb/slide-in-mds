"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orchestrateCliTool = orchestrateCliTool;
const child_process_1 = require("child_process");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function orchestrateCliTool(deckName, slidesInput, deckFolder, cliCommandPattern = 'claude -p "{{PROMPT_PATH}}"') {
    const jsonOutputPath = path_1.default.join(deckFolder, 'slides.json');
    // 1. Build the prompt
    const promptTemplatePath = path_1.default.join(__dirname, 'prompts', 'cli_tool_prompt.md');
    if (!fs_1.default.existsSync(promptTemplatePath)) {
        throw new Error(`CLI tool prompt template not found at ${promptTemplatePath}`);
    }
    let promptContent = fs_1.default.readFileSync(promptTemplatePath, 'utf8');
    promptContent = promptContent.replace('{{DECK_NAME}}', deckName);
    promptContent = promptContent.replace('{{NUM_SLIDES}}', slidesInput.length.toString());
    promptContent = promptContent.replace('{{SLIDES_JSON}}', JSON.stringify(slidesInput, null, 2));
    promptContent = promptContent.replace('{{OUTPUT_PATH}}', jsonOutputPath);
    const finalPromptPath = path_1.default.join(deckFolder, 'final_prompt.md');
    fs_1.default.writeFileSync(finalPromptPath, promptContent);
    // 2. Build the command
    const command = cliCommandPattern.replace('{{PROMPT_PATH}}', finalPromptPath);
    // 3. Execute
    console.log(`\n[\u23F3] Executing AI CLI Tool via shell: ${command}`);
    return new Promise((resolve, reject) => {
        const child = (0, child_process_1.spawn)(command, {
            shell: true,
            stdio: 'inherit' // Inherit stdio so the user can see the progress of the CLI tool in their terminal
        });
        child.on('error', (err) => {
            reject(new Error(`Failed to start CLI process: ${err.message}`));
        });
        child.on('close', (code) => {
            if (code !== 0) {
                reject(new Error(`AI CLI tool process exited with code ${code}`));
            }
            else {
                resolve(jsonOutputPath);
            }
        });
    });
}
