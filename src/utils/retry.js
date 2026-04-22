// Tenta executar novamente uma função um número especificado de vezes se ela lançar um erro.

export async function retry(fn, attempts = 3) {
  try {
    return await fn();
  } catch (err) {
    if (attempts <= 1) throw err;
    return retry(fn, attempts - 1);
  }
}
