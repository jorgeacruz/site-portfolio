import { Injectable, signal } from '@angular/core';

export interface ManagedPost { id: string; title: string; content: string; body?: string; tags: string[]; image: string; updatedAt: string; }
export interface ManagedProject { id: string; title: string; description: string; tags: string[]; image: string; updatedAt: string; }

const seedPosts: ManagedPost[] = [
  { id: 'post-angular', title: 'O que estou aprendendo com Angular', content: 'Componentes, rotas e o prazer de ver uma ideia ganhar forma na tela.', tags: ['Angular', 'Aprendizado'], image: '', updatedAt: '12 nov, 2026' },
  { id: 'post-fullstack', title: 'Meu primeiro projeto Full Stack', content: 'As descobertas e os desafios de conectar o que acontece por trás e pela frente.', tags: ['Full Stack', 'Projeto'], image: '', updatedAt: '28 out, 2026' },
  { id: 'post-interface', title: 'Pequenas coisas que fazem uma interface melhor', content: 'Espaçamento, hierarquia e atenção aos detalhes: notas sobre tornar a experiência mais clara.', tags: ['Design', 'Interface'], image: '', updatedAt: '14 out, 2026' },
];
const seedProjects: ManagedProject[] = [
  { id: 'project-aurora', title: 'Aurora Studio', description: 'Uma experiência digital para aproximar ideias de pessoas. Projeto conceitual em desenvolvimento.', tags: ['Angular', 'TypeScript', 'UX'], image: '', updatedAt: '' },
  { id: 'project-verde', title: 'Verde Vivo', description: 'Uma loja online leve e acolhedora para uma marca que acredita em escolhas mais conscientes.', tags: ['Angular', 'CSS', 'API'], image: '', updatedAt: '' },
  { id: 'project-fluxo', title: 'Fluxo Financeiro', description: 'Clareza para organizar o dia a dia financeiro com dados que fazem sentido.', tags: ['TypeScript', 'Angular', 'Charts'], image: '', updatedAt: '' },
];

@Injectable({ providedIn: 'root' })
export class AdminDataService {
  readonly posts = signal<ManagedPost[]>(this.read('jorge-portfolio-posts', seedPosts));
  readonly projects = signal<ManagedProject[]>(this.read('jorge-portfolio-projects', seedProjects));
  readonly hasAdmin = signal(Boolean(localStorage.getItem('jorge-portfolio-admin-hash')));
  readonly authenticated = signal(localStorage.getItem('jorge-portfolio-admin-session') === 'active');

  private read<T>(key: string, fallback: T): T {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; }
    catch { return fallback; }
  }
  private write<T>(key: string, value: T): boolean {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch { return false; }
  }

  savePost(item: ManagedPost): boolean {
    const items = this.posts();
    const next = items.some(post => post.id === item.id) ? items.map(post => post.id === item.id ? item : post) : [item, ...items];
    if (!this.write('jorge-portfolio-posts', next)) return false;
    this.posts.set(next); return true;
  }
  deletePost(id: string): void { const next = this.posts().filter(post => post.id !== id); if (this.write('jorge-portfolio-posts', next)) this.posts.set(next); }
  saveProject(item: ManagedProject): boolean {
    const items = this.projects();
    const next = items.some(project => project.id === item.id) ? items.map(project => project.id === item.id ? item : project) : [item, ...items];
    if (!this.write('jorge-portfolio-projects', next)) return false;
    this.projects.set(next); return true;
  }
  deleteProject(id: string): void { const next = this.projects().filter(project => project.id !== id); if (this.write('jorge-portfolio-projects', next)) this.projects.set(next); }

  async configureAdmin(email: string, password: string): Promise<void> {
    localStorage.setItem('jorge-portfolio-admin-email', email.trim().toLowerCase());
    localStorage.setItem('jorge-portfolio-admin-hash', await this.hash(password));
    this.hasAdmin.set(true); this.setSession(true);
  }
  async login(email: string, password: string): Promise<boolean> {
    const expectedEmail = localStorage.getItem('jorge-portfolio-admin-email');
    const expectedHash = localStorage.getItem('jorge-portfolio-admin-hash');
    const valid = !!expectedEmail && !!expectedHash && expectedEmail === email.trim().toLowerCase() && expectedHash === await this.hash(password);
    this.setSession(valid); return valid;
  }
  logout(): void { this.setSession(false); }
  private setSession(active: boolean): void {
    if (active) localStorage.setItem('jorge-portfolio-admin-session', 'active');
    else localStorage.removeItem('jorge-portfolio-admin-session');
    this.authenticated.set(active);
  }
  private async hash(value: string): Promise<string> {
    const bytes = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest('SHA-256', bytes);
    return [...new Uint8Array(digest)].map(byte => byte.toString(16).padStart(2, '0')).join('');
  }
}
