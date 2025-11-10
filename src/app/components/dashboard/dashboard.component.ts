import { Component } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { TaskService } from '../../services/task.service';
import { Router, RouterLink } from '@angular/router';


interface Task {
  title: string;
  status: string;
}


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  cards: Array<{ project: Project; total: number; notStarted: number; inProgress: number; completed: number; }> = [];

  constructor(
    private projects: ProjectService, 
    private tasks: TaskService,
    private router: Router
  ) {
    this.refresh();
  }

  refresh() {
    const ps = this.projects.list();
    const ts = this.tasks.list();
    this.cards = ps.map(p => {
      const mine = ts.filter(t => t.projectId === p.id);
      return {
        project: p,
        total: mine.length,
        notStarted: mine.filter(t => t.status === 'Not Started').length,
        inProgress: mine.filter(t => t.status === 'In Progress').length,
        completed: mine.filter(t => t.status === 'Completed').length
      };
    });
  }

  trackById(i: number, x: any) { return x.project.id; }

  create() { this.router.navigate(['/projects/create']); }

}
