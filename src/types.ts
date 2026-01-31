export interface LogEntry {
  id: string;
  date: string;
  timeIn: string;
  timeOut: string;
  activity: string;
  photo?: string; // Base64 string or object URL
  createdAt: number;
}
