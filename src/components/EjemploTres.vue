

<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted, ref } from 'vue';

const colorElectus = ref('#000000');
const stili = ref(6);
const purgare = ref(false);

const { continens } = useP5((p: p5) => {

  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(255)
  }

  p.draw = () => {
    if (purgare.value === true) {
      p.background(255)
      purgare.value = false
    }

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

  }

  p.mouseDragged = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    p.stroke(colorElectus.value)
    p.strokeWeight(stili.value)
    p.line(p.pmouseX, p.pmouseY, p.mouseX, p.mouseY)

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

  <div class="flex justify-center mt-8 items-center gap-6">
    <div class="flex, items-center gap-2">
        <label class=" text-sm font-medium text-gray-700">Color:</label>
        <input 
        v-model="colorElectus"
        type="color" 
        class="w-10 h-10 cursor-pointer rounded border"/>
  </div>

  <div class="felx items-center gap-2">
  <label class=" text-sm font-medium text-gray-700">Grosor:</label>
        <input 
        v-model.number="stili"
        type="number"
         value="6" min="1" max="50" 
         class="w-20 cursor-pointer rounded border px-2 py-1 text-center"/>
  </div>
  
 <button 
 class="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded transition-colors cursor-pointer"
  @click="purgare = true">
   
    Limpiar
  </button>

  </div>

 

</template>


<style scoped>

</style>