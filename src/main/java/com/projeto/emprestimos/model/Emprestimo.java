package com.projeto.emprestimos.model;

import java.time.LocalDate;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Emprestimo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private Long equipamentoId;
    private Long colaboradorId;
    private LocalDate dataEmprestimo;
    private LocalDate dataPrevistaDevolucao;
    private LocalDate dataDevolucao;

    public Emprestimo(){

    }

    public Emprestimo(Long equipamentoId, Long colaboradorId, LocalDate hoje){
        this.equipamentoId = equipamentoId;
        this.colaboradorId = colaboradorId;
        this.dataEmprestimo = hoje;
        this.dataPrevistaDevolucao = hoje.plusDays(14);
    }

    public Long getId(){
        return id;
    }

    public Long getEquipamentoId(){
        return equipamentoId;
    }

    public Long getColaboradorId(){
        return colaboradorId;
    }

    public LocalDate getDataEmprestimo(){
        return dataEmprestimo;
    }

    public LocalDate getDataPrevistaDevolucao(){
        return dataPrevistaDevolucao;
    }

    public LocalDate getDataDevolucao(){
        return dataDevolucao;
    }

    public void devolver(LocalDate data){
         if (dataDevolucao != null) {
        throw new IllegalStateException("Empréstimo já devolvido");
    }
    
        this.dataDevolucao = data;
    }

    public boolean estaAtrasadoEm(LocalDate data){
            return dataDevolucao == null && data.isAfter(dataPrevistaDevolucao);
    }

    public boolean isAtrasado(){
        return  estaAtrasadoEm(LocalDate.now());
    }

}
