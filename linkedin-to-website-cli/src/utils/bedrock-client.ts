import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';

export class BedrockClient {
  private client: BedrockRuntimeClient;

  constructor() {
    this.client = new BedrockRuntimeClient({ 
      region: process.env.AWS_REGION || 'us-east-1' 
    });
  }

  async invoke(modelId: string, prompt: string): Promise<any> {
    try {
      const command = new InvokeModelCommand({
        modelId,
        body: JSON.stringify({
          anthropic_version: 'bedrock-2023-05-31',
          max_tokens: 4000,
          temperature: 0.1,
          messages: [{ role: 'user', content: prompt }]
        }),
        contentType: 'application/json',
        accept: 'application/json'
      });

      const response = await this.client.send(command);
      const responseBody = JSON.parse(new TextDecoder().decode(response.body));
      
      // Extract content from Claude response
      const content = responseBody.content[0].text;
      
      // Try to parse as JSON, fallback to raw text
      try {
        return JSON.parse(content);
      } catch {
        return { content };
      }
    } catch (error) {
      throw new Error(`Bedrock API error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
