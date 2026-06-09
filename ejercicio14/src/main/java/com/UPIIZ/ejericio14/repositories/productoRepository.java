package com.UPIIZ.ejericio14.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.UPIIZ.ejericio14.entities.productoEntity;

public interface productoRepository extends JpaRepository<productoEntity,Long> {
    
}
