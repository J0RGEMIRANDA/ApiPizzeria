import db from '../../config/database.js';

const getPizzas = async (req, res) => { 
    try {
        const response = await db.any('SELECT * FROM pizzas');
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener las pizzas', 
            error: error.message
        });
    }
    
    
};

const getPizzasbyId = async (req, res) => { 
    const piz_id = req.params.id;

    try {
        const response = await db.any(
            'SELECT * FROM pizzas WHERE piz_id = $1;'
            ,[piz_id]
        );
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al obtener la pizza por Id', 
            error: error.message
        });
    }
    
    
};

const createPizza = async (req, res) => { 
    const {piz_name, piz_origin} = req.body; 
    
    try {
        const response = await db.any(
            'INSERT INTO public.pizzas(piz_name, piz_origin) VALUES ($1, $2) RETURNING *;', 
            [piz_name, piz_origin]
        );
        
        console.log(response);
        res.json(response); 
    } catch (error) {
        res.status(500).json({
            message: 'Error al crear las pizzas', 
            error: error.message
        });
    }
};

const updatePizza = async (req, res) => { 
    const piz_id = req.params.id;
    const {piz_name, piz_origin} = req.body;
    try {
        const response = await db.any(
            'UPDATE pizzas SET piz_name = $1, piz_origin = $2 WHERE piz_id = $3 RETURNING *;',
            [piz_name, piz_origin, piz_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar la pizza',
            error: error.message
        });
    }
};

const updatePizzaPatch = async (req, res) => { 
    const piz_id = req.params.id;
    const {piz_name, piz_origin} = req.body;
    try {
        const response = await db.any(
            'UPDATE pizzas SET piz_name = COALESCE($1, piz_name), piz_origin = COALESCE($2, piz_origin) WHERE piz_id = $3 RETURNING *;',
            [piz_name, piz_origin, piz_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al actualizar la pizza',
            error: error.message
        });
    }
};

const deletePizza = async (req, res) => { 
    const piz_id = req.params.id;
    try { 
        const response = await db.any(
            'DELETE FROM pizzas WHERE piz_id = $1 RETURNING *;',
            [piz_id]
        );
        console.log(response);
        res.json(response);
    } catch (error) {
        res.status(500).json({
            message: 'Error al eliminar la pizza',
            error: error.message
        });
    }
};

export {getPizzas, getPizzasbyId, createPizza, updatePizza, updatePizzaPatch, deletePizza};