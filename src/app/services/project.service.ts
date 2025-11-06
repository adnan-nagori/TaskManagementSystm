import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Project } from '../models/project.model';
import { TaskService } from './task.service';


@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  constructor(private storage: StorageService, private tasks: TaskService) {}

  list(): Project[] {
    return this.storage.getProjects();
  }

  byId(id: string): Project | undefined {
    return this.list().find(p => p.id === id);
  }

  create(data: Pick<Project, 'name' | 'description'>): Project {
    const now = new Date().toISOString();
    const project: Project = {
      id: this.storage.uid('p_'),
      name: data.name.trim(),
      description: data.description || '',
      createdAt: now,
      updatedAt: now
    };
    const next = [...this.list(), project];
    this.storage.setProjects(next);
    return project;
  }

  update(id: string, patch: Partial<Project>): void {
    const next = this.list().map(p =>
      p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p
    );
    this.storage.setProjects(next);
  }

  delete(id: string): void {
    // delete the project
    const next = this.list().filter(p => p.id !== id);
    this.storage.setProjects(next);
    // dissociate tasks of this project
    this.tasks.dissociateProject(id);
  }
}
