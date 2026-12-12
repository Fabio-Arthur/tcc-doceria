/**
 * Máscara do telefone: deixa o número no formato (47) 99999-9999 enquanto a pessoa digita.
 * Funciona pra celular (9 dígitos depois do DDD) e fixo (8 dígitos).
 */
export function mascaraDeTelefone(texto: string): string {
  let numeros = texto.replace(/\D/g, ''); // fica só com os números
  // Colou com o +55 do Brasil na frente? Tira, porque o DDD já basta
  if (numeros.length > 11 && numeros.startsWith('55')) numeros = numeros.slice(2);
  numeros = numeros.slice(0, 11); // DDD (2) + celular (9) = no máximo 11

  if (numeros.length === 0) return '';
  if (numeros.length <= 2) return `(${numeros}`;

  const ddd = numeros.slice(0, 2);
  const resto = numeros.slice(2);
  // Celular: 99999-9999 (o traço depois do 5º). Fixo: 9999-9999 (depois do 4º)
  const traco = resto.length > 8 ? 5 : 4;
  if (resto.length <= traco) return `(${ddd}) ${resto}`;
  return `(${ddd}) ${resto.slice(0, traco)}-${resto.slice(traco)}`;
}
