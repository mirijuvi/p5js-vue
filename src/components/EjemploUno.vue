<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


const { continens } = useP5((p: p5) => {

    let positionx: number 
    let incrementum: number

    p.setup = () => {
        positionx = 400
        incrementum = 6
        p.createCanvas(800, 600);
    }
    p.draw = () => {
        p.background(255);
        p.fill(200, 0, 0);
        p.noStroke();
        p.circle(positionx, 300, 150);

        positionx += incrementum;

        if (positionx > 925) positionx = -75
        }   

    p.mousePressed = () => {
        incrementum = incrementum === 0 ? 6 : 0;}
    });

    onMounted(() => {
       console.log(continens.value?.clientWidth);

       if (continens.value) {
        continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)';
       }
    });
</script>

<template>

<div class="flex justify-center mt-6">
<div ref="continens" class="w-fit">
    
    </div>
</div>
    
</template>



<style scoped>

</style>