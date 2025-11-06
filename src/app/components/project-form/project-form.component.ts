import { Component, OnInit } from '@angular/core';
import { ProjectService } from '../../services/project.service';
import { CommonModule, NgIf } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, NgIf],
  templateUrl: './project-form.component.html',
  styleUrl: './project-form.component.css'
})
export class ProjectFormComponent implements OnInit {

   form!: FormGroup;
  editMode = false;
  id?: string;

  constructor(
    private fb: FormBuilder,
    private projects: ProjectService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(500)]],
    });

    this.id = this.route.snapshot.paramMap.get('id') || undefined;
    if (this.id) {
      this.editMode = true;
      const p = this.projects.byId(this.id);
      if (p) {
        this.form.patchValue({ name: p.name, description: p.description });
      }
    }
  }

  save() {
    if (this.form.invalid) return;
    const { name, description } = this.form.value;
    if (this.editMode && this.id) {
      this.projects.update(this.id, { name, description });
    } else {
      this.projects.create({ name, description });
    }
    this.router.navigate(['/projects']);
  }

  cancel() { this.router.navigate(['/projects']); }

}
