# MVP Prototype Execution Plan
## CLI-Based Agentic AI LinkedIn to Website Generator

### 🎯 Prototype Objectives
Validate core agentic AI concepts with minimal CLI implementation using AWS Bedrock.

**Success Criteria**:
- Demonstrate autonomous LinkedIn profile processing via CLI
- Show AI-driven content generation using AWS Bedrock
- Validate technical feasibility with minimal stack
- Prove concept with simple command-line interface

## 📋 MVP Scope Definition

### Core Features (Must Have)
1. **CLI Interface**: Simple command-line tool
2. **AI Profile Extraction**: Process LinkedIn URL with Claude via Bedrock
3. **Content Generation**: AI-enhanced website copy creation
4. **Single Template**: One HTML template with AI customization
5. **Static Export**: Generate HTML/CSS files locally

### Excluded from MVP
- GUI interface
- Multiple templates
- GitHub integration
- PDF processing
- Web deployment
- Advanced error handling

## 🏗 Minimal Technical Stack

### Ultra-Minimal Stack
```typescript
// Core: Node.js CLI application
- Node.js 18+ with TypeScript
- AWS SDK for Bedrock
- Commander.js for CLI interface
- Handlebars for template rendering
- fs-extra for file operations

// AI: AWS Bedrock
- Claude 3 Sonnet for profile analysis
- Claude 3 Haiku for content generation
- No external API dependencies

// Output: Static files
- Single HTML template
- Embedded CSS styling
- Local file generation only
```

### Project Structure
```
linkedin-to-website-cli/
├── src/
│   ├── agents/
│   │   ├── profile-agent.ts
│   │   └── content-agent.ts
│   ├── templates/
│   │   └── professional.hbs
│   ├── utils/
│   │   └── bedrock-client.ts
│   └── cli.ts
├── package.json
└── README.md
```

## 🤖 AI Agent Implementation

### 1. Profile Extraction Agent (Day 1-2)
**Minimal CLI Implementation**:
```typescript
// src/agents/profile-agent.ts
import { BedrockClient } from '../utils/bedrock-client';

export class ProfileAgent {
  private bedrock = new BedrockClient();

  async extractFromURL(linkedinUrl: string): Promise<ProfileData> {
    const prompt = `
      Analyze this LinkedIn profile URL and extract key information: ${linkedinUrl}
      
      Return only valid JSON with this structure:
      {
        "name": "Full Name",
        "title": "Current Job Title",
        "summary": "Professional summary",
        "experience": [{"company": "", "role": "", "duration": "", "description": ""}],
        "education": [{"school": "", "degree": "", "year": ""}],
        "skills": ["skill1", "skill2", "skill3"]
      }
      
      Extract only publicly visible information.
    `;
    
    return await this.bedrock.invoke('anthropic.claude-3-sonnet-20240229-v1:0', prompt);
  }
}
```

### 2. Content Generation Agent (Day 2-3)
**Minimal Implementation**:
```typescript
// src/agents/content-agent.ts
export class ContentAgent {
  private bedrock = new BedrockClient();

  async enhanceProfile(profile: ProfileData): Promise<WebsiteContent> {
    const prompt = `
      Transform this LinkedIn profile data into compelling website content:
      ${JSON.stringify(profile, null, 2)}
      
      Generate:
      1. Hero headline (max 60 chars)
      2. Professional tagline (max 120 chars)
      3. About section (2-3 paragraphs, engaging tone)
      4. Enhanced experience descriptions
      5. Skills summary
      
      Return JSON format. Make it professional and engaging.
    `;
    
    return await this.bedrock.invoke('anthropic.claude-3-haiku-20240307-v1:0', prompt);
  }
}
```

### 3. CLI Interface (Day 3-4)
**Simple Command Structure**:
```typescript
// src/cli.ts
import { Command } from 'commander';
import { ProfileAgent } from './agents/profile-agent';
import { ContentAgent } from './agents/content-agent';
import { generateWebsite } from './template-engine';

const program = new Command();

program
  .name('linkedin-to-website')
  .description('Generate professional website from LinkedIn profile')
  .version('1.0.0');

program
  .command('generate')
  .description('Generate website from LinkedIn URL')
  .argument('<linkedin-url>', 'LinkedIn profile URL')
  .option('-o, --output <dir>', 'Output directory', './website')
  .action(async (linkedinUrl, options) => {
    console.log('🔍 Extracting LinkedIn profile...');
    const profileAgent = new ProfileAgent();
    const profile = await profileAgent.extractFromURL(linkedinUrl);
    
    console.log('✨ Generating website content...');
    const contentAgent = new ContentAgent();
    const content = await contentAgent.enhanceProfile(profile);
    
    console.log('🏗️  Building website...');
    await generateWebsite(content, options.output);
    
    console.log(`✅ Website generated in ${options.output}/`);
  });

program.parse();
```

## 📅 1-Week Development Sprint

### Day 1: AWS Bedrock Setup & Profile Agent
**Morning (4 hours)**:
- Set up Node.js CLI project with TypeScript
- Configure AWS SDK and Bedrock client
- Implement basic profile extraction agent
- Test with Claude 3 Sonnet model

**Afternoon (4 hours)**:
- Create LinkedIn URL validation
- Implement JSON response parsing
- Add basic error handling
- Test with 3 LinkedIn profiles

### Day 2: Content Generation Agent
**Morning (4 hours)**:
- Implement content enhancement agent
- Create prompts for website copy generation
- Test content quality with sample profiles
- Optimize prompt engineering

**Afternoon (4 hours)**:
- Connect profile extraction to content generation
- Create data transformation pipeline
- Test end-to-end AI processing
- Document AI usage patterns

### Day 3: CLI Interface & Template Engine
**Morning (4 hours)**:
- Build CLI interface with Commander.js
- Implement command structure and options
- Add progress indicators and logging
- Test CLI user experience

**Afternoon (4 hours)**:
- Create single HTML template with Handlebars
- Implement template rendering engine
- Add CSS styling for professional look
- Test template with generated content

### Day 4: File Generation & Integration
**Morning (4 hours)**:
- Implement static file generation
- Create output directory structure
- Add CSS and asset copying
- Test complete file output

**Afternoon (4 hours)**:
- Integration testing with full pipeline
- Fix bugs and edge cases
- Optimize performance and error handling
- Create demo scenarios

### Day 5: Testing & Documentation
**Morning (4 hours)**:
- Test with 10 different LinkedIn profiles
- Validate output quality and accuracy
- Performance testing and optimization
- Bug fixes and improvements

**Afternoon (4 hours)**:
- Create README and usage documentation
- Record demo video
- Prepare presentation materials
- Package for distribution

## 🧪 Minimal Implementation Code

### AWS Bedrock Client
```typescript
// src/utils/bedrock-client.ts
import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

export class BedrockClient {
  private client = new BedrockRuntimeClient({ region: 'us-east-1' });

  async invoke(modelId: string, prompt: string): Promise<any> {
    const command = new InvokeModelCommand({
      modelId,
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 4000,
        messages: [{ role: 'user', content: prompt }]
      }),
      contentType: 'application/json',
      accept: 'application/json'
    });

    const response = await this.client.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    return JSON.parse(responseBody.content[0].text);
  }
}
```

### Template Engine
```typescript
// src/template-engine.ts
import Handlebars from 'handlebars';
import fs from 'fs-extra';
import path from 'path';

export async function generateWebsite(content: WebsiteContent, outputDir: string) {
  await fs.ensureDir(outputDir);
  
  const templatePath = path.join(__dirname, 'templates', 'professional.hbs');
  const templateSource = await fs.readFile(templatePath, 'utf8');
  const template = Handlebars.compile(templateSource);
  
  const html = template(content);
  await fs.writeFile(path.join(outputDir, 'index.html'), html);
  
  // Copy CSS
  const cssPath = path.join(__dirname, 'templates', 'styles.css');
  await fs.copy(cssPath, path.join(outputDir, 'styles.css'));
}
```

### Package.json
```json
{
  "name": "linkedin-to-website-cli",
  "version": "1.0.0",
  "bin": {
    "linkedin-to-website": "./dist/cli.js"
  },
  "scripts": {
    "build": "tsc",
    "start": "node dist/cli.js"
  },
  "dependencies": {
    "@aws-sdk/client-bedrock-runtime": "^3.0.0",
    "commander": "^11.0.0",
    "handlebars": "^4.7.8",
    "fs-extra": "^11.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0"
  }
}
```

## 💰 Resource Requirements

### Development Resources
- **1 Developer**: 5 days (40 hours total)
- **AWS Bedrock Credits**: ~$50 for testing
- **No hosting costs**: CLI tool runs locally
- **Total Investment**: ~$2,500 (developer time + AWS)

### AWS Bedrock Usage Estimation
```typescript
interface BedrockUsageCosts {
  profileExtraction: {
    model: "claude-3-sonnet";
    tokensPerRequest: 2000;
    requestsPerDay: 20;
    costPerDay: 2; // USD
  };
  
  contentGeneration: {
    model: "claude-3-haiku";
    tokensPerRequest: 3000;
    requestsPerDay: 20;
    costPerDay: 1.5; // USD
  };
  
  totalDailyCost: 3.5; // USD
  weeklyBudget: 25; // USD for development
}
```

## 📊 Success Metrics

### Technical Metrics
- **Profile Extraction**: >70% accuracy (lower bar for CLI MVP)
- **Content Generation**: >6/10 quality (human evaluation)
- **Response Time**: <45 seconds end-to-end
- **CLI Usability**: Single command execution
- **File Output**: Valid HTML/CSS generation

### Demo Validation
- **Command Execution**: Works on 5 different LinkedIn profiles
- **Output Quality**: Professional-looking websites generated
- **Error Handling**: Graceful failures with helpful messages
- **Documentation**: Clear usage instructions

## 🚀 CLI Usage Examples

### Basic Usage
```bash
# Install globally
npm install -g linkedin-to-website-cli

# Generate website
linkedin-to-website generate https://linkedin.com/in/johndoe

# Custom output directory
linkedin-to-website generate https://linkedin.com/in/johndoe -o ./my-website

# Help
linkedin-to-website --help
```

### Expected Output
```
🔍 Extracting LinkedIn profile...
   ✓ Profile data extracted successfully
✨ Generating website content...
   ✓ Content enhanced with AI
🏗️  Building website...
   ✓ HTML template rendered
   ✓ CSS styles applied
✅ Website generated in ./website/
   
   Open ./website/index.html in your browser to view
```

## 🎯 Prototype Deliverables

### Day 5 Outputs
1. **Working CLI Tool**: Installable npm package
2. **Demo Video**: 3-minute CLI demonstration
3. **Generated Websites**: 5 sample websites from different profiles
4. **Documentation**: README with installation and usage
5. **Source Code**: Complete TypeScript implementation
6. **Cost Analysis**: AWS Bedrock usage and cost breakdown

### Decision Points
- **Technical Validation**: CLI successfully generates websites
- **AI Quality**: Content generation meets minimum standards
- **User Experience**: Simple one-command operation works
- **Cost Efficiency**: AWS Bedrock costs are reasonable

## 🚀 Next Steps After Prototype

### If Successful (CLI works + good content quality)
1. **Expand to GUI**: Build web interface using validated AI agents
2. **Add Features**: Multiple templates, GitHub integration
3. **Scale Infrastructure**: Production-ready deployment
4. **User Testing**: Expand to broader user base

### If Needs Iteration (Issues with AI or output quality)
1. **Improve Prompts**: Refine AI prompts for better extraction
2. **Try Different Models**: Test other Bedrock models
3. **Enhance Templates**: Improve HTML/CSS output
4. **Add Validation**: Better error handling and data validation

This ultra-minimal CLI MVP provides the fastest path to validate the core agentic AI concept with AWS Bedrock while requiring minimal development time and resources.
