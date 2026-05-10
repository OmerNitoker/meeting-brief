export interface User {
  id: string;
  email: string;
  full_name: string;
}

export interface TokenResponse {
  token: string;
  user: User;
}

export interface Participant {
  name: string;
  role: string | null;
}

export interface Decision {
  decision: string;
  context: string | null;
}

export interface ActionItem {
  task: string;
  assignee: string | null;
  deadline: string | null;
}

export interface MeetingAnalysis {
  summary: string;
  participants: Participant[];
  decisions: Decision[];
  action_items: ActionItem[];
  key_topics: string[];
  language: string;
}

export type MeetingStatus = "transcribing" | "analyzing" | "completed" | "error";

export interface Meeting {
  id: string;
  title: string;
  original_filename: string;
  file_size_bytes: number;
  status: MeetingStatus;
  error_message: string | null;
  transcript: string | null;
  analysis: MeetingAnalysis | null;
  created_at: string;
  completed_at: string | null;
}

export interface MeetingListItem {
  id: string;
  title: string;
  status: MeetingStatus;
  original_filename: string;
  created_at: string;
  completed_at: string | null;
}
