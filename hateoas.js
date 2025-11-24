export const HATEOAS = async (entity, data) => {
   
   const results = data.map((item) => {
    return {
        id: item.id,
        nombre: item.nombre,
        links:[
            { href: `/api/joyas/${entity}/${item.id}`}
        ] 
    }}) 
    return { 
        total: data.length,
        results,
    }
  };
  