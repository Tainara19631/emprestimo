package com.projeto.emprestimo.model;

import static org.junit.jupiter.api.Assertions.*;
import java.time.LocalDate;
import org.junit.jupiter.api.Test;
import com.projeto.emprestimos.model.Emprestimo;


class EmprestimoTest {

    @Test
    void criarEmprestimoCalculaPrazoDe14Dias() {

        // Preparar
        LocalDate hoje = LocalDate.of(2026, 11, 14);

        // Executar
        Emprestimo emprestimo = new Emprestimo(1L, 1L, hoje);

        // Conferir
        assertEquals(hoje, emprestimo.getDataEmprestimo());
        assertEquals(
            LocalDate.of(2026, 11, 28),
            emprestimo.getDataPrevistaDevolucao()
        );
    }

    @Test
    void devolverEmprestimoRegistraDataDeDevolucao() {

        // Preparar
        Emprestimo emprestimo = new Emprestimo(
            1L, 1L, LocalDate.of(2026, 11, 14)
        );
        LocalDate dataDevolucao = LocalDate.of(2026, 11, 20);

        // Executar
        emprestimo.devolver(dataDevolucao);

        // Conferir
        assertEquals(dataDevolucao, emprestimo.getDataDevolucao());
    }

    @Test
    void naoPermiteDevolverEmprestimoDuasVezes() {

        // Preparar
        Emprestimo emprestimo = new Emprestimo(
            1L, 1L, LocalDate.of(2026, 11, 14)
        );
        emprestimo.devolver(LocalDate.of(2026, 11, 20));

        // Executar e conferir
        assertThrows(
            IllegalStateException.class,
            () -> emprestimo.devolver(LocalDate.of(2026, 11, 21))
        );
    }

    @Test
    void emprestimoComPrazoVencidoEstaAtrasado() {

        // Preparar
        Emprestimo emprestimo = new Emprestimo(
            1L, 1L, LocalDate.of(2026, 10, 27)
        );

        // Executar e conferir
        assertTrue(emprestimo.estaAtrasadoEm(
            LocalDate.of(2026, 11, 14)
        ));
    }

    @Test
    void emprestimoDentroDoPrazoNaoEstaAtrasado() {

        // Preparar
        Emprestimo emprestimo = new Emprestimo(
            1L, 1L, LocalDate.of(2026, 11, 6)
        );

        // Executar e conferir
        assertFalse(emprestimo.estaAtrasadoEm(
            LocalDate.of(2026, 11, 14)
        ));
    }

    @Test
    void emprestimoDevolvidoNaoEstaAtrasado() {

        // Preparar
        Emprestimo emprestimo = new Emprestimo(
            1L, 1L, LocalDate.of(2026, 10, 27)
        );
        emprestimo.devolver(LocalDate.of(2026, 11, 12));

        // Executar e conferir
        assertFalse(emprestimo.estaAtrasadoEm(
            LocalDate.of(2026, 11, 14)
        ));
    }

    @Test
    void emprestimoNoDiaDoPrazoAindaNaoEstaAtrasado() {

        // Preparar
        Emprestimo emprestimo = new Emprestimo(
            1L, 1L, LocalDate.of(2026, 10, 31)
        );

        // Executar e conferir
        assertFalse(emprestimo.estaAtrasadoEm(
            LocalDate.of(2026, 11, 14)
        ));
    }
}
