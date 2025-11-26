const axios = require('axios');

// Función para actualizar oportunidad 

async function updateOpportunity(opportunityId, p_importancia) {
  try {
    // Obtener la oportunidad para conseguir el ETag
    const getResponse = await axios.get(`${process.env.baseUrl}${opportunityId}`, 
      { 
        auth: { 
          username: process.env.username, 
          password: process.env.password 
        } 
    });
    
    const etag = getResponse.headers.etag; 
    console.log("ETag actual:", etag);
    // Preparar la actualización 
    const updatePayload = { category: p_importancia };

    // Hacer PATCH usando el ETag en la cabecera If-Match 
    const patchResponse = await axios.patch(`${process.env.baseUrl}${opportunityId}`, updatePayload, 
      { 
        headers: { "Content-Type": "application/json", "If-Match": etag }, 
        auth: { 
          username: process.env.username, 
          password: process.env.password          
        } 
    });

    if (patchResponse.status === 200 || patchResponse.status === 204) { 
      console.log("Oportunidad actualizada con éxito."); 
    } else { 
      console.log("Respuesta inesperada:", patchResponse.status, patchResponse.data); 
    }

  } catch (error) { 
        if (error.response) { 
          console.error("Error al actualizar oportunidad:", error.response.data); 
        } else { 
          console.error("Error de conexión:", error.message); 
        } 
  }
}  

function transco(p_importancia) {
  let externalCode = '';
  if (p_importancia == 'Z18' ) {
    externalCode = 'A';
  } else if (p_importancia == 'Z19' ) {
    externalCode = 'B';
  } else if (p_importancia == 'Z20' ) {
    externalCode = 'C';
  }
  return externalCode;
}

module.exports = async function() {
  const { Importancia } = this.entities;
  
  this.on('obtenerImportancia', async (req) => {
    const { idOportunidad, euros, cuenta, distribuidor } = req.data;
    
    const resultado = await SELECT.one
      .from(Importancia)
      .where({ 
        euros: euros, 
        cuenta: cuenta, 
        distribuidor: distribuidor 
      });
    
    if (resultado) {      
      await updateOpportunity(idOportunidad,resultado.importancia);
      return transco(resultado.importancia);
    } else {
      req.error(404, `No se encontró importancia para: euros=${euros}, cuenta=${cuenta}, distribuidor=${distribuidor}`);
    }
  });
}