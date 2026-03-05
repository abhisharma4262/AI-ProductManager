export enum ArtifactType {
  PRD = 'PRD',
  BRD = 'BRD',
  EPIC = 'Epic',
  USER_STORY = 'User Story',
  ACCEPTANCE_CRITERIA = 'Acceptance Criteria',
  TEST_CASE = 'Test Case',
  RELEASE_NOTES = 'Release Notes',
  UI_PROTOTYPE = 'UI Prototype'
}

export enum ProjectStatus {
  DRAFT = 'Draft',
  IN_PROGRESS = 'In Progress',
  REVIEW = 'Review',
  DONE = 'Done'
}

export interface User {
  id: string;
  name: string;
  avatarUrl: string;
  email: string;
}

export interface ContextDocument {
  id: string;
  name: string;
  type: 'pdf' | 'txt' | 'docx' | 'audio' | 'jira' | 'confluence' | 'sharepoint' | 'slack';
  source: 'Upload' | 'Jira' | 'Confluence' | 'SharePoint' | 'Slack';
  content: string; // Simplified: storing text content directly
  uploadedAt: string;
  size?: string; // Optional for external sources
  relevanceScore: number; // 0-100 percentage
  isSelected: boolean;
}

export interface Artifact {
  id: string;
  title: string;
  type: ArtifactType;
  content: string; // Markdown or JSON
  createdAt: string;
  lastModified: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  updatedAt: string;
  documents: ContextDocument[];
  artifacts: Artifact[];
  members: string[]; // URLs of avatars
}
