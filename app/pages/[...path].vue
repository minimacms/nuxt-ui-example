<script setup lang="ts">
import { resolvePublicPermalink } from '~~/sdk/sdk.gen'
import type { ArticleResponse, CategoryWithArticlesResponse, PageResponse, PermalinkResolveResponse } from '~~/sdk/types.gen'

const { path } = useRoute()

const { data, error } = await useAsyncData(`permalink:${path}`, () => resolvePublicPermalink({
  baseUrl: 'https://minima.ltd/api/v1',
  path: {
    siteId: 'site_01k8rp413ae4dsaepb5n7am7gv'
  },
  query: {
    path
  },
  headers: {
    'x-api-key': useRuntimeConfig().public.minimaPublicApiKey
  }
}), {
  transform: data => data.data
})

if (error.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Not Found'
  })
}

function resourceIsArticle(resource: PermalinkResolveResponse | undefined): resource is ArticleResponse {
  return resource?.meta.resourceType === 'article'
}

function resourceIsPage(resource: PermalinkResolveResponse | undefined): resource is PageResponse {
  return resource?.meta.resourceType === 'page'
}

function resourceIsCategory(resource: PermalinkResolveResponse | undefined): resource is CategoryWithArticlesResponse {
  return resource?.meta.resourceType === 'category'
}

function pageTitle(resource: PermalinkResolveResponse | undefined): string | undefined {
  if (resourceIsArticle(resource)) {
    return resource.article.headline
  }
  if (resourceIsCategory(resource)) {
    return resource.category.name
  }
  if (resourceIsPage(resource)) {
    return resource.page.headline
  }
  return undefined
}

// Use a getter to ensure client-side title updates
useSeoMeta({
  title: () => pageTitle(data.value)
})

const site = useAppConfig().global.site

useHead({
  script: [
    () => resourceIsArticle(data.value)
      ? {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(articleStructuredData(data.value.article, site.url))
        }
      : undefined,
    () => resourceIsPage(data.value)
      ? {
          type: 'application/ld+json',
          innerHTML: JSON.stringify(pageStructuredData(data.value.page))
        }
      : undefined
  ]
})
</script>

<template>
  <div v-if="resourceIsArticle(data)">
    <UMain class="mt-20 px-2">
      <UContainer class="relative min-h-screen">
        <UPage v-if="data.article">
          <div class="flex flex-col gap-3 mt-8">
            <div class="flex text-xs text-muted items-center justify-center gap-2">
              <NuxtTime
                :datetime="new Date(data.article.publishedAt * 1000)"
                year="numeric"
                month="long"
                day="numeric"
              />
            </div>
            <NuxtImg
              :src="`https://r2.minima.ltd/${data.article.heroImage?.path}`"
              :alt="data.article.headline"
              class="rounded-lg w-full h-[300px] object-cover object-center"
            />
            <h1 class="text-4xl text-center font-medium max-w-3xl mx-auto mt-4">
              {{ data.article.headline }}
            </h1>
            <div class="flex items-center justify-center gap-2 mt-2">
              <UUser
                orientation="vertical"
                color="neutral"
                variant="outline"
                class="justify-center items-center text-center"
                :name="data.article.author.name"
                :avatar="{ src: `https://r2.minima.ltd/${data.article.author.avatar?.path}` }"
              />
            </div>
          </div>
          <UPageBody class="max-w-3xl mx-auto">
            <BodyRenderer
              v-if="data.article.body"
              :document="data.article.body"
              :images="data.article.images"
            />
          </UPageBody>
        </UPage>
      </UContainer>
    </UMain>
  </div>
  <div v-else-if="resourceIsPage(data)">
    <UMain class="mt-20 px-2">
      <UContainer class="relative min-h-screen">
        <UPage v-if="data.page">
          <div class="flex flex-col gap-3 mt-8">
            <h1 class="text-4xl text-center font-medium max-w-3xl mx-auto mt-4">
              {{ data.page.headline }}
            </h1>
          </div>
          <UPageBody class="max-w-3xl mx-auto">
            <BodyRenderer
              v-if="data.page.body"
              :document="data.page.body"
            />
          </UPageBody>
        </UPage>
      </UContainer>
    </UMain>
  </div>
  <div v-else-if="resourceIsCategory(data)">
    <UPage v-if="data.category">
      <UPageHero
        :title="data.category.name"
        :ui="{
          title: '!mx-0 text-left',
          description: '!mx-0 text-left',
          links: 'justify-start'
        }"
      />
      <UPageSection
        :ui="{
          container: '!pt-0'
        }"
      >
        <UBlogPosts orientation="vertical">
          <Motion
            v-for="(article, index) in data.articles"
            :key="index"
            :initial="{ opacity: 0, transform: 'translateY(10px)' }"
            :while-in-view="{ opacity: 1, transform: 'translateY(0)' }"
            :transition="{ delay: 0.2 * index }"
            :in-view-options="{ once: true }"
          >
            <UBlogPost
              variant="naked"
              orientation="horizontal"
              :to="article.permalink.path"
              :title="article.headline"
              :date="new Date(article.publishedAt * 1000)"
              :image="`https://r2.minima.ltd/${article.heroImage?.path}`"
              :ui="{
                root: 'md:grid md:grid-cols-2 group overflow-visible transition-all duration-300',
                image:
                  'group-hover/blog-post:scale-105 rounded-lg shadow-lg border-4 border-muted ring-2 ring-default',
                header:
                  index % 2 === 0
                    ? 'sm:-rotate-1 overflow-visible'
                    : 'sm:rotate-1 overflow-visible'
              }"
            />
          </Motion>
        </UBlogPosts>
      </UPageSection>
    </UPage>
  </div>
</template>
