import api from "./api";

export async function getStockPrice(symbol, exchange = "NSE") {
  const response = await api.get(
    `/stocks/${encodeURIComponent(symbol.trim().toUpperCase())}`,
    {
      params: { exchange },
    }
  );

  return response.data;
}