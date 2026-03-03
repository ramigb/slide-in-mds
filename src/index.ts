#!/usr/bin/env node

import { Command } from 'commander';
import fs from 'fs';
import path from 'path';
import yaml from 'yaml';
import open from 'open';
import { parseDeck } from './parser';
import { orchestrateCliTool } from './orchestrator';
import { generateHtml } from './generator';

const program = new Command();

program
    .name('slide-in-mds')
    .description('An AI powered markdown presentation assistant')
    .version('1.0.0');

program
    .requiredOption('-d, --deck <name>', 'Name of the deck folder inside data/decks/')
    .option('-c, --config <path>', 'Path to config file', 'config.yaml')
    .option('-j, --json', 'Generate directly from an existing slides.json, skipping AI generation')
    .action(async (options) => {
        try {
            console.log(`\n[\u2714] Starting generation for deck: ${options.deck}...`);

            const cwd = process.cwd();
            const configPath = path.resolve(cwd, options.config);
            let config: any = {};

            if (fs.existsSync(configPath)) {
                config = yaml.parse(fs.readFileSync(configPath, 'utf8')) || {};
                console.log(`[\u2714] Loaded config from ${options.config}`);
            }

            const deckFolder = path.resolve(cwd, `data/decks/${options.deck}`);
            if (!fs.existsSync(deckFolder)) {
                console.error(`\n[\u274C] Error: Deck folder not found at ${deckFolder}`);
                process.exit(1);
            }

            // 1. Parsing Markdown
            console.log(`[\u23F3] Parsing markdown files in ${deckFolder}...`);
            const slidesInput = parseDeck(deckFolder);
            console.log(`[\u2714] Parsed ${slidesInput.length} slides.`);

            let jsonOutputPath = path.join(deckFolder, 'slides.json');

            if (!options.json) {
                // 2. Orchestrate CLI Tool
                // Support config option: cli_command: "codex exec '{{PROMPT_PATH}}'"
                const cliCommandPattern = config.cli_command || 'claude -p "{{PROMPT_PATH}}"';
                console.log(`[\u23F3] Delegating to AI CLI Tool to generate presentation...`);

                jsonOutputPath = await orchestrateCliTool(options.deck, slidesInput, deckFolder, cliCommandPattern);

                if (!fs.existsSync(jsonOutputPath)) {
                    throw new Error(`The CLI tool did not generate the expected file at ${jsonOutputPath}`);
                }

                console.log(`[\u2714] Successfully executed CLI! Reading from ${jsonOutputPath}.`);
            } else {
                console.log(`[\u23E9] Skipping AI generation, using existing slides.json...`);
                if (!fs.existsSync(jsonOutputPath)) {
                    throw new Error(`Error: --json flag provided but no slides.json found at ${jsonOutputPath}`);
                }
            }


            // 3. Read generated JSON
            let generatedSlides;
            try {
                const rawJson = fs.readFileSync(jsonOutputPath, 'utf8');
                generatedSlides = JSON.parse(rawJson);
            } catch (e: any) {
                throw new Error(`Failed to read/parse generated slides.json. The AI CLI tool may have failed to output raw JSON: ${e.message}`);
            }

            // 4. Generating HTML Presentation
            console.log(`[\u23F3] Stitching final HTML presentation...`);
            const templatePath = path.join(__dirname, 'generics', 'template.html');
            const htmlOutputPath = path.join(deckFolder, 'index.html');

            generateHtml(generatedSlides, templatePath, htmlOutputPath);
            console.log(`[\u2714] Presentation generated successfully at ${htmlOutputPath}!\n`);

            // 5. Open in Browser
            console.log(`\uD83D\uDE80 Opening presentation in default browser...`);
            await open(htmlOutputPath);

        } catch (error: any) {
            console.error(`\n[\u274C] An error occurred: ${error.message}`);
            process.exit(1);
        }
    });

program.parse(process.argv);
