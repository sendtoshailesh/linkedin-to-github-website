import fs from 'fs-extra';
import path from 'path';
import { GitHubClient } from '../utils/github-client';
import { WebsiteContent, DeploymentOptions } from '../types';
import { TemplateEngine } from '../template-engine';

export class DeploymentAgent {
  private templateEngine = new TemplateEngine();

  async deployToGitHub(content: WebsiteContent, options: DeploymentOptions): Promise<string> {
    if (!options.github) {
      throw new Error('GitHub configuration is required for GitHub Pages deployment');
    }

    const githubClient = new GitHubClient(options.github);

    // Validate GitHub token
    const isValidToken = await githubClient.validateToken();
    if (!isValidToken) {
      throw new Error('Invalid GitHub token. Please check your personal access token.');
    }

    // Create repository
    const repoUrl = await githubClient.createPersonalWebsiteRepo();

    // Generate website files in temporary directory
    const tempDir = path.join(process.cwd(), '.temp-website');
    await this.templateEngine.generateWebsite(content, tempDir);

    // Read generated files
    const files = await this.readWebsiteFiles(tempDir);

    // Upload to GitHub
    await githubClient.uploadWebsiteFiles(files);

    // Enable GitHub Pages and get URL
    const websiteUrl = await githubClient.enableGitHubPages();

    // Cleanup temp directory
    await fs.remove(tempDir);

    return websiteUrl;
  }

  async deployToStaticFiles(content: WebsiteContent, outputDir: string): Promise<string> {
    await this.templateEngine.generateWebsite(content, outputDir);
    return path.resolve(outputDir);
  }

  private async readWebsiteFiles(dir: string): Promise<{ path: string; content: string }[]> {
    const files: { path: string; content: string }[] = [];
    
    // Read HTML file
    const htmlPath = path.join(dir, 'index.html');
    const htmlContent = await fs.readFile(htmlPath, 'utf8');
    files.push({ path: 'index.html', content: htmlContent });

    // Read CSS file
    const cssPath = path.join(dir, 'styles.css');
    const cssContent = await fs.readFile(cssPath, 'utf8');
    files.push({ path: 'styles.css', content: cssContent });

    // Read README file
    const readmePath = path.join(dir, 'README.md');
    const readmeContent = await fs.readFile(readmePath, 'utf8');
    files.push({ path: 'README.md', content: readmeContent });

    return files;
  }
}
