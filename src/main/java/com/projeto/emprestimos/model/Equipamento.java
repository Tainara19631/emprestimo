package com.projeto.emprestimos.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;

@Entity
public class Equipamento {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nome;
    @Column(nullable = false, unique = true)
    private String patrimonio;
    @Enumerated(EnumType.STRING)
    private TipoEquipamento tipo;
    private boolean disponivel;

    public Equipamento(){

    }

    public Long getId(){
        return id;
    }

    public String getNome(){
        return nome;
    }
    
    public String getPatrimonio(){
        return patrimonio;
    }

    public TipoEquipamento getTipo(){
        return tipo;
    }

    public boolean isDisponivel(){
        return disponivel;
    }
    public void setId(Long id){
        this.id = id;
    }

    public void setNome(String nome){
        this.nome = nome;
    }

    public void setPatrimonio(String patrimonio){
        this.patrimonio = patrimonio;
    }

    public void setTipo(TipoEquipamento tipo){
        this.tipo = tipo;
    }

    public void setDisponivel(boolean disponivel){
        this.disponivel = disponivel;
    }

    public void emprestar(){
        if(!disponivel){
              throw new IllegalStateException("Equipamento indisponível");
        }

        disponivel = false;
    }

    public void devolver(){
        disponivel = true;
    }


}
