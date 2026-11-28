package com.projeto.emprestimos.repository;

import java.time.LocalDate;

import org.springframework.data.jpa.repository.JpaRepository;

import com.projeto.emprestimos.model.Emprestimo;

import java.util.List;

public interface EmprestimoRepository extends JpaRepository<Emprestimo, Long>{

    boolean existsByEquipamentoId(Long equipamentoId);
    
    List<Emprestimo> findByDataDevolucaoIsNullAndDataPrevistaDevolucaoBefore(LocalDate data);

    boolean existsByColaboradorIdAndDataDevolucaoIsNullAndDataPrevistaDevolucaoBefore(
    Long colaboradorId,
    LocalDate data
);

List<Emprestimo> findByColaboradorId(Long colaboradorId);
}
