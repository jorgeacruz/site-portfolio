import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LanguageService } from './language';
import { AdminDataService } from './admin-data';

@Component({ selector: 'app-project-slider', standalone: true, imports: [RouterLink], template: `
  <article class="feature-project" [class.slide-forward]="animating && direction > 0" [class.slide-backward]="animating && direction < 0">
    <div class="project-art" [class]="'project-art art-' + current">@if (projects[current].image) { <img class="slider-project-image" [src]="projects[current].image" [alt]="projects[current].title"> } @else { <div class="art-window"><span></span><span></span><span></span><div class="art-lines"><b></b><b></b><b></b></div><div class="art-orb"></div></div> }<span class="art-caption">{{ projects[current].category }} · 2026</span></div>
    <div class="feature-copy"><span class="eyebrow">{{ i18n.t('slider.label') }}</span><h3>{{ projects[current].title }}</h3><p>{{ projects[current].description }}</p><div class="project-meta"><span>{{ projects[current].stack }}</span><a routerLink="/portfolio">{{ i18n.t('slider.view') }} <span>↗</span></a></div></div>
  </article>
  <div class="slider-controls"><span class="slider-count">0{{ current + 1 }} <span>/ 0{{ projects.length }}</span></span><div class="slider-buttons"><button type="button" [attr.aria-label]="i18n.t('slider.previous')" (click)="move(-1)">←</button><button type="button" [attr.aria-label]="i18n.t('slider.next')" (click)="move(1)">→</button></div></div>
` })
export class ProjectSlider {
  readonly i18n = inject(LanguageService);
  readonly content = inject(AdminDataService);
  current = 0;
  direction = 1;
  animating = false;
  get projects() { return this.content.projects().map(project => ({ title: project.title, category: project.tags[0] ?? '', description: project.description, stack: project.tags.join(' · '), image: project.image })); }
  move(direction: number) {
    if (this.animating) return;
    this.direction = direction;
    this.current = (this.current + direction + this.projects.length) % this.projects.length;
    this.animating = true;
    window.setTimeout(() => this.animating = false, 460);
  }
}

@Component({ selector: 'app-blog-card', standalone: true, imports: [RouterLink], template: `
  <a class="blog-card" [routerLink]="['/blog', postId]"><div class="blog-cover" [class]="'blog-cover cover-' + tone">@if (image) { <img class="blog-image" [src]="image" [alt]="title"> } @else { <span class="cover-decoration">{{ symbol }}</span> }<span class="cover-index">{{ index }}</span></div><div class="blog-card-copy"><span class="eyebrow">{{ category }} · {{ date }}</span><h3>{{ title }}</h3><p>{{ excerpt }}</p><span class="read-link">{{ readLabel }} <span>↗</span></span></div></a>
` })
export class BlogCard {
  @Input() postId = ''; @Input() title = ''; @Input() excerpt = ''; @Input() category = ''; @Input() date = ''; @Input() readLabel = ''; @Input() image = ''; @Input() tone = 'one'; @Input() symbol = '{ }'; @Input() index = '01';
}

@Component({ selector: 'app-contact-form', standalone: true, imports: [FormsModule], template: `
  @if (!sent) {
    <form class="contact-form" (ngSubmit)="submit()">
      <div class="form-row"><label>{{ i18n.t('form.name') }}<input name="name" [(ngModel)]="name" required [placeholder]="i18n.t('form.namePlaceholder')"></label><label>{{ i18n.t('form.email') }}<input name="email" [(ngModel)]="email" required type="email" placeholder="you&#64;example.com"></label></div>
      <label>{{ i18n.t('form.subject') }}<select name="subject" [(ngModel)]="subject"><option value="">{{ i18n.t('form.choose') }}</option><option>{{ i18n.t('form.project') }}</option><option>{{ i18n.t('form.job') }}</option><option>{{ i18n.t('form.chat') }}</option></select></label>
      <label>{{ i18n.t('form.message') }}<textarea name="message" [(ngModel)]="message" required rows="4" [placeholder]="i18n.t('form.messagePlaceholder')"></textarea></label>
      <button class="button button-dark" type="submit">{{ i18n.t('form.send') }} <span>↗</span></button>
    </form>
  } @else {
    <div class="form-success"><span class="success-icon">✓</span><h3>{{ i18n.t('form.successTitle') }} {{ name }}!</h3><p>{{ i18n.t('form.successText') }}</p><button class="text-link" type="button" (click)="sent = false">{{ i18n.t('form.again') }} ↗</button></div>
  }
` })
export class ContactForm {
  readonly i18n = inject(LanguageService);
  name = ''; email = ''; subject = ''; message = ''; sent = false;
  submit() { this.sent = true; }
}

@Component({ selector: 'app-home-page', standalone: true, imports: [RouterLink, ProjectSlider, BlogCard], template: `
  <section class="hero page-wrap"><div class="hero-copy"><span class="eyebrow"><span class="status-dot"></span> {{ i18n.t('home.available') }}</span><h1>{{ i18n.t('home.slogan1') }}<br>{{ i18n.t('home.slogan2') }}<br>{{ i18n.t('home.slogan3') }}</h1><p class="hero-intro">{{ i18n.t('home.intro') }}</p><div class="hero-actions"><a class="button button-dark" routerLink="/portfolio">{{ i18n.t('home.work') }} <span>↗</span></a><a class="text-link" routerLink="/sobre">{{ i18n.t('home.about') }} <span>↗</span></a></div><div class="hero-social"><span>{{ i18n.t('home.find') }}</span><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div><div class="hero-visual"><div class="portrait-frame"><img class="portrait-photo" src="/images/jorge-cruz.jpg" alt="Jorge Cruz"><span class="portrait-label">{{ i18n.t('about.photoLabel') }}</span></div><span class="float-note note-top">{{ i18n.t('home.curious') }}</span><span class="float-note note-bottom">{{ i18n.t('home.made') }} <span>✳</span></span><span class="hero-index">01 / 05</span></div></section>
  <section class="ticker"><div class="ticker-inner"><span>{{ i18n.t('home.ticker1') }}</span><i>✳</i><span>{{ i18n.t('home.ticker2') }}</span><i>✳</i><span>{{ i18n.t('home.ticker3') }}</span><i>✳</i><span>{{ i18n.t('home.ticker1') }}</span><i>✳</i></div></section>
  <section class="section page-wrap"><div class="section-heading"><div><span class="eyebrow">{{ i18n.t('home.section1') }}</span><h2>{{ i18n.t('home.projects') }} <span class="serif">{{ i18n.t('home.purpose') }}</span></h2></div><a class="text-link" routerLink="/portfolio">{{ i18n.t('home.allProjects') }} ↗</a></div>@if (content.projects().length) { <app-project-slider /> }</section>
  <section class="about-strip"><div class="page-wrap strip-inner"><span class="eyebrow">{{ i18n.t('home.aboutLabel') }}</span><p>{{ i18n.t('home.aboutText') }}</p><a class="text-link" routerLink="/sobre">{{ i18n.t('home.journey') }} ↗</a></div></section>
  <section class="section page-wrap"><div class="section-heading"><div><span class="eyebrow">{{ i18n.t('home.section2') }}</span><h2>{{ i18n.t('home.learning') }} <span class="serif">{{ i18n.t('home.voice') }}</span></h2></div><a class="text-link" routerLink="/blog">{{ i18n.t('home.blog') }} ↗</a></div><div class="blog-grid">@for (post of content.posts().slice(0, 2); track post.id; let i = $index) { <app-blog-card [postId]="post.id" [title]="post.title" [excerpt]="post.content" [category]="post.tags[0] || i18n.t('blog.category')" [date]="post.updatedAt" [readLabel]="i18n.t('blog.read')" [image]="post.image" [tone]="i === 0 ? 'one' : 'two'" [symbol]="post.tags[0] || '{ }'" [index]="'0' + (i + 1)"/> }</div></section>
  <section class="home-cta page-wrap"><div class="home-cta-copy"><span class="eyebrow">{{ i18n.t('contact.kicker') }}</span><h2>{{ i18n.t('home.ctaTitle') }}<br><span class="serif">{{ i18n.t('home.ctaSub') }}</span></h2><a class="button button-light" routerLink="/contato">{{ i18n.t('home.contact') }} <span>↗</span></a></div><div class="home-cta-image"><img src="/images/contact-coffee.png" [alt]="i18n.t('home.ctaImageAlt')"></div></section>
` }) export class HomePage { readonly i18n = inject(LanguageService); readonly content = inject(AdminDataService); }

@Component({ selector: 'app-about-page', standalone: true, imports: [RouterLink], template: `
  <section class="page-wrap interior-page"><div class="page-intro"><span class="eyebrow">{{ i18n.t('about.kicker') }}</span><h1>{{ i18n.t('about.title') }} <span class="serif">Jorge.</span></h1><p class="about-tagline serif">{{ i18n.t('about.intro') }}</p></div><div class="about-layout"><div class="about-portrait"><img class="about-photo" src="/images/jorge-cruz.jpg" alt="Jorge Cruz"><span>{{ i18n.t('about.photoLabel') }}</span></div><div class="about-prose"><span class="eyebrow">{{ i18n.t('about.history') }}</span><h2>{{ i18n.t('about.heading') }} <span class="serif">{{ i18n.t('about.heading2') }}</span></h2><p>{{ i18n.t('about.p1') }}</p><p>{{ i18n.t('about.p2') }}</p><div class="skills"><span>{{ i18n.t('about.skills') }}</span><div><b>HTML & CSS</b><b>JavaScript</b><b>TypeScript</b><b>Angular</b><b>Node.js</b><b>{{ i18n.t('about.database') }}</b></div></div><a class="button button-dark" href="/assets/curriculo.pdf" (click)="$event.preventDefault()">{{ i18n.t('about.resume') }} <span>↗</span></a></div></div></section>
  <section class="about-strip"><div class="page-wrap strip-inner"><span class="eyebrow">{{ i18n.t('about.next') }}</span><p>{{ i18n.t('about.nextText') }}</p><a class="text-link" routerLink="/contato">{{ i18n.t('common.talk') }} ↗</a></div></section>
` }) export class AboutPage { readonly i18n = inject(LanguageService); }

@Component({ selector: 'app-portfolio-page', standalone: true, imports: [ProjectSlider], template: `
  <section class="page-wrap interior-page"><div class="page-intro"><span class="eyebrow">{{ i18n.t('portfolio.kicker') }}</span><h1>{{ i18n.t('portfolio.title') }} <span class="serif">{{ i18n.t('nav.portfolio') }}.</span></h1><p>{{ i18n.t('portfolio.intro') }}</p></div>@if (content.projects().length) { <app-project-slider /> }<div class="portfolio-grid">@for (project of content.projects(); track project.id) { <article class="mini-project"><span class="mini-num">{{ project.tags.join(' · ') }}</span><div class="mini-art" [class.mini-art-green]="$index % 3 === 0" [class.mini-art-lilac]="$index % 3 === 1" [class.mini-art-orange]="$index % 3 === 2">@if (project.image) { <img class="portfolio-image" [src]="project.image" [alt]="project.title"> } @else { {{ project.title }} }</div><h3>{{ project.title }}</h3><p>{{ project.description }}</p><span class="tag-row">{{ project.tags.join(' · ') }}</span></article> }</div></section>
` }) export class PortfolioPage { readonly i18n = inject(LanguageService); readonly content = inject(AdminDataService); }

@Component({ selector: 'app-blog-page', standalone: true, imports: [BlogCard], template: `
  <section class="page-wrap interior-page"><div class="page-intro"><span class="eyebrow">{{ i18n.t('blog.kicker') }}</span><h1>{{ i18n.t('blog.title') }} <span class="serif">{{ i18n.t('blog.subtitle') }}</span></h1><p>{{ i18n.t('blog.intro') }}</p></div><div class="blog-grid blog-grid-page">@for (post of content.posts(); track post.id; let i = $index) { <app-blog-card [postId]="post.id" [title]="post.title" [excerpt]="post.content" [category]="post.tags[0] || i18n.t('blog.category')" [date]="post.updatedAt" [readLabel]="i18n.t('blog.read')" [image]="post.image" [tone]="i % 3 === 0 ? 'one' : i % 3 === 1 ? 'two' : 'three'" [symbol]="post.tags[0] || '✳'" [index]="('0' + (i + 1)).slice(-2)"/> }</div><div class="blog-note"><span>✳</span><p>{{ i18n.t('blog.note') }}</p></div></section>
` }) export class BlogPage { readonly i18n = inject(LanguageService); readonly content = inject(AdminDataService); }

@Component({ selector: 'app-blog-post-page', standalone: true, imports: [RouterLink], template: `
  <section class="page-wrap interior-page post-page">
    @if (post; as article) {
      <a class="post-back text-link" routerLink="/blog">← {{ i18n.t('blog.back') }}</a>
      <div class="post-detail-layout">
        <article class="post-article">
          <div class="post-detail-cover" [class]="'post-detail-cover cover-' + coverTone">
            @if (article.image) { <img [src]="article.image" [alt]="article.title"> }
            @else { <span class="post-detail-symbol">{{ article.tags[0] || '✳' }}</span> }
          </div>
          <header class="post-detail-header"><span class="eyebrow">{{ article.tags[0] || i18n.t('blog.category') }} · {{ article.updatedAt }}</span><h1>{{ article.title }}</h1></header>
          <div class="post-article-content">{{ article.body || article.content }}</div>
        </article>
        <aside class="post-sidebar"><span class="eyebrow">{{ i18n.t('blog.related') }}</span>
          @for (other of relatedPosts; track other.id; let i = $index) {
            <a class="post-related-card" [routerLink]="['/blog', other.id]">
              <div class="post-related-thumb" [class]="'post-related-thumb cover-' + (i % 3 === 0 ? 'one' : i % 3 === 1 ? 'two' : 'three')">
                @if (other.image) { <img [src]="other.image" [alt]="other.title"> }
                @else { <span>{{ other.tags[0] || '✳' }}</span> }
              </div>
              <div class="post-related-copy"><h3>{{ other.title }}</h3><span class="read-link">{{ i18n.t('blog.read') }} ↗</span></div>
            </a>
          } @empty { <p class="post-sidebar-empty">{{ i18n.t('blog.noRelated') }}</p> }
        </aside>
      </div>
    } @else {
      <div class="post-missing"><span class="eyebrow">404</span><h1>{{ i18n.t('blog.postNotFound') }}</h1><a class="text-link" routerLink="/blog">← {{ i18n.t('blog.back') }}</a></div>
    }
  </section>
` })
export class BlogPostPage {
  readonly i18n = inject(LanguageService);
  readonly content = inject(AdminDataService);
  private readonly route = inject(ActivatedRoute);

  get postId(): string { return this.route.snapshot.paramMap.get('id') ?? ''; }
  get post() { return this.content.posts().find(item => item.id === this.postId); }
  get relatedPosts() { return this.content.posts().filter(item => item.id !== this.postId).slice(0, 4); }
  get coverTone(): string {
    const index = this.content.posts().findIndex(item => item.id === this.postId);
    return index % 3 === 0 ? 'one' : index % 3 === 1 ? 'two' : 'three';
  }
}

@Component({ selector: 'app-contact-page', standalone: true, imports: [ContactForm], template: `
  <section class="page-wrap interior-page"><div class="page-intro"><span class="eyebrow">{{ i18n.t('contact.kicker') }}</span><h1>{{ i18n.t('contact.title') }} <span class="serif">{{ i18n.t('contact.titleEnding') }}</span></h1><p>{{ i18n.t('contact.intro') }}</p></div><div class="contact-layout"><div class="contact-aside"><span class="eyebrow">{{ i18n.t('contact.direct') }}</span><a class="email-link" href="mailto:oi&#64;jorgecruz.dev">oi&#64;jorgecruz.dev ↗</a><div class="contact-social"><span class="eyebrow">{{ i18n.t('contact.social') }}</span><a href="https://github.com" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn ↗</a></div><div class="reply-note"><span>◷</span><p>{{ i18n.t('contact.reply') }}</p></div></div><app-contact-form /></div></section>
` }) export class ContactPage { readonly i18n = inject(LanguageService); }

@Component({ selector: 'app-not-found-page', standalone: true, imports: [RouterLink], template: `<section class="page-wrap not-found"><span class="eyebrow">{{ i18n.t('notfound.kicker') }}</span><h1>{{ i18n.t('notfound.title') }}<br><span class="serif">{{ i18n.t('notfound.subtitle') }}</span><span class="period">.</span></h1><a class="button button-dark" routerLink="/">{{ i18n.t('notfound.back') }} <span>↗</span></a></section>` }) export class NotFoundPage { readonly i18n = inject(LanguageService); }
