<script setup lang="ts">
const meshRef = ref()

const { onBeforeRender } = useLoop()

onBeforeRender(({ elapsed }) => {
  if (!meshRef.value) return
  meshRef.value.rotation.x = elapsed * 0.4
  meshRef.value.rotation.y = elapsed * 0.6
})
</script>

<template>
  <TresMesh ref="meshRef">
    <TresBoxGeometry :args="[1.2, 1.2, 1.2]" />
    <TresMeshStandardMaterial color="#00dc82" />
  </TresMesh>
</template>
