<script setup lang="ts">
const { footer } = useAppConfig()
</script>

<template>
  <UFooter
    class="z-10 bg-default"
    :ui="{ left: 'text-muted text-xs' }"
  >
    <template #left>
      {{ footer.credits }}
    </template>

    <NuxtLink
      to="https://minima.ltd"
      target="_blank"
    >
      <div class="inline-flex items-center gap-1.5 bg-muted/80 backdrop-blur-sm rounded-full py-1 px-2 border border-muted/50 shadow-lg shadow-neutral-950/5">
        <svg
          class="size-4"
          version="1.1"
          viewBox="2.01455 9.7137 105.971 90.5726"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
        >
          <g id="Layer">
            <path
              d="M76.0115 78.149L44.7282 12.7137L5.01455 97.2863L104.985 97.2863L65.7402 12.7137L55.0853 34.392L25.3398 97.2863L47.2304 97.2863L65.8955 57.0423L76.0115 78.149ZM96.3361 77.9977M56.0821 78.3477L96.2512 78.0219"
              fill="none"
              opacity="1"
              stroke="currentColor"
              stroke-linecap="butt"
              stroke-linejoin="round"
              stroke-width="6"
              vectornator:layerName="Curve 1"
            />
          </g>
        </svg>
        <span class="text-xs font-medium">Made with Minima</span>
      </div>
    </NuxtLink>

    <template #right>
      <template v-if="footer?.links">
        <UButton
          v-for="(link, index) of footer?.links"
          :key="index"
          v-bind="{ size: 'xs', color: 'neutral', variant: 'ghost', ...link }"
        />
      </template>
    </template>
  </UFooter>
</template>
