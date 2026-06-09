package com.UPIIZ.ejericio14.services;

import java.util.List;
import java.util.Optional;

import com.UPIIZ.ejericio14.entities.productoEntity;

public interface productoService {

    List<productoEntity> listado();
    Optional<productoEntity> productoPorId(Long id);
    productoEntity agregarProducto(productoEntity producto);
    productoEntity actualizarProducto(Long id, productoEntity producto);
    void eliminarProducto(Long id);
    
}
