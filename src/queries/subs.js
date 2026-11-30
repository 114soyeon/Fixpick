import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCategories, addSubs, updateSubs, deleteSubs, getMySubs, updateAllReminds } from "@/api/subs";
import { useAuthStore } from "@/store/authStore";

// 카테고리 목록
export const useCategories = () => {
    return useQuery({ queryKey: ["category"], queryFn: getCategories })
}

const subs = "subscriptions";
// 고정 지출 항목 추가
export const useAddSub = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input) => addSubs(input),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [subs] })
    })
}

// 고정 지출 항목 수정
export const useUpdateSub = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({id, data}) => updateSubs(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [subs] })
  });
};

// 고정 지출 항목 삭제
export const useDeleteSub = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => deleteSubs(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [subs] })
  });
};

// 내 고정지출 목록 리스트
export const useMySub = () => {
  const userId = useAuthStore((state) => state.user?.id);
  // 로그인하지 않은 동안에는 아예 조회하지 않아요 (로그아웃 직후 잔상 방지)
  return useQuery({ queryKey: [subs, userId], queryFn: () => getMySubs(), enabled: !!userId });
};

// 결제일 알림 전체 켜기/끄기
export const useUpdateAllReminds = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (remind) => updateAllReminds(remind),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [subs] }),
  });
};