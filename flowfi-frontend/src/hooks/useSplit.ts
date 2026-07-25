import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { splitService } from '@/services/splitService'
import type { SplitGroup, CreateSplitPayload } from '@/types'
import toast from 'react-hot-toast'

export function useSplitGroups() {
  return useQuery<SplitGroup[]>({
    queryKey: ['split-groups'],
    queryFn: async () => {
      const { data } = await splitService.getGroups()
      return data.data
    },
  })
}

export function useSplitGroup(id: string) {
  return useQuery<SplitGroup>({
    queryKey: ['split-group', id],
    queryFn: async () => {
      const { data } = await splitService.getGroup(id)
      return data.data
    },
    enabled: !!id,
  })
}

export function useCreateSplitGroup(onSuccess?: (group: SplitGroup) => void) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: CreateSplitPayload) => splitService.createGroup(payload),
    onSuccess: ({ data }) => {
      qc.invalidateQueries({ queryKey: ['split-groups'] })
      toast.success('Split group created!')
      onSuccess?.(data.data)
    },
    onError: () => toast.error('Failed to create group.'),
  })
}

export function useSettleShare() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ groupId, memberId }: { groupId: string; memberId: string }) =>
      splitService.settleShare(groupId, memberId),
    onSuccess: (_data, { groupId }) => {
      qc.invalidateQueries({ queryKey: ['split-group', groupId] })
      qc.invalidateQueries({ queryKey: ['split-groups'] })
      toast.success('Settlement recorded!')
    },
    onError: () => toast.error('Settlement failed.'),
  })
}

export function useDeleteSplitGroup() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => splitService.deleteGroup(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['split-groups'] })
      toast.success('Group deleted.')
    },
    onError: () => toast.error('Failed to delete group.'),
  })
}
