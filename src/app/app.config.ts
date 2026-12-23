import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding, withHashLocation } from '@angular/router';
import { routes } from './app.routes';
import { carregamentoInterceptor } from './interceptors/carregamento.interceptor';
import { erroHttpInterceptor } from './interceptors/erro-http.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withHashLocation()),
    // HttpClient com os dois interceptors, na ordem em que a requisição passa por eles.
    provideHttpClient(withInterceptors([carregamentoInterceptor, erroHttpInterceptor])),
  ],
};
