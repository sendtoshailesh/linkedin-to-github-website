# API & Data Specifications

## LinkedIn Data Extraction

### Profile Scraping Schema
```typescript
interface LinkedInProfile {
  basics: {
    name: string;
    label: string; // Current position title
    email?: string; // May not be available from scraping
    phone?: string; // May not be available from scraping
    website?: string;
    summary: string;
    location: {
      city: string;
      countryCode: string;
      region: string;
    };
    profiles: SocialProfile[];
    profileImage?: string; // Extracted image URL
  };
  work: WorkExperience[];
  education: Education[];
  skills: Skill[];
  recommendations?: Recommendation[]; // May be limited from scraping
  projects?: Project[];
  volunteer?: VolunteerExperience[];
  awards?: Award[];
  publications?: Publication[];
}

interface ScrapingResult {
  success: boolean;
  data?: LinkedInProfile;
  errors: string[];
  completeness: number; // Percentage of fields successfully extracted
  source: 'url_scraping' | 'pdf_processing';
}
```

### PDF Processing Schema
```typescript
interface PDFProcessingResult {
  success: boolean;
  extractedText: string;
  structuredData?: LinkedInProfile;
  confidence: number; // AI confidence in extraction accuracy
  errors: string[];
  requiresManualReview: boolean;
}

interface PDFSection {
  type: 'header' | 'experience' | 'education' | 'skills' | 'summary';
  content: string;
  confidence: number;
  boundingBox?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}
```

### Data Extraction Rules
- **Public Data Only**: Only extract publicly visible profile information
- **Rate Limiting**: Respect LinkedIn's rate limits and robots.txt
- **Error Handling**: Graceful fallback to manual entry for failed extractions
- **Data Validation**: Validate extracted data against expected schema
- **Privacy First**: Immediate data purging after website generation

## Deployment & Export API

### Deployment Options
```typescript
interface DeploymentConfig {
  method: 'github_pages' | 'static_export' | 'netlify' | 'vercel' | 'custom';
  github_config?: {
    repository_name: string;
    private: boolean;
    enable_pages: boolean;
    custom_domain?: string;
  };
  export_config?: {
    format: 'zip' | 'tar';
    include_source: boolean;
    optimization_level: 'basic' | 'advanced';
  };
}

interface DeploymentResult {
  success: boolean;
  deployment_url?: string;
  repository_url?: string;
  download_url?: string;
  build_log: string[];
  errors?: string[];
  data_purged: boolean; // Confirmation of data deletion
}
```

### Static Export System
```typescript
interface StaticExportOptions {
  include_source_maps: boolean;
  minify_assets: boolean;
  optimize_images: boolean;
  generate_sitemap: boolean;
  include_analytics: boolean;
}

interface ExportManifest {
  files: {
    path: string;
    size: number;
    type: 'html' | 'css' | 'js' | 'image' | 'other';
  }[];
  total_size: number;
  deployment_instructions: {
    platform: string;
    steps: string[];
  }[];
}
```

## Website Generation API

### Template Configuration
```typescript
interface TemplateConfig {
  id: string;
  name: string;
  description: string;
  category: 'developer' | 'executive' | 'creative' | 'consultant' | 'academic';
  preview_url: string;
  customization: {
    colors: ColorScheme[];
    fonts: FontOption[];
    layouts: LayoutOption[];
  };
  sections: SectionConfig[];
}

interface SectionConfig {
  id: string;
  name: string;
  required: boolean;
  customizable: boolean;
  data_mapping: string[]; // LinkedIn fields to map
}
```

### Build Process
```typescript
interface BuildRequest {
  profile_data: LinkedInProfile;
  template_id: string;
  customization: CustomizationOptions;
  github_config: GitHubConfig;
}

interface BuildResponse {
  status: 'success' | 'error';
  repository_url?: string;
  website_url?: string;
  build_log: string[];
  errors?: BuildError[];
}
```

## Content Management System

### Section Data Models
```typescript
interface HeroSection {
  type: 'hero';
  name: string;
  title: string;
  tagline: string;
  profile_image: string;
  background_image?: string;
  cta_text: string;
  cta_link: string;
}

interface AboutSection {
  type: 'about';
  summary: string;
  highlights: string[];
  personal_interests?: string[];
  fun_facts?: string[];
}

interface ProjectSection {
  type: 'projects';
  featured_projects: Project[];
  github_integration: boolean;
  filter_by_language: string[];
  max_projects: number;
}
```

### Content Validation
- **HTML Sanitization**: Remove dangerous tags and attributes
- **Link Validation**: Verify external links are accessible
- **Image Optimization**: Compress and convert to WebP format
- **Text Processing**: Auto-generate excerpts and meta descriptions

## SEO & Analytics Integration

### Meta Data Generation
```typescript
interface SEOMetadata {
  title: string;
  description: string;
  keywords: string[];
  og_title: string;
  og_description: string;
  og_image: string;
  twitter_card: 'summary' | 'summary_large_image';
  canonical_url: string;
  structured_data: StructuredData;
}

interface StructuredData {
  '@context': 'https://schema.org';
  '@type': 'Person';
  name: string;
  jobTitle: string;
  worksFor: Organization;
  url: string;
  sameAs: string[];
}
```

### Analytics Events
```typescript
interface AnalyticsEvent {
  event_name: string;
  parameters: {
    page_title?: string;
    page_location?: string;
    content_group1?: string; // Section name
    custom_parameter_1?: string;
  };
}

// Tracked Events
const EVENTS = {
  PAGE_VIEW: 'page_view',
  CONTACT_CLICK: 'contact_click',
  PROJECT_VIEW: 'project_view',
  RESUME_DOWNLOAD: 'resume_download',
  SOCIAL_CLICK: 'social_click'
};
```

## Security & Privacy

### Data Handling & Privacy
- **Zero Retention Policy**: All personal data purged immediately after website generation
- **Client-Side Processing**: Profile data processed entirely in browser memory
- **Session-Only Storage**: Temporary browser storage cleared on completion
- **No Server Logs**: Personal data never logged on servers
- **Encryption**: All data transmission encrypted via HTTPS

### Scraping Ethics & Compliance
```typescript
interface ScrapingConfig {
  respect_robots_txt: boolean;
  rate_limit_ms: number;
  max_retries: number;
  user_agent: string;
  public_data_only: boolean;
}

const SCRAPING_RULES = {
  MAX_REQUESTS_PER_MINUTE: 10,
  RESPECT_RATE_LIMITS: true,
  PUBLIC_PROFILES_ONLY: true,
  NO_PRIVATE_DATA: true,
  IMMEDIATE_PURGE: true
};
```

### Data Purging System
```typescript
interface DataPurgeResult {
  timestamp: string;
  data_types_purged: string[];
  browser_storage_cleared: boolean;
  session_terminated: boolean;
  confirmation_code: string;
}

// Automatic purging triggers
const PURGE_TRIGGERS = [
  'website_generation_complete',
  'user_session_timeout',
  'user_explicit_request',
  'browser_tab_close'
];
```

### Content Security Policy
```
default-src 'self';
script-src 'self' 'unsafe-inline' https://www.googletagmanager.com;
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
img-src 'self' data: https:;
font-src 'self' https://fonts.gstatic.com;
connect-src 'self' https://api.github.com https://www.google-analytics.com;
```

### GDPR Compliance
- **Data Minimization**: Only extract necessary public profile data
- **No Consent Required**: Public data processing with immediate deletion
- **Data Portability**: Users receive complete website files
- **Right to Deletion**: Automatic data purging system
- **Transparency**: Clear privacy notices about data handling
