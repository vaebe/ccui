// 文件名即独立语义。选中态共用基本名称，另加 -filled。
export const plan = {
  actions: [
    // 操作
    'add remove close check copy cut paste delete edit search',
    'retry refresh undo redo save share link unlink external-link print',
    'star thumbs-up thumbs-down bookmark pin unpin eye eye-off lock unlock',
    'filter sort-ascending sort-descending more-horizontal more-vertical drag move zoom-in zoom-out qr-code',
    // 导航
    'arrow-up arrow-down arrow-left arrow-right chevron-up chevron-down chevron-left chevron-right first-page last-page',
    'home menu sitemap grid list dashboard compass map location history',
    'expand collapse fullscreen exit-fullscreen panel-left panel-right tabs log-in log-out return',
  ],
  assistant: [
    // 对话与智能体
    'chat chat-add chat-delete chat-search reply forward quote mention branch merge',
    'stop sparkles bot brain memory lightbulb prompt context translate globe',
    'tool terminal code database workflow plugin api model layers knowledge',
    'queue execution task-done task-failed task-cancelled task-paused timer approve reject shield',
    // 文件
    'paperclip file file-text file-code file-image file-audio file-video file-pdf file-archive file-table',
    'file-add file-delete file-search file-check folder folder-open folder-add folder-move archive inbox',
    'upload download cloud cloud-upload cloud-download hard-drive package book clipboard document-scan',
  ],
  system: [
    // 编辑与媒体
    'bold italic underline strikethrough highlight heading paragraph align-left align-center align-right',
    'bullet-list ordered-list indent outdent table divider eraser palette emoji math',
    'mic mic-off play pause skip-back skip-forward volume mute headphones waveform',
    'image camera video video-off crop rotate-left rotate-right screen-share music subtitles',
    // 设置与反馈
    'settings sliders sun moon monitor user users bell bell-off calendar',
    'clock loading info-circle alert-circle check-circle close-circle help-circle warning heart flag',
  ],
}
for (const batch of Object.keys(plan)) plan[batch] = plan[batch].flatMap((row) => row.split(' '))
