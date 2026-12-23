// Formato devolvido pela BrasilAPI: GET https://brasilapi.com.br/api/feriados/v1/{ano}
export interface Feriado {
  date: string; // "AAAA-MM-DD"
  name: string;
  type: string;
}

// Type guard: a resposta da API chega como unknown e só é usada depois de conferida.
export function ehListaDeFeriados(valor: unknown): valor is Feriado[] {
  return (
    Array.isArray(valor) &&
    valor.every(
      (item: unknown) =>
        typeof item === 'object' &&
        item !== null &&
        'date' in item &&
        typeof item.date === 'string' &&
        'name' in item &&
        typeof item.name === 'string',
    )
  );
}
