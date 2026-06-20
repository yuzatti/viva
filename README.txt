CORREÇÃO DO ERRO DE CORS / FAILED TO FETCH

O erro aconteceu porque o navegador bloqueou fetch direto para script.google.com.
Esta versão usa JSONP via doGet, evitando o erro de CORS.

ARQUIVOS:
- index.html
- looptech-auth.html
- painel-rh.html
- apps-script-planilha.gs
- README.txt

IMPORTANTE:
Você precisa substituir o código do Apps Script pelo arquivo apps-script-planilha.gs deste ZIP e publicar NOVA IMPLANTAÇÃO.

Configuração da implantação:
- Tipo: App da Web
- Executar como: você
- Quem pode acessar: Qualquer pessoa

URL configurada no painel:
https://script.google.com/macros/s/AKfycbxV_jb9auFmmn_pMBPdUuQVDguitE6M4LhMwqRlBxREgHmG1pg2R0xMh46vfB2FFRNG/exec

Planilha:
https://docs.google.com/spreadsheets/d/12c5_5xgbo1fAUaxb-6HYP--gDy_otm8EQ5wee0hoqbE/edit?usp=sharing

Depois de publicar, abra o painel novamente e teste salvar.


URL NOVA CONFIGURADA:
https://script.google.com/macros/s/AKfycbxV_jb9auFmmn_pMBPdUuQVDguitE6M4LhMwqRlBxREgHmG1pg2R0xMh46vfB2FFRNG/exec


URL ATUAL CONFIGURADA:
https://script.google.com/macros/s/AKfycbxV_jb9auFmmn_pMBPdUuQVDguitE6M4LhMwqRlBxREgHmG1pg2R0xMh46vfB2FFRNG/exec


Atualização: o cadastro de candidatos agora abre em pop-up/modal pelo botão '+ Adicionar candidato'.


Atualização: incluído Dashboard Gerencial com gráficos de empresas sem retorno e Kanban por etapa do processo.


Atualização: botões superiores redesenhados e textos ajustados para 'sistema GERAR' em vez de 'planilha'.


Atualização: perfil clicável no Kanban, histórico de processos do candidato, botão WhatsApp e nova etapa 'Devolutiva realizada'.


Atualização: sistema em modo mensal, gráfico de barras por empresa, data/hora no topo e badge beta.


Atualização: notificações e alertas agora começam a partir de 48h sem atualização.


Atualização: marca alterada para SISTEMA VIVA+ / gerar.org, filtros por mês/período no topo e rodapé institucional Looptech.


Atualização: layout refinado para aparência mais institucional, menos genérica/IA.


Atualização: Kanban com arrastar e soltar sincronizando status e botão de WhatsApp mais explícito.


Atualização: removido filtro de mês; mantido data inicial/data final e busca avançada por empresa, código, nome, vaga ou processo.


Atualização: identificação automática de jovem em mais de um processo pelo CPF.


Atualização: gráfico por empresa alterado para gráfico vertical de barras com eixo e grade.


Correção: erro 'esc is not defined' corrigido. Funções utilitárias movidas para o escopo global.


Correção: gráfico restaurado, funções ausentes corrigidas e pop-ups de confirmação/carregamento adicionados.


Atualização: pop-up de cadastro/edição redesenhado e botão de excluir candidato adicionado dentro do modal.


Atualização: Dashboard agora mostra nomes e CPFs de jovens sem atualização há 1 dia ou mais.


Atualização: otimizações de desempenho, debounce na busca e renderização apenas da aba ativa.


Correção: removido gráfico 'Processos por tempo sem retorno', modal corrigido e responsividade reforçada.


Atualização: visual premium inspirado em páginas modernas da Apple, com gradientes, glassmorphism e animações suaves.


Atualização: topo simplificado e mais objetivo, com menos texto e menos aparência artificial.


Atualização: removido badge Online/Sistema VIVA+ do topo principal e adicionada informação de última sincronização.


Atualização: menu lateral e topo refinados, com menos repetição e cores integradas ao design do sistema.


Atualização: removido Beta, adicionada busca global no topo e filtros redesenhados.


Atualização: checklist automático de documentos para Aprendiz quando o status for 'Aguardando documentos'.


Atualização: checklist do aprendiz aparece apenas no perfil/modal, e toda atualização registra o usuário responsável.


Atualização: cargos dos usuários adicionados no topo e nos registros de atualização.


Atualização: modal/checklist ajustado, melhor espaçamento e mensagem 'Conectando...' removida.


Atualização: Apps Script ajustado para registrar todas as colunas na planilha, incluindo checklist, cargos, usuário atualizador e histórico de alterações.


URL atual do Apps Script configurada:
https://script.google.com/macros/s/AKfycbyM9b0yfvO1HQjln8tbgKc2tFQVptoxIv-gaKtlAu4HEptlxcsen3NMCNiTePk7QRTT/exec
Deployment ID:
AKfycbyM9b0yfvO1HQjln8tbgKc2tFQVptoxIv-gaKtlAu4HEptlxcsen3NMCNiTePk7QRTT


Correção: layout da tabela ajustado para não quebrar a coluna 'Adicionado por'.

Atualização: cargo removido da interface de 'Atualizado por'. O cargo continua salvo na planilha para auditoria.


Correção de conexão com a planilha aplicada.
URL configurada:
https://script.google.com/macros/s/AKfycbyM9b0yfvO1HQjln8tbgKc2tFQVptoxIv-gaKtlAu4HEptlxcsen3NMCNiTePk7QRTT/exec
