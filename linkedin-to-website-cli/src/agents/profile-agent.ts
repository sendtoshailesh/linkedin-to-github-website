import { BedrockClient } from '../utils/bedrock-client';
import { ProfileData } from '../types';

export class ProfileAgent {
  private bedrock = new BedrockClient();

  async extractFromURL(linkedinUrl: string): Promise<ProfileData> {
    const prompt = `
Analyze this LinkedIn profile URL and extract key professional information: ${linkedinUrl}

You need to visit this URL and extract the following information. Return ONLY valid JSON with this exact structure:

{
  "name": "Full Name",
  "title": "Current Job Title",
  "summary": "Professional summary (2-3 sentences)",
  "experience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "duration": "Start Date - End Date",
      "description": "Brief description of role and achievements"
    }
  ],
  "education": [
    {
      "school": "University/School Name",
      "degree": "Degree Type",
      "year": "Graduation Year",
      "field": "Field of Study"
    }
  ],
  "skills": ["skill1", "skill2", "skill3", "skill4", "skill5"],
  "location": "City, Country",
  "email": "email@example.com"
}

Important:
- Extract only publicly visible information
- If information is not available, use reasonable professional defaults
- Ensure all JSON is valid and properly formatted
- Focus on the most recent and relevant experience
- Limit to top 5 skills and top 3 work experiences
`;

    try {
      const result = await this.bedrock.invoke('anthropic.claude-3-sonnet-20240229-v1:0', prompt);
      
      // Validate required fields
      if (!result.name || !result.title) {
        throw new Error('Failed to extract essential profile information');
      }

      return result as ProfileData;
    } catch (error) {
      throw new Error(`Profile extraction failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  private validateLinkedInUrl(url: string): boolean {
    const linkedinPattern = /^https?:\/\/(www\.)?linkedin\.com\/in\/[\w-]+\/?$/;
    return linkedinPattern.test(url);
  }

  async validateAndExtract(linkedinUrl: string): Promise<ProfileData> {
    if (!this.validateLinkedInUrl(linkedinUrl)) {
      throw new Error('Invalid LinkedIn profile URL. Please provide a valid LinkedIn profile URL (e.g., https://linkedin.com/in/username)');
    }

    return this.extractFromURL(linkedinUrl);
  }
}
