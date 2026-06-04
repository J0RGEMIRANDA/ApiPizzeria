import db from '../../config/database.js';

const getIngredients = async (req, res) => { 
    try {
        const response = await db.any('SELECT * FROM ingredients');
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener los ingredientes', 
            error: error.message
        });
    }
};

const getIngredientById = async (req, res) => { 
    const ing_id = req.params.id;

    try {
        const response = await db.any(
            'SELECT * FROM ingredients WHERE ing_id = $1;'
            ,[ing_id]
        );
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener el ingrediente por Id', 
            error: error.message
        });
    }
};

const createIngredient = async (req, res) => { 
    const {ing_id, ing_name, ing_calories, ing_status} = req.body; 
    
    try {
        const response = await db.any(
            'INSERT INTO public.ingredients(ing_id, ing_name, ing_calories, ing_status) VALUES ($1, $2, $3, $4) RETURNING *;', 
            [ing_id, ing_name, ing_calories, ing_status]
        );
        
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear el ingrediente', 
            error: error.message
        });
    }
};

const updateIngredient = async (req, res) => { 
    const ing_id = req.params.id;
    const {ing_name, ing_calories, ing_status} = req.body;
    try {
        const response = await db.any(
            'UPDATE ingredients SET ing_name = $1, ing_calories = $2, ing_status = $3 WHERE ing_id = $4 RETURNING *;',
            [ing_name, ing_calories, ing_status, ing_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar el ingrediente',
            error: error.message
        });
    }
};

const updateIngredientPatch = async (req, res) => { 
    const ing_id = req.params.id;
    const {ing_name, ing_calories, ing_status} = req.body;
    try {
        const response = await db.any(
            'UPDATE ingredients SET ing_name = COALESCE($1, ing_name), ing_calories = COALESCE($2, ing_calories), ing_status = COALESCE($3, ing_status) WHERE ing_id = $4 RETURNING *;',
            [ing_name, ing_calories, ing_status, ing_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar el ingrediente',
            error: error.message
        });
    }
};

const deleteIngredient = async (req, res) => { 
    const ing_id = req.params.id;
    try { 
        const response = await db.any(
            'DELETE FROM ingredients WHERE ing_id = $1 RETURNING *;',
            [ing_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al eliminar el ingrediente',
            error: error.message
        });
    }
};

export {getIngredients, getIngredientById, createIngredient, updateIngredient, updateIngredientPatch, deleteIngredient};
