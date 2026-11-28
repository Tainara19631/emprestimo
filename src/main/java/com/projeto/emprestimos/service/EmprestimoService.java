package com.projeto.emprestimos.service;

import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;

import com.projeto.emprestimos.model.Colaborador;
import com.projeto.emprestimos.model.Emprestimo;
import com.projeto.emprestimos.model.Equipamento;
import com.projeto.emprestimos.repository.ColaboradorRepository;
import com.projeto.emprestimos.repository.EmprestimoRepository;
import com.projeto.emprestimos.repository.EquipamentoRepository;

import org.springframework.transaction.annotation.Transactional;

@Service
public class EmprestimoService {

        private final EmprestimoRepository emprestimoRepository;
        private final EquipamentoRepository equipamentoRepository;
        private final ColaboradorRepository colaboradorRepository;

        public EmprestimoService(EmprestimoRepository emprestimoRepository,
        EquipamentoRepository equipamentoRepository,
        ColaboradorRepository colaboradorRepository){

            this.emprestimoRepository = emprestimoRepository;
            this.equipamentoRepository = equipamentoRepository;
            this.colaboradorRepository = colaboradorRepository;
        }

        public List<Emprestimo> listar(Boolean atrasados){
            List<Emprestimo> emprestimos = emprestimoRepository.findAll();

            if(atrasados == null){
                return emprestimos;
            }

            if(atrasados){
                return emprestimoRepository
                .findByDataDevolucaoIsNullAndDataPrevistaDevolucaoBefore(LocalDate.now());
            }
            return emprestimos;
        }

        public Emprestimo buscar(Long id){
            return emprestimoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Emoprestimo não encontrado"));
        }

        public List<Emprestimo> listarDoColaborador(Long colaboradorId) {
            return emprestimoRepository.findByColaboradorId(colaboradorId);
        }

    @Transactional 
        public Emprestimo emprestar(Long equipamentoId, Long colaboradorId) {

        // Busca o equipamento
        Equipamento equipamento = equipamentoRepository.findById(equipamentoId)
            .orElseThrow(() -> new RuntimeException("Equipamento não encontrado"));

        // Verifica disponibilidade
        if (!equipamento.isDisponivel()) {
            throw new RuntimeException("Equipamento indisponível");
        }

        // Busca o colaborador
        if (!colaboradorRepository.existsById(colaboradorId)) {
            throw new RuntimeException("Colaborador não encontrado");
        }

        // Verifica se possui empréstimo atrasado
        boolean possuiAtrasado = emprestimoRepository
            .existsByColaboradorIdAndDataDevolucaoIsNullAndDataPrevistaDevolucaoBefore(
                colaboradorId, LocalDate.now()
            );

        if (possuiAtrasado) {
            throw new RuntimeException("Colaborador possui empréstimo atrasado");
        }

        // Define as datas
        LocalDate hoje = LocalDate.now();

        // Cria o empréstimo
        Emprestimo emprestimo = new Emprestimo(
            equipamentoId,
            colaboradorId,
            hoje
        );

        // Atualiza a disponibilidade
       equipamento.emprestar();

        // Salva as alterações
        equipamentoRepository.save(equipamento);

        return emprestimoRepository.save(emprestimo);
    }

    @Transactional
    public Emprestimo devolver(Long emprestimoId) {

        // Busca o empréstimo
        Emprestimo emprestimo = buscar(emprestimoId);

        // Registra a data de devolução de hoje
        emprestimo.devolver(LocalDate.now());

        // Busca o equipamento associado
        Equipamento equipamento = equipamentoRepository
            .findById(emprestimo.getEquipamentoId())
            .orElseThrow(() ->
                new RuntimeException("Equipamento não encontrado"));

        // Torna o equipamento disponível novamente
        equipamento.devolver();

        // Salva as alterações
        equipamentoRepository.save(equipamento);

        return emprestimoRepository.save(emprestimo);
    }
}
