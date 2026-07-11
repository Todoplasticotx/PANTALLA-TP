/**
 * ==========================================================
 * TODO PLÁSTICO - Kiosco Digital v2
 * Api.gs
 * ==========================================================
 */

const SPREADSHEET_ID = "1WzHJvO1--SVIVnwGae81pZiVNkWYiL7ubhMaPp1UyTY";

function obtenerSpreadsheet() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

function obtenerHoja(nombre) {
  const ss = obtenerSpreadsheet();
  const hoja = ss.getSheetByName(nombre);

  if (!hoja) {
    throw new Error('No existe la hoja "' + nombre + '".');
  }

  return hoja;
}

function obtenerImagenDrive(valor) {

  if (!valor) return "";

  valor = String(valor).trim();

  // Si ya viene en formato uc?export=view&id=..., devolverla tal cual
  if (valor.includes("uc?export=view&id=")) {
    return valor;
  }

  let id = "";

  // URL tipo file/d/ID/view
  let match = valor.match(/\/d\/([^\/]+)/);
  if (match) id = match[1];

  // URL tipo open?id=ID o thumbnail?id=ID
  if (!id) {
    match = valor.match(/[?&]id=([^&]+)/);
    if (match) id = match[1];
  }

  // Si solo viene el ID
  if (!id && !valor.includes("/")) {
    id = valor;
  }

  return id
    ? "https://drive.google.com/uc?export=view&id=" + id
    : "";
}
  let id="";
  let m=valor.match(/\/d\/([^\/]+)/);
  if(m) id=m[1];

  if(!id){
    m=valor.match(/[?&]id=([^&]+)/);
    if(m) id=m[1];
  }

  return id ? "https://drive.google.com/uc?export=view&id="+id : "";
}

function obtenerBooleano(v){
  return ["SI","SÍ","TRUE","1","X"].indexOf(String(v).trim().toUpperCase())>-1;
}

function obtenerConfiguracion(){

  const datos=obtenerHoja("Configuración").getDataRange().getValues();

  const cfg={};

  datos.slice(1).forEach(f=>{
    if(f[0]!=""){
      cfg[String(f[0]).trim()]=f[1];
    }
  });

  return{
    nombreNegocio:cfg["Nombre"]||"Todo Plástico",
    logo:obtenerImagenDrive(cfg["Logo"]),
    colorPrimario:cfg["Color Primario"]||"#005DAA",
    colorSecundario:cfg["Color Secundario"]||"#FFD100",
    mostrarMinorista:true,
    mostrarMayorista:true
  };
}

function obtenerCategorias(){

  const datos=obtenerHoja("Categorías").getDataRange().getValues();
  datos.shift();

  return datos
    .filter(f=>f[0]!="")
    .map(f=>({
      id:Number(f[0]),
      nombre:String(f[1]),
      imagen:obtenerImagenDrive(f[2])
    }))
    .sort((a,b)=>a.id-b.id);

}

function obtenerProductos(){

  const categorias=obtenerCategorias();
  const mapa={};
  categorias.forEach(c=>mapa[c.id]=c.nombre);

  const datos=obtenerHoja("Productos").getDataRange().getValues();
  datos.shift();

  return datos
    .filter(f=>f[0]!="" && obtenerBooleano(f[7]))
    .map(f=>({
      id:Number(f[0]),
      categoria:Number(f[1]),
      categoriaNombre:mapa[Number(f[1])]||"",
      imagen:obtenerImagenDrive(f[2]),
      producto:String(f[3]),
      medida:String(f[4]),
      precioMinorista:Number(f[5]),
      precioMayorista:Number(f[6]),
      activo:true
    }));
}

function obtenerPromociones(){

  const hoja=obtenerHoja("Promociones");
  const datos=hoja.getDataRange().getValues();
  datos.shift();

  return datos
    .filter(f=>obtenerBooleano(f[0]))
    .sort((a,b)=>Number(a[1])-Number(b[1]))
    .map(f=>({
      activo:true,
      orden:Number(f[1]),
      titulo:String(f[2]),
      descripcion:String(f[3]),
      imagen:obtenerImagenDrive(f[4]),
      texto:(String(f[2])+" • "+String(f[3])).trim()
    }));
}

function cargarAplicacion(){
  return{
    configuracion:obtenerConfiguracion(),
    categorias:obtenerCategorias(),
    productos:obtenerProductos(),
    promociones:obtenerPromociones()
  };
}

function pruebaCarga(){
  Logger.log(JSON.stringify(cargarAplicacion(),null,2));
}
