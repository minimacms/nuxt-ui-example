<script setup lang="ts">
import type {
  PublicImage,
  TiptapNode,
  TiptapSchema
} from '~~/sdk/types.gen'
import type { VNode } from 'vue'
import { h } from 'vue'
import {
  ProseH1,
  ProseH2,
  ProseH3,
  ProseP,
  ProseUl,
  ProseOl,
  ProseLi,
  ProseBlockquote,
  ProseImg
} from '#components'

const props = defineProps<{
  document: TiptapSchema
  images?: PublicImage[]
}>()

function renderNode(node: TiptapNode): VNode | string {
  if (node.type === 'text') {
    let content: string | VNode = node.text || ''

    // Apply marks (bold, italic, etc) to text nodes
    if (node.marks?.length) {
      for (const mark of node.marks) {
        const tag = markTypeToTag(mark)
        content = h(tag, mark.type === 'link' ? { ...mark.attrs } : {}, [content])
      }
    }

    return content
  }

  const component = nodeTypeToProseComponent(node)
  if (component) {
    if (node.type === 'imageNode') {
      const image = props.images?.find(image => image.id === node.attrs?.['data-id'])
      if (image) {
        return h('img', {
          alt: image.attributes?.caption ?? '',
          height: image.height,
          src: `https://r2.minima.ltd/${image.path}`,
          width: image.width
        })
      }
    }
    return h(component, { ...node.attrs }, {
      default: () => 'content' in node ? node.content?.map(child => renderNode(child)) : []
    })
  }

  const attrs = node.attrs || {}
  const children = ('content' in node ? node.content?.map(child => renderNode(child)) : []) || []

  return h('div', { ...attrs }, children)
}

function headingLevelToComponent(level: number): Component {
  switch (level) {
    case 1:
      return ProseH1
    case 2:
      return ProseH2
    case 3:
      return ProseH3
    default:
      return ProseH3
  }
}

function nodeTypeToProseComponent(node: TiptapNode): Component | null {
  switch (node.type) {
    case 'doc':
      return null
    case 'paragraph':
      return ProseP
    case 'heading':
      return headingLevelToComponent(node.attrs?.level || 1)
    case 'bulletList':
      return ProseUl
    case 'orderedList':
      return ProseOl
    case 'listItem':
      return ProseLi
    case 'blockquote':
      return ProseBlockquote
    case 'imageNode':
      return ProseImg
    case 'text':
      return ProseP
    default:
      console.warn(`Unknown node type: ${node.type}`)
      return ProseP
  }
}

function markTypeToTag(mark: { type: string }): string {
  switch (mark.type) {
    case 'bold':
      return 'strong'
    case 'italic':
      return 'em'
    case 'strike':
      return 's'
    case 'code':
      return 'code'
    case 'link':
      return 'a'
    default:
      console.warn(`Unknown mark type: ${mark.type}`)
      return 'span'
  }
}
</script>

<template>
  <component
    :is="renderNode(document)"
    class="article"
  />
</template>
