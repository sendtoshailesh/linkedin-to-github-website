import { BedrockClient } from '../utils/bedrock-client';
import { ProfileData, WebsiteContent } from '../types';

export class ContentAgent {
  private bedrock = new BedrockClient();

  async enhanceProfile(profile: ProfileData): Promise<WebsiteContent> {
    const prompt = `
Transform this LinkedIn profile data into compelling, professional website content:

${JSON.stringify(profile, null, 2)}

Generate enhanced website content with this exact JSON structure:

{
  "hero": {
    "headline": "Compelling 6-8 word headline (max 60 chars)",
    "tagline": "Professional tagline describing value proposition (max 120 chars)",
    "name": "${profile.name}",
    "title": "Enhanced version of current title"
  },
  "about": {
    "summary": "Engaging 2-3 paragraph professional summary that expands on the LinkedIn summary",
    "highlights": [
      "Key achievement or strength 1",
      "Key achievement or strength 2", 
      "Key achievement or strength 3"
    ]
  },
  "experience": [
    {
      "company": "Company Name",
      "role": "Job Title",
      "duration": "Duration",
      "description": "Enhanced description with specific achievements and impact"
    }
  ],
  "education": [
    {
      "school": "School Name",
      "degree": "Degree",
      "year": "Year",
      "field": "Field of Study"
    }
  ],
  "skills": {
    "technical": ["technical skill 1", "technical skill 2", "technical skill 3"],
    "soft": ["soft skill 1", "soft skill 2", "soft skill 3"]
  },
  "contact": {
    "email": "${profile.email || ''}",
    "location": "${profile.location || ''}",
    "linkedin": "LinkedIn profile URL"
  }
}

Guidelines:
- Make content engaging and professional
- Use action verbs and quantifiable achievements
- Ensure consistency in tone and style
- Optimize for readability and impact
- Separate technical and soft skills appropriately
- Keep descriptions concise but impactful
`;

    try {
      const result = await this.bedrock.invoke('anthropic.claude-3-haiku-20240307-v1:0', prompt);
      
      // Validate structure
      if (!result.hero || !result.about || !result.experience) {
        throw new Error('Failed to generate complete website content');
      }

      return result as WebsiteContent;
    } catch (error) {
      throw new Error(`Content generation failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
