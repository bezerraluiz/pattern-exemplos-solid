/**
 * Exemplo 1 – S (Single Responsibility Principle)
 * Cada classe tem apenas uma responsabilidade.
 */

class GeradorRelatorioVendas {
  constructor(fonteDeDados) {
    this.fonteDeDados = fonteDeDados;
  }

  gerar() {
    const vendas = this.fonteDeDados.buscarVendas();
    return vendas.map((venda) => ({
      cliente: venda.cliente,
      total: venda.itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0),
    }));
  }
}

class ExportadorCSV {
  exportar(dados) {
    const cabecalho = Object.keys(dados[0]).join(';');
    const linhas = dados.map((linha) => Object.values(linha).join(';'));
    return [cabecalho, ...linhas].join('\n');
  }
}

class FonteDeDadosMemoria {
  buscarVendas() {
    return [
      {
        cliente: 'Ana',
        itens: [
          { produto: 'Livro', quantidade: 2, preco: 45 },
          { produto: 'Caneta', quantidade: 5, preco: 5 },
        ],
      },
      {
        cliente: 'Bruno',
        itens: [{ produto: 'Caderno', quantidade: 3, preco: 12 }],
      },
    ];
  }
}

const fonte = new FonteDeDadosMemoria();
const gerador = new GeradorRelatorioVendas(fonte);
const exportador = new ExportadorCSV();

const relatorioGerado = gerador.gerar();
const csv = exportador.exportar(relatorioGerado);

console.log('Relatório CSV (SRP):');
console.log(csv);

/**
 * Exemplo 2 – O (Open/Closed Principle)
 * A classe CalculadoraBonus está aberta para extensão e fechada para modificação.
 */

class CalculadoraBonus {
  constructor(regraBonus) {
    this.regraBonus = regraBonus;
  }

  calcular(funcionario) {
    return this.regraBonus.calcular(funcionario);
  }
}

class RegraBonusPadrao {
  calcular(funcionario) {
    return funcionario.salarioBase * 0.1;
  }
}

class RegraBonusPerformance {
  calcular(funcionario) {
    const base = funcionario.salarioBase * 0.05;
    return funcionario.notaPerformance >= 9 ? base * 2 : base;
  }
}

class RegraBonusEstagiario {
  calcular(funcionario) {
    return 300;
  }
}

const funcionarioSenior = { nome: 'Clara', salarioBase: 10000, notaPerformance: 9.5 };
const funcionarioPleno = { nome: 'Diego', salarioBase: 7000, notaPerformance: 7.5 };
const estagiario = { nome: 'Ester', salarioBase: 2000, notaPerformance: 8 };

const calculadoraPadrao = new CalculadoraBonus(new RegraBonusPadrao());
const calculadoraPerformance = new CalculadoraBonus(new RegraBonusPerformance());
const calculadoraEstagiario = new CalculadoraBonus(new RegraBonusEstagiario());

console.log('\nCálculo de bônus (OCP):');
console.log(`${funcionarioSenior.nome}: R$ ${calculadoraPerformance.calcular(funcionarioSenior)}`);
console.log(`${funcionarioPleno.nome}: R$ ${calculadoraPadrao.calcular(funcionarioPleno)}`);
console.log(`${estagiario.nome}: R$ ${calculadoraEstagiario.calcular(estagiario)}`);


