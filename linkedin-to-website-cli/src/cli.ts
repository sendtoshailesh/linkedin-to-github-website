#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import path from 'path';
import inquirer from 'inquirer';
import { ProfileAgent } from './agents/profile-agent';
import { ContentAgent } from './agents/content-agent';
import { DeploymentAgent } from './agents/deployment-agent';
import { DeploymentOptions } from './types';

const program = new Command();

program
  .name('linkedin-to-website')
  .description('Generate professional websites from LinkedIn profiles using AI')
  .version('1.0.0');

program
  .command('generate')
  .description('Generate website from LinkedIn profile URL')
  .argument('<linkedin-url>', 'LinkedIn profile URL (e.g., https://linkedin.com/in/username)')
  .option('-o, --output <dir>', 'Output directory for static files (only used with --static)')
  .option('--static', 'Generate static files instead of deploying to GitHub Pages')
  .option('--github-token <token>', 'GitHub personal access token')
  .option('--github-username <username>', 'GitHub username')
  .option('--custom-domain <domain>', 'Custom domain for GitHub Pages (optional)')
  .option('--verbose', 'Show detailed output')
  .action(async (linkedinUrl: string, options) => {
    console.log(chalk.blue.bold('\n🚀 LinkedIn to Website Generator\n'));

    try {
      // Validate AWS credentials
      if (!process.env.AWS_ACCESS_KEY_ID && !process.env.AWS_PROFILE) {
        console.log(chalk.red('❌ AWS credentials not found!'));
        console.log(chalk.yellow('Please set up AWS credentials:'));
        console.log('  - Set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY environment variables');
        console.log('  - Or configure AWS CLI: aws configure');
        console.log('  - Or set AWS_PROFILE environment variable');
        process.exit(1);
      }

      const profileAgent = new ProfileAgent();
      const contentAgent = new ContentAgent();
      const deploymentAgent = new DeploymentAgent();

      // Step 1: Extract LinkedIn profile
      const extractSpinner = ora('🔍 Extracting LinkedIn profile data...').start();
      let profile;
      try {
        profile = await profileAgent.validateAndExtract(linkedinUrl);
        extractSpinner.succeed(chalk.green('✅ Profile data extracted successfully'));
        
        if (options.verbose) {
          console.log(chalk.gray(`   Name: ${profile.name}`));
          console.log(chalk.gray(`   Title: ${profile.title}`));
          console.log(chalk.gray(`   Experience entries: ${profile.experience.length}`));
        }
      } catch (error) {
        extractSpinner.fail(chalk.red('❌ Failed to extract profile data'));
        console.log(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
        process.exit(1);
      }

      // Step 2: Generate enhanced content
      const contentSpinner = ora('✨ Generating enhanced website content...').start();
      let enhancedContent;
      try {
        enhancedContent = await contentAgent.enhanceProfile(profile);
        contentSpinner.succeed(chalk.green('✅ Website content generated'));
        
        if (options.verbose) {
          console.log(chalk.gray(`   Hero headline: ${enhancedContent.hero.headline}`));
          console.log(chalk.gray(`   About summary length: ${enhancedContent.about.summary.length} chars`));
        }
      } catch (error) {
        contentSpinner.fail(chalk.red('❌ Failed to generate content'));
        console.log(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
        process.exit(1);
      }

      // Step 3: Determine deployment method
      let deploymentOptions: DeploymentOptions;

      if (options.static) {
        // Static files deployment
        deploymentOptions = {
          type: 'static-files',
          outputDir: options.output || './website'
        };
      } else {
        // GitHub Pages deployment (default)
        let githubToken = options.githubToken;
        let githubUsername = options.githubUsername;

        // Prompt for GitHub credentials if not provided
        if (!githubToken || !githubUsername) {
          console.log(chalk.yellow('\n🔐 GitHub Pages Setup (Default Deployment)'));
          console.log(chalk.gray('Your website will be deployed to https://username.github.io'));
          
          const answers = await inquirer.prompt([
            {
              type: 'input',
              name: 'username',
              message: 'GitHub username:',
              when: !githubUsername,
              validate: (input) => input.length > 0 || 'GitHub username is required'
            },
            {
              type: 'password',
              name: 'token',
              message: 'GitHub personal access token:',
              when: !githubToken,
              validate: (input) => input.length > 0 || 'GitHub token is required'
            },
            {
              type: 'input',
              name: 'customDomain',
              message: 'Custom domain (optional, press Enter to skip):',
              when: !options.customDomain
            }
          ]);

          githubToken = githubToken || answers.token;
          githubUsername = githubUsername || answers.username;
          options.customDomain = options.customDomain || answers.customDomain;
        }

        deploymentOptions = {
          type: 'github-pages',
          github: {
            username: githubUsername,
            token: githubToken,
            customDomain: options.customDomain,
            usePersonalSite: true
          }
        };
      }

      // Step 4: Deploy website
      const deploySpinner = ora('🚀 Deploying website...').start();
      try {
        let result: string;
        
        if (deploymentOptions.type === 'github-pages') {
          result = await deploymentAgent.deployToGitHub(enhancedContent, deploymentOptions);
          deploySpinner.succeed(chalk.green('✅ Website deployed to GitHub Pages'));
          
          console.log(chalk.green.bold(`\n🎉 Website successfully deployed!`));
          console.log(chalk.blue(`🌐 Website URL: ${result}`));
          console.log(chalk.blue(`📁 Repository: https://github.com/${deploymentOptions.github!.username}/${deploymentOptions.github!.username}.github.io`));
          
          console.log(chalk.yellow('\n📋 Next steps:'));
          console.log('  1. Visit your website URL (may take 5-10 minutes to be live)');
          console.log('  2. Customize by editing files in your GitHub repository');
          if (deploymentOptions.github!.customDomain) {
            console.log(`  3. Configure DNS for ${deploymentOptions.github!.customDomain} to point to GitHub Pages`);
          }
          
        } else {
          result = await deploymentAgent.deployToStaticFiles(enhancedContent, deploymentOptions.outputDir!);
          deploySpinner.succeed(chalk.green('✅ Static website files generated'));
          
          console.log(chalk.green.bold(`\n🎉 Website files generated!`));
          console.log(chalk.blue(`📁 Location: ${result}`));
          console.log(chalk.blue(`🌐 Open: ${path.join(result, 'index.html')}`));
          
          console.log(chalk.yellow('\n📋 Next steps:'));
          console.log('  1. Open index.html in your browser to preview');
          console.log('  2. Deploy to GitHub Pages, Netlify, or Vercel');
          console.log('  3. Customize the content and styling as needed');
        }
        
      } catch (error) {
        deploySpinner.fail(chalk.red('❌ Failed to deploy website'));
        console.log(chalk.red(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`));
        
        if (error instanceof Error && error.message.includes('GitHub token')) {
          console.log(chalk.yellow('\n💡 GitHub Token Help:'));
          console.log('  1. Go to https://github.com/settings/tokens');
          console.log('  2. Generate a new token with "repo" permissions');
          console.log('  3. Use the token with --github-token flag');
        }
        
        process.exit(1);
      }

    } catch (error) {
      console.log(chalk.red(`\n❌ Unexpected error: ${error instanceof Error ? error.message : 'Unknown error'}`));
      process.exit(1);
    }
  });

program
  .command('setup')
  .description('Setup AWS credentials and GitHub token')
  .action(() => {
    console.log(chalk.blue.bold('\n🔧 Setup Guide\n'));
    
    console.log(chalk.yellow('1. AWS Bedrock Setup:'));
    console.log('   - Install AWS CLI: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html');
    console.log('   - Run: aws configure');
    console.log('   - Enable Claude models in Bedrock console\n');
    
    console.log(chalk.yellow('2. GitHub Token Setup:'));
    console.log('   - Go to: https://github.com/settings/tokens');
    console.log('   - Generate new token with "repo" permissions');
    console.log('   - Save token securely\n');
    
    console.log(chalk.yellow('3. Test Setup:'));
    console.log('   aws bedrock-runtime list-foundation-models --region us-east-1\n');
    
    console.log(chalk.green('4. Generate Website:'));
    console.log(chalk.blue('   linkedin-to-website generate <linkedin-url>'));
    console.log(chalk.gray('   (Will prompt for GitHub credentials)'));
  });

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.log(chalk.red('\n❌ Unhandled promise rejection:'), reason);
  process.exit(1);
});

program.parse();
