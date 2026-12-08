import axios from "axios";

export function getAuthErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) return "E-mail ou senha inválidos.";
    if (error.response?.status === 404) return "Rota de autenticação não encontrada.";
    if (!error.response) return "Não foi possível conectar à API. Verifique se o backend está ativo.";
    return `A API respondeu com status ${error.response.status}.`;
  }

  return error instanceof Error
    ? error.message
    : "Não foi possível concluir a operação.";
}
