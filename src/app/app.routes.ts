import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { ProjectFormComponent } from './components/project-form/project-form.component';
import { ProjectListComponent } from './components/project-list/project-list.component';

export const routes: Routes = [

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },

    { path: 'projects', component: ProjectListComponent },
    { path: 'projects/create', component: ProjectFormComponent },
    { path: 'projects/edit/:id', component: ProjectFormComponent },

    { path: 'tasks', component: TaskListComponent },
    { path: 'tasks/create', component: TaskFormComponent },
    { path: 'tasks/edit/:id', component: TaskFormComponent },

    { path: '**', redirectTo: 'dashboard' }

    
];
