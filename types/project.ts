export type ProjectStatus = "active" | "completed" | "on-hold";
export type Priority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in-progress" | "done";

export interface Project {
  id: string;
  name: string;
  client: string;
  status: ProjectStatus;
  priority: Priority;
  assignedTo: string[];
  budget: number;
  deadline: string;
  progress: number;
}

export interface Task {
  id: string;
  title: string;
  projectId: string;
  assigneeId: string;
  dueDate: string;
  priority: Priority;
  status: TaskStatus;
}
