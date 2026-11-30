
package com.projeto.emprestimos.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.projeto.emprestimos.model.Equipamento;
import com.projeto.emprestimos.model.TipoEquipamento;
import com.projeto.emprestimos.service.EquipamentoService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/equipamentos")
public class EquipamentoController {

    private final EquipamentoService equipamentoService;

    public EquipamentoController(EquipamentoService equipamentoService) {
        this.equipamentoService = equipamentoService;
    }

    // Listar equipamentos
    @GetMapping
    public List<Equipamento> listar(
        @RequestParam(required = false) TipoEquipamento tipo,
        @RequestParam(required = false) Boolean disponivel) {

        return equipamentoService.listar(tipo, disponivel);
    }

    // Buscar equipamento por ID
    @GetMapping("/{id}")
    public Equipamento buscar(@PathVariable Long id) {
        return equipamentoService.buscar(id);
    }

    // Cadastrar equipamento
    @PostMapping
    public ResponseEntity<Equipamento> cadastrar(
            @RequestBody Equipamento equipamento) {

        Equipamento novo = equipamentoService.cadastrar(equipamento);

        return ResponseEntity.status(HttpStatus.CREATED).body(novo);
    }

    // Atualizar equipamento
   @PutMapping("/{id}")
    public Equipamento atualizar(
        @PathVariable Long id,
        @RequestBody Equipamento equipamento) {

        return equipamentoService.atualizar(equipamento, id);
    }

    // Remover equipamento
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Long id) {

        equipamentoService.remover(id);

        return ResponseEntity.noContent().build();
    }
}
