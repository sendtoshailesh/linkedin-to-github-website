# LinkedIn to GitHub Personal Website

Transform your LinkedIn profile into a professional personal website hosted on GitHub Pages using AI-powered content generation.

## 🚀 Quick Start

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd linkedin-to-github-website
   npm install
   ```

2. **Configure Environment**
   ```bash
   cp .env.example .env
   # Edit .env with your AWS and GitHub credentials
   ```

3. **Run the CLI**
   ```bash
   npm run build
   npm start
   ```

## 📋 Prerequisites

- Node.js 18+
- AWS account with Bedrock access
- GitHub personal access token
- LinkedIn profile URL or exported PDF

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure:

- `AWS_ACCESS_KEY_ID` - AWS access key for Bedrock API
- `AWS_SECRET_ACCESS_KEY` - AWS secret key for Bedrock API
- `AWS_REGION` - AWS region (default: us-east-1)
- `GITHUB_TOKEN` - GitHub personal access token with repo permissions

## 🎯 Features

- **AI-Powered Content**: Uses AWS Bedrock Claude models for profile extraction and content enhancement
- **Professional Templates**: Responsive website templates optimized for developers
- **GitHub Pages Integration**: Automatic deployment to username.github.io
- **Privacy-First**: Zero data retention, immediate purging after generation
- **Customizable**: Full control over styling, content, and branding

## 🏗️ Architecture

- **Profile Agent**: Extracts and structures LinkedIn data
- **Content Agent**: Enhances content with AI-generated descriptions
- **Deployment Agent**: Handles GitHub repository creation and Pages setup
- **Template Engine**: Generates responsive HTML from Handlebars templates

## 🧪 Testing

Run the mock testing suite:
```bash
npm test
```

Generate a demo website:
```bash
node demo.js
```

## 🔒 Security

- All credentials stored in environment variables
- No sensitive data committed to repository
- Client-side processing with immediate data purging
- Comprehensive .gitignore for security

## 📖 Documentation

- [Technical Requirements](./TECHNICAL_REQUIREMENTS.md)
- [Feature Specifications](./FEATURE_SPECIFICATIONS.md)
- [Development Roadmap](./DEVELOPMENT_ROADMAP.md)
- [Testing Guide](./TESTING.md)
- [Security Policy](./SECURITY.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see [LICENSE](./LICENSE) file for details.

## 🆘 Support

- Create an issue for bugs or feature requests
- Check existing documentation for common questions
- Follow security guidelines for credential management
