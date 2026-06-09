package com.UPIIZ.ejericio14.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.UPIIZ.ejericio14.entities.categoriaEntity;
import com.UPIIZ.ejericio14.repositories.categoriaRepository;

@Service
public class categoriaServiceImpl implements categoriaService {
    
    @Autowired
    public categoriaRepository categoriaRepository;

    @Override
    public List<categoriaEntity> listado()
    {
        return categoriaRepository.findAll();
    }

    @Override
    public categoriaEntity agregarCategoria(categoriaEntity categoria)
    {
        return categoriaRepository.save(categoria);
    } 

    @Override
    public Optional<categoriaEntity> categoriaPorId(Long id)
    {
        return categoriaRepository.findById(id);
    }

    @Override
    public categoriaEntity actualizarCategoria(Long id, categoriaEntity categoria)
    {
        categoria.setId(id);
        return categoriaRepository.save(categoria);
    }

    @Override
    public void eliminarCategoria(Long id)
    {
        categoriaRepository.deleteById(id);
    }

    
}
