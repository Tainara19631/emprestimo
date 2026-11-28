package com.projeto.emprestimos.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.projeto.emprestimos.model.Colaborador;

public interface ColaboradorRepository extends JpaRepository<Colaborador, Long>{

    boolean existsByEmail(String email);
}
