//Package 
import express from 'express';
import routesPizzas from './modules/pizzas/routes.js';

const app = express();
const PORT = 4000;

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//Routes 
app.use(routesPizzas);

//Service Execution
app.listen(PORT, () =>{
    console.log(
        `Servidor corriendo en el puerto http://localhost:${PORT}`
    )});