<script setup>
import DefaultTheme from 'vitepress/theme'
import { useData } from 'vitepress'
import { onMounted, onUnmounted } from 'vue'
import logo from '../../../logo.png'
import SiteComments from './SiteComments.vue'

const { page } = useData()
let dockedSidebar

function closeDrawerOnDock(event) {
  if (event.matches) document.querySelector('.Layout > .VPBackdrop')?.click()
}

onMounted(() => {
  dockedSidebar = window.matchMedia('(min-width: 900px)')
  dockedSidebar.addEventListener('change', closeDrawerOnDock)
})
onUnmounted(() => dockedSidebar?.removeEventListener('change', closeDrawerOnDock))
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-before>
      <img class="site-logo" :src="logo" alt="js tricks" width="365" height="100" />
    </template>
    <template #sidebar-nav-after>
      <section v-if="page.relativePath !== 'index.md' && page.headers.length" class="sidebar-outline">
        <h2>本页目录</h2>
        <ul>
          <li v-for="heading in page.headers" :key="heading.link">
            <a :href="heading.link">{{ heading.title }}</a>
          </li>
        </ul>
      </section>
    </template>
    <template #doc-after><SiteComments /></template>
  </DefaultTheme.Layout>
</template>

<style scoped>
.site-logo {
  width: 128px;
  height: auto;
}

.sidebar-outline {
  display: none;
}

@media (max-width: 480px) {
  .site-logo {
    width: 104px;
  }
}

@media (900px <= width < 1280px) {
  .sidebar-outline {
    display: block;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--vp-c-divider);
    font-size: 14px;
  }

  .sidebar-outline h2 {
    font-weight: 600;
  }

  .sidebar-outline a {
    display: block;
    padding: 4px 0;
    color: var(--vp-c-text-2);
  }

  .sidebar-outline a:hover {
    color: var(--vp-c-brand-1);
  }
}
</style>
