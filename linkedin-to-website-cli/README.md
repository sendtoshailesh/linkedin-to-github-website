# LinkedIn to Website CLI

Generate professional websites from LinkedIn profiles using AI-powered content enhancement via AWS Bedrock.

## Features

- 🤖 **AI-Powered**: Uses Claude 3 via AWS Bedrock for intelligent content generation
- 🚀 **One Command**: Generate complete website with single CLI command
- 📱 **Responsive**: Mobile-first professional template
- 🎨 **Professional Design**: Clean, modern styling optimized for professionals
- 📁 **Static Files**: Generates HTML/CSS files ready for any hosting platform
- 🔒 **Privacy First**: No data storage, all processing happens locally

## Installation

```bash
npm install -g linkedin-to-website-cli
```

## Prerequisites

1. **AWS Account** with Bedrock access
2. **AWS CLI** configured with credentials
3. **Claude Models** enabled in Bedrock (Sonnet & Haiku)

### Setup AWS Bedrock

```bash
# Install AWS CLI
# https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html

# Configure credentials
aws configure

# Test Bedrock access
aws bedrock-runtime list-foundation-models --region us-east-1
```

Or run the setup guide:
```bash
linkedin-to-website setup
```

## Usage

### Default: GitHub Pages Deployment
```bash
# Deploy to username.github.io (recommended)
linkedin-to-website generate https://linkedin.com/in/your-profile

# With custom domain
linkedin-to-website generate https://linkedin.com/in/your-profile --custom-domain yourdomain.com

# With GitHub credentials (to avoid prompts)
linkedin-to-website generate https://linkedin.com/in/your-profile \
  --github-username your-username \
  --github-token your-token
```

### Alternative: Static Files Only
```bash
# Generate static files without deployment
linkedin-to-website generate https://linkedin.com/in/your-profile --static -o ./my-website
```

## GitHub Pages Setup

### 1. Create GitHub Personal Access Token
1. Go to [GitHub Settings > Tokens](https://github.com/settings/tokens)
2. Click "Generate new token (classic)"
3. Select "repo" permissions
4. Copy the generated token

### 2. Run the CLI
```bash
linkedin-to-website generate https://linkedin.com/in/your-profile
```

The CLI will:
- Prompt for your GitHub username and token
- Create `username.github.io` repository
- Deploy your website files
- Enable GitHub Pages automatically
- Your site will be live at `https://username.github.io`

### 3. Custom Domain (Optional)
```bash
linkedin-to-website generate https://linkedin.com/in/your-profile --custom-domain yourdomain.com
```

Then configure your DNS:
- Add CNAME record: `yourdomain.com` → `username.github.io`
- Or A records pointing to GitHub Pages IPs

## Example Output

```
🚀 LinkedIn to Website Generator

🔍 Extracting LinkedIn profile data...
✅ Profile data extracted successfully
✨ Generating enhanced website content...
✅ Website content generated
🏗️  Building website files...
✅ Website files generated

🎉 Website successfully generated!
📁 Location: /path/to/website
🌐 Open: /path/to/website/index.html

📋 Next steps:
  1. Open index.html in your browser to preview
  2. Deploy to GitHub Pages, Netlify, or Vercel
  3. Customize the content and styling as needed
```

## Generated Files

- `index.html` - Main website file
- `styles.css` - Professional styling
- `README.md` - Deployment instructions

## Deployment Options

### GitHub Pages
1. Create new GitHub repository
2. Upload generated files
3. Enable GitHub Pages in settings

### Netlify
1. Drag and drop folder to [netlify.com/drop](https://netlify.com/drop)
2. Site goes live instantly

### Vercel
```bash
npm i -g vercel
cd website
vercel
```

## AWS Costs

Estimated costs for AWS Bedrock usage:
- Profile extraction: ~$0.10 per profile
- Content generation: ~$0.05 per profile
- **Total: ~$0.15 per website generated**

## Troubleshooting

### AWS Credentials Error
```
❌ AWS credentials not found!
```
**Solution**: Run `aws configure` or set environment variables:
```bash
export AWS_ACCESS_KEY_ID=your-key
export AWS_SECRET_ACCESS_KEY=your-secret
export AWS_REGION=us-east-1
```

### Bedrock Access Error
```
❌ Bedrock API error: Access denied
```
**Solution**: 
1. Enable Bedrock in AWS Console
2. Request access to Claude models
3. Ensure your IAM user has Bedrock permissions

### Invalid LinkedIn URL
```
❌ Invalid LinkedIn profile URL
```
**Solution**: Use format: `https://linkedin.com/in/username`

## Development

```bash
# Clone repository
git clone <repo-url>
cd linkedin-to-website-cli

# Install dependencies
npm install

# Build
npm run build

# Run locally
npm run dev generate https://linkedin.com/in/test-profile
```

## License

MIT License - see LICENSE file for details.

## Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test with real LinkedIn profiles
5. Submit pull request

---

**Note**: This tool extracts only publicly visible LinkedIn information and processes it using AWS Bedrock AI models. No personal data is stored or transmitted to third parties.
