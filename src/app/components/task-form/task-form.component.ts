import { Component, OnInit } from '@angular/core';
import { Project } from '../../models/project.model';
import { ProjectService } from '../../services/project.service';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Priority, Status } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, NgIf, NgFor, ReactiveFormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {

  form!: FormGroup;
  editMode = false;
  id?: string;

  priorities: Priority[] = ['Low', 'Medium', 'High'];
  statuses: Status[] = ['Not Started', 'In Progress', 'Completed'];
  projects: Project[] = [];

  constructor(
    private fb: FormBuilder,
    private tasks: TaskService,
    private projectsSvc: ProjectService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.projects = this.projectsSvc.list();

    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(150)]],
      description: [''],
      dueDate: [''],
      priority: ['Medium', Validators.required],
      status: ['Not Started', Validators.required],
      projectId: ['']
    });

    this.id = this.route.snapshot.paramMap.get('id') || undefined;
    if (this.id) {
      this.editMode = true;
      const t = this.tasks.byId(this.id);
      if (t) {
        this.form.patchValue({
          title: t.title,
          description: t.description,
          dueDate: t.dueDate ? new Date(t.dueDate).toISOString().substring(0, 10) : '',
          priority: t.priority,
          status: t.status,
          projectId: t.projectId || ''
        });
      }
    }
  }

  save() {
    if (this.form.invalid) return;
    const payload = { ...this.form.value };
    if (payload.dueDate) payload.dueDate = new Date(payload.dueDate).toISOString();

    if (this.editMode && this.id) {
      this.tasks.update(this.id, payload);
    } else {
      this.tasks.create(payload);
    }
    this.router.navigate(['/tasks']);
  }

  cancel() { this.router.navigate(['/tasks']); }

}
