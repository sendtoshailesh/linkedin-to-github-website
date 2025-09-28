#!/bin/bash

# LinkedIn to GitHub Website - EC2 Deployment Script
# Uploads the project to EC2 instance for development and testing

set -e

# EC2 Configuration
EC2_HOST="18.215.244.56"
EC2_USER="ubuntu"
KEY_PATH="../../ai-security-key.pem"
PROJECT_NAME="linkedin-to-github-website"
REMOTE_PATH="/home/ubuntu/${PROJECT_NAME}"

echo "🚀 Deploying LinkedIn to GitHub Website to EC2..."

# Check if key file exists
if [ ! -f "$KEY_PATH" ]; then
    echo "❌ SSH key not found at $KEY_PATH"
    echo "Please ensure ai-security-key.pem is in the parent directory"
    exit 1
fi

# Set correct permissions for SSH key
chmod 400 "$KEY_PATH"

echo "📡 Testing EC2 connection..."
if ! ssh -i "$KEY_PATH" -o ConnectTimeout=10 "$EC2_USER@$EC2_HOST" "echo 'Connection successful'"; then
    echo "❌ Cannot connect to EC2 instance"
    echo "Please check:"
    echo "  - Instance is running: aws ec2 start-instances --instance-ids i-03fbaf1cb5414c674 --region us-east-1"
    echo "  - Security group allows SSH on port 22"
    echo "  - Public IP is correct: $EC2_HOST"
    exit 1
fi

echo "📁 Creating project directory on EC2..."
ssh -i "$KEY_PATH" "$EC2_USER@$EC2_HOST" "mkdir -p $REMOTE_PATH"

echo "📤 Uploading project files..."
rsync -avz --progress \
    --exclude='.git' \
    --exclude='node_modules' \
    --exclude='dist' \
    --exclude='.env*' \
    --exclude='*.log' \
    -e "ssh -i $KEY_PATH" \
    ./ "$EC2_USER@$EC2_HOST:$REMOTE_PATH/"

echo "🔧 Setting up project on EC2..."
ssh -i "$KEY_PATH" "$EC2_USER@$EC2_HOST" << 'EOF'
cd /home/ubuntu/linkedin-to-github-website

echo "📦 Installing Node.js dependencies..."
npm install

echo "🏗️ Building TypeScript project..."
npm run build

echo "📋 Creating environment template..."
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Please edit .env file with your actual credentials"
fi

echo "🧪 Running tests..."
npm test

echo "✅ Project setup complete!"
echo ""
echo "📍 Project location: /home/ubuntu/linkedin-to-github-website"
echo "🔧 Next steps:"
echo "  1. Edit .env file with your AWS and GitHub credentials"
echo "  2. Run: npm start"
echo "  3. Test with demo: node demo.js"
EOF

echo ""
echo "🎉 Deployment successful!"
echo ""
echo "📋 Connection details:"
echo "  SSH: ssh -i $KEY_PATH $EC2_USER@$EC2_HOST"
echo "  Project: cd $REMOTE_PATH"
echo ""
echo "🔧 Next steps on EC2:"
echo "  1. Configure credentials: nano .env"
echo "  2. Start CLI: npm start"
echo "  3. Run demo: node demo.js"
echo ""
echo "💡 Useful commands:"
echo "  - Test connection: ssh -i $KEY_PATH $EC2_USER@$EC2_HOST"
echo "  - Stop instance: aws ec2 stop-instances --instance-ids i-03fbaf1cb5414c674 --region us-east-1"
echo "  - Start instance: aws ec2 start-instances --instance-ids i-03fbaf1cb5414c674 --region us-east-1"
