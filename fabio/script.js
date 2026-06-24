let productos = [];
fetch("productos.json")
.then(res => res.json())
.then(data => {
    productos = data.productos;
    mostrar();
})

.catch(error => {
    console.log("Error cargando JSON:", error);
});

// buscar producros
function buscar(){
    let codigo = document.getElementById("codigo").value;
    let productoEncontrado = productos.find(producto => producto.codigo == codigo);
    
    if(productoEncontrado){
        document.getElementById("ProductosLista").innerHTML = 
        `Código: ${productoEncontrado.codigo}<br>Nombre: ${productoEncontrado.nombre}<br> Precio: $${productoEncontrado.precio} <br> Stock máximo: ${productoEncontrado.stockMax}<br>Stock mínimo: ${productoEncontrado.stockMin}`;
    
    }else{
        document.getElementById("lista").innerHTML = "No existe ese producto";
    }
}

// mostrar todos los productos
function mostrar(){
    let texto="";
    productos.forEach(producto => {
        texto += `<p>Cod. Producro: ${producto.codigo} - ${producto.nombre} - $${producto.precio} - Stock Max: ${producto.stockMax} - Stock Min: ${producto.stockMin}</p>`;
});

document.getElementById("ProductosLista").innerHTML = texto;
}

//agregar producto
function agregar(){
let nuevo = {
    codigo: document.getElementById("codigo").value,
    nombre: document.getElementById("nombre").value,
    precio: document.getElementById("precio").value,
    stockMax: document.getElementById("stockMax").value,
    stockMin: document.getElementById("stockMin").value
};

productos.push(nuevo);
mostrar();
}

// editar producto
function editar(){
let codigo = document.getElementById("codigo").value;

for(let i=0; i<productos.length; i++){
    if(productos[i].codigo == codigo){
        productos[i].nombre = document.getElementById("nombre").value;
        productos[i].precio = document.getElementById("precio").value;
        productos[i].stockMax = document.getElementById("stockMax").value;
        productos[i].stockMin = document.getElementById("stockMin").value;
        mostrar();
return;
}
}
alert("No existe ese producto");

}

// eliminar productos
function eliminar(){
let codigo = document.getElementById("codigo").value;
let posicion = -1;

for(let i=0; i<productos.length; i++){
    if(productos[i].codigo == codigo){
        posicion = i;
        break;
    }
}

if(posicion != -1){
    productos.splice(posicion, 1);
    mostrar();
    alert("Producto eliminado");

}else{
    alert("No existe ese producto");
}
}