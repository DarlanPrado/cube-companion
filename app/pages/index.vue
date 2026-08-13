<template>
  <div>
    <UPageHero
      title="Cube Companion"
      description="App desktop com Nuxt UI e TresJS. Este smoke test confirma que a UI e o canvas 3D estão funcionando."
      :links="[{
        label: 'Documentação Nuxt UI',
        to: 'https://ui.nuxt.com',
        target: '_blank',
        trailingIcon: 'i-lucide-arrow-right',
        size: 'xl'
      }, {
        label: 'TresJS',
        to: 'https://tresjs.org',
        target: '_blank',
        icon: 'i-lucide-box',
        size: 'xl',
        color: 'neutral',
        variant: 'subtle'
      }]"
    />

    <UPageSection
      title="Cena 3D"
      description="Cubo rotacionando via TresCanvas — prova de que @tresjs/nuxt e Three.js estão ativos."
    >
      <UCard class="overflow-hidden">
        <div class="h-80 w-full rounded-lg bg-elevated">
          <ClientOnly>
            <TresCanvas clear-color="#0f172a">
              <TresPerspectiveCamera :position="[3, 2, 4]" :look-at="[0, 0, 0]" />
              <TresAmbientLight :intensity="0.6" />
              <TresDirectionalLight :position="[5, 5, 5]" :intensity="1.2" />
              <RotatingCube />
            </TresCanvas>
            <template #fallback>
              <div class="flex h-full items-center justify-center text-muted">
                Carregando cena 3D...
              </div>
            </template>
          </ClientOnly>
        </div>
      </UCard>

      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <UButton
          icon="i-lucide-box"
          label="Nuxt UI + TresJS"
          color="primary"
        />
        <UButton
          icon="i-lucide-check-circle"
          label="Smoke test OK"
          color="success"
          variant="soft"
        />
      </div>
    </UPageSection>
  </div>
</template>
