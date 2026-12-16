import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // withComponentInputBinding: o :id da rota chega como @Input no componente.
    // withHashLocation: URLs com # (ex.: /#/tarefas/1), para funcionar no GitHub Pages ao recarregar.
    provideRouter(routes, withComponentInputBinding(), withHashLocation()),
  ],
};
