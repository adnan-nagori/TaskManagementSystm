import { Component } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Priority, Status, Task } from '../../models/task.model';
import { TaskService } from '../../services/task.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, FormsModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent {

   tasks: Task[] = [];
  projects: Project[] = [];

  // filters
  fProject: string | null = null;
  fStatus: Status | '' = '';
  fPriority: Priority | '' = '';
  q = '';
  sortBy: 'dueDate' | 'priority' | 'createdAt' = 'dueDate';
  sortDir: 'asc' | 'desc' = 'asc';

  constructor(private tasksSvc: TaskService, private projectsSvc: ProjectService, private router: Router) {
    this.projects = this.projectsSvc.list();
    this.refresh();
  }

  getProjectName(id?: string) {
  if (!id) return '';
  const proj = this.projects.find(p => p.id === id);
  return proj ? proj.name : '';
}

  refresh() {
    this.tasks = this.tasksSvc.filtered({
      projectId: this.fProject,
      status: this.fStatus || null,
      priority: this.fPriority || null,
      q: this.q,
      sortBy: this.sortBy,
      sortDir: this.sortDir
    });
  }

  create() { this.router.navigate(['/tasks/create']); }

  edit(id: string) { this.router.navigate(['/tasks/edit', id]); }

  delete(id: string) {
    if (!confirm('Delete this task?')) return;
    this.tasksSvc.delete(id);
    this.refresh();
  }

  trackById(i: number, t: Task) { return t.id; }

}
