import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCoffee, getCoffees, postCoffee } from "../../api/axiosFetchNew";

export function useCoffees() {
  return useQuery({
    queryKey: ["coffees"],
    queryFn: getCoffees,
    staleTime: 10 * 60 * 1000,
  });
}

export function useCoffee(id: string) {
  return useQuery({
    queryKey: ["coffee", id],
    queryFn: () => getCoffee(id),
  });
}

export function usePostCoffee() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: postCoffee,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["coffees"],
      });
    },
  });
}
