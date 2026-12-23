import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

// Interceptor que transforma erros HTTP em mensagens claras para o usuário.
// Assim, os services não precisam repetir esse tratamento.
export const erroHttpInterceptor: HttpInterceptorFn = (requisicao, proximo) =>
  proximo(requisicao).pipe(
    catchError((erro: unknown) => {
      if (!(erro instanceof HttpErrorResponse)) {
        return throwError(() => erro);
      }
      let mensagem: string;
      if (erro.status === 0) {
        mensagem = 'Sem conexão com o servidor. Verifique sua internet.';
      } else if (erro.status === 404) {
        mensagem = 'O recurso pedido não foi encontrado.';
      } else if (erro.status >= 500) {
        mensagem = 'O servidor está com problemas. Tente de novo em instantes.';
      } else {
        mensagem = `Erro na requisição (código ${erro.status}).`;
      }
      return throwError(() => new Error(mensagem));
    }),
  );
