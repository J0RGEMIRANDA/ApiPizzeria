//Package 
import express from 'express';
import routesPizzas from './modules/pizzas/routes.js';
import routesIngredients from './modules/ingredients/routes.js';
import routesPizzaIngredients from './modules/pizza_ingredients/routes.js';

const app = express();
const PORT = 4000;

//Middlewares
app.use(express.json());
app.use(express.urlencoded({extended: true}));

//Routes 
app.use(routesPizzas);
app.use(routesIngredients);
app.use(routesPizzaIngredients);

//Service Execution
app.listen(PORT, () =>{
    console.log(
        `Servidor corriendo en el puerto http://localhost:${PORT}`
    )});