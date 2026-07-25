import { apiClient } from './apiClient'
import type { ApiResponse, SplitGroup, CreateSplitPayload } from '@/types'

export const splitService = {
  getGroups: () =>
    apiClient.get<ApiResponse<SplitGroup[]>>('/split/groups'),

  getGroup: (id: string) =>
    apiClient.get<ApiResponse<SplitGroup>>(`/split/groups/${id}`),

  createGroup: (payload: CreateSplitPayload) =>
    apiClient.post<ApiResponse<SplitGroup>>('/split/groups', payload),

  settleShare: (groupId: string, memberId: string) =>
    apiClient.post<ApiResponse<void>>(`/split/groups/${groupId}/settle/${memberId}`),

  deleteGroup: (id: string) =>
    apiClient.delete<ApiResponse<void>>(`/split/groups/${id}`),
}
