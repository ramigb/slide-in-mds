import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { SlideData } from './parser';

export async function orchestrateCliTool(
    deckName: string,
    slidesInput: SlideData[],
    deckFolder: string,
    cliCommandPattern: string = 'claude -p "{{PROMPT_PATH}}"'
): Promise<string> {
    const jsonOutputPath = path.join(deckFolder, 'slides.json');

    // 1. Build the prompt
    const promptTemplatePath = path.join(__dirname, 'prompts', 'cli_tool_prompt.md');
    if (!fs.existsSync(promptTemplatePath)) {
        throw new Error(`CLI tool prompt template not found at ${promptTemplatePath}`);
    }

    let promptContent = fs.readFileSync(promptTemplatePath, 'utf8');
    promptContent = promptContent.replace('{{DECK_NAME}}', deckName);
    promptContent = promptContent.replace('{{NUM_SLIDES}}', slidesInput.length.toString());
    promptContent = promptContent.replace('{{SLIDES_JSON}}', JSON.stringify(slidesInput, null, 2));
    promptContent = promptContent.replace('{{OUTPUT_PATH}}', jsonOutputPath);

    const finalPromptPath = path.join(deckFolder, 'final_prompt.md');
    fs.writeFileSync(finalPromptPath, promptContent);

    // Serialize the prompt to a single-line string (JSON) which makes it safer 
    // to pass as a CLI argument.
    const serializedPrompt = JSON.stringify(promptContent);
    // Escape for bash/sh: wrap in single quotes and safely escape internal single quotes
    const shellEscapedPrompt = "'" + serializedPrompt.replace(/'/g, "'\\''") + "'";

    // 2. Build the command
    let command = cliCommandPattern.replace('{{PROMPT_PATH}}', finalPromptPath);
    command = command.replace('{{PROMPT_CONTENT}}', shellEscapedPrompt);
    command = command.replace('{{PROMPT_JSON}}', serializedPrompt);

    // 3. Execute
    console.log(`\n[\u23F3] Executing AI CLI Tool via shell: ${command}`);

    return new Promise((resolve, reject) => {
        const child = spawn(command, {
            shell: true,
            stdio: ['inherit', 'pipe', 'inherit'] // capture stdout, inherit others
        });

        let capturedOutput = '';
        if (child.stdout) {
            child.stdout.on('data', (data) => {
                process.stdout.write(data); // Stream to user
                capturedOutput += data.toString();
            });
        }

        child.on('error', (err) => {
            reject(new Error(`Failed to start CLI process: ${err.message}`));
        });

        child.on('close', (code) => {
            // Priority 1: Tool created the file directly
            if (fs.existsSync(jsonOutputPath)) {
                if (code !== 0) {
                    console.warn(`\n[\u26A0] AI CLI tool process exited with code ${code}, but ${jsonOutputPath} was generated.`);
                }
                return resolve(jsonOutputPath);
            }

            // Priority 2: Try to extract JSON from stdout
            try {
                let jsonStr = capturedOutput;
                const jsonBlockMatch = capturedOutput.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
                if (jsonBlockMatch) {
                    jsonStr = jsonBlockMatch[1];
                } else {
                    const firstBracket = capturedOutput.indexOf('[');
                    const lastBracket = capturedOutput.lastIndexOf(']');
                    if (firstBracket !== -1 && lastBracket !== -1) {
                        jsonStr = capturedOutput.substring(firstBracket, lastBracket + 1);
                    }
                }

                JSON.parse(jsonStr); // Validate format matches expected JSON
                fs.writeFileSync(jsonOutputPath, jsonStr, 'utf8');
                console.log(`\n[\u2714] Extracted JSON from CLI stdout and saved to ${jsonOutputPath}`);
                return resolve(jsonOutputPath);
            } catch (e: any) {
                if (code !== 0) {
                    reject(new Error(`AI CLI tool process exited with code ${code} and no valid JSON was found.`));
                } else {
                    reject(new Error(`CLI finished but no valid JSON was found in output. ${e.message}`));
                }
            }
        });
    });
}
