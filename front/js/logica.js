const parametrosPreco = {
    precoBase: 5.00,
    precoPorKm: 2.50,
    precoPorMinuto: 0.50,
    taxaServico: 0.15
};

const multiplicadoresDinamicos = {
    centro: 1.0,
    periferia: 1.2,
    aeroporto: 1.5,
    noturno: 1.8
};

let corridasRegistradas = [];

function validarNumeroPositivo(valor) {
    const numero = parseFloat(valor);
    return !isNaN(numero) && numero >= 0;
}

function validarEntrada(quilometragem, duracao) {
    const erros = [];
    
    if (!validarNumeroPositivo(quilometragem)) {
        erros.push("Quilometragem deve ser um número positivo");
    }
    
    if (!validarNumeroPositivo(duracao)) {
        erros.push("Duração deve ser um número positivo");
    }
    
    if (quilometragem === 0 && duracao === 0) {
        erros.push("Pelo menos quilometragem ou duração deve ser maior que zero");
    }
    
    return {
        valido: erros.length === 0,
        erros: erros
    };
}

function calcularCustoKm(quilometragem, precoPorKm) {
    return quilometragem * precoPorKm;
}

function calcularCustoDuracao(duracao, precoPorMinuto) {
    return duracao * precoPorMinuto;
}

function obterMultiplicadorDinamico(regiao) {
    return multiplicadoresDinamicos[regiao] || 1.0;
}

function calcularTaxaServico(subtotal, percentualTaxa) {
    return subtotal * percentualTaxa;
}

function calcularTotalCorrida(quilometragem, duracao, regiao, parametros) {
    const custoKm = calcularCustoKm(quilometragem, parametros.precoPorKm);
    const custoDuracao = calcularCustoDuracao(duracao, parametros.precoPorMinuto);
    const subtotalSemBase = custoKm + custoDuracao;
    const multiplicador = obterMultiplicadorDinamico(regiao);
    const subtotalComDinamica = (parametros.precoBase + subtotalSemBase) * multiplicador;
    const taxa = calcularTaxaServico(subtotalComDinamica, parametros.taxaServico);
    const total = subtotalComDinamica + taxa;
    
    return {
        precoBase: parametros.precoBase,
        custoKm: custoKm,
        custoDuracao: custoDuracao,
        subtotalSemTaxa: subtotalComDinamica,
        multiplicador: multiplicador,
        taxa: taxa,
        total: Math.max(0, total)
    };
}

function criarCorrida(data, horario, regiao, quilometragem, duracao) {
    const validacao = validarEntrada(quilometragem, duracao);
    
    if (!validacao.valido) {
        return {
            sucesso: false,
            erros: validacao.erros
        };
    }
    
    const detalhes = calcularTotalCorrida(quilometragem, duracao, regiao, parametrosPreco);
    
    const corrida = {
        id: Date.now(),
        data: data,
        horario: horario,
        regiao: regiao,
        quilometragem: quilometragem,
        duracao: duracao,
        detalhes: detalhes
    };
    
    return {
        sucesso: true,
        corrida: corrida
    };
}

function adicionarCorrida(corrida) {
    corridasRegistradas = [corrida, ...corridasRegistradas];
    return corrida;
}

function removerCorrida(id) {
    corridasRegistradas = corridasRegistradas.filter(c => c.id !== id);
}

function obterTodasAsCorridas() {
    return [...corridasRegistradas];
}

function calcularAgregados(corridas) {
    const resultado = corridas.reduce((acumulador, corrida) => {
        return {
            totalCorridas: acumulador.totalCorridas + 1,
            quilometragemTotal: acumulador.quilometragemTotal + corrida.quilometragem,
            duracaoTotal: acumulador.duracaoTotal + corrida.duracao,
            receitaTotal: acumulador.receitaTotal + corrida.detalhes.total
        };
    }, {
        totalCorridas: 0,
        quilometragemTotal: 0,
        duracaoTotal: 0,
        receitaTotal: 0
    });
    
    return resultado;
}

function formatarMoeda(valor) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}

function formatarData(dataString) {
    const data = new Date(dataString + 'T00:00:00');
    return data.toLocaleDateString('pt-BR');
}

function atualizarExibicaoParametros() {
    document.getElementById('exibicaoPrecoBase').textContent = formatarMoeda(parametrosPreco.precoBase);
    document.getElementById('exibicaoPrecoKm').textContent = formatarMoeda(parametrosPreco.precoPorKm);
    document.getElementById('exibicaoPrecoMinuto').textContent = formatarMoeda(parametrosPreco.precoPorMinuto);
    document.getElementById('exibicaoTaxaServico').textContent = (parametrosPreco.taxaServico * 100) + '%';
}

function atualizarTabelaCorridas() {
    const corpoTabela = document.getElementById('corpoTabela');
    const corridas = obterTodasAsCorridas();
    
    if (corridas.length === 0) {
        corpoTabela.innerHTML = '<tr class="sem-dados"><td colspan="7">Nenhuma corrida registrada ainda</td></tr>';
        return;
    }
    
    corpoTabela.innerHTML = corridas.map(corrida => `
        <tr>
            <td>${formatarData(corrida.data)}</td>
            <td>${corrida.horario}</td>
            <td>${corrida.regiao}</td>
            <td>${corrida.quilometragem.toFixed(1)}</td>
            <td>${corrida.duracao}</td>
            <td>${formatarMoeda(corrida.detalhes.total)}</td>
            <td><button class="btn-remover" onclick="removerEAtualizarCorrida(${corrida.id})">Remover</button></td>
        </tr>
    `).join('');
}

function atualizarResumo() {
    const corridas = obterTodasAsCorridas();
    const agregados = calcularAgregados(corridas);
    
    document.getElementById('totalCorridas').textContent = agregados.totalCorridas;
    document.getElementById('quilometragemTotal').textContent = agregados.quilometragemTotal.toFixed(1) + ' km';
    document.getElementById('duracaoTotal').textContent = agregados.duracaoTotal + ' min';
    document.getElementById('receitaTotal').textContent = formatarMoeda(agregados.receitaTotal);
}

function exibirMensagem(tipo, texto) {
    const elemento = document.getElementById('mensagem');
    elemento.textContent = texto;
    elemento.className = 'mensagem ' + tipo;
    
    if (tipo === 'sucesso') {
        setTimeout(() => {
            elemento.className = 'mensagem';
        }, 3000);
    }
}

function removerEAtualizarCorrida(id) {
    removerCorrida(id);
    atualizarTabelaCorridas();
    atualizarResumo();
    exibirMensagem('sucesso', 'Corrida removida com sucesso!');
}

document.getElementById('formularioCorrida').addEventListener('submit', function(evento) {
    evento.preventDefault();
    
    const data = document.getElementById('data').value;
    const horario = document.getElementById('horario').value;
    const regiao = document.getElementById('regiao').value;
    const quilometragem = parseFloat(document.getElementById('quilometragem').value);
    const duracao = parseInt(document.getElementById('duracao').value);
    
    const resultado = criarCorrida(data, horario, regiao, quilometragem, duracao);
    
    if (!resultado.sucesso) {
        exibirMensagem('erro', resultado.erros.join(', '));
        return;
    }
    
    adicionarCorrida(resultado.corrida);
    atualizarTabelaCorridas();
    atualizarResumo();
    exibirMensagem('sucesso', 'Corrida adicionada com sucesso!');
    
    this.reset();
    document.getElementById('data').focus();
});

window.addEventListener('DOMContentLoaded', function() {
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('data').value = hoje;
    atualizarExibicaoParametros();
    atualizarTabelaCorridas();
    atualizarResumo();
});

