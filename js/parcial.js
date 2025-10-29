const carrito={
    items:[],

    AgregarItem(nombre,precio){
        const producto= this.items.find(item => item.nombre === nombre);
        if(producto){
            producto.cantidad +=1;
        }else{
            this.items.push({nombre, precio,cantidad:1});
        }
    },

    Calculartotal(){
        return this.items.reduce((total,item) => total + item.precio * item.cantidad,0);
    },
    
    VaciarCarrito(){
        this.items = [];
    },

    EliminarItem(nombre){
        this.items = this.items.filter(item => item.nombre !== nombre);
    },
      
};
    carrito.AgregarItem('Camisa', 20000);
    carrito.AgregarItem('Camisa',20000)
    carrito.AgregarItem('Pantalon',35000);
    carrito.AgregarItem('Medias',5000);
    carrito.AgregarItem('Chaquetas',50000);

    console.log(carrito.items);
    console.log("Total:",carrito.Calculartotal());

    //carrito.VaciarCarrito();
    //console.log(carrito.items);

    carrito.EliminarItem('Chaquetas');
    console.log(carrito.items);

    
