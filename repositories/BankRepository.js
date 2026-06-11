const BASE_URL = "https://brasilapi.com.br/api/banks/v1";

export const BankRepository = {
  async getBankByCode(code) {
    const response = await fetch(`${BASE_URL}/${code}`);

    if (!response.ok) {
      throw new Error("Banco não encontrado");
    }

    return await response.json();
  },
};