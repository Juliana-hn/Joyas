import { getOrderLimitModel , getFilterModel, hateoasModel } from './models.js'

export const getOrderLimit = async (req, res) =>{
    try {
        const { order_by, limit, page } = req.query
        const inventario = await getOrderLimitModel({ order_by, limit, page })
        res.status(200).json({inventario})
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error' });
      }
} 
export const getFilter = async (req, res) =>{
    try {
        const filters = req.query
        const inventario = await getFilterModel(filters)
        res.status(200).json({inventario})
    } catch(error){
        console.error(error)
        res.status(500).json(error)
    }
}

// HATEOAS
/*export const gethateoas = async (req, res) =>{
    try {
        const allHateoas = await hateoasModel()
        const datawithHateoas = HATEOAS ("inventario", allHateoas)
        res.status(200).json(datawithHateoas)
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Error' });
      }
} */
