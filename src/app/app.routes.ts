import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { ProjectFormComponent } from './components/project-form/project-form.component';
import { ProjectListComponent } from './components/project-list/project-list.component';
import { LoginComponent } from './components/login/login.component';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [

    
    { path: 'login', component: LoginComponent },
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },

    { path: 'projects', component: ProjectListComponent, canActivate: [authGuard] },
    { path: 'projects/create', component: ProjectFormComponent, canActivate: [authGuard] },
    { path: 'projects/edit/:id', component: ProjectFormComponent, canActivate: [authGuard] },

    { path: 'tasks', component: TaskListComponent, canActivate: [authGuard] },
    { path: 'tasks/create', component: TaskFormComponent, canActivate: [authGuard] },
    { path: 'tasks/edit/:id', component: TaskFormComponent, canActivate: [authGuard] },

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: '**', redirectTo: 'dashboard' }

    

    
];
