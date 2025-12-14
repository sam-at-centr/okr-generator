const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Usage: node export-slides.js <year> <month> <channel>
// Example: node export-slides.js 2025 11-november cro

const args = process.argv.slice(2);

if (args.length < 3) {
    console.log('Usage: node export-slides.js <year> <month> <channel>');
    console.log('Example: node export-slides.js 2025 11-november cro');
    console.log('');
    console.log('This will export from: ./<year>/<month>/<channel>/slide.html');
    console.log('Exports will go to: ./<year>/<month>/<channel>/exports/');
    process.exit(1);
}

const [year, month, channel] = args;
const basePath = path.join(__dirname, year, month, channel);
const slidePath = path.join(basePath, 'slide.html');
const exportsPath = path.join(basePath, 'exports');

async function exportSlides() {
    // Validate paths exist
    if (!fs.existsSync(slidePath)) {
        console.error(`Error: Slide not found at ${slidePath}`);
        process.exit(1);
    }

    // Create exports folder if needed
    if (!fs.existsSync(exportsPath)) {
        fs.mkdirSync(exportsPath, { recursive: true });
    }

    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Set viewport to slide dimensions
    await page.setViewport({ width: 960, height: 540, deviceScaleFactor: 2 });

    // Load the HTML file
    await page.goto(`file://${slidePath}`, { waitUntil: 'networkidle0' });

    // Wait for fonts to load
    await page.evaluateHandle('document.fonts.ready');

    // Remove the preview scale transform
    await page.evaluate(() => {
        const slide = document.querySelector('.slide');
        if (slide) slide.style.transform = 'none';
    });

    // Export full slide
    const slide = await page.$('.slide');
    const slideExportPath = path.join(exportsPath, 'slide.png');
    await slide.screenshot({
        path: slideExportPath,
        omitBackground: false
    });
    console.log(`Exported: ${slideExportPath}`);

    // Export each card
    const cards = await page.$$('.card');
    for (let i = 0; i < cards.length; i++) {
        const cardExportPath = path.join(exportsPath, `card-${i + 1}.png`);
        await cards[i].screenshot({
            path: cardExportPath,
            omitBackground: false
        });
        console.log(`Exported: ${cardExportPath}`);
    }

    await browser.close();
    console.log(`\nAll exports complete! Check ${exportsPath}`);
}

exportSlides().catch(console.error);
