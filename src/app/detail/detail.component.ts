import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { BragService } from '../services/brag.service';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-3xl mx-auto p-6 md:p-12 min-h-screen flex flex-col">
      <nav class="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-6">
        <a routerLink="/" class="group inline-flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 transition-transform group-hover:-translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          <span class="font-medium">Voltar ao Dashboard</span>
        </a>
        
        @if (brag()) {
          <div class="flex items-center gap-3">
            <!-- Botão Copiar -->
            <button
              (click)="copyToClipboard()"
              class="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-emerald-400 font-semibold text-sm rounded-xl border border-slate-700 hover:border-slate-650 transition-all cursor-pointer"
            >
              @if (copied()) {
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-emerald-400 animate-bounce" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <span class="text-emerald-400 font-bold">Copiado!</span>
              } @else {
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                <span>Copiar Documento</span>
              }
            </button>
            
            <!-- Botão Excluir -->
            <button
              (click)="onDelete()"
              class="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-red-500/10 text-slate-400 hover:text-red-400 font-semibold text-sm rounded-xl border border-slate-800 hover:border-red-500/20 transition-all cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>
              <span>Excluir</span>
            </button>
          </div>
        }
      </nav>

      @if (brag()) {
        <article class="flex-1">
          <header class="mb-10">
            <h1 class="text-3xl md:text-5xl font-extrabold text-slate-100 leading-tight mb-4">{{ brag()?.title }}</h1>
            <div class="flex flex-wrap gap-2">
              @for (tech of brag()?.technologies; track tech) {
                <span class="text-sm font-mono bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/20">
                  {{ tech }}
                </span>
              }
            </div>
          </header>

          <div class="space-y-8">
            <section class="bg-slate-800/40 rounded-2xl p-6 md:p-8 border border-slate-700/50 relative overflow-hidden">
              <div class="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-32 h-32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
              </div>
              <h2 class="text-xl font-bold text-slate-300 mb-4 flex items-center gap-2">
                <div class="w-1.5 h-6 bg-blue-500 rounded-sm"></div>
                O Contexto
              </h2>
              <p class="text-slate-300 leading-relaxed text-lg whitespace-pre-line">{{ brag()?.context }}</p>
            </section>

            @if (brag()?.actionTaken) {
              <section class="bg-slate-800/40 rounded-2xl p-6 md:p-8 border border-slate-700/50 relative overflow-hidden">
                <div class="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-32 h-32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                </div>
                <h2 class="text-xl font-bold text-slate-300 mb-4 flex items-center gap-2">
                  <div class="w-1.5 h-6 bg-purple-500 rounded-sm"></div>
                  Ações Tomadas
                </h2>
                <p class="text-slate-300 leading-relaxed text-lg whitespace-pre-line">{{ brag()?.actionTaken }}</p>
              </section>
            }

            <section class="bg-slate-800/40 rounded-2xl p-6 md:p-8 border border-slate-700/50 relative overflow-hidden">
               <div class="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-32 h-32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
              </div>
              <h2 class="text-xl font-bold text-slate-300 mb-4 flex items-center gap-2">
                <div class="w-1.5 h-6 bg-indigo-500 rounded-sm"></div>
                O Impacto
              </h2>
              <p class="text-slate-300 leading-relaxed text-lg whitespace-pre-line">{{ brag()?.impact }}</p>
            </section>

            <section class="bg-gradient-to-br from-emerald-900/40 to-slate-800/40 rounded-2xl p-6 md:p-8 border border-emerald-800/50 shadow-lg shadow-emerald-900/10">
              <h2 class="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                Métricas e Resultados
              </h2>
              <p class="text-emerald-100/90 leading-relaxed text-lg font-medium whitespace-pre-line">{{ brag()?.metrics }}</p>
            </section>
          </div>
        </article>
      } @else {
        <div class="flex-1 flex flex-col items-center justify-center text-center">
          <div class="w-20 h-20 bg-slate-800 rounded-2xl flex items-center justify-center border border-slate-700 mb-6 transform rotate-6">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-slate-500 -rotate-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
          </div>
          <h2 class="text-2xl font-bold text-slate-100 mb-2">Conquista não encontrada</h2>
          <p class="text-slate-400 mb-8 max-w-sm">A rota parece ser inválida ou a conquista não existe mais na memória.</p>
          <a routerLink="/" class="px-6 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl transition-colors border border-slate-700 hover:border-slate-600">
            Retornar
          </a>
        </div>
      }
    </div>
  `,
  styles: []
})
export class DetailComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private bragService = inject(BragService);
  
  id = this.route.snapshot.paramMap.get('id');
  copied = signal(false);

  brag = computed(() => {
    if (!this.id) return undefined;
    return this.bragService.getBragById(this.id);
  });

  copyToClipboard() {
    const item = this.brag();
    if (!item) return;

    const text = `=== BRAG DOCUMENT ===
Título: ${item.title}

Contexto:
${item.context}

Ações Tomadas:
${item.actionTaken || 'N/A'}

Impacto de Negócio:
${item.impact}

Métricas e Resultados:
${item.metrics}

Tecnologias Utilizadas:
${item.technologies.join(', ') || 'N/A'}
======================`;

    navigator.clipboard.writeText(text).then(() => {
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    });
  }

  onDelete() {
    const item = this.brag();
    if (!item) return;

    if (confirm('Tem certeza que deseja excluir esta conquista?')) {
      this.bragService.deleteBrag(item.id);
      this.router.navigate(['/']);
    }
  }
}
