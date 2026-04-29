import {createRouter , createWebHistory} from "vue-router"

import Home from "../views/Home.vue";
import Home3 from "../views/Home3.vue";
import Home4 from "../views/Home4.vue";
import Home3 from "../views/Home3.vue";
import Home4 from "../views/Home4.vue";

const routes = [{

    path : '/' ,
    component : Home
} ,
{

    path : '/Home2' ,
    component : Home2
} ,
{

    path : '/Home3' ,
    component : Home3
} ,
{

    path : '/Home4' ,
    component : Home4
} ,

]

const router = createRouter({
    history : createWebHistory(),
    routes
});

const app = createApp({});
app.use(router);
app.mount('#app');

