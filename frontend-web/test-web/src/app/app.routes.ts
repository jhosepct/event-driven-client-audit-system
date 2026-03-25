import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'register', pathMatch: 'full' },
    {
        path: 'register',
        loadComponent: () => import('./features/client/client-form/client-form.component').then(m => m.ClientFormComponent)
    },
    {
        path: 'list',
        loadComponent: () => import('./features/client/client-list/client-list.component').then(m => m.ClientListComponent)
    }
];