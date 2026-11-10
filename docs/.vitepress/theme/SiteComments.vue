<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useData } from 'vitepress'

const issues = {
  'index.md': 4,
  'dom/index.md': 8,
  'bom/index.md': 9,
  'date/index.md': 10,
  'number/index.md': 11,
  'cookie/index.md': 12,
  'array/index.md': 13,
}
const { page } = useData()
const issue = computed(() => issues[page.value.relativePath])
const section = ref(null)
const visible = ref(false)
const comments = ref([])
let observer

onMounted(() => {
  if (!section.value) return
  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      visible.value = true
      observer.disconnect()
    }
  }, { rootMargin: '200px' })
  observer.observe(section.value)
})
onBeforeUnmount(() => observer?.disconnect())

watch([issue, visible], async ([number, show], _, onCleanup) => {
  comments.value = []
  if (!number || !show) return

  const controller = new AbortController()
  onCleanup(() => controller.abort())
  try {
    const response = await fetch(`https://api.github.com/repos/QiShaoXuan/js_tricks/issues/${number}/comments`, {
      signal: controller.signal,
    })
    if (!response.ok) return
    const entries = await response.json()
    if (!controller.signal.aborted) comments.value = entries
  } catch {
    // The issue link is available when anonymous API requests are rate limited.
  }
})
</script>

<template>
  <section v-if="issue" ref="section" class="site-comments">
    <ul v-if="comments.length">
      <li v-for="comment in comments" :key="comment.id">
        <strong>{{ comment.user?.login }}</strong>
        <p>{{ comment.body }}</p>
      </li>
    </ul>
    <a :href="`https://github.com/QiShaoXuan/js_tricks/issues/${issue}`" target="_blank" rel="noopener noreferrer">
      前往 GitHub 查看或发表评论
    </a>
  </section>
</template>

<style scoped>
.site-comments {
  margin: 32px auto 0;
  max-width: 688px;
  padding: 16px 24px;
  border-top: 1px solid var(--vp-c-divider);
}

.site-comments a {
  color: var(--vp-c-brand-1);
}

.site-comments a:hover {
  text-decoration: underline;
}

.site-comments li {
  margin-bottom: 12px;
  padding: 12px;
  background: var(--vp-c-bg-soft);
  border-radius: 8px;
}

.site-comments p {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
</style>
