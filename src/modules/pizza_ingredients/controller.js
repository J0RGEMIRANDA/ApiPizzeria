import db from '../../config/database.js';

const getPizzaIngredients = async (req, res) => { 
    try {
        const response = await db.any('SELECT * FROM pizza_ingredients');
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener las relaciones de pizza e ingredientes', 
            error: error.message
        });
    }
};

const getPizzaIngredientByIds = async (req, res) => { 
    const { piz_id, ing_id } = req.params;

    try {
        const response = await db.any(
            'SELECT * FROM pizza_ingredients WHERE piz_id = $1 AND ing_id = $2;'
            ,[piz_id, ing_id]
        );
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener la relación de pizza e ingrediente por Id', 
            error: error.message
        });
    }
};

const getPizzaIngredientsByPizza = async (req, res) => { 
    const { piz_id } = req.params;

    try {
        const response = await db.any(
            'SELECT pi.*, i.ing_name, i.ing_calories, i.ing_status FROM pizza_ingredients pi JOIN ingredients i ON pi.ing_id = i.ing_id WHERE pi.piz_id = $1;'
            ,[piz_id]
        );
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener los ingredientes de la pizza', 
            error: error.message
        });
    }
};

const createPizzaIngredient = async (req, res) => { 
    const {piz_id, ing_id, pi_portion} = req.body; 
    
    try {
        const response = await db.any(
            'INSERT INTO public.pizza_ingredients(piz_id, ing_id, pi_portion) VALUES ($1, $2, $3) RETURNING *;', 
            [piz_id, ing_id, pi_portion]
        );
        
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear la relación de pizza e ingrediente', 
            error: error.message
        });
    }
};

const updatePizzaIngredient = async (req, res) => { 
    const { piz_id, ing_id } = req.params;
    const { pi_portion } = req.body;
    try {
        const response = await db.any(
            'UPDATE pizza_ingredients SET pi_portion = $1 WHERE piz_id = $2 AND ing_id = $3 RETURNING *;',
            [pi_portion, piz_id, ing_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar la relación de pizza e ingrediente',
            error: error.message
        });
    }
};

const updatePizzaIngredientPatch = async (req, res) => { 
    const { piz_id, ing_id } = req.params;
    const { pi_portion } = req.body;
    try {
        const response = await db.any(
            'UPDATE pizza_ingredients SET pi_portion = COALESCE($1, pi_portion) WHERE piz_id = $2 AND ing_id = $3 RETURNING *;',
            [pi_portion, piz_id, ing_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar la relación de pizza e ingrediente',
            error: error.message
        });
    }
};

const deletePizzaIngredient = async (req, res) => { 
    const { piz_id, ing_id } = req.params;
    try { 
        const response = await db.any(
            'DELETE FROM pizza_ingredients WHERE piz_id = $1 AND ing_id = $2 RETURNING *;',
            [piz_id, ing_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al eliminar la relación de pizza e ingrediente',
            error: error.message
        });
    }
};

export {
    getPizzaIngredients,
    getPizzaIngredientByIds,
    getPizzaIngredientsByPizza,
    createPizzaIngredient,
    updatePizzaIngredient,
    updatePizzaIngredientPatch,
    deletePizzaIngredient
};
