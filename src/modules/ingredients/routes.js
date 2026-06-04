import {Router} from 'express'; 
import {getIngredients, getIngredientById, createIngredient, updateIngredient, updateIngredientPatch, deleteIngredient} from './controller.js';

const router = Router();

router.get('/ingredients', getIngredients);
router.get('/ingredients/:id', getIngredientById);
router.post('/ingredients', createIngredient);
router.put('/ingredients/:id', updateIngredient);
router.patch('/ingredients/:id', updateIngredientPatch);
router.delete('/ingredients/:id', deleteIngredient);

export default router;
