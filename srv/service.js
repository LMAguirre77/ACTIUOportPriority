module.exports = async function() {
  const { Importancia } = this.entities;
  
  this.on('obtenerImportancia', async (req) => {
    const { euros, cuenta, distribuidor } = req.data;
    
    const resultado = await SELECT.one
      .from(Importancia)
      .where({ 
        euros: euros, 
        cuenta: cuenta, 
        distribuidor: distribuidor 
      });
    
    if (resultado) {
      return resultado.importancia;
    } else {
      req.error(404, `No se encontró importancia para: euros=${euros}, cuenta=${cuenta}, distribuidor=${distribuidor}`);
    }
  });
}