function listar(){
    $.ajax({
        method : "GET",
        url : "/productos/api/productos",
        data: {},
        success : function (productos)
        {
            let tabla = new DataTable("#example1");
            productos.forEach(producto =>{
                let botones = '<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-update" onclick="identificaActualizar('+producto.id+')"> Editar </button>';
                botones = botones + ' <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#modal-delete" onclick="identificaEliminar('+producto.id+')">Eliminar</button>';

                let rowNode = tabla.row
                    .add([producto.id, producto.nombre, '$ '+ producto.precio, producto.stock,producto.categoria, botones])
                    .draw()
                    .node().id = 'renglon_' + producto.id;
            })
        }
    })
}

function cargarCategorias()
{
    $("#categoria").removeAttr("onclick")
    $.ajax({
        method : "GET",
        url : "/categorias/api/categorias",
        data : {},
        success : function(categorias)
        {
            $.each(categorias, function(index, categoria)
            {
                $('#categoria').append((
                    $('<option>',{
                        value : categoria.nombre,
                        text: categoria.nombre
                    })
                ))
            })
        }
    })
}

function cargarCategoriasUpdate()
{
    $("#categoriaUpdate").removeAttr("onclick")
    $.ajax({
        method : "GET",
        url : "/categorias/api/categorias",
        data : {},
        success : function(categorias)
        {
            $.each(categorias, function(index, categoria)
            {
                $('#categoriaUpdate').append((
                    $('<option>',{
                        value : categoria.nombre,
                        text: categoria.nombre
                    })
                ))
            })
        }
    })
}

function cargarCategoriasDelete()
{
    $("#categoriaDelete").removeAttr("onclick")
    $.ajax({
        method : "GET",
        url : "/categorias/api/categorias",
        data : {},
        success : function(categorias)
        {
            $.each(categorias, function(index, categoria)
            {
                $('#categoriaDelete').append((
                    $('<option>',{
                        value : categoria.nombre,
                        text: categoria.nombre
                    })
                ))
            })
        }
    })
}

function guardar()
{
    let nombreProducto = document.getElementById('nombre').value;
    let precioProducto = document.getElementById('precio').value;
    let stockProducto = document.getElementById('stock').value;
    let categoriaProducto = document.getElementById('categoria').value;

    $.ajax({
        method : 'POST',
        url : "/productos/api/productos",
        contentType : "application/json",

        //body

        data: JSON.stringify({
            nombre : nombreProducto,
            precio : precioProducto,
            stock : stockProducto,
            categoria : categoriaProducto
        })
        ,
        success : function(producto)
        {
            let botones = '<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-update" onclick="identificaActualizar('+producto.id+')"> Editar </button>';
            botones = botones + ' <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#modal-delete" onclick="identificaEliminar('+producto.id+')">Eliminar</button>';
            
            let tabla = new DataTable("#example1");
            var rowNode = tabla.row
                .add([producto.id, producto.nombre, producto.precio, producto.stock,producto.categoria, botones])
                .draw()
                .node().id = 'renglon_' + producto.id;
            
                alert("Producto guardado correctamente");
                limpiarFormulario();                $('#modal-lg').modal('hide');        }
    })
}

function limpiarFormulario()
{
    document.getElementById('nombre').value ="";
    document.getElementById('precio').value = "";
    document.getElementById('stock').value = "";
    document.getElementById('categoria').value = "";
    document.getElementById('nombre').focus();
}

function identificaActualizar(id)
{
    $.ajax({
        method : "GET",
        url : "/productos/api/productos/"+id,
        data : {},
        success : function(producto)
        {
            document.getElementById('id-update').value = producto.id;
            document.getElementById('nombre-update').value = producto.nombre;
            document.getElementById('precio-update').value = producto.precio;
            document.getElementById('stock-update').value = producto.stock;
            document.getElementById('categoriaUpdate').value = producto.categoria;
        }

    })
}

function actualizar()
{
    let idProducto = document.getElementById('id-update').value;
    let nombreProducto = document.getElementById('nombre-update').value;
    let precioProducto = document.getElementById('precio-update').value;
    let stockProducto = document.getElementById('stock-update').value;
    let categoriaProducto = document.getElementById('categoriaUpdate').value;

    $.ajax({
        method:'PATCH',
        contentType : 'application/json',
        url : "/productos/api/productos/" + idProducto,
        data: JSON.stringify({
            nombre : nombreProducto,
            precio : precioProducto,
            stock : stockProducto,
            categoria : categoriaProducto
        }),
        success: function(producto)
        {
            let tabla = new DataTable("#example1");
            var datos = tabla.row("#renglon_"+idProducto).data()
            datos[1]=nombreProducto;
            datos[2] = '$ ' + precioProducto;
            datos[3] = stockProducto;
            datos[4] = categoriaProducto;
            tabla.row("#renglon_"+idProducto).data(datos)
            tabla.draw();
            alert('Producto actualizado');
            $('#modal-update').modal('hide');
        }
    })
}

function identificaEliminar(id)
{
    $.ajax({
        method : "GET",
        url : "/productos/api/productos/" + id,
        data : {},
        success : function(producto)
        {
            document.getElementById('id-delete').value = producto.id;
            document.getElementById('nombre-delete').value = producto.nombre;
            document.getElementById('precio-delete').value = producto.precio;
            document.getElementById('stock-delete').value = producto.stock;
            document.getElementById('categoriaDelete').value = producto.categoria;
        }
    });
}

function eliminar()
{
    const idEliminar = document.getElementById('id-delete').value;

    $.ajax({
        method : 'DELETE',
        url : "/productos/api/productos/"+ idEliminar,
        data :{},
        success : function(producto)
        {
            alert('Producto eliminado')

            let tabla = new DataTable('#example1');

            let rows = tabla
                .row('#renglon_'+idEliminar)
                .remove()
                .draw();
            $('#modal-delete').modal('hide');
        }
    })
}

