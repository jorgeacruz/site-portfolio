import { Routes } from '@angular/router';
import { AboutPage, BlogPage, BlogPostPage, ContactPage, HomePage, NotFoundPage, PortfolioPage } from './pages';
import { AdminPage } from './admin';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Jorge Cruz — Desenvolvedor Full Stack' },
  { path: 'sobre', component: AboutPage, title: 'Sobre — Jorge Cruz' },
  { path: 'portfolio', component: PortfolioPage, title: 'Portfólio — Jorge Cruz' },
  { path: 'blog', component: BlogPage, title: 'Blog — Jorge Cruz' },
  { path: 'blog/:id', component: BlogPostPage, title: 'Blog — Jorge Cruz' },
  { path: 'contato', component: ContactPage, title: 'Contato — Jorge Cruz' },
  { path: 'admin', component: AdminPage, title: 'Administração — Jorge Cruz' },
  { path: '**', component: NotFoundPage, title: 'Página não encontrada — Jorge Cruz' },
];
