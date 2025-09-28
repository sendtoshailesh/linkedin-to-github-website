# Testing the LinkedIn to Website CLI

## 🧪 Testing Levels

### 1. Structure Tests (✅ PASSED)
Basic CLI functionality without external dependencies:
```bash
npm run build
node test-mock.js
```

**Results**: All CLI commands work, error handling functions correctly.

### 2. AWS Bedrock Integration Test

#### Prerequisites
- AWS account with Bedrock access
- Claude 3 Sonnet and Haiku models enabled
- AWS credentials configured

#### Setup
```bash
# Option 1: AWS CLI
aws configure
# Enter: Access Key, Secret Key, Region (us-east-1), Output format (json)

# Option 2: Environment Variables
export AWS_ACCESS_KEY_ID=your-access-key
export AWS_SECRET_ACCESS_KEY=your-secret-key
export AWS_REGION=us-east-1

# Verify Bedrock access
aws bedrock-runtime list-foundation-models --region us-east-1
```

#### Test Static Generation
```bash
# Test with a real LinkedIn profile (static files only)
node dist/cli.js generate https://linkedin.com/in/your-profile --static -o ./test-website --verbose
```

**Expected Result**: 
- ✅ Profile extraction succeeds
- ✅ AI content generation works
- ✅ HTML/CSS files created
- ✅ Website opens in browser

### 3. GitHub Pages Integration Test

#### Prerequisites
- GitHub account
- Personal access token with 'repo' permissions

#### Setup GitHub Token
1. Go to https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Select scopes: `repo` (Full control of private repositories)
4. Generate and copy token

#### Test GitHub Deployment
```bash
# Test with interactive prompts
node dist/cli.js generate https://linkedin.com/in/your-profile

# Test with credentials provided
node dist/cli.js generate https://linkedin.com/in/your-profile \
  --github-username your-username \
  --github-token ghp_your-token-here
```

**Expected Result**:
- ✅ Creates `username.github.io` repository
- ✅ Uploads website files
- ✅ Website live at `https://username.github.io`

### 4. End-to-End Test Scenarios

#### Test Different Profile Types
```bash
# Software Developer Profile
node dist/cli.js generate https://linkedin.com/in/software-engineer --static

# Business Professional
node dist/cli.js generate https://linkedin.com/in/marketing-manager --static

# Recent Graduate  
node dist/cli.js generate https://linkedin.com/in/recent-graduate --static
```

#### Test Custom Domain
```bash
node dist/cli.js generate https://linkedin.com/in/your-profile \
  --github-username your-username \
  --github-token your-token \
  --custom-domain yourdomain.com
```

## 🔍 Validation Checklist

### CLI Functionality
- [ ] `--help` shows usage information
- [ ] `--version` shows version number
- [ ] `setup` command shows configuration guide
- [ ] Invalid URLs are rejected with helpful error
- [ ] Missing AWS credentials show clear error message

### AI Content Generation
- [ ] Profile data extracted from LinkedIn URL
- [ ] Content enhanced with professional copy
- [ ] Hero headline is compelling (< 60 chars)
- [ ] About section is engaging (2-3 paragraphs)
- [ ] Experience descriptions are enhanced
- [ ] Skills are categorized (technical vs soft)

### Website Output
- [ ] HTML file is valid and renders correctly
- [ ] CSS styling is professional and responsive
- [ ] Content matches extracted profile data
- [ ] Mobile responsive design works
- [ ] All sections display properly

### GitHub Integration
- [ ] Repository created successfully
- [ ] Files uploaded to GitHub
- [ ] GitHub Pages enabled automatically
- [ ] Website accessible at github.io URL
- [ ] Custom domain configured (if specified)

## 🐛 Common Issues & Solutions

### AWS Bedrock Errors
```
❌ Bedrock API error: Access denied
```
**Solution**: 
1. Enable Bedrock in AWS Console
2. Request access to Claude models
3. Check IAM permissions

### GitHub API Errors
```
❌ Failed to create GitHub repository: Bad credentials
```
**Solution**:
1. Verify token has 'repo' permissions
2. Check token hasn't expired
3. Ensure username is correct

### LinkedIn URL Errors
```
❌ Invalid LinkedIn profile URL
```
**Solution**: Use format `https://linkedin.com/in/username`

## 📊 Performance Benchmarks

### Expected Timing
- Profile extraction: 10-20 seconds
- Content generation: 15-25 seconds  
- Website generation: 2-5 seconds
- GitHub deployment: 10-15 seconds
- **Total time**: 40-65 seconds

### Cost Estimates (AWS Bedrock)
- Profile extraction (Claude Sonnet): ~$0.08
- Content generation (Claude Haiku): ~$0.04
- **Total per website**: ~$0.12

## 🚀 Demo Script

For a complete demo, run this sequence:

```bash
# 1. Build project
npm run build

# 2. Test CLI structure
node test-mock.js

# 3. Setup AWS credentials
aws configure

# 4. Test static generation
node dist/cli.js generate https://linkedin.com/in/your-profile --static --verbose

# 5. Test GitHub deployment
node dist/cli.js generate https://linkedin.com/in/your-profile

# 6. Verify website
open https://your-username.github.io
```

## 📝 Test Results Template

```
## Test Results - [Date]

### Environment
- Node.js version: 
- AWS Region: 
- GitHub username: 

### Test Results
- [ ] CLI structure tests: PASS/FAIL
- [ ] AWS Bedrock integration: PASS/FAIL  
- [ ] Static file generation: PASS/FAIL
- [ ] GitHub deployment: PASS/FAIL
- [ ] Website accessibility: PASS/FAIL

### Performance
- Total generation time: X seconds
- AWS Bedrock cost: $X.XX
- Website load time: X seconds

### Issues Found
- Issue 1: Description and resolution
- Issue 2: Description and resolution

### Next Steps
- [ ] Action item 1
- [ ] Action item 2
```
