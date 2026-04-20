import axios from "axios";
import type { Coffee } from "../models/coffeeModel";

export const api = axios.create({
  baseURL: "https://68341a1a464b499636014f6e.mockapi.io/api/v1",
});

export const getCoffees = async () => {
  const response = await api.get<Coffee[]>("/coffee");
  return response.data;
};

export const getCoffee = async (id: string) => {
  const response = await api.get<Coffee>(`/coffee/${id}`);
  return response.data;
};

export const postCoffee = async (coffee: Omit<Coffee, "id" | "createdAt">) => {
  const response = await api.post<Coffee>("/coffee", coffee);
  return response.data;
};
