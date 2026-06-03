import {Router} from 'express'; 
import {getPizzas, getPizzasbyId, createPizza, updatePizza} from './controller.js';

const router = Router();

router.get('/', (req, res) => {
    res.send('Bienvenido a la API de pizzeria 🍕');
});

router.get('/pizzas', getPizzas);
router.get('/pizzas/:id', getPizzasbyId);
router.post('/pizzas', createPizza);
router.put('/pizzas/:id', updatePizza);
export default router;