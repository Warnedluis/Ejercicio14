function listar()
{
    $.ajax({
        method : "GET",
        url : "/categorias/api/categorias",
        data : {},
        
        success: function(categorias)

        {
            let tabla = new DataTable("#example1");
            categorias.forEach(categoria => {
                let botones = '<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-update" onclick="identificaActualizar('+categoria.id+')"> Editar </button>';
                botones = botones + ' <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#modal-delete" onclick="identificaEliminar('+categoria.id+')">Eliminar</button>';

                let rowNode = tabla.row
                    .add([categoria.id, categoria.nombre,botones])
                    .draw()
                    .node().id = 'renglon_' + categoria.id;
            })
        }
    })
}

function guardar()
{
    let nombreCategoria = document.getElementById('nombre').value;

    $.ajax({
        method : "POST",
        url : "/categorias/api/categorias",
        contentType: "application/json",

        //body

        data : JSON.stringify({
            nombre : nombreCategoria
        })
        ,
        success : function(categoria)
        {
            let botones = '<button type="button" class="btn btn-primary" data-toggle="modal" data-target="#modal-update" onclick="identificaActualizar('+categoria.id+')"> Editar </button>';
            botones = botones + ' <button type="button" class="btn btn-danger" data-toggle="modal" data-target="#modal-delete" onclick="identificaEliminar('+categoria.id+')">Eliminar</button>';
            
            let tabla = new DataTable("#example1");
            var rowNode = tabla.row
                .add([categoria.id, categoria.nombre])
                .draw()
                .node().id = 'renglon_' + categoria.id;

                alert("Categoria guardada correctamente");
                limpiarFormulario();
        }
    })
}

function limpiarFormulario()
{
    document.getElementById('nombre').value = "";
}

function identificaActualizar(id)
{
    $.ajax({
        method : "GET",
        url : "/categorias/api/categorias/"+id,
        data : {},
        success : function(categoria)
        {
            document.getElementById('id-update').value = categoria.id;
            document.getElementById('nombre-update').value = categoria.nombre;
        }

    })
}

function actualizar()
{
    let idCategoria = document.getElementById('id-update').value;
    let nombreCategoria = document.getElementById('nombre-update').value;

    $.ajax({
        method : "PATCH",
        contentType : "application/json",
        url : "/categorias/api/categorias/"+ idCategoria,
        data : JSON.stringify({
            nombre : nombreCategoria
        }),

        success : function(categoria)
        {
            let tabla = new DataTable("#example1");
            var datos = tabla.row("#renglon_"+idCategoria).data()
            
            datos[1] = nombreCategoria;
            
            tabla.row("#renglon_"+ idCategoria).data(datos);
            tabla.draw();
            
            alert("Producto actualizado");
            $("#modal-update").modal('hide');
        }
    })
}

function identificaEliminar(id)
{
    $.ajax({
        method : "GET",
        url : "/categorias/api/categorias/" + id,
        data : {},
        
        success : function(categoria)
        {
            document.getElementById('id-delete').value = categoria.id;
            document.getElementById('nombre-delete').value = categoria.nombre;
        }
    })
}

function eliminar()
{
    const idEliminar = document.getElementById('id-delete').value;

    $.ajax({
        method : "DELETE",
        url : "/categorias/api/categorias/" + idEliminar,
        data : {},

        success : function(categoria)
        {
            alert("Categoria eliminada")

            let tabla = new DataTable("#example1");

            let rows = tabla
                .row("#renglon_"+idEliminar)
                .remove()
                .draw();
            $("#modal-delete").modal("hide");
        }
    })
}
