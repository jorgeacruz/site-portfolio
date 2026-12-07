import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AdminDataService, ManagedPost, ManagedProject } from './admin-data';
import { LanguageService } from './language';

type AdminSection = 'posts' | 'portfolio';

@Component({ selector: 'app-admin-page', standalone: true, imports: [FormsModule, RouterLink], template: `
  @if (!data.authenticated()) {
    <section class="admin-login-wrap"><a class="admin-back" routerLink="/">← {{ i18n.t('admin.back') }}</a><div class="admin-login-card"><span class="eyebrow">JORGE CRUZ · ADMIN</span>
      @if (!data.hasAdmin()) {
        <h1>{{ i18n.t('admin.setupTitle') }}</h1><p>{{ i18n.t('admin.setupText') }}</p>
      } @else {
        <h1>{{ i18n.t('admin.loginTitle') }}</h1><p>{{ i18n.t('admin.loginText') }}</p>
      }
      <form class="admin-form" (ngSubmit)="submitAuth()"><label>{{ i18n.t('admin.email') }}<input type="email" name="email" [(ngModel)]="email" required autocomplete="username" [placeholder]="i18n.t('admin.emailPlaceholder')"></label><label>{{ i18n.t('admin.password') }}<input type="password" name="password" [(ngModel)]="password" required [minlength]="data.hasAdmin() ? 1 : 10" autocomplete="current-password" [placeholder]="data.hasAdmin() ? i18n.t('admin.passwordPlaceholder') : i18n.t('admin.minimum')"></label>
        @if (authError) { <p class="admin-error">{{ authError }}</p> }
        <button class="button button-dark" type="submit">{{ data.hasAdmin() ? i18n.t('admin.enter') : i18n.t('admin.createAccess') }} <span>↗</span></button>
      </form><small>{{ i18n.t('admin.localNote') }}</small>
    </div></section>
  } @else {
    <section class="admin-shell">
      <aside class="admin-sidebar"><a class="brand" routerLink="/"><span class="brand-mark">jc</span><span>Jorge Cruz<span class="brand-dot">.</span></span></a><span class="admin-sidebar-label">{{ i18n.t('admin.panel') }}</span><button type="button" [class.active]="section === 'posts'" (click)="selectSection('posts')"><span>▤</span> {{ i18n.t('nav.blog') }} <b>{{ data.posts().length }}</b></button><button type="button" [class.active]="section === 'portfolio'" (click)="selectSection('portfolio')"><span>▧</span> {{ i18n.t('nav.portfolio') }} <b>{{ data.projects().length }}</b></button><div class="admin-sidebar-bottom"><a routerLink="/">← {{ i18n.t('admin.back') }}</a><button type="button" (click)="data.logout()">{{ i18n.t('admin.logout') }} ↗</button></div></aside>
      <div class="admin-main"><header class="admin-topbar"><div><span class="eyebrow">{{ i18n.t('admin.section') }}</span><h1>{{ section === 'posts' ? i18n.t('nav.blog') : i18n.t('nav.portfolio') }}</h1></div><button class="button button-dark" type="button" (click)="startCreate()">+ {{ section === 'posts' ? i18n.t('admin.newPost') : i18n.t('admin.newProject') }}</button></header>
        @if (editing) {
          <form class="admin-editor" (ngSubmit)="saveItem()"><div class="editor-heading"><div><span class="eyebrow">{{ i18n.t(editingId ? 'admin.editing' : 'admin.newContent') }}</span><h2>{{ i18n.t(editingId ? 'admin.edit' : 'admin.create') }} {{ i18n.t(section === 'posts' ? 'admin.post' : 'admin.project') }}</h2></div><button class="admin-close" type="button" (click)="cancelEdit()" [attr.aria-label]="i18n.t('admin.close')">×</button></div>
            <label>{{ i18n.t('admin.title') }}<input name="title" [(ngModel)]="title" required maxlength="100" [placeholder]="i18n.t('admin.title')"></label>
            <label>{{ i18n.t(section === 'posts' ? 'admin.content' : 'admin.description') }}<textarea name="content" [(ngModel)]="content" required rows="5" [placeholder]="i18n.t(section === 'posts' ? 'admin.content' : 'admin.description')"></textarea></label>
            @if (section === 'posts') { <label>{{ i18n.t('admin.articleBody') }}<textarea name="body" [(ngModel)]="body" rows="12" [placeholder]="i18n.t('admin.articleBody')"></textarea></label> }
            <label>{{ i18n.t('admin.tags') }} <span class="field-hint">{{ i18n.t('admin.tagsHint') }}</span><input name="tags" [(ngModel)]="tagsText" placeholder="Angular, TypeScript, UX"></label>
            <label class="upload-label">{{ i18n.t('admin.image') }} <input type="file" accept="image/*" (change)="onImageSelected($event)"><span class="upload-hint">{{ i18n.t('admin.imageHint') }}</span></label>
            @if (image) { <div class="image-preview"><img [src]="image" [alt]="i18n.t('admin.imagePreview')"><button type="button" (click)="image = ''">{{ i18n.t('admin.removeImage') }}</button></div> }
            @if (saveError) { <p class="admin-error">{{ saveError }}</p> }
            <div class="editor-actions"><button class="button button-dark" type="submit">{{ i18n.t(section === 'posts' ? 'admin.savePost' : 'admin.saveProject') }} <span>↗</span></button><button class="text-link" type="button" (click)="cancelEdit()">{{ i18n.t('admin.cancel') }}</button></div>
          </form>
        }
        <div class="admin-list">
          @if (section === 'posts') {
            @for (post of data.posts(); track post.id) {
              <article class="admin-item">@if (post.image) { <img [src]="post.image" [alt]="post.title"> } @else { <div class="admin-item-placeholder">{{ i18n.t('admin.postLabel') }}</div> }<div class="admin-item-copy"><span class="eyebrow">{{ post.tags.join(' · ') || i18n.t('admin.noTags') }}</span><h2>{{ post.title }}</h2><p>{{ post.content }}</p></div><div class="admin-item-actions"><button type="button" (click)="editPost(post)">{{ i18n.t('admin.edit') }}</button><button type="button" class="delete-action" (click)="removePost(post)">{{ i18n.t(section === 'posts' ? 'admin.deletePost' : 'admin.deleteProject') }}</button></div></article>
            } @empty { <div class="admin-empty"><span>▤</span><h2>{{ i18n.t('admin.noPosts') }}</h2><p>{{ i18n.t('admin.firstPost') }}</p></div> }
          } @else {
            @for (project of data.projects(); track project.id) {
              <article class="admin-item">@if (project.image) { <img [src]="project.image" [alt]="project.title"> } @else { <div class="admin-item-placeholder">{{ i18n.t('admin.projectLabel') }}</div> }<div class="admin-item-copy"><span class="eyebrow">{{ project.tags.join(' · ') || i18n.t('admin.noTags') }}</span><h2>{{ project.title }}</h2><p>{{ project.description }}</p></div><div class="admin-item-actions"><button type="button" (click)="editProject(project)">{{ i18n.t('admin.edit') }}</button><button type="button" class="delete-action" (click)="removeProject(project)">{{ i18n.t('admin.deleteProject') }}</button></div></article>
            } @empty { <div class="admin-empty"><span>▧</span><h2>{{ i18n.t('admin.noProjects') }}</h2><p>{{ i18n.t('admin.firstProject') }}</p></div> }
          }
        </div>
      </div>
    </section>
  }
` })
export class AdminPage {
  readonly data = inject(AdminDataService);
  readonly i18n = inject(LanguageService);
  section: AdminSection = 'posts';
  email = ''; password = ''; authError = '';
  editing = false; editingId = ''; title = ''; content = ''; body = ''; tagsText = ''; image = ''; saveError = '';

  async submitAuth(): Promise<void> {
    this.authError = '';
    if (!this.data.hasAdmin()) {
      if (this.password.length < 10) { this.authError = this.i18n.t('admin.shortPassword'); return; }
      await this.data.configureAdmin(this.email, this.password);
    } else if (!await this.data.login(this.email, this.password)) {
      this.authError = this.i18n.t('admin.invalidEmailPassword');
    }
  }
  selectSection(section: AdminSection): void { this.section = section; this.cancelEdit(); }
  startCreate(): void { this.resetForm(); this.editing = true; }
  editPost(post: ManagedPost): void { this.loadForm(post.id, post.title, post.content, post.tags, post.image, post.body ?? ''); }
  editProject(project: ManagedProject): void { this.loadForm(project.id, project.title, project.description, project.tags, project.image); }
  private loadForm(id: string, title: string, content: string, tags: string[], image: string, body = ''): void {
    this.editingId = id; this.title = title; this.content = content; this.body = body; this.tagsText = tags.join(', '); this.image = image; this.editing = true; this.saveError = '';
  }
  async onImageSelected(event: Event): Promise<void> {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { this.saveError = this.i18n.t('admin.imageOnly'); return; }
    if (file.size > 3 * 1024 * 1024) { this.saveError = this.i18n.t('admin.imageSize'); return; }
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Canvas is unavailable');
      context.fillStyle = '#ffffff'; context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      this.image = canvas.toDataURL('image/jpeg', 0.78);
      this.saveError = '';
    } catch { this.saveError = this.i18n.t('admin.imageOnly'); }
  }
  saveItem(): void {
    if (!this.title.trim() || !this.content.trim()) return;
    const base = { id: this.editingId || crypto.randomUUID(), title: this.title.trim(), tags: this.tagsText.split(',').map(tag => tag.trim()).filter(Boolean), image: this.image, updatedAt: new Date().toLocaleDateString('pt-BR') };
    const saved = this.section === 'posts'
      ? this.data.savePost({ ...base, content: this.content.trim(), body: this.body.trim() })
      : this.data.saveProject({ ...base, description: this.content.trim() });
    if (!saved) { this.saveError = this.i18n.t('admin.storageFull'); return; }
    this.cancelEdit();
  }
  removePost(post: ManagedPost): void { if (window.confirm(`${this.i18n.t('admin.deletePost')} “${post.title}”?`)) this.data.deletePost(post.id); }
  removeProject(project: ManagedProject): void { if (window.confirm(`${this.i18n.t('admin.deleteProject')} “${project.title}”?`)) this.data.deleteProject(project.id); }
  cancelEdit(): void { this.resetForm(); this.editing = false; }
  private resetForm(): void { this.editingId = ''; this.title = ''; this.content = ''; this.body = ''; this.tagsText = ''; this.image = ''; this.saveError = ''; }
}
