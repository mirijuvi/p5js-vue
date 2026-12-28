
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

  const verba = ['Esto', 'es', 'una', 'animación', 'con', 'p5', '   ', 'Hasta pronto']

  let index = 0       
  let sentido = 1     
  let positioX = 0
  let angulus = 0    

  p.setup = () => {
    p.createCanvas(800, 600)
    p.textSize(100) 
    p.textAlign(p.LEFT, p.BASELINE)
    p.noStroke()
  }

  p.draw = () => {
    p.background(128)
    p.fill(255)

    let latitudo = p.textWidth(verba[index]!)

    
    if (index === verba.length - 1) {
      p.push()
      p.translate(p.width / 2, p.height / 2)
      p.rotate(p.radians(angulus))
      p.text(verba[index]!, -latitudo / 2, 35)
      p.pop()
      angulus += 2
      return
    }

    p.text(verba[index]!, positioX, p.height / 2)

    
    positioX += p.map(p.width - latitudo, 0, p.width, 2, 14) * sentido

   
    if (positioX + latitudo > p.width) {
      sentido = -1
      index++
      positioX = p.width - p.textWidth(verba[index]!)
    }

   
    if (positioX < 0) {
      sentido = 1
      index++
      positioX = 0
    }
  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    
    if (index === verba.length - 1) {
      index = 0
      sentido = 1
      positioX = 0
      angulus = 0
      return
    }

    index++
    sentido *= -1

   
    if (positioX + p.textWidth(verba[index]!) > p.width) {
      positioX = p.width - p.textWidth(verba[index]!)
    }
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