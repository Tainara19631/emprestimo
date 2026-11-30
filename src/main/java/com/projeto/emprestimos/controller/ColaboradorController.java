package com.projeto.emprestimos.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import com.projeto.emprestimos.model.Colaborador;
import com.projeto.emprestimos.model.Emprestimo;
import com.projeto.emprestimos.service.ColaboradorService;
import com.projeto.emprestimos.service.EmprestimoService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/colaboradores")
public class ColaboradorController {

    private final ColaboradorService colaboradorService;
    private final EmprestimoService emprestimoService;

    public ColaboradorController(
            ColaboradorService colaboradorService,
            EmprestimoService emprestimoService) {

        this.colaboradorService = colaboradorService;
        this.emprestimoService = emprestimoService;
    }

    // Cadastrar colaborador
    @PostMapping
    public ResponseEntity<Colaborador> cadastrar(
            @RequestBody Colaborador colaborador) {

        Colaborador novo = colaboradorService.cadastrar(colaborador);

        return ResponseEntity.status(HttpStatus.CREATED).body(novo);
    }

    // Listar colaboradores
    @GetMapping
    public List<Colaborador> listar() {
        return colaboradorService.listar();
    }

    // Buscar colaborador por ID
    @GetMapping("/{id}")
    public Colaborador buscar(@PathVariable Long id) {
        return colaboradorService.buscar(id);
    }

    // Listar empréstimos do colaborador
    @GetMapping("/{id}/emprestimos")
    public List<Emprestimo> listarEmprestimos(@PathVariable Long id) {
        return emprestimoService.listarDoColaborador(id);
    }
}
