import { Task } from "./task.model";

// export interface Project {
//     id: string;
//     name: string;
//     description: string;
//     tasks: Task[];
// }

// export interface Project {
//     id: string;
//   name: string;
//   description: string;
//   tasks: Task[];
//   notStartedCount?: number;
//   inProgressCount?: number;
//   completedCount?: number;
// }

export interface Project {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}
