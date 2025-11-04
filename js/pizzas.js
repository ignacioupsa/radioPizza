cartaPizzas = [
    {
        "nombre" : "hawaiana",
        "precio" : 9.50,
        "ingredientes" : ["tomate", "mozarella", "piña", "doble de york"],
        "masa" : ["fina", "normal"],
        "novedad" : false,
        "oferta" : true,
        "imagen" : "/img/hawaiana.png"
    },
    {
        "nombre" : "barbacoa",
        "precio" : 11.50,
        "ingredientes" : ["tomate", "mozarella", "bacon", "pollo", "salsa barbacoa", "doble carne vacuno"],
        "masa" : ["normal"],
        "novedad" : true,
        "oferta" : false,
        "imagen" : "/img/barbacoa.png"
    },
    {
        "nombre" : "Bacon crispy",
        "precio" : 10.50,
        "ingredientes" : ["tomate", "mozarella", "bacon", "bacon crispy", "salsa barbacoa"],
        "masa" : ["fina","normal"],
        "novedad" : true,
        "oferta" : true,
        "imagen" : "/img/baconcrispy.png"
    },
    {
        "nombre" : "Carbonara",
        "precio" : 10.50,
        "ingredientes" : ["tomate", "mozarella", "doble bacon", "champiñón", "salsa carbonara"],
        "masa" : ["fina","normal", "integral"],
        "novedad" : true,
        "oferta" : true,
        "imagen" : "/img/carbonara.png"
    }
];
pizzasCompradas = []

function mostrarPizzas(){
    cartaPizzas.forEach((pizza) => {
        //console.log(pizza.nombre, pizza.precio); Esto me lo sacaria por consola solamente
        let li = document.createElement('li') //Me creo la lista
        let h3 = document.createElement('h3') //Creo un h3
        h3.innerHTML = pizza.nombre //le doy el nombre de la pizza
        let precio = document.createElement('p')
        precio.innerHTML = pizza.precio
        let listadoIngredientes = document.createElement('ul')
        pizza.ingredientes.forEach((ingrediente) =>{
            let li = document.createElement('li')
            li.innerHTML = ingrediente
            listadoIngredientes.appendChild(li)
        })
        li.appendChild(h3) //Añado los h3 a la lista
        li.appendChild(precio)
        li.appendChild(listadoIngredientes)
       

        let botonCompra = document.createElement('button')
        botonCompra.innerHTML = 'Comprar'
        botonCompra.id = pizza.nombre; //Me creo un atributo para el boton para que al pinchar en el sepa la pizza q es

        li.appendChild(botonCompra)
        document.getElementById('listadopizzas').appendChild(li) //Lo añado al ul del HTML con id=listadoPizzas
    }
    )
    let botonesCompra = document.getElementsByTagName('button') //Me devuelve mas de un elemento

    Array.from(botonesCompra).forEach((boton)=>{ //botonesCompra no me devuelve un array por lo que para recorrerlo necesito convertirlo a un array con Array.from
        boton.addEventListener('click', () =>{ //Esta funcion hace que pase algo si haces click
            pizzasCompradas.push(boton.id) 
            console.log(`ahora hay ${pizzasCompradas} en el carrito`)
            //console.log(`pulsado boton de compra ${boton.id}`)
        })
    })
}



mostrarPizzas();