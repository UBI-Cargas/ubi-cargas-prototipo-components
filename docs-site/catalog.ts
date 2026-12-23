import * as agenda from './examples/agenda';
import * as brand from './examples/brand';
import * as data from './examples/data';
import * as feedback from './examples/feedback';
import * as forms from './examples/forms';
import * as freight from './examples/freight';
import * as layout from './examples/layout';
import * as media from './examples/media';
import * as organize from './examples/organize';
import * as services from './examples/services';
import * as templates from './examples/templates';
import type { ComponentType } from 'react';
import { PLAY } from './play';

export const CATEGORIES = ['Frete', 'Marca', 'Formulários', 'Retorno', 'Estrutura', 'Navegação', 'Dados', 'Mídia', 'Agenda e mapas', 'Serviços'] as const;
export type Category = (typeof CATEGORIES)[number];

export interface Play {
  component: ComponentType<any>;
  props: Record<string, unknown>;
  /** Propriedades que viram controles. Sem a lista, todas as simples. */
  only?: string[];
  /** Fundo do palco. */
  wide?: boolean;
}

export interface Entry {
  slug: string;
  name: string;
  category: Category;
  /** Interfaces de props mostradas na aba API. */
  api: string[];
  summary: string;
  examples: [title: string, component: ComponentType][];
  /** Valores iniciais da aba Testar. */
  play?: Play;
  use: string[];
  avoid: string[];
}

type Ex = [string, ComponentType];
const e = (category: Category, name: string, summary: string, examples: Ex[], use: string[], avoid: string[], api = [`${name}Props`]): Entry =>
  ({ slug: name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(), name, category, api, summary, examples, use, avoid, play: PLAY[name] });

export const ENTRIES: Entry[] = [
  e('Formulários', 'Button', 'Dispara uma ação. Vira link quando recebe href.', [['Variações', forms.ButtonVariants], ['Tamanhos', forms.ButtonSizes], ['Ícones e estados', forms.ButtonStates], ['Ação destrutiva', forms.ButtonDestructive]],
    ['Escreva a ação e o objeto: “Publicar frete”.', 'Use um único primary por área da tela.', 'Use o verde do WhatsApp só para abrir conversa.'], ['Rótulos vagos como “OK” e “Clique aqui”.', 'Botão desabilitado sem dizer o que falta.']),
  e('Formulários', 'Input', 'Campo de texto com rótulo, ajuda, erro e máscaras brasileiras.', [['Básico', forms.InputBasic], ['Máscaras', forms.InputMasks], ['Erro e desabilitado', forms.InputError]],
    ['Mantenha o rótulo sempre visível.', 'No erro, diga o que corrigir.', 'Para data, use type="date".'], ['Usar o placeholder no lugar do rótulo.', 'Validar antes de a pessoa terminar de digitar.']),
  e('Formulários', 'Textarea', 'Texto longo, com contador quando há limite.', [['Com limite', forms.TextareaBasic]], ['Use para observações e descrições.'], ['Dados que têm campo próprio, como valor e data.']),
  e('Formulários', 'Select', 'Escolha única em lista curta. Usa o seletor nativo do aparelho.', [['Básico e com erro', forms.SelectBasic]], ['De 4 a 15 opções conhecidas.'], ['Listas longas: use Combobox.', 'Duas ou três opções: use RadioGroup.']),
  e('Formulários', 'Combobox', 'Escolha com busca, única ou múltipla.', [['Uma opção', forms.ComboboxSingle], ['Várias opções', forms.ComboboxMultiple]], ['Cidades, clientes e listas longas.', 'Com onSearch, a busca acontece no servidor.'], ['Listas com menos de 5 opções.']),
  e('Formulários', 'Checkbox', 'Marca itens independentes, com estado parcial.', [['Selecionar todos', forms.CheckboxBasic]], ['Várias escolhas ou um aceite.'], ['Ligar algo na hora: use Toggle.']),
  e('Formulários', 'RadioGroup', 'Uma escolha entre poucas, todas visíveis.', [['Lista', forms.RadioBasic], ['Cartões', forms.RadioCards]], ['Use cartões quando a escolha muda o resto do formulário.'], ['Mais de 5 opções.']),
  e('Formulários', 'Toggle', 'Liga ou desliga com efeito imediato.', [['Básico', forms.ToggleBasic]], ['Preferências que valem na hora.'], ['Formulários com botão Salvar: use Checkbox.']),
  e('Formulários', 'SearchInput', 'Busca com botão de limpar.', [['Básico', forms.SearchBasic]], ['Diga no texto o que dá para buscar.'], ['Usar como campo de cadastro.']),
  e('Formulários', 'ChipGroup', 'Filtros rápidos que ligam e desligam.', [['Filtros', forms.ChipsBasic]], ['Até 6 filtros mais usados.', 'Use single para alternar entre visões.'], ['Mostrar situação: use Badge.']),
  e('Formulários', 'FileUpload', 'Envio por toque, clique ou arraste, com checagem de tipo e tamanho.', [['Um arquivo', forms.UploadBasic], ['Vários arquivos', forms.UploadMultiple]], ['Diga formato, limite e como fotografar.', 'Repita a validação no servidor.'], ['Pedir vários documentos diferentes no mesmo campo.']),

  e('Retorno', 'Alert', 'Aviso fixo dentro da página.', [['Significados', feedback.AlertTones], ['Com ação', feedback.AlertAction]], ['Coloque perto do que causou o aviso.', 'Ofereça o próximo passo.'], ['Mais de um aviso do mesmo tipo empilhado.']),
  e('Retorno', 'Toast', 'Confirmação rápida que some sozinha. Erros ficam até serem fechados.', [['Tipos', feedback.ToastBasic]], ['Confirmar o que acabou de acontecer.', 'Oferecer Desfazer.', 'Coloque ToastProvider uma vez na raiz.'], ['Informação que a pessoa vai precisar reler.'], ['ToastOptions']),
  e('Retorno', 'Modal', 'Janela sobre a tela, como modal, gaveta ou folha inferior.', [['Modal', feedback.ModalBasic], ['Gaveta e folha', feedback.ModalVariants]], ['Tarefa curta que não perde o contexto.', 'Gaveta no painel, folha no app.'], ['Formulário longo: use uma página.', 'Abrir um modal a partir de outro.']),
  e('Retorno', 'ConfirmDialog', 'Pede confirmação antes de algo difícil de desfazer.', [['Ação destrutiva', feedback.ConfirmBasic]], ['Cite o item e a consequência.', 'Repita o verbo no botão.'], ['Confirmar ações reversíveis: use Toast com Desfazer.']),
  e('Retorno', 'Tooltip', 'Dica curta ao passar o mouse ou focar.', [['Básico', feedback.TooltipBasic]], ['Explicar um ícone ou termo.'], ['Informação essencial: no toque a dica não aparece.']),
  e('Retorno', 'Spinner', 'Espera curta, sem previsão.', [['Básico', feedback.SpinnerBasic]], ['Diga o que está carregando.'], ['Carregamento de página: use Skeleton.']),
  e('Retorno', 'Skeleton', 'Ocupa o lugar do conteúdo enquanto carrega.', [['Texto e bloco', feedback.SkeletonBasic]], ['Listas, cartões e tabelas.'], ['Esperas com menos de 300 ms.']),
  e('Retorno', 'StateBox', 'Tela vazia, erro, sem internet e 404.', [['Vazio', feedback.StateEmpty], ['Erro, offline e 404', feedback.StateOthers]], ['Diga o motivo e dê uma saída.'], ['Deixar uma área em branco.']),
  e('Retorno', 'OfflineBar', 'Faixa de conexão perdida, com a hora dos dados.', [['Básico', feedback.OfflineBasic]], ['Mantenha o conteúdo salvo visível.'], ['Bloquear a tela inteira.']),
  e('Retorno', 'CookieBanner', 'Consentimento de cookies, com aceitar e recusar no mesmo peso.', [['Básico', feedback.CookieBasic]], ['Carregue medição e marketing só depois do aceite.'], ['Destacar “Aceitar” e esconder “Recusar”.']),

  e('Estrutura', 'Card', 'Agrupa um assunto, com cabeçalho e rodapé opcionais.', [['Superfícies', layout.CardBasic]], ['Um assunto por cartão.', 'flush para tabelas e listas.'], ['Cartão dentro de cartão: use surface="secondary".']),
  e('Estrutura', 'PageHeader', 'Título da página, contexto e ações.', [['Completo', layout.PageHeaderBasic], ['Simples', layout.PageHeaderSimple]], ['Um por página, com o único h1.'], ['Mais de uma ação primária.']),
  e('Estrutura', 'Topbar', 'Cabeçalho do sistema. Recolhe o menu conforme a largura.', [['Painel', layout.TopbarLight], ['Institucional', layout.TopbarInstitutional]], ['Claro no painel, institucional no app e no admin.'], ['Mais de 7 itens: use Sidebar.']),
  e('Estrutura', 'Sidebar', 'Menu lateral em grupos.', [['Admin', layout.SidebarBasic]], ['Sistemas com muitas seções.'], ['Sites públicos e app.']),
  e('Estrutura', 'BottomNav', 'Navegação principal do app.', [['App', layout.BottomNavBasic]], ['De 3 a 5 destinos.'], ['Colocar ações como “Publicar”.']),
  e('Estrutura', 'Footer', 'Rodapé institucional.', [['Básico', layout.FooterBasic]], ['Site público e landing pages.'], ['Dentro do painel e do app.']),
  e('Estrutura', 'Tabs', 'Alterna conteúdos do mesmo assunto.', [['Com contagem', layout.TabsBasic]], ['De 2 a 5 abas curtas.'], ['Etapas em ordem: use Steps.']),
  e('Estrutura', 'Accordion', 'Perguntas ou detalhes que abrem sob demanda.', [['Um por vez', layout.AccordionBasic]], ['Dúvidas frequentes e detalhes secundários.'], ['Esconder algo que todos precisam ler.']),
  e('Estrutura', 'Steps', 'Progresso em um processo com etapas.', [['Web', layout.StepsBasic], ['App', layout.StepsCompact]], ['De 3 a 6 etapas.', 'compact em telas estreitas.'], ['Processos sem ordem fixa.']),

  e('Navegação', 'Breadcrumb', 'Mostra o caminho até a página.', [['Básico', layout.BreadcrumbBasic]], ['A partir do segundo nível.'], ['No app do motorista.']),
  e('Navegação', 'DropdownMenu', 'Ações secundárias atrás de um botão.', [['Ações do frete', layout.MenuBasic]], ['Ações menos usadas. A destrutiva por último.'], ['Esconder a ação principal.']),
  e('Navegação', 'Pagination', 'Divide listas longas em páginas.', [['Com itens por página', layout.PaginationBasic]], ['Tabelas e listas do painel.'], ['Feed do app: carregue mais ao rolar.']),
  e('Navegação', 'SortControl', 'Escolhe critério e direção da ordem.', [['Básico', layout.SortBasic]], ['Listas em cartões.'], ['Tabelas: ordene pelo cabeçalho.']),
  e('Navegação', 'LinkList', 'Lista de destinos com descrição.', [['Perfil', layout.LinkListBasic]], ['Menus de perfil e configurações.'], ['Menu principal.']),
  e('Navegação', 'CommandSearch', 'Busca geral aberta com Ctrl+K.', [['Básico', layout.CommandBasic]], ['Ligue o atalho com useCommandShortcut.'], ['Única forma de chegar a uma página.']),
  e('Navegação', 'OnThisPage', 'Índice que acompanha a rolagem.', [['Básico', layout.TocBasic]], ['Páginas longas com mais de 3 seções.'], ['Páginas que cabem na tela.']),

  e('Dados', 'Badge', 'Etiqueta de situação.', [['Tons', data.BadgeTones]], ['Texto curto que faça sentido sem a cor.'], ['Botões e filtros: use Button ou ChipGroup.']),
  e('Dados', 'Avatar', 'Pessoa ou empresa, com foto ou iniciais.', [['Variações', data.AvatarBasic]], ['tone="soft" para empresas em listas.'], ['Só a imagem quando o nome não aparece por perto.']),
  e('Dados', 'DataTable', 'Tabela com ordenação, seleção, linhas em árvore e escolha de colunas. No celular, cada linha vira um bloco.', [['Fretes', data.TableBasic], ['Linhas em árvore', organize.TableTree], ['Escolha de colunas', organize.TableColumns], ['Carregando e vazia', data.TableStates]], ['Números alinhados à direita.', 'Com paginação no servidor, ordene no servidor.'], ['Mais de 7 colunas.']),
  e('Dados', 'KpiCard', 'Número importante com contexto.', [['Grupo', data.KpiBasic]], ['Um hero por grupo.', 'Diga o período ou a comparação.'], ['Número sem unidade ou sem referência.']),
  e('Dados', 'Funnel', 'Passagem entre etapas, com a taxa de cada uma.', [['Conversão', data.FunnelBasic]], ['De 3 a 5 etapas em ordem.'], ['Grupos que não derivam um do outro.']),
  e('Dados', 'StatusList', 'Itens com situação e ação.', [['Análise de cadastro', data.StatusListBasic]], ['Filas curtas de trabalho.'], ['Muitas colunas: use DataTable.']),
  e('Dados', 'Timeline', 'Histórico e próximos passos em ordem.', [['Viagem', data.TimelineBasic]], ['Acompanhamento da viagem.'], ['Itens sem data ou ordem.']),
  e('Dados', 'DownloadList', 'Arquivos para baixar.', [['Básico', data.DownloadBasic]], ['Informe formato e tamanho.'], ['Links para páginas: use LinkList.']),
  e('Dados', 'ColumnChart', 'Compara períodos. Várias séries são empilhadas.', [['Uma série', data.ColumnsBasic], ['Empilhado', data.ColumnsStacked]], ['Até 12 períodos.', 'Até 4 séries.'], ['Nomes longos: use RankingChart.']),
  e('Dados', 'LineChart', 'Evolução de um valor no tempo.', [['Valor médio', data.LineBasic]], ['Muitos pontos em sequência.'], ['Categorias sem ordem.']),
  e('Dados', 'RankingChart', 'Ordena do maior para o menor.', [['Rotas', data.RankingBasic]], ['Rotas, cidades e clientes.'], ['Datas.']),
  e('Dados', 'ProportionBar', 'Partes de um total.', [['Canais', data.ProportionBasic]], ['De 2 a 4 partes.'], ['Pizza com muitas fatias.']),
  e('Dados', 'Chat', 'Conversa com pessoas e com a IA, no padrão do atendimento por WhatsApp.', [['Conversa', data.ChatBasic]], ['Marque sempre o que foi escrito pela IA.', 'A sugestão preenche o campo e a pessoa revisa.'], ['Enviar a sugestão da IA sem revisão.'], ['ChatThreadProps', 'ChatComposerProps']),

  e('Frete', 'FreightCard', 'O frete em lista. Para o motorista, começa pelo valor. Para a empresa, pelo código.', [['Motorista', freight.FreightDriver], ['Transportadora', freight.FreightCompany]], ['Use sempre este cartão para listar fretes.'], ['Criar outra ordem de informações.'], ['FreightCardProps', 'Freight']),
  e('Frete', 'FreightStatusBadge', 'Nome e cor oficiais de cada situação.', [['Todas', freight.StatusAll]], ['Fonte única: FREIGHT_STATUS.'], ['Escrever a situação à mão.']),
  e('Frete', 'RouteLine', 'Coleta e entrega. Quadrado é origem, círculo dourado é destino.', [['Vertical', freight.RouteVertical], ['Horizontal', freight.RouteHorizontal]], ['Cidade e UF, sempre.'], ['Inverter as formas ou as cores.']),
  e('Frete', 'Price', 'Valor do frete. Sem valor, mostra “A combinar”.', [['Variações', freight.PriceBasic]], ['Passe null quando não houver valor.'], ['Mostrar R$ 0.']),
  e('Frete', 'PriceBar', 'Valor e ação fixos no rodapé do detalhe.', [['App', freight.PriceBarBasic]], ['Uma única ação.'], ['Telas de lista.']),
  e('Frete', 'SaveButton', 'Salva um frete.', [['Básico', freight.SaveBasic]], ['O marcador significa salvo.'], ['Usar estrela para salvar.']),
  e('Frete', 'Rating', 'Nota em uma linha.', [['Básico', freight.RatingBasic]], ['A estrela significa reputação.'], ['Mostrar nota sem avaliações.']),
  e('Frete', 'Reputation', 'Reputação em destaque no perfil.', [['Perfil', freight.ReputationBasic]], ['Topo do perfil.'], ['Listas: use Rating.']),
  e('Frete', 'VehicleIcon', 'Silhuetas de 15 veículos e 18 carrocerias.', [['Veículos', freight.VehicleIcons]], ['Escreva o nome junto.'], ['Trocar por emoji ou ícone genérico.']),
  e('Frete', 'VehiclePicker', 'Escolha de veículos ou carrocerias, por grupo.', [['Veículos', freight.PickerVehicle], ['Carrocerias', freight.PickerBodywork]], ['Cadastro do motorista e requisitos do frete.'], ['Digitação livre do tipo de veículo.']),
  e('Frete', 'DocumentCard', 'Documento com situação, validade e ação.', [['Situações', freight.DocumentsAll]], ['Calcule a situação com documentStateFromExpiry.', 'Na recusa, diga o motivo.'], ['Mostrar só a cor.']),

  e('Marca', 'Logo', 'Marca do UBI, que troca para a versão branca no tema escuro.', [['Claro e escuro', layout.LogoBasic]], ['Use os arquivos oficiais.', 'Sobre o verde, use a negativa. Em outros fundos escuros, a branca.'], ['Esticar, recolorir ou redesenhar.']),
  e('Marca', 'AnimatedLogo', 'A marca em 12 animações, para abertura, espera e momentos de conquista. Sempre termina no desenho oficial.', [['Variações', brand.LogoAnimations], ['No lugar do giro comum', brand.LogoAsSpinner], ['Aviso ao terminar', brand.LogoAnimatedOnce]],
    ['Uma animação por tela.', 'Uma vez só em aberturas. Em loop, só enquanto algo carrega.', 'Quem pediu menos movimento no aparelho vê a marca parada.'], ['Animar a marca do topo o tempo todo.', 'Usar mais de uma variação na mesma tela.', 'Criar movimento que gire ou deforme a marca parada.']),
  e('Marca', 'Splash', 'Tela de abertura com a marca animada e o avanço.', [['Com avanço', brand.SplashBasic]], ['Mostre só até o sistema responder.', 'Diga o que está acontecendo.'], ['Segurar a abertura para a animação terminar.']),
  e('Marca', 'SystemBrand', 'A marca ao lado do nome do sistema.', [['Lado a lado e empilhado', brand.SystemBrands]], ['Admin, portal e sistemas internos.'], ['Escrever o nome do sistema dentro da marca.']),

  e('Formulários', 'DatePicker', 'Data digitada ou escolhida no calendário.', [['Com limite', agenda.DateBasic]], ['Aceita digitar: é mais rápido para data de nascimento.', 'O valor é sempre AAAA-MM-DD.'], ['Calendário para datas muito distantes.']),
  e('Formulários', 'DateRangePicker', 'Período com atalhos.', [['Relatório', agenda.RangeBasic]], ['Filtros e relatórios.'], ['Uma data só: use DatePicker.']),
  e('Formulários', 'RichTextEditor', 'Texto com negrito, itálico, listas e links.', [['Básico', organize.RichBasic]], ['Descrições longas publicadas no site.', 'Limpe o HTML no servidor também.'], ['Observação curta: use Textarea.']),
  e('Formulários', 'SignaturePad', 'Assinatura com o dedo ou o mouse.', [['Comprovante de entrega', organize.SignatureBasic]], ['Entrega e vistoria.', 'Guarde junto o nome, a data e o local.'], ['Contratos que exigem certificado digital.']),
  e('Formulários', 'DocumentSigner', 'Escolha e aceite de vários documentos para assinar.', [['Contrato e termos', organize.SignerBasic]], ['Ligue onSign ao provedor de assinatura.'], ['Tratar o aceite como assinatura com validade jurídica.']),
  e('Formulários', 'BarcodeScanner', 'Lê código de barras ou QR pela câmera, com digitação como alternativa.', [['Chave do CT-e', organize.ScannerBasic]], ['Mantenha a digitação: nem todo navegador lê pela câmera.', 'Confira o código com validate.'], ['Pedir a câmera antes de a pessoa tocar no botão.']),
  e('Estrutura', 'SearchPage', 'Página de busca pronta: título, filtros, resultados e páginas.', [['Motoristas', organize.SearchPageBasic]], ['Toda listagem com filtro do painel e do admin.'], ['Mais de 4 filtros visíveis: use moreFilters.']),
  e('Estrutura', 'ReportForm', 'Filtros e formato para gerar um relatório.', [['PDF, Excel e CSV', organize.ReportBasic]], ['Relatórios que viram arquivo.'], ['Consulta rápida na tela: use SearchPage.']),
  e('Estrutura', 'CategoryCard', 'Entrada para uma seção, com ícone e resumo.', [['Com destaque', media.CategoryBasic]], ['Página inicial e portais.', 'Um featured por grupo.'], ['Listar registros.']),
  e('Retorno', 'NoticeBar', 'Faixa com um aviso por vez.', [['Vários avisos', media.NoticeBasic]], ['Comunicados gerais.', 'A pessoa troca quando quiser.'], ['Erro que impede o uso: use Alert.']),
  e('Navegação', 'TreeView', 'Itens dentro de itens, com teclado.', [['Regiões', organize.TreeBasic], ['Com ícones', organize.TreeIcons]], ['Regiões, categorias e pastas.'], ['Dois níveis fixos: use Sidebar ou Accordion.'], ['TreeViewProps', 'TreeNode']),
  e('Dados', 'VariationChart', 'Dois períodos lado a lado, com a diferença em destaque.', [['Mês a mês', organize.VariationBasic]], ['Use o mesmo max em cartões vizinhos.', 'lowerIsBetter quando cair é bom.'], ['Mais de dois períodos: use ColumnChart.']),
  e('Dados', 'SortableList', 'Lista que se reordena arrastando ou pelas setas do teclado.', [['Paradas da rota', organize.SortableBasic]], ['Paradas, prioridades e etapas.'], ['Ordenar por um critério: use SortControl.']),
  e('Dados', 'KanbanBoard', 'Cartões que andam entre colunas.', [['Negociações', organize.KanbanBasic]], ['De 3 a 5 etapas.', 'No toque e no teclado, o botão de mover faz o mesmo que arrastar.'], ['Muitos cartões por coluna: use DataTable.']),
  e('Dados', 'OrgChart', 'Estrutura de equipe.', [['Transportadora', organize.OrgBasic]], ['Até 4 níveis.'], ['Estruturas grandes: use TreeView.'], ['OrgChartProps', 'OrgNode']),
  e('Dados', 'ContactList', 'Contatos por setor, com busca, ligação e WhatsApp.', [['Operação', organize.ContactsBasic]], ['Contatos internos e de suporte.'], ['Expor telefone pessoal sem autorização.']),
  e('Mídia', 'Carousel', 'Quadros que deslizam: fotos, cartões ou textos.', [['Fotos', media.CarouselImages], ['Cartões', media.CarouselCards], ['Troca automática', media.CarouselAuto]], ['Conteúdo complementar.', 'Com autoPlay, o botão de pausa aparece sozinho.'], ['Esconder algo importante no terceiro quadro.']),
  e('Mídia', 'PhotoGallery', 'Fotos em grade, com ampliação e seleção.', [['Ampliar', media.PhotosBasic], ['Selecionar', media.PhotosSelect]], ['Fotos do veículo, da carga e da entrega.', 'Descreva cada foto em alt.'], ['Documentos: use DocumentCard.']),
  e('Mídia', 'VideoPlayer', 'YouTube, Vimeo, Google Drive ou arquivo próprio.', [['Vídeo', media.VideoBasic]], ['Só carrega depois do clique.', 'Vídeo próprio precisa de legenda.'], ['Tocar sozinho com som.']),
  e('Mídia', 'VideoGallery', 'Vídeos em grade, que abrem na mesma página.', [['Ajuda', media.VideosBasic]], ['Tutoriais e treinamentos.'], ['Um vídeo só: use VideoPlayer.']),
  e('Mídia', 'NewsList', 'Notícias com data, resumo e imagem.', [['Notícias', media.NewsBasic]], ['Blog e página inicial.'], ['Avisos do sistema: use NoticeBar.']),
  e('Agenda e mapas', 'EventCalendar', 'Agenda por mês ou semana, com os eventos do dia.', [['Coletas', agenda.EventsBasic]], ['Coletas, entregas e vencimentos.'], ['Poucos itens: use DayList.'], ['EventCalendarProps', 'CalendarEvent']),
  e('Agenda e mapas', 'DayList', 'Itens agrupados por mês e dia.', [['Vencimentos', agenda.DaysBasic]], ['Vencimentos, aniversários e próximas coletas.'], ['Itens sem data.']),
  e('Agenda e mapas', 'BrazilMap', 'Mapa dos estados, colorido por valor e clicável.', [['Fretes por estado', agenda.MapStates]], ['Comparar estados.', 'O campo de escolha garante o uso pelo teclado.'], ['Comparar valores exatos: use RankingChart.']),
  e('Agenda e mapas', 'LocationMap', 'Um endereço no mapa, com atalho para a rota.', [['Porto', agenda.LocationBasic]], ['Coleta e entrega.', 'O mapa só carrega depois do clique.'], ['Rastreamento ao vivo.']),
  e('Serviços', 'useConfirm', 'Pergunta antes de agir, em uma linha de código.', [['Encerrar frete', services.ConfirmHook]], ['Coloque ConfirmProvider uma vez na raiz.'], ['Confirmar algo reversível: use Toast com Desfazer.'], ['ConfirmOptions']),
  e('Serviços', 'useLoading', 'Espera global para tarefas demoradas.', [['Sincronizar', services.LoadingHook]], ['Só aparece depois de 300 ms.', 'Diga o que está acontecendo.'], ['Carregar uma lista: use Skeleton.'], ['LoadingApi']),
  e('Serviços', 'useSession', 'Quem está usando e o que pode fazer.', [['Menu da conta', services.SessionHook]], ['Combine com RoleGate.'], ['Confiar só nisto: o servidor confere tudo.'], ['SessionApi', 'SessionUser']),
  e('Serviços', 'createApi', 'Cliente HTTP com tempo limite e erros em português.', [['Erros prontos', services.ApiClient]], ['Um cliente por sistema.', 'Mostre error.message em um Toast ou Alert.'], ['Guardar token no código.'], ['ApiOptions']),
  e('Serviços', 'usePageTitle', 'Título da aba, com contagem de pendências.', [['Com contagem', services.TitleHook]], ['Uma vez por página.'], ['No Next.js com metadata estático.'], []),
  e('Serviços', 'RoleGate', 'Mostra o conteúdo conforme o perfil.', [['Por perfil', freight.RoleBasic]], ['Esconder ações que o perfil não tem.'], ['Usar como segurança: o servidor precisa checar também.']),
  e('Serviços', 'Documentos', 'Formatar e validar CPF, CNPJ, placa e chave de CT-e.', [['Teste com o seu', services.DocumentFormats]], ['Valide de novo no servidor.'], ['Mostrar CPF completo: use maskCPF.'], []),
  e('Serviços', 'Valores', 'Dinheiro, peso, distância, telefone e CEP.', [['Teste com o seu', services.ValueFormats]], ['Todo número na tela passa por aqui.'], ['Montar "R$" à mão.'], []),
  e('Serviços', 'Datas', 'Data, hora, tempo relativo e dias que faltam.', [['Formatos', services.DateFormats]], ['Guarde datas em AAAA-MM-DD.'], ['new Date("2026-12-28"): muda o dia por causa do fuso.'], []),
  e('Serviços', 'Textos', 'Nome próprio, corte, só letras, só números, valor ausente e link seguro.', [['Teste com o seu', services.TextFormats]], ['safeUrl em todo link vindo de usuário.'], ['Cortar texto sem jeito de ler o resto.'], []),
];

export const TEMPLATES: { slug: string; name: string; summary: string; component: ComponentType }[] = [
  { slug: 'lista-de-fretes', name: 'Lista de fretes', summary: 'Painel da transportadora: indicadores, busca, filtros e cartões.', component: templates.ListaDeFretes },
  { slug: 'publicar-frete', name: 'Publicar frete', summary: 'Formulário em etapas.', component: templates.PublicarFrete },
  { slug: 'app-do-motorista', name: 'App do motorista', summary: 'Busca de fretes no celular.', component: templates.AppDoMotorista },
  { slug: 'login', name: 'Login', summary: 'Entrada do portal, com a marca animada.', component: templates.Login },
  { slug: 'detalhe-do-frete', name: 'Detalhe do frete', summary: 'Rota, requisitos, interessados e acompanhamento.', component: templates.DetalheDoFrete },
  { slug: 'site-publico', name: 'Site público', summary: 'Página inicial com chamada, seções, notícias e rodapé.', component: templates.SitePublico },
  { slug: 'central-de-conversas', name: 'Central de conversas', summary: 'Lista de conversas, mensagens e dados do motorista.', component: templates.CentralDeConversas },
  { slug: 'agenda-e-relatorios', name: 'Agenda e relatórios', summary: 'Coletas do mês, variação e geração de arquivo.', component: templates.AgendaERelatorios },
];

export const FOUNDATIONS = [
  { slug: 'comecar', name: 'Começar' }, { slug: 'regras', name: 'Regras do padrão' }, { slug: 'produto', name: 'Regras de produto' }, { slug: 'cores', name: 'Cores' }, { slug: 'tipografia', name: 'Tipografia' },
  { slug: 'espaco-e-forma', name: 'Espaço e forma' }, { slug: 'marca-e-icones', name: 'Marca e ícones' }, { slug: 'formatadores', name: 'Formatadores' }, { slug: 'para-ias', name: 'Para IAs' }, { slug: 'novidades', name: 'Novidades' },
];
