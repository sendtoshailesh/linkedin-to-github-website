import Handlebars from 'handlebars';
import fs from 'fs-extra';
import path from 'path';
import { WebsiteContent } from './types';

export class TemplateEngine {
  private templateDir: string;

  constructor() {
    this.templateDir = path.join(__dirname, 'templates');
  }

  async generateWebsite(content: WebsiteContent, outputDir: string): Promise<void> {
    try {
      // Ensure output directory exists
      await fs.ensureDir(outputDir);

      // Read and compile template
      const templatePath = path.join(this.templateDir, 'professional.hbs');
      const templateSource = await fs.readFile(templatePath, 'utf8');
      const template = Handlebars.compile(templateSource);

      // Generate HTML
      const html = template(content);
      await fs.writeFile(path.join(outputDir, 'index.html'), html);

      // Copy CSS
      const cssPath = path.join(this.templateDir, 'styles.css');
      const outputCssPath = path.join(outputDir, 'styles.css');
      await fs.copy(cssPath, outputCssPath);

      // Create a simple README
      const readme = this.generateReadme(content);
      await fs.writeFile(path.join(outputDir, 'README.md'), readme);

    } catch (error) {
      throw new Error(`Template generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private generateReadme(content: WebsiteContent): string {
    return `# ${content.hero.name} - Personal Website

This website was generated from LinkedIn profile data using AI.

## Files
- \`index.html\` - Main website file
- \`styles.css\` - Styling and layout
- \`README.md\` - This file

## Deployment
You can deploy this website to any static hosting service:

### GitHub Pages
1. Create a new repository on GitHub
2. Upload these files to the repository
3. Enable GitHub Pages in repository settings

### Netlify
1. Drag and drop the entire folder to netlify.com/drop
2. Your site will be live instantly

### Vercel
1. Install Vercel CLI: \`npm i -g vercel\`
2. Run \`vercel\` in this directory
3. Follow the prompts

## Customization
- Edit \`index.html\` to modify content
- Edit \`styles.css\` to change styling
- Add your own images to the folder and reference them in HTML

---
Generated with LinkedIn to Website CLI
`;
  }
}
