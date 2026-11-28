package com.projeto.emprestimos.service;

import org.springframework.stereotype.Service;

import com.projeto.emprestimos.model.Equipamento;
import com.projeto.emprestimos.model.TipoEquipamento;
import com.projeto.emprestimos.repository.EmprestimoRepository;
import com.projeto.emprestimos.repository.EquipamentoRepository;
import java.util.List;

@Service 
public class EquipamentoService {

    private final EquipamentoRepository equipamentoRepository;
    private final EmprestimoRepository emprestimoRepository;

    public EquipamentoService(EquipamentoRepository equipamentoRepository,
    EmprestimoRepository emprestimoRepository){

    this.equipamentoRepository = equipamentoRepository;
    this.emprestimoRepository = emprestimoRepository;

    }

    public List<Equipamento> listar(TipoEquipamento tipo, Boolean disponivel) {

        if (tipo != null && disponivel != null) {
            return equipamentoRepository.findByTipoAndDisponivel(tipo, disponivel);
        }

        if (tipo != null) {
            return equipamentoRepository.findByTipo(tipo);
        }

        if (disponivel != null) {
            return equipamentoRepository.findByDisponivel(disponivel);
        }

        return equipamentoRepository.findAll();
    }

    public Equipamento buscar(Long id){
         return equipamentoRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Equipamento não encontrado"));
    }

    public Equipamento cadastrar(Equipamento equipamento){
        if (equipamentoRepository.existsByPatrimonio(equipamento.getPatrimonio())) {
            throw new RuntimeException("Patrimônio já cadastrado!");
        }
        equipamento.setDisponivel(true);

        return equipamentoRepository.save(equipamento);
    }

    public Equipamento atualizar(Equipamento dados, Long id){
        // 1. Busca o equipamento pelo ID
         Equipamento equipamento = equipamentoRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Equipamento não encontrado"));

        if (emprestimoRepository.existsByEquipamentoId(id)) {
            throw new RuntimeException(
                "Não é possível atualizar equipamento com histórico de empréstimos"
            );
        }
        // 2. Atualiza os atributos
        equipamento.setNome(dados.getNome());
        equipamento.setTipo(dados.getTipo());

        // 3. Salva a atualização
        return equipamentoRepository.save(equipamento);
    }

    public void remover(Long id){
        Equipamento equipamento =  equipamentoRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Equipamento não encontrado"));

        if (emprestimoRepository.existsByEquipamentoId(id)) {
        throw new RuntimeException("Equipamento possui histórico de empréstimos");
    }
        
         equipamentoRepository.delete(equipamento);
    }

}
