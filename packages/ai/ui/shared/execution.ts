import { useAiText } from './ui'
export type ExecutionStatus = 'running' | 'success' | 'failed' | 'stopped' | 'rejected'
export function useExecutionText() {
  return useAiText({
    'zh-CN': { running: '执行中', success: '已完成', failed: '失败', stopped: '已停止', rejected: '已拒绝' },
    'en-US': { running: 'Running', success: 'Completed', failed: 'Failed', stopped: 'Stopped', rejected: 'Rejected' },
    'ja-JP': { running: '実行中', success: '完了', failed: '失敗', stopped: '停止済み', rejected: '拒否済み' },
    'ko-KR': { running: '실행 중', success: '완료', failed: '실패', stopped: '중지됨', rejected: '거부됨' },
  })
}
