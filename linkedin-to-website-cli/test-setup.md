# Testing Guide

## 1. Quick Local Test (No AWS/GitHub)

### Test Static File Generation
```bash
# Build the project
npm run build

# Test with mock LinkedIn URL (will fail at AI step, but tests CLI structure)
node dist/cli.js generate https://linkedin.com/in/test-profile --static -o ./test-output --verbose
```

## 2. Mock AWS Bedrock Test

### Set Mock Environment Variables
```bash
export AWS_ACCESS_KEY_ID=test-key
export AWS_SECRET_ACCESS_KEY=test-secret
export AWS_REGION=us-east-1
```

### Test CLI Commands
```bash
# Test help
node dist/cli.js --help
node dist/cli.js generate --help
node dist/cli.js setup

# Test with mock credentials (will fail at Bedrock API call)
node dist/cli.js generate https://linkedin.com/in/test-profile --static --verbose
```

## 3. Real AWS Bedrock Test

### Prerequisites
1. AWS account with Bedrock access
2. Claude 3 models enabled in Bedrock console
3. AWS CLI configured

### Setup AWS Credentials
```bash
# Option 1: AWS CLI
aws configure

# Option 2: Environment variables
export AWS_ACCESS_KEY_ID=your-actual-key
export AWS_SECRET_ACCESS_KEY=your-actual-secret
export AWS_REGION=us-east-1

# Test Bedrock access
aws bedrock-runtime list-foundation-models --region us-east-1
```

### Test Static Generation
```bash
# Generate static files only (no GitHub deployment)
node dist/cli.js generate https://linkedin.com/in/your-actual-profile --static -o ./test-website --verbose
```

## 4. GitHub Pages Test

### Prerequisites
1. GitHub account
2. Personal access token with 'repo' permissions

### Create GitHub Token
1. Go to https://github.com/settings/tokens
2. Generate new token (classic)
3. Select 'repo' scope
4. Copy token

### Test GitHub Deployment
```bash
# Test with prompts
node dist/cli.js generate https://linkedin.com/in/your-profile

# Test with credentials
node dist/cli.js generate https://linkedin.com/in/your-profile \
  --github-username your-username \
  --github-token your-token

# Test with custom domain
node dist/cli.js generate https://linkedin.com/in/your-profile \
  --github-username your-username \
  --github-token your-token \
  --custom-domain yourdomain.com
```

## 5. End-to-End Test Scenarios

### Scenario 1: Developer Profile
```bash
node dist/cli.js generate https://linkedin.com/in/software-engineer-profile --verbose
```

### Scenario 2: Business Profile
```bash
node dist/cli.js generate https://linkedin.com/in/marketing-manager-profile --verbose
```

### Scenario 3: Recent Graduate
```bash
node dist/cli.js generate https://linkedin.com/in/recent-graduate-profile --verbose
```

## 6. Error Testing

### Test Invalid LinkedIn URLs
```bash
node dist/cli.js generate https://invalid-url.com
node dist/cli.js generate https://linkedin.com/invalid-path
```

### Test Missing Credentials
```bash
unset AWS_ACCESS_KEY_ID
unset AWS_SECRET_ACCESS_KEY
node dist/cli.js generate https://linkedin.com/in/test-profile
```

### Test Invalid GitHub Token
```bash
node dist/cli.js generate https://linkedin.com/in/test-profile \
  --github-username test \
  --github-token invalid-token
```

## 7. Performance Testing

### Measure Generation Time
```bash
time node dist/cli.js generate https://linkedin.com/in/your-profile --static
```

### Test Multiple Profiles
```bash
# Test with different profile types
for profile in profile1 profile2 profile3; do
  echo "Testing $profile..."
  node dist/cli.js generate https://linkedin.com/in/$profile --static -o ./test-$profile
done
```

## Expected Results

### Successful Static Generation
- Creates HTML file with profile content
- Creates CSS file with styling
- Creates README with deployment instructions
- Files are valid and render properly in browser

### Successful GitHub Deployment
- Creates username.github.io repository
- Uploads website files to repository
- Enables GitHub Pages
- Website accessible at https://username.github.io
- Custom domain configured if specified

### Error Handling
- Clear error messages for missing credentials
- Helpful suggestions for fixing issues
- Graceful failure without crashes
- Proper exit codes (0 for success, 1 for error)
