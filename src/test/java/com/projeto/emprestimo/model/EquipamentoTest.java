package com.projeto.emprestimo.model;

import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;
import com.projeto.emprestimos.model.Equipamento;

class EquipamentoTest {

    @Test
    void emprestarEquipamentoDisponivelFicaIndisponivel() {

        // Preparar
        Equipamento equipamento = new Equipamento();
        equipamento.setDisponivel(true);

        // Executar
        equipamento.emprestar();

        // Conferir
        assertFalse(equipamento.isDisponivel());
    }

    @Test
    void emprestarEquipamentoIndisponivelLancaExcecao() {

        // Preparar
        Equipamento equipamento = new Equipamento();
        equipamento.setDisponivel(false);

        // Executar e conferir
        assertThrows(
            IllegalStateException.class,
            () -> equipamento.emprestar()
        );
    }

    @Test
    void devolverEquipamentoFicaDisponivel() {

        // Preparar
        Equipamento equipamento = new Equipamento();
        equipamento.setDisponivel(false);

        // Executar
        equipamento.devolver();

        // Conferir
        assertTrue(equipamento.isDisponivel());
    }
}
