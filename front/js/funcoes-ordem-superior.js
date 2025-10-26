function filtrarCoridasPorRegiao(corridas, regiao) {
    return corridas.filter(corrida => corrida.regiao === regiao);
}

function filtrarCoridasPorData(corridas, data) {
    return corridas.filter(corrida => corrida.data === data);
}

function filtrarCoridasPorValorMinimo(corridas, valorMinimo) {
    return corridas.filter(corrida => corrida.detalhes.total >= valorMinimo);
}

function mapearCoridasParaResumo(corridas) {
    return corridas.map(corrida => ({
        data: corrida.data,
        horario: corrida.horario,
        regiao: corrida.regiao,
        quilometragem: corrida.quilometragem,
        duracao: corrida.duracao,
        total: corrida.detalhes.total,
        multiplicador: corrida.detalhes.multiplicador
    }));
}

function mapearCoridasParaDetalhes(corridas) {
    return corridas.map(corrida => ({
        id: corrida.id,
        data: corrida.data,
        horario: corrida.horario,
        regiao: corrida.regiao,
        quilometragem: corrida.quilometragem,
        duracao: corrida.duracao,
        precoBase: corrida.detalhes.precoBase,
        custoKm: corrida.detalhes.custoKm,
        custoDuracao: corrida.detalhes.custoDuracao,
        subtotalSemTaxa: corrida.detalhes.subtotalSemTaxa,
        taxa: corrida.detalhes.taxa,
        total: corrida.detalhes.total
    }));
}

function calcularReceitaPorRegiao(corridas) {
    const regioes = ['centro', 'periferia', 'aeroporto', 'noturno'];
    
    return regioes.map(regiao => {
        const corridasRegiao = filtrarCoridasPorRegiao(corridas, regiao);
        const receita = corridasRegiao.reduce((total, corrida) => total + corrida.detalhes.total, 0);
        
        return {
            regiao: regiao,
            totalCorridas: corridasRegiao.length,
            receita: receita,
            mediaValor: corridasRegiao.length > 0 ? receita / corridasRegiao.length : 0
        };
    }).filter(item => item.totalCorridas > 0);
}

function calcularEstatisticasPorData(corridas) {
    const datas = [...new Set(corridas.map(c => c.data))];
    
    return datas.map(data => {
        const corridasData = filtrarCoridasPorData(corridas, data);
        const totalReceita = corridasData.reduce((total, corrida) => total + corrida.detalhes.total, 0);
        const totalKm = corridasData.reduce((total, corrida) => total + corrida.quilometragem, 0);
        const totalMinutos = corridasData.reduce((total, corrida) => total + corrida.duracao, 0);
        
        return {
            data: data,
            totalCorridas: corridasData.length,
            totalKm: totalKm,
            totalMinutos: totalMinutos,
            receita: totalReceita,
            mediaValor: totalReceita / corridasData.length
        };
    });
}

function obterCoridasAcimaDaMedia(corridas) {
    const media = corridas.reduce((total, corrida) => total + corrida.detalhes.total, 0) / corridas.length;
    return corridas.filter(corrida => corrida.detalhes.total > media);
}

function obterCoridasAbaixoDaMedia(corridas) {
    const media = corridas.reduce((total, corrida) => total + corrida.detalhes.total, 0) / corridas.length;
    return corridas.filter(corrida => corrida.detalhes.total <= media);
}

function ordenarCoridasPorValor(corridas, direcao = 'asc') {
    const copia = [...corridas];
    return copia.sort((a, b) => {
        return direcao === 'asc' 
            ? a.detalhes.total - b.detalhes.total 
            : b.detalhes.total - a.detalhes.total;
    });
}

function ordenarCoridasPorData(corridas, direcao = 'asc') {
    const copia = [...corridas];
    return copia.sort((a, b) => {
        const dataA = new Date(a.data + ' ' + a.horario);
        const dataB = new Date(b.data + ' ' + b.horario);
        return direcao === 'asc' ? dataA - dataB : dataB - dataA;
    });
}

function validarTodasAsCorridas(corridas) {
    return corridas.map(corrida => ({
        ...corrida,
        valido: corrida.detalhes.total >= 0 && 
                corrida.quilometragem >= 0 && 
                corrida.duracao >= 0
    }));
}

function obterCoridasValidas(corridas) {
    return validarTodasAsCorridas(corridas).filter(corrida => corrida.valido);
}

function obterCoridasInvalidas(corridas) {
    return validarTodasAsCorridas(corridas).filter(corrida => !corrida.valido);
}

