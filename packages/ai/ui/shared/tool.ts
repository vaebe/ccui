import type { ExtractPropTypes } from 'vue'
export const invocationProps = {
  callId: { type: [String, Number], required: true as const },
  operation: { type: String, required: true as const },
  target: { type: String, required: true as const },
}
export type ToolInvocation = ExtractPropTypes<typeof invocationProps>
export function invocation({ callId, operation, target }: ToolInvocation): ToolInvocation {
  return { callId, operation, target }
}
