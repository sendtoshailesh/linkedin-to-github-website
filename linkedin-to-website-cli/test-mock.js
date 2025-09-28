#!/usr/bin/env node

// Mock test script to test CLI without real AWS/GitHub credentials
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧪 Running Mock Tests for LinkedIn to Website CLI\n');

// Set mock environment variables
process.env.AWS_ACCESS_KEY_ID = 'mock-key-id';
process.env.AWS_SECRET_ACCESS_KEY = 'mock-secret-key';
process.env.AWS_REGION = 'us-east-1';

const tests = [
  {
    name: 'CLI Help Command',
    command: 'node',
    args: ['dist/cli.js', '--help'],
    expectSuccess: true
  },
  {
    name: 'Generate Command Help',
    command: 'node',
    args: ['dist/cli.js', 'generate', '--help'],
    expectSuccess: true
  },
  {
    name: 'Setup Command',
    command: 'node',
    args: ['dist/cli.js', 'setup'],
    expectSuccess: true
  },
  {
    name: 'Invalid LinkedIn URL Test',
    command: 'node',
    args: ['dist/cli.js', 'generate', 'https://invalid-url.com', '--static'],
    expectSuccess: false
  },
  {
    name: 'Valid LinkedIn URL Format Test (will fail at AI step)',
    command: 'node',
    args: ['dist/cli.js', 'generate', 'https://linkedin.com/in/test-profile', '--static', '-o', './mock-test-output'],
    expectSuccess: false, // Expected to fail at Bedrock API call
    cleanup: () => {
      // Clean up test output directory
      if (fs.existsSync('./mock-test-output')) {
        fs.rmSync('./mock-test-output', { recursive: true, force: true });
      }
    }
  }
];

async function runTest(test) {
  return new Promise((resolve) => {
    console.log(`🔍 Testing: ${test.name}`);
    
    const child = spawn(test.command, test.args, {
      stdio: 'pipe',
      cwd: process.cwd()
    });

    let stdout = '';
    let stderr = '';

    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    child.on('close', (code) => {
      const success = test.expectSuccess ? code === 0 : code !== 0;
      
      if (success) {
        console.log(`✅ ${test.name} - PASSED`);
      } else {
        console.log(`❌ ${test.name} - FAILED`);
        console.log(`   Expected success: ${test.expectSuccess}, Got code: ${code}`);
      }

      if (stdout) {
        console.log(`   Output: ${stdout.substring(0, 200)}${stdout.length > 200 ? '...' : ''}`);
      }

      if (stderr && !success) {
        console.log(`   Error: ${stderr.substring(0, 200)}${stderr.length > 200 ? '...' : ''}`);
      }

      // Run cleanup if provided
      if (test.cleanup) {
        test.cleanup();
      }

      console.log('');
      resolve({ name: test.name, success, code, stdout, stderr });
    });

    // Set timeout for long-running tests
    setTimeout(() => {
      child.kill();
      console.log(`⏰ ${test.name} - TIMEOUT`);
      resolve({ name: test.name, success: false, code: -1, stdout, stderr: 'Timeout' });
    }, 30000); // 30 second timeout
  });
}

async function runAllTests() {
  console.log('Starting mock tests...\n');
  
  const results = [];
  for (const test of tests) {
    const result = await runTest(test);
    results.push(result);
  }

  // Summary
  console.log('📊 Test Summary:');
  const passed = results.filter(r => r.success).length;
  const total = results.length;
  
  console.log(`✅ Passed: ${passed}/${total}`);
  console.log(`❌ Failed: ${total - passed}/${total}`);

  if (passed === total) {
    console.log('\n🎉 All tests passed! CLI structure is working correctly.');
    console.log('💡 Next step: Test with real AWS Bedrock credentials');
  } else {
    console.log('\n⚠️  Some tests failed. Check the CLI implementation.');
  }

  return results;
}

// Run tests if this script is executed directly
if (require.main === module) {
  runAllTests().catch(console.error);
}

module.exports = { runAllTests };
