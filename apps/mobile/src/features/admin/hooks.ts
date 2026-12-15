import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ListNotesInput } from "@starter/shared/validators/notes";
import { deleteAnyNote } from "./api";
import { adminKeys, adminNotesQuery } from "./queries";

export function useAdminNotes(params?: ListNotesInput) {
  return useQuery(adminNotesQuery(params));
}

export function useDeleteAnyNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAnyNote,
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: adminKeys.all }),
  });
}
