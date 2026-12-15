import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { GeneralService } from './service/general.service';

export const routes: Routes = [
  {
    path: 'about/:role',
    title: 'Taiwo Kazeem — Software Engineer Portfolio',
    loadComponent: () => import('./pages/about/about.component').then(c => c.AboutComponent)
  },
  {
    path: 'portfolio',
    title: 'Projects — Taiwo Kazeem',
    loadComponent: () => import('./pages/portfolio/portfolio.component').then(c => c.PortfolioComponent)
  },
  {
    path: 'experience',
    title: 'Experience — Taiwo Kazeem',
    loadComponent: () => import('./pages/experience/experience.component').then(c => c.ExperienceComponent)
  },
  {
    path: 'contact',
    title: 'Contact — Taiwo Kazeem',
    loadComponent: () => import('./pages/contact/contact.component').then(c => c.ContactComponent)
  },
  {
    path: '',
    redirectTo: ({ params }) => {
      const gService = inject(GeneralService);
      const role = params['role'] || 'fullstack';
      gService.setRole(role);
      return `/about/${role}`;
    },
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/about/fullstack'
  }
];
