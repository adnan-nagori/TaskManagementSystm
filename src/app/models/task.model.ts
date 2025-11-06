// export interface Task {
//     id: string;
//     title: string;
//     description: string;
//     dueDate: Date;
//     priority: 'Low' | 'Medium' | 'High';
//     status: 'Not Started' | 'In Progress' | 'Completed';
//     projectId?: string; 
// }

export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'Not Started' | 'In Progress' | 'Completed';

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string; // ISO date
  priority: Priority;
  status: Status;
  projectId?: string; // association
  createdAt?: string;
  updatedAt?: string;
}
