import { createRouter, createWebHashHistory } from "vue-router";
import Dashboard from "../components/Dashboard.vue";
import PlantillaBase from "../components/PlantillaBase.vue";
import EjemploUno from "../components/EjemploUno.vue";
import EjemploDos from "../components/EjemploDos.vue";
import EjemploTres from "../components/EjemploTres.vue";
import EjemploCuatro from "../components/EjemploCuatro.vue";
import EjemploCinco from "../components/EjemploCinco.vue";
import EjemploSeis from "../components/EjemploSeis.vue";
import EjemploSiete from "../components/EjemploSiete.vue";
import EjemploOcho from "../components/EjemploOcho.vue";
import EjemploNueve from "../components/EjemploNueve.vue";
import EjemploDiez from "../components/EjemploDiez.vue";
import EjemploOnce from "../components/EjemploOnce.vue";


export const links = [
     {name: "Plantilla Base", to: "/plantilla", component: PlantillaBase },
     {name: "Ejemplo 1", to: "/ejemplo1", component: EjemploUno },
     {name: "Ejemplo 2", to: "/ejemplo2", component: EjemploDos},
     {name: "Ejemplo 3", to: "/ejemplo3", component: EjemploTres},
    {name: "Ejemplo 4", to: "/ejemplo4", component: EjemploCuatro},
    {name: "Ejemplo 5", to: "/ejemplo5", component: EjemploCinco},
    {name: "Ejemplo 6", to: "/ejemplo6", component: EjemploSeis},
    {name: "Ejemplo 7", to: "/ejemplo7", component: EjemploSiete},
    {name: "Ejemplo 8", to: "/ejemplo8", component: EjemploOcho},
    {name: "Ejemplo 9", to: "/ejemplo9", component: EjemploNueve},
    {name: "Ejemplo 10", to: "/ejemplo10", component: EjemploDiez},
    {name: "Ejemplo 11", to: "/ejemplo11", component: EjemploOnce},
];

export const router = createRouter({
    
    
    
    history: createWebHashHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: "/",         
            name: "home",
            component: Dashboard,
            children: links.map(route => ({
                path: route.to,
                name: route.name,
                component: route.component
            }))
        }
    ]
})