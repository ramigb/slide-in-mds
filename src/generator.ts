import fs from 'fs';
import path from 'path';
export interface GeneratedSlide {
    deck_name: string;
    slide_name: string;
    title: string;
    transition: string;
    design: string;
    content: string;
}

export function generateHtml(slides: GeneratedSlide[], templatePath: string, outputPath: string) {
    if (!fs.existsSync(templatePath)) {
        throw new Error(`Template file not found at ${templatePath}`);
    }

    let template = fs.readFileSync(templatePath, 'utf8');

    let combinedCss = '';
    let combinedHtml = '';
    let combinedJsArray: string[] = [];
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
        } else {
            combinedJsArray.push(`function() {}`);
        }
    });

    template = template.replace('{{DECK_TITLE}}', deckTitle);

    // Support comment placeholders that survive formatters
    template = template.replace('/* CSS_INJECT */', combinedCss);
    template = template.replace('/* JS_INJECT */', combinedJsArray.join(',\n      '));

    // Support legacy variables
    template = template.replace('{{CSS_INJECT}}', combinedCss);
    template = template.replace('{{HTML_INJECT}}', combinedHtml);
    template = template.replace('{{JS_INJECT}}', combinedJsArray.join(',\n      '));

    fs.writeFileSync(outputPath, template);
    return outputPath;
}
