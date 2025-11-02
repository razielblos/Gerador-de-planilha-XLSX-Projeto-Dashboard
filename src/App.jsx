import React, { useState } from 'react';
import { Download } from 'lucide-react';
import * as XLSX from 'xlsx';

const App = () => {
  const [generating, setGenerating] = useState(false);

  const statusOptions = ['Aberto', 'Fechado', 'Pendente', 'Em Andamento'];
  const prioridadeOptions = ['Baixa', 'Média', 'Alta', 'Urgente'];
  const motivoOptions = [
    'Acesso Negado',
    'Falha de Software',
    'Impressora Não Funciona',
    'Lentidão no Sistema',
    'Erro de Conexão',
    'Problema de Hardware',
    'Solicitação de Acesso',
    'Atualização de Software',
    'Backup de Dados',
    'Instalação de Programa'
  ];
  const solucaoOptions = [
    'Reset de Senha',
    'Atualização de Driver',
    'Reinstalação de Software',
    'Troca de Equipamento',
    'Configuração de Rede',
    'Liberação de Acesso',
    'Manutenção Preventiva',
    'Atualização de Sistema',
    null
  ];
  const nomesSolicitantes = [
    'Ana Silva', 'Bruno Costa', 'Carlos Santos', 'Diana Oliveira', 'Eduardo Lima',
    'Fernanda Souza', 'Gabriel Martins', 'Helena Rodrigues', 'Igor Alves', 'Julia Ferreira',
    'Kaique Cavalcante', 'Luna Peixoto', 'Marcos Pereira', 'Natália Cardoso', 'Otávio Ribeiro',
    'Paula Mendes', 'Rafael Barros', 'Sabrina Gomes', 'Thiago Araújo', 'Vitória Campos'
  ];
  const nomesAgentes = [
    'André Carvalho', 'Beatriz Dias', 'Cesar Moreira', 'Débora Castro', 'Erick Monteiro',
    'Flávia Teixeira', 'Gustavo Ramos', 'Isabela Pinto', 'João Vieira', 'Larissa Correia',
    'Luara da Conceição', 'Yago Ferreira', 'Maria Flor Ferreira', 'Vinícius Câmara', 'Luara Moura'
  ];
  const departamentos = ['TI', 'Vendas', 'Marketing', 'Recursos Humanos', 'Financeiro', 'Operações'];
  const satisfacaoOptions = ['Ruim', 'Regular', 'Médio', 'Bom', 'Excelente'];

  const randomDate = (start, end) => {
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  };

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  const generateTickets = () => {
    const tickets = [];
    const startDate = new Date('2024-01-01');
    const endDate = new Date('2025-10-31');

    for (let i = 1; i <= 100; i++) {
      const dataAbertura = randomDate(startDate, endDate);
      const status = statusOptions[Math.floor(Math.random() * statusOptions.length)];
      const temFechamento = status === 'Fechado' || Math.random() > 0.6;
      
      let dataFechamento = '';
      if (temFechamento && status === 'Fechado') {
        const horasAteFechar = Math.random() * 240;
        dataFechamento = new Date(dataAbertura.getTime() + horasAteFechar * 60 * 60 * 1000);
        dataFechamento = formatDate(dataFechamento);
      }

      const ticket = {
        'ID do Chamado': `CHAMADO-${String(i).padStart(5, '0')}`,
        'Data de Abertura': formatDate(dataAbertura),
        'Data de Fechamento': dataFechamento,
        'Status': status,
        'Prioridade': prioridadeOptions[Math.floor(Math.random() * prioridadeOptions.length)],
        'Motivo': motivoOptions[Math.floor(Math.random() * motivoOptions.length)],
        'Solução': status === 'Fechado' ? 
          solucaoOptions[Math.floor(Math.random() * (solucaoOptions.length - 1))] : '',
        'Solicitante': nomesSolicitantes[Math.floor(Math.random() * nomesSolicitantes.length)],
        'Agente Responsável': nomesAgentes[Math.floor(Math.random() * nomesAgentes.length)],
        'Departamento': departamentos[Math.floor(Math.random() * departamentos.length)],
        'TMA (minutos)': Math.floor(Math.random() * 400) + 30,
        'FRT (minutos)': Math.floor(Math.random() * 150) + 10,
        'Satisfação do Cliente': satisfacaoOptions[Math.floor(Math.random() * satisfacaoOptions.length)]
      };

      tickets.push(ticket);
    }

    return tickets;
  };

  const downloadExcel = () => {
    setGenerating(true);
    
    setTimeout(() => {
      const tickets = generateTickets();
      
      const worksheet = XLSX.utils.json_to_sheet(tickets);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Chamados');
      
      const colWidths = [
        { wch: 18 },
        { wch: 20 },
        { wch: 20 },
        { wch: 15 },
        { wch: 12 },
        { wch: 25 },
        { wch: 25 },
        { wch: 20 },
        { wch: 20 },
        { wch: 18 },
        { wch: 15 },
        { wch: 15 },
        { wch: 20 }
      ];
      worksheet['!cols'] = colWidths;
      
      XLSX.writeFile(workbook, 'chamados_suporte_tecnico.xlsx');
      setGenerating(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Gerador de Chamados de Suporte
          </h1>
          <p className="text-gray-600 mb-8">
            Gere uma planilha XLSX com 100 chamados fictícios de suporte técnico
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h2 className="font-semibold text-gray-800 mb-3">Informações da Planilha:</h2>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ <strong>100 chamados</strong> com dados fictícios</li>
              <li>✓ <strong>13 colunas</strong> com informações completas</li>
              <li>✓ Status variados: Aberto, Fechado, Pendente, Em Andamento</li>
              <li>✓ Prioridades: Baixa, Média, Alta, Urgente</li>
              <li>✓ Datas entre janeiro/2024 e outubro/2025</li>
              <li>✓ TMA e FRT em minutos</li>
              <li>✓ Avaliações de satisfação do cliente</li>
            </ul>
          </div>

          <button
            onClick={downloadExcel}
            disabled={generating}
            className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-3 shadow-md"
          >
            <Download size={24} />
            {generating ? 'Gerando planilha...' : 'Baixar Planilha XLSX'}
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            A planilha será baixada automaticamente no formato Excel (.xlsx)
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;