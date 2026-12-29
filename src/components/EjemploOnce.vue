<script setup lang="ts">

import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';
// Ejemplo 11: fuegos artificiales interactivos
// Las explosiones salen automáticamente, pero puedes hacer click donde quieras que aparezca una :D
// También puedes mover el ratón en la dirección en la que quieras que giren :p


const { continens } = useP5((p: p5) => {

  let positioX = 400
  let positioY = 300
  let radius = 0      
  let angulus = 0     

  let r = 255
  let g = 200
  let b = 60

  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(0)
    p.noStroke()
  }

  p.draw = () => {
    
    p.fill(0, 40)
    p.rect(0, 0, p.width, p.height)

    angulus += p.map(p.mouseX, 0, p.width, -4, 4)
    radius += 3

    if (radius > 220) {
      radius = 0
      positioX = p.random(150, 650)
      positioY = p.random(150, 450)
      r = p.random(120, 255)
      g = p.random(120, 255)
      b = p.random(120, 255)
    }

    const dim = p.map(radius, 0, 220, 22, 4) 

    p.fill(r, g, b)
    p.push()
    p.translate(positioX, positioY)
    p.rotate(p.radians(angulus))
    p.circle(radius, 0, dim)
    p.circle(-radius, 0, dim)
    p.circle(0, radius, dim)
    p.circle(0, -radius, dim)
    p.rotate(p.radians(45))
    p.circle(radius, 0, dim)
    p.circle(-radius, 0, dim)
    p.circle(0, radius, dim)
    p.circle(0, -radius, dim)
    p.pop()
  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    radius = 0
    positioX = p.mouseX
    positioY = p.mouseY
    r = p.random(120, 255)
    g = p.random(120, 255)
    b = p.random(120, 255)
  }

});

onMounted(() => {
  if (continens.value) {
    continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
  }
})

</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continens"></div>
  </div>

</template>


<style scoped>

</style>