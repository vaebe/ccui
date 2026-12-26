export function fileTransfers(add: (files: File[]) => void) {
  function receive(event: DragEvent | ClipboardEvent, files?: FileList) {
    if (event.defaultPrevented || !files?.length) return
    event.preventDefault()
    add(Array.from(files))
  }
  return {
    onDragover(event: DragEvent) {
      if (event.dataTransfer?.types.includes('Files')) event.preventDefault()
    },
    onDrop(event: DragEvent) {
      receive(event, event.dataTransfer?.files)
    },
    onPaste(event: ClipboardEvent) {
      receive(event, event.clipboardData?.files)
    },
  }
}
