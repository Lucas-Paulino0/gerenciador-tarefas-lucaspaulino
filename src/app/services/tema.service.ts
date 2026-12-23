import { Injectable, effect, signal } from '@angular/core';

export type Tema = 'claro' | 'escuro';
const CHAVE = 'gerenciador-tarefas:tema';

// Alternância de tema (inspirada no projeto Dark Theme do curso):
// a classe "dark" no <html> troca as variáveis de cor definidas em styles.css.
@Injectable({ providedIn: 'root' })
export class TemaService {
  readonly tema = signal<Tema>(this.temaInicial());

  constructor() {
    effect(() => {
      const escuro = this.tema() === 'escuro';
      document.documentElement.classList.toggle('dark', escuro);
      try {
        localStorage.setItem(CHAVE, this.tema());
      } catch {
        // Sem armazenamento: a escolha vale só até recarregar.
      }
    });
  }

  alternar(): void {
    this.tema.update((atual) => (atual === 'escuro' ? 'claro' : 'escuro'));
  }

  private temaInicial(): Tema {
    try {
      const salvo = localStorage.getItem(CHAVE);
      if (salvo === 'claro' || salvo === 'escuro') {
        return salvo;
      }
    } catch {
      // ignora e usa a preferência do sistema
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'escuro' : 'claro';
  }
}
