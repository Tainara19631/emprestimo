
package com.projeto.emprestimos.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.projeto.emprestimos.model.Emprestimo;
import com.projeto.emprestimos.service.EmprestimoService;

@RestController
@RequestMapping("/emprestimos")
public class EmprestimoController {

    private final EmprestimoService emprestimoService;

    public EmprestimoController(EmprestimoService emprestimoService) {
        this.emprestimoService = emprestimoService;
    }

    // POST /emprestimos
    @PostMapping
    public ResponseEntity<Emprestimo> emprestar(
            @RequestParam Long equipamentoId,
            @RequestParam Long colaboradorId) {

        Emprestimo emprestimo = emprestimoService.emprestar(
                equipamentoId,
                colaboradorId
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(emprestimo);
    }

    // GET /emprestimos
    @GetMapping
    public List<Emprestimo> listar(
            @RequestParam(required = false) Boolean atrasados) {

        return emprestimoService.listar(atrasados);
    }

    // GET /emprestimos/{id}
    @GetMapping("/{id}")
    public Emprestimo buscar(@PathVariable Long id) {
        return emprestimoService.buscar(id);
    }

    // PUT /emprestimos/{id}/devolucao
    @PutMapping("/{id}/devolucao")
    public Emprestimo devolver(@PathVariable Long id) {
        return emprestimoService.devolver(id);
    }

}

