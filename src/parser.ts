import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface SlideData {
    order: number;
    title?: string;
    transition?: string;
    transition_delay?: string;
    design?: string;
    content: string;
}

export function parseDeck(deckPath: string): SlideData[] {
    const files = fs.readdirSync(deckPath);

    // Filter for valid slide files like 1.md, 2.md and sort them numerically
    const slideFiles = files
        .filter(f => /^\d+\.md$/.test(f))
        .sort((a, b) => parseInt(a) - parseInt(b));

    if (slideFiles.length === 0) {
        throw new Error(`No slide markdown files (1.md, 2.md) found in ${deckPath}`);
    }

    const slides: SlideData[] = [];

    for (const filename of slideFiles) {
        const fullPath = path.join(deckPath, filename);
        const order = parseInt(filename, 10);
        const rawContent = fs.readFileSync(fullPath, 'utf8');

        const parsed = matter(rawContent);
        const data = parsed.data as Record<string, string>;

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
