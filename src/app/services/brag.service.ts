import { Injectable, signal, WritableSignal, inject, PLATFORM_ID } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

export interface Brag {
  id: string;
  title: string;
  context: string;
  actionTaken?: string;
  impact: string;
  metrics: string;
  technologies: string[];
}

@Injectable({
  providedIn: 'root'
})
export class BragService {
  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);
  
  brags: WritableSignal<Brag[]> = signal([]);
  loading: WritableSignal<boolean> = signal(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const stored = localStorage.getItem('brag-bot:brags');
        if (stored) {
          this.brags.set(JSON.parse(stored));
        }
      } catch (e) {
        console.error('Failed to load brags from localStorage:', e);
      }
    }
  }

  generateBrag(definition: string) {
    this.loading.set(true);
    
    this.http.post<any>('/api/brag', { definition }).subscribe({
      next: (res) => {
        const newBrag: Brag = {
          id: res.id || crypto.randomUUID(),
          title: res.title,
          context: res.context,
          actionTaken: res.actionTaken || '',
          impact: res.businessImpact || res.impact,
          metrics: Array.isArray(res.metrics) ? res.metrics.join(', ') : res.metrics,
          technologies: res.technologiesUsed || res.technologies || []
        };
        
        this.brags.update(current => {
          const updated = [newBrag, ...current];
          this.saveToStorage(updated);
          return updated;
        });
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Falha ao gerar brag:', err);
        this.loading.set(false);
      }
    });
  }

  deleteBrag(id: string) {
    this.brags.update(current => {
      const updated = current.filter(b => b.id !== id);
      this.saveToStorage(updated);
      return updated;
    });
  }

  getBragById(id: string): Brag | undefined {
    return this.brags().find(b => b.id === id);
  }

  private saveToStorage(brags: Brag[]) {
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem('brag-bot:brags', JSON.stringify(brags));
      } catch (e) {
        console.error('Failed to save brags to localStorage:', e);
      }
    }
  }
}
