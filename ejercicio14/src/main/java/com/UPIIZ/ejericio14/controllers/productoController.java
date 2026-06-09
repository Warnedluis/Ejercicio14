package com.UPIIZ.ejericio14.controllers;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;

import com.UPIIZ.ejericio14.entities.productoEntity;
import com.UPIIZ.ejericio14.services.productoService;


@Controller
public class productoController{
    
    @Autowired
    private productoService productoService;


    @GetMapping("/productos")
    public String getPagina()
    {
        return "productos";
    }
    
    @GetMapping("/productos/api/productos")
    @ResponseBody
    public ResponseEntity<List<productoEntity>> listadoProductosAJAX()
    {
        return ResponseEntity.ok(productoService.listado());
    }
    

    //Read
    @GetMapping("/productos/api/productos/{id}")
    @ResponseBody
    public ResponseEntity<Optional<productoEntity>> productoByIdAJAX(@PathVariable Long id)
    {
        return ResponseEntity.ok(productoService.productoPorId(id));
    }

    //Create
    @PostMapping("/productos/api/productos")
    @ResponseBody
    public ResponseEntity<productoEntity> crearProducto(@RequestBody productoEntity producto)
    {
        return ResponseEntity.ok(productoService.agregarProducto(producto));
    }

    //Update

    @PatchMapping("/productos/api/productos/{id}")
    @ResponseBody
    public ResponseEntity<productoEntity> actualizarProductoAJAX(@PathVariable Long id, @RequestBody productoEntity producto)
    {
        return ResponseEntity.ok(productoService.actualizarProducto(id, producto));
    }

    //Delete

    @DeleteMapping("/productos/api/productos/{id}")
    @ResponseBody
    public void eliminarProductoAJAX(@PathVariable Long id)
    {
        productoService.eliminarProducto(id);
    }



}