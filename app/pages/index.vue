<script setup lang="ts">
const { data: articles } = await useAsyncData('index', () => {
  return getPublicArticles({
    headers: {
      'x-api-key': useRuntimeConfig().public.minimaPublicApiKey
    },
    path: {
      siteId: 'site_01k8rp413ae4dsaepb5n7am7gv'
    }
  })
}, {
  transform: data => data.data
})
if (!articles.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Articles not found',
    fatal: true
  })
}

const site = useAppConfig().global.site

useSeoMeta({
  title: site.name,
  ogTitle: site.name,
  description: site.description,
  ogDescription: site.description
})
</script>

<template>
  <UPage v-if="articles">
    <LandingHero
      :title="site.name"
      :description="site.description"
    />
    <UPageSection
      title="Latest Articles"
      :ui="{
        container: 'px-0 !pt-0 sm:gap-6 lg:gap-8',
        title: 'text-left text-xl sm:text-xl lg:text-2xl font-medium',
        description: 'text-left mt-2 text-sm sm:text-md lg:text-sm text-muted'
      }"
    >
      <UBlogPosts
        orientation="vertical"
        class="gap-4 lg:gap-y-4"
      >
        <UBlogPost
          v-for="(post, index) in articles"
          :key="index"
          orientation="horizontal"
          variant="naked"
          :title="post.headline"
          :image="post.heroImage ? `https://r2.minima.ltd/${post.heroImage?.path}` : undefined"
          :to="post.permalink.path"
          :ui="{
            root: 'group relative lg:items-start lg:flex ring-0 hover:ring-0',
            body: '!px-0'
          }"
        >
          <template #footer>
            <UButton
              size="xs"
              variant="link"
              class="px-0 gap-0"
              label="Read Article"
            >
              <template #trailing>
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-4 text-primary transition-all opacity-0 group-hover:translate-x-1 group-hover:opacity-100"
                />
              </template>
            </UButton>
          </template>
        </UBlogPost>
      </UBlogPosts>
    </UPageSection>
  </UPage>
</template>
