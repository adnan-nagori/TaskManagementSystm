import { Injectable } from '@angular/core';
import { StorageService } from './storage.service';
import { Priority, Status, Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  constructor(private storage: StorageService) {}

  list(): Task[] { return this.storage.getTasks(); }

  byId(id: string): Task | undefined { return this.list().find(t => t.id === id); }

  create(data: Partial<Task>): Task {
    const now = new Date().toISOString();
    const t: Task = {
      id: this.storage.uid('t_'),
      title: (data.title || '').trim(),
      description: data.description || '',
      dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined,
      priority: (data.priority as Priority) || 'Medium',
      status: (data.status as Status) || 'Not Started',
      projectId: data.projectId || undefined,
      createdAt: now,
      updatedAt: now
    };
    const next = [...this.list(), t];
    this.storage.setTasks(next);
    return t;
  }

  update(id: string, patch: Partial<Task>) {
    const next = this.list().map(t =>
      t.id === id ? { ...t, ...patch, updatedAt: new Date().toISOString() } : t
    );
    this.storage.setTasks(next);
  }

  delete(id: string) {
    const next = this.list().filter(t => t.id !== id);
    this.storage.setTasks(next);
  }

  dissociateProject(projectId: string) {
    const next = this.list().map(t => t.projectId === projectId ? { ...t, projectId: undefined } : t);
    this.storage.setTasks(next);
  }

  // simple filter/sort helper (used by task-list)
  filtered(opts: {
    projectId?: string | null;
    status?: Status | '' | null;
    priority?: Priority | '' | null;
    q?: string;
    sortBy?: 'dueDate' | 'priority' | 'createdAt';
    sortDir?: 'asc' | 'desc';
  }): Task[] {
    let list = this.list().slice();
    if (opts.projectId) list = list.filter(t => t.projectId === opts.projectId);
    if (opts.status) list = list.filter(t => t.status === opts.status);
    if (opts.priority) list = list.filter(t => t.priority === opts.priority);
    if (opts.q) {
      const Q = opts.q.toLowerCase();
      list = list.filter(t => (t.title + ' ' + (t.description || '')).toLowerCase().includes(Q));
    }
    if (opts.sortBy) {
      const dir = opts.sortDir === 'desc' ? -1 : 1;
      const by = opts.sortBy;
      list.sort((a, b) => {
        const av = (a as any)[by] || '';
        const bv = (b as any)[by] || '';
        if (av < bv) return -1 * dir;
        if (av > bv) return 1 * dir;
        return 0;
      });
    }
    return list;
  }
}
