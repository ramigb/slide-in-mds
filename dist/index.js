#!/usr/bin/env node
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const yaml_1 = __importDefault(require("yaml"));
const open_1 = __importDefault(require("open"));
const parser_1 = require("./parser");
const orchestrator_1 = require("./orchestrator");
const generator_1 = require("./generator");
const program = new commander_1.Command();
program
    .name('slide-in-mds')
    .description('An AI powered markdown presentation assistant')
    .version('1.0.0');
program
    .requiredOption('-d, --deck <name>', 'Name of the deck folder inside data/decks/')
    .option('-c, --config <path>', 'Path to config file', 'config.yaml')
    .action(async (options) => {
    try {
        console.log(`\n[\u2714] Starting generation for deck: ${options.deck}...`);
        const cwd = process.cwd();
        const configPath = path_1.default.resolve(cwd, options.config);
        let config = {};
        if (fs_1.default.existsSync(configPath)) {
            config = yaml_1.default.parse(fs_1.default.readFileSync(configPath, 'utf8')) || {};
            console.log(`[\u2714] Loaded config from ${options.config}`);
        }
        const deckFolder = path_1.default.resolve(cwd, `data/decks/${options.deck}`);
        if (!fs_1.default.existsSync(deckFolder)) {
            console.error(`\n[\u274C] Error: Deck folder not found at ${deckFolder}`);
            process.exit(1);
        }
        // 1. Parsing Markdown
        console.log(`[\u23F3] Parsing markdown files in ${deckFolder}...`);
        const slidesInput = (0, parser_1.parseDeck)(deckFolder);
        console.log(`[\u2714] Parsed ${slidesInput.length} slides.`);
        // 2. Orchestrate CLI Tool
        // Support config option: cli_command: "codex exec '{{PROMPT_PATH}}'"
        const cliCommandPattern = config.cli_command || 'claude -p "{{PROMPT_PATH}}"';
        console.log(`[\u23F3] Delegating to AI CLI Tool to generate presentation...`);
        const jsonOutputPath = await (0, orchestrator_1.orchestrateCliTool)(options.deck, slidesInput, deckFolder, cliCommandPattern);
        if (!fs_1.default.existsSync(jsonOutputPath)) {
            throw new Error(`The CLI tool did not generate the expected file at ${jsonOutputPath}`);
        }
        console.log(`[\u2714] Successfully executed CLI! Reading from ${jsonOutputPath}.`);
        // 3. Read generated JSON
        let generatedSlides;
        try {
            const rawJson = fs_1.default.readFileSync(jsonOutputPath, 'utf8');
            generatedSlides = JSON.parse(rawJson);
        }
        catch (e) {
            throw new Error(`Failed to read/parse generated slides.json. The AI CLI tool may have failed to output raw JSON: ${e.message}`);
        }
        // 4. Generating HTML Presentation
        console.log(`[\u23F3] Stitching final HTML presentation...`);
        const templatePath = path_1.default.join(__dirname, 'generics', 'template.html');
        const htmlOutputPath = path_1.default.join(deckFolder, 'index.html');
        (0, generator_1.generateHtml)(generatedSlides, templatePath, htmlOutputPath);
        console.log(`[\u2714] Presentation generated successfully at ${htmlOutputPath}!\n`);
        // 5. Open in Browser
        console.log(`\uD83D\uDE80 Opening presentation in default browser...`);
        await (0, open_1.default)(htmlOutputPath);
    }
    catch (error) {
        console.error(`\n[\u274C] An error occurred: ${error.message}`);
        process.exit(1);
    }
});
program.parse(process.argv);
