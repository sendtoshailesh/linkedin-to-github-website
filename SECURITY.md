# Security Policy

## Environment Variables

This project requires the following environment variables:

- `AWS_ACCESS_KEY_ID` - AWS access key for Bedrock API
- `AWS_SECRET_ACCESS_KEY` - AWS secret key for Bedrock API  
- `AWS_REGION` - AWS region (default: us-east-1)
- `GITHUB_TOKEN` - GitHub personal access token

## Setup Instructions

1. Copy `.env.example` to `.env`
2. Fill in your actual credentials
3. Never commit `.env` files to version control

## Data Privacy

- All profile data is processed locally
- No personal information is stored on servers
- Data is purged immediately after website generation

## Reporting Security Issues

Please report security vulnerabilities to the project maintainers privately.
