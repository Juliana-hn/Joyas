import pool from './DB/config.js'
import format from "pg-format"

// GET
export const getOrderLimitModel = async ( {order_by = 'id_ASC', limit = 10, page = 1}) => { 
    const [attribute, direction] = order_by.split('_')
    const offset = (page - 1) * limit

    const formatQuery = format (
        'SELECT * FROM inventario ORDER BY %s %s LIMIT %s OFFSET %s', 
        attribute, 
        direction, 
        limit, 
        offset
    )
    console.log(formatQuery)
    
    const response = await pool.query(formatQuery)
    return response.rows
}

// FILTROS

export const getFilterModel = async  ({precio_max, precio_min, categoria, metal}) => {
    const filtros = []
    if (precio_min) {
        filtros.push(`precio >= ${precio_min}`)
    }
    if (precio_max) {
        filtros.push(`precio <= ${precio_max}`)
    }
    if (categoria) {
        filtros.push(`categoria = '${categoria}'`);
    }
    if (metal) {
        filtros.push(`metal = '${metal}'`);
    }
    let consulta = 'SELECT * FROM inventario'
    if (filtros.length > 0) {
        consulta += ' WHERE ' + filtros.join('AND')
    }
    const { rows } = await pool.query(consulta);
    return rows;
}

// HATEOAS

export const hateoasModel = async () =>{
    try {
        const {rows} = await pool.query('SELECT * FROM inventario')
        return rows
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error' });
      }
} 
