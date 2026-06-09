package com.UPIIZ.ejericio14.controllers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;

import com.UPIIZ.ejericio14.entities.categoriaEntity;
import com.UPIIZ.ejericio14.services.categoriaService;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;



@Controller
public class categoriaController {

    @Autowired
    public categoriaService categoriaService;

    @GetMapping("/categorias")
    public String getCategorias() 
    {
        return "categorias";
    }

    //Read
    //Traer todo el listado de categorias
    @GetMapping("/categorias/api/categorias")
    @ResponseBody
    public ResponseEntity<List<categoriaEntity>> listadoCategoriasAJAX()
    {
        return ResponseEntity.ok(categoriaService.listado());
    }

    //Traer una categoria por id solamente
    @GetMapping("/categorias/api/categorias/{id}")
    @ResponseBody
    public ResponseEntity<Optional<categoriaEntity>> getCategoriaPorId(@PathVariable Long id) {
        return ResponseEntity.ok(categoriaService.categoriaPorId(id));
    }
    

    //Create
    @PostMapping("/categorias/api/categorias")
    @ResponseBody
    public ResponseEntity<categoriaEntity> crearCategoria(@RequestBody categoriaEntity categoria)
    {
        return ResponseEntity.ok(categoriaService.agregarCategoria(categoria));
    }

    //Update
    @PatchMapping("/categorias/api/categorias/{id}")
    @ResponseBody
    public ResponseEntity<categoriaEntity> actualizarCategoria(@PathVariable Long id, @RequestBody categoriaEntity categoria)
    {
        return ResponseEntity.ok(categoriaService.actualizarCategoria(id, categoria));
    }

    //Borrar Delete

    @DeleteMapping("/categorias/api/categorias/{id}")
    @ResponseBody
    public void eliminarCategoria(@PathVariable Long id)
    {
        categoriaService.eliminarCategoria(id);
    }
    


    
}
