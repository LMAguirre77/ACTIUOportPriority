using my.namespace from '../db/schema';

service ImportanciaService {
  entity Importancia as projection on namespace.Importancia;
  
  function obtenerImportancia(
    idOportunidad: String,
    euros: Decimal,
    cuenta: String,
    distribuidor: String
  ) returns String;
}