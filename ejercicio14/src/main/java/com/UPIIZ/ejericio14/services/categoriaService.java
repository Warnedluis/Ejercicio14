package com.UPIIZ.ejericio14.services;

import java.util.List;
import java.util.Optional;

import com.UPIIZ.ejericio14.entities.categoriaEntity;

public interface categoriaService {

    List<categoriaEntity> listado();
    Optional<categoriaEntity> categoriaPorId(Long id);
    categoriaEntity agregarCategoria(categoriaEntity categoria);
    categoriaEntity actualizarCategoria(Long id, categoriaEntity categoria);
    void eliminarCategoria(Long id);
}
