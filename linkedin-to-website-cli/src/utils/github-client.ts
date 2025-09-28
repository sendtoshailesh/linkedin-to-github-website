import { Octokit } from '@octokit/rest';
import { GitHubConfig } from '../types';

export class GitHubClient {
  private octokit: Octokit;
  private config: GitHubConfig;

  constructor(config: GitHubConfig) {
    this.config = config;
    this.octokit = new Octokit({
      auth: config.token,
    });
  }

  async createPersonalWebsiteRepo(): Promise<string> {
    const repoName = `${this.config.username}.github.io`;
    
    try {
      // Check if repo already exists
      try {
        await this.octokit.repos.get({
          owner: this.config.username,
          repo: repoName,
        });
        console.log(`Repository ${repoName} already exists`);
      } catch (error) {
        // Repo doesn't exist, create it
        await this.octokit.repos.createForAuthenticatedUser({
          name: repoName,
          description: `Personal website for ${this.config.username}`,
          homepage: `https://${this.config.username}.github.io`,
          public: true,
          auto_init: false,
        });
        console.log(`Created repository: ${repoName}`);
      }

      return `https://github.com/${this.config.username}/${repoName}`;
    } catch (error) {
      throw new Error(`Failed to create GitHub repository: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async uploadWebsiteFiles(files: { path: string; content: string }[]): Promise<void> {
    const repoName = `${this.config.username}.github.io`;

    try {
      // Upload each file
      for (const file of files) {
        await this.uploadFile(repoName, file.path, file.content);
      }

      // Configure custom domain if provided
      if (this.config.customDomain) {
        await this.uploadFile(repoName, 'CNAME', this.config.customDomain);
      }

    } catch (error) {
      throw new Error(`Failed to upload files: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private async uploadFile(repoName: string, filePath: string, content: string): Promise<void> {
    try {
      // Check if file exists to get SHA for update
      let sha: string | undefined;
      try {
        const existingFile = await this.octokit.repos.getContent({
          owner: this.config.username,
          repo: repoName,
          path: filePath,
        });
        
        if ('sha' in existingFile.data) {
          sha = existingFile.data.sha;
        }
      } catch {
        // File doesn't exist, will create new
      }

      // Create or update file
      await this.octokit.repos.createOrUpdateFileContents({
        owner: this.config.username,
        repo: repoName,
        path: filePath,
        message: `Update ${filePath}`,
        content: Buffer.from(content).toString('base64'),
        sha,
      });

    } catch (error) {
      throw new Error(`Failed to upload ${filePath}: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async enableGitHubPages(): Promise<string> {
    const repoName = `${this.config.username}.github.io`;
    
    try {
      // GitHub Pages is automatically enabled for username.github.io repos
      const websiteUrl = this.config.customDomain 
        ? `https://${this.config.customDomain}`
        : `https://${this.config.username}.github.io`;
      
      return websiteUrl;
    } catch (error) {
      throw new Error(`Failed to configure GitHub Pages: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async validateToken(): Promise<boolean> {
    try {
      await this.octokit.users.getAuthenticated();
      return true;
    } catch {
      return false;
    }
  }
}
