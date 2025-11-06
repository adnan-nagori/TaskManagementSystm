import { Injectable } from '@angular/core';
import { Project } from '../models/project.model';
import { Task } from '../models/task.model';


const PROJECTS_KEY = 'tm_projects_v1';
const TASKS_KEY = 'tm_tasks_v1';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  
  private read<T>(key: string): T[] {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T[] : [];
  }
  private write<T>(key: string, data: T[]) {
    localStorage.setItem(key, JSON.stringify(data));
  }

  uid(prefix = '') {
    return prefix + Math.random().toString(36).slice(2, 10);
  }

  // Projects
  getProjects(): Project[] { return this.read<Project>(PROJECTS_KEY); }
  setProjects(list: Project[]) { this.write<Project>(PROJECTS_KEY, list); }

  // Tasks
  getTasks(): Task[] { return this.read<Task>(TASKS_KEY); }
  setTasks(list: Task[]) { this.write<Task>(TASKS_KEY, list); }
}
