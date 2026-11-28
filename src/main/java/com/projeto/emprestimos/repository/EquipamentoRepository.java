package com.projeto.emprestimos.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import com.projeto.emprestimos.model.Equipamento;
import com.projeto.emprestimos.model.TipoEquipamento;

public interface EquipamentoRepository extends JpaRepository<Equipamento, Long>{

    boolean existsByPatrimonio(String patrimonio);

    List<Equipamento> findByTipo(TipoEquipamento tipo);

    List<Equipamento> findByDisponivel(Boolean disponivel);

    List<Equipamento> findByTipoAndDisponivel(
        TipoEquipamento tipo,
        Boolean disponivel
    );
    
}
