import {Router} from 'express'; 
import {
    getPizzaIngredients,
    getPizzaIngredientByIds,
    getPizzaIngredientsByPizza,
    createPizzaIngredient,
    updatePizzaIngredient,
    updatePizzaIngredientPatch,
    deletePizzaIngredient
} from './controller.js';

const router = Router();

router.get('/pizza-ingredients', getPizzaIngredients);
router.get('/pizza-ingredients/:piz_id/:ing_id', getPizzaIngredientByIds);
router.get('/pizza-ingredients/pizza/:piz_id', getPizzaIngredientsByPizza);
router.post('/pizza-ingredients', createPizzaIngredient);
router.put('/pizza-ingredients/:piz_id/:ing_id', updatePizzaIngredient);
router.patch('/pizza-ingredients/:piz_id/:ing_id', updatePizzaIngredientPatch);
router.delete('/pizza-ingredients/:piz_id/:ing_id', deletePizzaIngredient);

export default router;
