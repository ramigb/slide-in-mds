"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateHtml = generateHtml;
const fs_1 = __importDefault(require("fs"));
function generateHtml(slides, templatePath, outputPath) {
    if (!fs_1.default.existsSync(templatePath)) {
        throw new Error(`Template file not found at ${templatePath}`);
    }
    let template = fs_1.default.readFileSync(templatePath, 'utf8');
    let combinedCss = '';
    let combinedHtml = '';
    let combinedJsArray = [];
    let deckTitle = slides.length > 0 ? slides[0].deck_name : 'Presentation';
    slides.forEach((slide) => {
        // Wrap slide content in a container
        combinedHtml += `\n<div class="slide" id="slide-${slide.slide_name}">\n${slide.content}\n</div>\n`;
        // Concat CSS styles
        if (slide.design) {
            combinedCss += `\n/* Design for slide ${slide.slide_name} */\n${slide.design}\n`;
        }
        // Prepare JS function array string
        if (slide.transition) {
            combinedJsArray.push(`function() { ${slide.transition} }`);
        }
        else {
            combinedJsArray.push(`function() {}`);
        }
    });
    template = template.replace('{{DECK_TITLE}}', deckTitle);
    template = template.replace('{{CSS_INJECT}}', combinedCss);
    template = template.replace('{{HTML_INJECT}}', combinedHtml);
    template = template.replace('{{JS_INJECT}}', combinedJsArray.join(',\n      '));
    fs_1.default.writeFileSync(outputPath, template);
    return outputPath;
}
