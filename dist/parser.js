"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDeck = parseDeck;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const gray_matter_1 = __importDefault(require("gray-matter"));
function parseDeck(deckPath) {
    const files = fs_1.default.readdirSync(deckPath);
    // Filter for valid slide files like 1.md, 2.md and sort them numerically
    const slideFiles = files
        .filter(f => /^\d+\.md$/.test(f))
        .sort((a, b) => parseInt(a) - parseInt(b));
    if (slideFiles.length === 0) {
        throw new Error(`No slide markdown files (1.md, 2.md) found in ${deckPath}`);
    }
    const slides = [];
    for (const filename of slideFiles) {
        const fullPath = path_1.default.join(deckPath, filename);
        const order = parseInt(filename, 10);
        const rawContent = fs_1.default.readFileSync(fullPath, 'utf8');
        const parsed = (0, gray_matter_1.default)(rawContent);
        const data = parsed.data;
        slides.push({
            order,
            title: data.title,
            transition: data.transition,
            transition_delay: data.transition_delay,
            design: data.design,
            content: parsed.content.trim()
        });
    }
    return slides;
}
