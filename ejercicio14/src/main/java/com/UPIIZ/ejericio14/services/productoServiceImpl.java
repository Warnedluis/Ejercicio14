package com.UPIIZ.ejericio14.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UPIIZ.ejericio14.entities.productoEntity;
import com.UPIIZ.ejericio14.repositories.productoRepository;

@Service
public class productoServiceImpl implements productoService {

    @Autowired
    private productoRepository productoRepository;

    @Override
    public List<productoEntity> listado()
    {
        return productoRepository.findAll();
    }

    @Override
    public Optional<productoEntity> productoPorId(Long id)
    {
        return productoRepository.findById(id);
    }

    @Override
    public productoEntity agregarProducto(productoEntity producto){
        return productoRepository.save(producto);
    }

    @Override
    public productoEntity actualizarProducto(Long id, productoEntity producto)
    {
        producto.setId(id);
        return productoRepository.save(producto);
    }

    @Override
    public void eliminarProducto(Long id)
    {
        productoRepository.deleteById(id);
    }
    
}
