<script setup lang="ts">
import { CcCodeBlock } from '@vaebe/ccui-ai'
const content = '  const x = "<b>"\n\t// ' + 'x'.repeat(150) + '\n'
</script>
<template><CcCodeBlock language="js" :content="content" style="max-width: 250px" /></template>
