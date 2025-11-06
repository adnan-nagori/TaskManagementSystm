import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';
// import { ProjectFormComponent } from '../project-form/project-form.component';
// import { TaskListComponent } from '../task-list/task-list.component';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, RouterLink],
  templateUrl: './project-list.component.html',
  styleUrl: './project-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectListComponent {

  projects: Project[] = [];

  constructor(private projectsSvc: ProjectService, private router: Router) {
    this.refresh();
  }

  refresh() { this.projects = this.projectsSvc.list(); }

  trackById(i: number, p: Project) { return p.id; }

  create() { this.router.navigate(['/projects/create']); }

  edit(id: string) { this.router.navigate(['/projects/edit', id]); }

  delete(id: string) {
    if (!confirm('Delete this project? Tasks will be unassigned.')) return;
    this.projectsSvc.delete(id);
    this.refresh();
  }

}
