<meta charset="utf-8"/>

<link rel="stylesheet" href="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/css/bootstrap.min.css"/>
<link rel="stylesheet" href="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/css/font-awesome.min.css"/>
<link rel="stylesheet" href="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/css/fullcalendar.min.css" />
<link rel="stylesheet" href="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/css/fullcalendar.print.css" media="print"/>

<script type="text/javascript" src="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/js/jquery-1.9.1.js"></script>
<script type="text/javascript" src="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/js/moment.min.js"></script>
<script type="text/javascript" src="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/js/fullcalendar.min.js"></script>
<script type="text/javascript" src="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/js/pt.js"></script>
<script type="text/javascript" src="https://pt.sps.automotive.local/departments/logistica/SiteAssets/data_CargaDescarga/js/bootstrap.min.js"></script>

<style type="text/css">
    /* 1. Ocultar APENAS o Breadcrumb (Caminho) */
    #ctl00_PlaceHolderTitleBreadcrumb,
    #s4-breadcrumb,
    #s4-breadcrumbRootNode,
    span[id*="PlaceHolderTitleBreadcrumb"],
    .ms-breadcrumb-top,
    .ms-breadcrumb-box,
    .ms-breadcrumbDropdownMenu,
    #DeltaTopNavigation .ms-breadcrumb {
        display: none !important;
    }

    /* 2. Ocultar a Barra de Pesquisa do SharePoint */
    #DeltaPlaceHolderSearchArea,
    #searchInputBox,
    .ms-mpSearchBox,
    #ctl00_PlaceHolderSearchArea {
        display: none !important;
    }

    /* 2b. Ocultar a barra lateral esquerda nativa do SharePoint (Quick Launch: caminhos e
           ligações) e dar essa largura à página. O logótipo fica invisível mas a ocupar o seu
           lugar, para a linha do título manter a altura (o acerto .main mais abaixo continua certo).
           Para voltar a mostrar o logótipo, apagar a regra de #siteIcon. */
    #sideNavBox,
    #s4-leftpanel,
    .ms-core-sideNavBox-removeLeftMargin #sideNavBox {
        display: none !important;
    }
    #contentBox,
    #s4-leftpanel ~ #MSO_ContentTable,
    .ms-core-sideNavBox-removeLeftMargin {
        margin-left: 20px !important;
    }
    #siteIcon,
    .ms-siteicon-a,
    .ms-siteicon-img {
        visibility: hidden !important;
    }

    /* 3. Ocultar apenas o TEXTO do título nativo do SharePoint (usamos agora o nosso próprio
          título, mais abaixo). Importante: NÃO escondemos o contentor/linha à volta (ex:
          #s4-titlerow, .ms-titleArea), porque esse contentor também tem o logótipo da barra
          lateral — escondê-lo apagava o logo também. */
    #DeltaPlaceHolderPageTitleInTitleArea,
    #ctl00_PlaceHolderPageTitleInTitleArea_TitleText,
    .ms-core-pageTitle,
    #pageTitle {
        display: none !important;
        height: 0 !important;
        min-height: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
    }

    /* Reserva de espaço que sobra mesmo depois de colapsar os elementos acima (ex: padding
       fixo do contentor de conteúdo do SharePoint). Ajusta este valor (mais negativo = sobe
       mais) se ainda sobrar espaço em branco. */
    .main { margin-top: -110px !important; }

    .calendar-button { margin-bottom: 5px; margin-right: 4px; min-width: 90px; font-weight: bold; }

    .infowise-icon { width: 11px; height: 11px; display: inline-block; vertical-align: middle; flex-shrink: 0; }

    /* ===== CARTÕES DOS REGISTOS (iguais em todas as áreas) =====
       Fundo branco + faixa lateral com a cor do Status. Os !important são necessários para
       sobrepor os estilos base do FullCalendar (.fc-event) nas áreas OPA/OPT. */
    .pp-card { position: relative; display: block; background-color: #fff !important; color: #1a1a1a !important;
               border: 1px solid #e2e8f0 !important; border-left: 5px solid #b5b5b5 !important; border-radius: 6px !important;
               padding: 7px 8px 6px !important; margin: 0 0 6px 0 !important; box-shadow: 0 1px 3px rgba(0,0,0,0.08);
               cursor: pointer; text-align: left; font-size: 12px !important; line-height: 1.25 !important; text-decoration: none !important;
               white-space: normal; transition: box-shadow 0.15s; }
    .pp-card:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.18); color: #1a1a1a !important; }
    #calendarsContainer .fc-day-grid-event.pp-card { margin: 4px 5px 4px 5px !important; }
    .pp-card { text-align: center !important; }
    .pp-top { position: relative; display: block; text-align: center; padding: 0 2px; min-height: 18px; }
    .pp-top.com-icone { padding-left: 20px; }
    .pp-top .pp-icone-ensaio { position: absolute; top: 2px; left: -2px; font-size: 14px; color: #1d4ea8; }
    /* Prioridade como "badge" pousado no rebordo de cima do cartão: não ocupa a linha do KA */
    .pp-top .pp-prio { position: absolute; top: -25px; right: 2px; margin-left: 0; border: 2px solid #fff; box-sizing: content-box; z-index: 2; }
    .pp-card.com-prio { padding-top: 13px !important; margin-top: 12px !important; }
    #calendarsContainer .fc-day-grid-event.pp-card.com-prio { margin-top: 13px !important; }
    /* KA sempre numa linha; se não couber, ajustarKA() reduz o tamanho da letra */
    .pp-ka { font-size: 13px; font-weight: 700; letter-spacing: 0.2px; white-space: nowrap; overflow: hidden; }
    .pp-continua { color: #333; font-size: 11px; margin-right: 5px; }
    .pp-prio { flex: none; margin-left: 6px; min-width: 20px; height: 20px; border-radius: 10px; background-color: #1f2937; color: #fff; font-size: 11px; font-weight: 700; text-align: center; line-height: 20px; padding: 0 5px; }
    .pp-status { display: inline-flex; align-items: center; margin-top: 5px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; padding: 2px 7px 2px 6px; border-radius: 10px; background-color: #f0f0f0; color: #555; }
    .pp-status i { width: 8px; height: 8px; border-radius: 50%; display: inline-block; margin-right: 5px; background-color: #9a9a9a; }
    .pp-tag-ensaio { display: inline-flex; align-items: center; margin-top: 5px; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px; padding: 2px 7px; border-radius: 10px; background-color: #e8f0fd; color: #1d4ea8; }
    .pp-tag-ensaio .fa { margin-right: 4px; }
    .pp-chips { display: flex; flex-wrap: wrap; justify-content: center; margin-top: 6px; padding-top: 6px; border-top: 1px solid rgba(0,0,0,0.08); }
    .pp-chip { display: inline-flex; align-items: center; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 4px; margin: 0 4px 4px 0; white-space: nowrap; }
    .pp-chip .fa { margin-right: 4px; font-size: 10px; }
    /* Etiquetas de validação em branco com contorno colorido, para se lerem sobre o fundo do cartão */
    /* Validações em cor sólida (contorno branco para se destacarem sobre o fundo do cartão) */
    .pp-chip.ok   { background-color: #1fa84a; color: #fff; box-shadow: 0 0 0 1px #fff; }
    .pp-chip.nok  { background-color: #e02424; color: #fff; box-shadow: 0 0 0 1px #fff; }
    .pp-chip.pend { background-color: #ffd54a; color: #4a3a00; box-shadow: 0 0 0 1px #fff; }
    .pp-chip.na   { background-color: #fff; color: #6b7280; box-shadow: inset 0 0 0 1px #c9ced6; }
    .pp-metrics { margin-top: 2px; font-size: 11px; color: #222; font-weight: 600; }
    .pp-metrics b { color: #000; }

    /* Cores por Status (faixa lateral + rótulo) — aplicadas a cartões e legenda */
    .st-planeado     { border-left-color: #7a7a7a !important; }
    .st-planeado .pp-status     { color: #444; }     .st-planeado .pp-status i     { background-color: #7a7a7a; }
    .st-preparada    { border-left-color: #f26b0f !important; }
    .st-preparada .pp-status    { color: #a3420a; }  .st-preparada .pp-status i    { background-color: #f26b0f; }
    .st-emcurso      { border-left-color: #e6b800 !important; }
    .st-emcurso .pp-status      { color: #6b5300; }  .st-emcurso .pp-status i      { background-color: #e6b800; }
    .st-produzido    { border-left-color: #1f9e1f !important; }
    .st-produzido .pp-status    { color: #176e17; }  .st-produzido .pp-status i    { background-color: #1f9e1f; }
    .st-interrompido { border-left-color: #d90000 !important; }
    .st-interrompido .pp-status { color: #b00000; }  .st-interrompido .pp-status i { background-color: #d90000; }
    .st-ensaio       { border-left-color: #3b78e7 !important; }
    /* Fundo suave na cor do Status (cartões e legenda) */
    .pp-card.st-planeado,     .legend-card.st-planeado     { background-color: #d2d2d2 !important; }
    .pp-card.st-preparada,    .legend-card.st-preparada    { background-color: #ffb073 !important; }
    .pp-card.st-emcurso,      .legend-card.st-emcurso      { background-color: #ffe04d !important; }
    .pp-card.st-produzido,    .legend-card.st-produzido    { background-color: #8fdc6e !important; }
    .pp-card.st-interrompido, .legend-card.st-interrompido { background-color: #ff8080 !important; }
    .pp-card.st-ensaio,       .legend-card.st-ensaio       { background-color: #a9c7f7 !important; }
    /* Extrato por CC + KA (ideia F) */
    /* Parcial e Por recuperar: magenta com riscas (incompleto, a falta transita), bem diferente do
       vermelho sólido do Interrompido */
    .st-parcial      { border-left-color: #b0127a !important; }
    .st-parcial .pp-status { color: #8e0e62; }  .st-parcial .pp-status i { background-color: #b0127a; }
    .pp-card.st-parcial,      .legend-card.st-parcial      { background: repeating-linear-gradient(135deg, #f9d3ea 0 9px, #f3bfe0 9px 18px) !important; }
    .pp-card.st-porrecuperar, .legend-card.st-porrecuperar { background: #fff !important; border: 2px dashed #b0127a !important; border-left: 5px solid #b0127a !important; }
    .pp-card.st-porrecuperar.em-curso, .legend-card.st-porrecuperar.em-curso { background: #ffe04d !important; border-color: #b0127a !important; }
    .pp-card.st-porrecuperar.em-curso .pp-porrec { color: #6b5300; }
    .pp-conta { display: grid; grid-template-columns: 1fr auto; gap: 0 8px; font-size: 11px; margin-top: 3px; color: #222; }
    .pp-conta .her { color: #8e0e62; font-weight: 700; }
    .pp-conta .adi { color: #176e17; font-weight: 700; }
    .pp-conta .tot { font-weight: 800; border-top: 1px solid rgba(0,0,0,.25); padding-top: 1px; }
    .pp-badges { margin-top: 3px; display: flex; flex-wrap: wrap; gap: 3px; justify-content: center; }
    .pp-badge { font-size: 10px; font-weight: 800; border-radius: 9px; padding: 1px 7px; color: #fff; white-space: nowrap; }
    .pp-badge.mal { background: #b0127a; } .pp-badge.bem { background: #1f9e1f; } .pp-badge.info { background: #6c757d; }
    .pp-barra { height: 6px; border-radius: 3px; background: rgba(0,0,0,.15); overflow: hidden; margin-top: 3px; }
    .pp-barra i { display: block; height: 100%; background: #1f9e1f; }
    .pp-porrec { font-size: 11px; font-weight: 700; color: #8e0e62; text-align: center; margin-top: 2px; }
    .ext-tab { width: 100%; font-size: 12.5px; margin-top: 4px; }
    .ext-tab td { padding: 2px 4px; } .ext-tab td:last-child { text-align: right; font-weight: 700; }
    .ext-tab tr.tot td { border-top: 1px solid #ccc; font-weight: 800; }
    .ext-nota { font-size: 11.5px; color: #666; margin-top: 4px; }
    .pp-card { border-top-color: rgba(0,0,0,0.10) !important; border-right-color: rgba(0,0,0,0.10) !important; border-bottom-color: rgba(0,0,0,0.10) !important; }
    /* Rótulos (status / ensaio) em branco por cima do fundo colorido */
    .pp-card .pp-status, .legend-card .pp-status,
    .pp-card .pp-tag-ensaio, .legend-card .pp-tag-ensaio { background-color: #fff !important; }

    /* Legenda no mesmo formato dos cartões */
    .legend-sec { font-size: 11px; font-weight: bold; color: #555; margin: 0 0 6px 0; }
    .legend-sec.sep { margin-top: 14px; padding-top: 10px; border-top: 1px solid #edf2f7; }
    .legend-card { background-color: #fff; border: 1px solid #e2e8f0; border-left: 5px solid #b5b5b5; border-radius: 6px; padding: 5px 8px 6px; margin-bottom: 6px; }
    .legend-card .pp-status, .legend-card .pp-tag-ensaio { margin-top: 0; }
    .legend-chips .pp-chip { display: flex; margin: 0 0 5px 0; font-size: 11px; padding: 4px 8px; }
    .legend-prio { display: flex; align-items: center; background-color: #fff; border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px; font-size: 11px; font-weight: 600; color: #333; line-height: 1.3; }
    .legend-prio .pp-prio { margin: 0 8px 0 0; }
    .legend-prio small { font-weight: 600; color: #777; }

    .legend-panel { background-color: #fcfcfc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .legend-header { font-size: 14px; font-weight: 700; color: #2d3748; padding-bottom: 8px; margin-bottom: 12px; border-bottom: 2px solid #edf2f7; text-transform: uppercase; letter-spacing: 0.5px; }
    .legend-row { display: flex; align-items: center; width: 100%; padding: 8px 12px; margin-bottom: 6px; border-radius: 4px; font-size: 11px; font-weight: bold; color: #000; box-shadow: inset 0 -1px 0 rgba(0,0,0,0.1); }
    .legend-row i { margin-right: 8px; font-size: 13px; width: 14px; text-align: center; }
    .legend-row small { font-weight: 600; margin-left: auto; color: #333; }
    .legend-row-status { display: flex; align-items: center; width: 100%; padding: 6px 10px; margin-bottom: 4px; border-radius: 4px; font-size: 11px; font-weight: 600; color: #333; background-color: #fff; border: 1px solid #e2e8f0; }
    .legend-row-status img { margin-right: 10px; width: 13px; height: 13px; }

    .bg-planeado { background-color: #b5b5b5; color: #000; }
    .bg-preparada { background-color: #f58231; color: #fff; }
    .bg-emcurso { background-color: #ffe119; color: #000; }
    .bg-produzido { background-color: #33CC00; color: #fff; }
    .bg-interrompido { background-color: #ff0000; color: #fff; }
    .bg-ensaio { background-color: #8bb3f2; color: #000; }

    .modal-section-title { font-size: 12px; font-weight: bold; color: #0056b3; text-transform: uppercase; border-bottom: 1px dashed #ddd; padding-bottom: 3px; margin-top: 0 !important; margin-bottom: 8px; width: 100%; }
    .modal-metadata-label { font-weight: bold; color: #444; font-size: 12px; margin-bottom: 4px; padding-right: 0; text-overflow: ellipsis; overflow: hidden; white-space: nowrap; }
    .modal-metadata-value { color: #000; font-size: 12px; margin-bottom: 8px; font-weight: 600; padding-left: 5px; }
    .cc-title { font-size: 1.1rem; font-weight: bold; color: #333; margin-right: 15px; white-space: nowrap; }
    .unidade-button { margin-bottom: 5px; margin-right: 4px; min-width: 90px; font-weight: bold; }
    .filtro-dica { font-size: 13px; color: #8a8984; font-style: italic; margin-bottom: 5px; }
    .sem-selecao { margin: 6px 0 14px; padding: 12px 16px; text-align: center; color: #6f6e69; font-size: 15px; border: 1px dashed #cfd4da; border-radius: 8px; background: #fafafa; }
    .sem-selecao .fa { margin-right: 6px; color: #8a8984; }


    .area-button { margin-bottom: 5px; margin-right: 4px; min-width: 90px; font-weight: bold; }

    /* ===== Barra de ferramentas COMUM a todos os calendários ===== */
    .cal-toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; flex-wrap: wrap; }
    .cal-toolbar-lado { display: flex; align-items: center; flex: 1 1 0; }
    .cal-toolbar-dir { justify-content: flex-end; }
    .cal-toolbar .btn { font-weight: bold; }
    .cal-titulo { font-size: 20px; font-weight: bold; color: #222; text-align: center; white-space: nowrap; padding: 0 12px; }
    .cal-contagem { font-size: 12px; color: #666; white-space: nowrap; }

    /* ===== Gráfico Planeado vs Produzido (por baixo do calendário) =====
       O gráfico e a tabela ocupam a largura toda (sem margens laterais) para as colunas dos
       dias ficarem alinhadas com as do calendário, que são medidas no ecrã. */
    .gk { margin-top: 18px; border-top: 2px solid #d9d8d2; padding: 12px 0 8px; background: #fff; }
    .gk-cab { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; flex-wrap: wrap; }
    .gk-titulo { font-size: 16px; font-weight: 700; color: #222; }
    .gk-sub { font-size: 12px; color: #666; margin: 2px 0 8px; }
    .gk-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 4px; }
    .gk-chip { border: 1px solid #c9ced6; border-radius: 14px; padding: 3px 11px; font-size: 12.5px; font-weight: 700; color: #52514e; background: #fff; cursor: pointer; }
    .gk-chip:hover { border-color: #6c757d; }
    .gk-chip.on { background: #6c757d; border-color: #6c757d; color: #fff; }
    /* Seletor de KA quando há muitos KAs */
    .gk-ctrl { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin-bottom: 4px; }
    .gk-ctrl-lbl { font-size: 12px; color: #6f6e69; font-weight: 700; margin-right: 4px; }
    .gk-dd { position: relative; display: inline-block; }
    .gk-dd-btn { border: 1px solid #c9ced6; border-radius: 6px; background: #fff; padding: 4px 10px; font-size: 13px; font-weight: 700; color: #333; cursor: pointer; min-width: 220px; text-align: left; }
    .gk-dd-btn .fa { float: right; margin-top: 3px; color: #8a8984; }
    .gk-dd-btn.on { border-color: #6c757d; background: #6c757d; color: #fff; }
    .gk-dd-btn.on .fa { color: #fff; }
    .gk-dd-menu { display: none; position: absolute; top: 100%; left: 0; margin-top: 4px; width: 340px; background: #fff; border: 1px solid #d9d8d2; border-radius: 8px; box-shadow: 0 6px 18px rgba(0,0,0,.15); z-index: 20; padding: 8px; }
    .gk-dd.aberto .gk-dd-menu { display: block; }
    .gk-dd-pesq, .gk-filtro { width: 100%; border: 1px solid #c9ced6; border-radius: 6px; padding: 5px 9px; font-size: 13px; }
    .gk-filtro { width: 220px; }
    .gk-dd-lista { max-height: 300px; overflow-y: auto; margin-top: 6px; }
    .gk-dd-item { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 5px 8px; border-radius: 5px; font-size: 13px; font-weight: 700; color: #333; cursor: pointer; }
    .gk-dd-item:hover { background: #f1f3f5; }
    .gk-dd-item.on { background: #e7f1ff; color: #0056b3; }
    .gk-dd-item small { font-weight: 400; color: #8a8984; }
    .gk-dd-item .gk-pct { min-width: 40px; text-align: center; font-size: 11px; }
    .gk-dd-vazio { padding: 8px; font-size: 12.5px; color: #8a8984; font-style: italic; }
    .gk-ordem .btn { font-size: 12px; font-weight: 700; padding: 2px 9px; }
    .gk-tabela tr.gk-linha { cursor: pointer; }
    .gk-tabela tr.gk-linha:hover td { background-color: rgba(0,123,255,.05); }
    .gk-tabela tr.gk-sel td.gk-kacel { color: #0056b3; box-shadow: inset 3px 0 #007bff; }
    .gk-mais { display: flex; align-items: center; gap: 12px; margin-top: 6px; font-size: 12.5px; color: #6f6e69; }
    .gk-mais .btn { font-size: 12px; font-weight: 700; padding: 2px 10px; }
    .gk-graf { position: relative; }
    .gk-graf svg { display: block; overflow: visible; }
    .gk-dica { position: absolute; pointer-events: none; background: #fff; border: 1px solid #d9d8d2; border-radius: 6px; box-shadow: 0 2px 8px rgba(0,0,0,.12); padding: 7px 10px; font-size: 12px; line-height: 1.5; white-space: nowrap; display: none; z-index: 5; }
    .gk-corpo { position: relative; }
    .gk-legenda { display: flex; flex-direction: column; gap: 5px; font-size: 12px; color: #52514e; position: absolute; top: 0; }
    .gk-legenda .gk-leg-sec { font-size: 11px; font-weight: 700; color: #555; margin-top: 6px; text-transform: uppercase; }
    .gk-rodape { display: flex; flex-wrap: wrap; gap: 8px 28px; font-size: 11.5px; color: #8a8984; margin: 8px 0 4px; }
    .gk-rodape .gk-cores { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 14px; }
    .gk-rodape .gk-cores span { display: inline-flex; align-items: center; gap: 5px; color: #52514e; }
    .gk-sw-cor { width: 14px; height: 12px; border-radius: 2px; display: inline-block; border: 1px solid rgba(0,0,0,.08); }
    .gk-legenda span { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
    .gk-sw-dash { width: 22px; border-top: 2px dashed #6f6e69; display: inline-block; }
    .gk-sw-line { width: 22px; border-top: 2.5px solid #2a78d6; display: inline-block; }
    .gk-sw-bar { width: 14px; height: 10px; background: #2a78d6; opacity: .3; border-radius: 2px; display: inline-block; }
    .gk-sw-hoje { width: 14px; height: 10px; border: 2px solid #007bff; display: inline-block; box-sizing: border-box; }
    .gk-nota { font-size: 11.5px; color: #8a8984; margin: 10px 0 4px; }
    .gk-tabela { border-collapse: collapse; table-layout: fixed; font-size: 12.5px; margin-top: 10px; }
    .gk-tabela td, .gk-tabela th { padding: 6px 6px; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .gk-tabela th { font-size: 11.5px; font-weight: 700; color: #52514e; background: #f8f9fa; border-bottom: 1px solid #d9d8d2; }
    .gk-tabela td { border-bottom: 1px solid #eceae4; }
    .gk-tabela td.gk-kacel { text-align: left; font-weight: 700; color: #1a1a1a; }
    .gk-tabela tr.gk-total td { font-weight: 700; border-top: 2px solid #d9d8d2; }
    .gk-tabela .gk-gap { border-bottom: none; background: none; }
    .gk-tabela .gk-res { background: #fafaf8; }
    .gk-tabela .gk-res-1 { border-left: 2px solid #d9d8d2; }
    .gk-tabela .gk-big { display: block; font-size: 13.5px; font-weight: 700; color: #1a1a1a; }
    .gk-tabela .gk-small { display: block; font-size: 11px; color: #6f6e69; margin-top: 1px; }
    .gk-c-ok { background: #e1f3e5; } .gk-c-warn { background: #fff0c2; } .gk-c-bad { background: #fcdcdc; } .gk-c-over { background: #edcfbf; }
    .gk-pct { display: inline-block; min-width: 44px; padding: 2px 7px; border-radius: 10px; color: #fff; font-weight: 700; font-size: 12px; }
    .gk-tabela tr.gk-ka td { text-align: left; padding: 8px 6px 2px; border-top: 1px solid #eceae4; font-size: 12.5px; color: #52514e; }
    .gk-tabela tr.gk-ka td b.gk-nome { color: #1a1a1a; font-size: 13px; margin-right: 10px; }
    .gk-tabela tr.gk-ka.gk-total td { border-top: 2px solid #d9d8d2; }
    .gk-tabela tr.gk-val td { padding-bottom: 8px; }
    .gk-tabela .p { color: #8a8984; }
    .gk-tabela td.gk-fut .gk-big { color: #8f8e88; font-weight: 600; }
    .gk-tabela td.gk-fut .gk-small { color: #a8a7a1; }
    .gk-prov { color: #b26b00; font-weight: 700; margin-right: 2px; }
    .gk-tabela .gk-conf { color: #b26b00; margin-left: 3px; }
    .ohf-porpreencher { color: #b26b00; font-style: italic; }
    /* Hydra: quantidade provisória (até ficar gravada na Qtd Produzida) */
    .pp-tag-hydra { display: inline-block; font-size: 10px; font-weight: 700; color: #6d28d9; border: 1px solid #c4b5fd; background: #f5f3ff; border-radius: 3px; padding: 0 4px; margin-left: 4px; vertical-align: 1px; cursor: help; }
    .legend-bolas { display: flex; flex-direction: column; gap: 5px; font-size: 12px; font-weight: 700; color: #333; }
    .legend-bolas span { display: flex; align-items: center; gap: 8px; } .legend-bolas .pp-bola { width: 14px; height: 14px; }
    .pp-bolas { display: flex; justify-content: center; gap: 5px; margin: 3px 0 2px; }
    .pp-bola { display: inline-block; width: 12px; height: 12px; border-radius: 50%; border: 1px solid rgba(0,0,0,.25); }
    .pp-bola.ok { background: #1f9e1f; } .pp-bola.nok { background: #e02424; } .pp-bola.pend { background: #ffd54a; } .pp-bola.na { background: #fff; }
    .pp-seg { position: relative; display: flex; height: 12px; border-radius: 4px; overflow: hidden; margin: 5px 0 3px; background: rgba(255,255,255,.55); }
    .pp-seg i { display: block; height: 100%; }
    .pp-seg .sf { background: #1f9e1f; } .pp-seg .sc { background: #7fd18f; }
    .pp-seg .sh { background: repeating-linear-gradient(135deg, #b0127a 0 4px, #d24fa4 4px 8px); }
    .pp-seg .sr { background: rgba(0,0,0,.14); }
    /* K5: mosaico 2 × 2 (Planeado · Por fazer / Feito · Falta), a Falta pintada */
    .pp-q4 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 3px; margin-top: 3px; text-align: center; }
    .pp-q4 .q4 { display: flex; flex-direction: column; line-height: 1.1; min-width: 0; background: rgba(255,255,255,.72); border-radius: 5px; padding: 2px 0 3px; }
    .pp-q4 small { font-size: 9px; font-weight: 700; color: rgba(0,0,0,.6); white-space: nowrap; overflow: hidden; }
    .pp-q4 b { font-size: 13px; font-weight: 800; color: #111; white-space: nowrap; }
    .pp-q4 .qf b { color: #146c14; } .pp-q4 .q4l { grid-column: 1 / span 2; }
    .pp-q4 .qx { background: #8e0e62; } .pp-q4 .qx small { color: #f7d3ea; } .pp-q4 .qx b { color: #fff; }
    .pp-q4 .qok { background: #1f9e1f; } .pp-q4 .qok small { color: #d6f5d6; } .pp-q4 .qok b { color: #fff; }
    .pp-nums { text-align: center; font-size: 11px; font-weight: 700; color: #222; line-height: 1.35; }
    .pp-nums .dir { display: block; font-size: 10.5px; }
    .pp-nums .h { font-weight: 600; color: #555; }
    .pp-nums .mag, .pp-conta .mag { color: #8e0e62; } .pp-nums .ok { color: #176e17; }
    .pp-hydra-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #7c3aed; margin-left: 3px; vertical-align: 1px; }
    /* Edição no popup (OHF) */
    .ohf-edicao { margin-top: 12px; padding-top: 10px; border-top: 1px solid #eee; }
    .ed-campo { margin-bottom: 8px; }
    .ed-campo label { display: block; font-size: 11px; font-weight: 700; color: #555; margin-bottom: 2px; }
    .ed-campo .form-control { font-size: 12px; }
    .ed-oculto { display: none !important; }
    .ed-opcoes { display: flex; flex-wrap: wrap; gap: 6px; }
    .ed-op { cursor: pointer; opacity: 0.45; transition: opacity 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease; }
    .ed-op:hover { opacity: 0.8; }
    .ed-op.ativo { opacity: 1; box-shadow: 0 0 0 2px #fff, 0 0 0 4px #0056b3 !important; }
    .ed-op:focus { outline: none; }
    .ed-op:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #0056b3 !important; }
    .ed-opcoes-status .ed-op { margin: 0; padding: 4px 8px; border-top: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0; border-bottom: 1px solid #e2e8f0; }
    .ed-opcoes .pp-chip.ed-op { margin: 0; font-size: 11px; padding: 4px 8px; border: none; }
    .ed-acoes { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
    .ed-acoes .btn { font-weight: 700; font-size: 12px; }
    #edMensagem { margin-right: auto; font-size: 12px; color: #6f6e69; }
    #edMensagem.ok { color: #176e17; font-weight: 700; }
    #edMensagem.erro { color: #b00000; font-weight: 700; }
    #btnEditarItem.btn-ohf-form { background: none !important; border: none !important; color: #0056b3 !important; min-width: 0 !important; font-weight: 600 !important; text-decoration: underline; }
    .ohf-ajuda { font-size: 11px; color: #6f6e69; padding: 6px 15px 0; line-height: 1.35; }
    .ohf-ajuda b { color: #52514e; }
    .ed-auto { display: inline-block; cursor: default; }
    /* Ficha do popup (linhas com extrato) */
    .fx-cab { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; margin-bottom: 10px; }
    .fx-t { font-size: 17px; font-weight: 800; color: #111; } .fx-s { font-size: 12px; color: #666; margin-top: 2px; }
    .fx-pill { border-radius: 12px; padding: 3px 11px; font-weight: 800; font-size: 12px; white-space: nowrap; border-left: none !important; }
    .fx-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .fx-tile { border-radius: 8px; padding: 8px 6px; text-align: center; background: #f1f3f5; }
    .fx-tile .n { font-size: 24px; font-weight: 900; line-height: 1.1; } .fx-tile .l { font-size: 11px; color: #555; font-weight: 700; }
    .fx-tile.feito { background: #e8f5e9; } .fx-tile.feito .n { color: #176e17; }
    .fx-tile.falta { background: #fdeef6; } .fx-tile.falta .n { color: #8e0e62; }
    .fx-tile.bem { background: #e8f5e9; } .fx-tile.bem .n { color: #176e17; }
    .fx-conta { font-size: 12.5px; margin: 9px 0 2px; color: #222; } .fx-conta .mag { color: #8e0e62; font-weight: 700; }
    .fx-nota { font-size: 12px; margin-top: 3px; } .fx-nota.mag { color: #8e0e62; font-weight: 700; } .fx-nota.ok { color: #176e17; font-weight: 700; } .fx-nota.rit { color: #7a5b00; }
    .fx-sem { margin-top: 10px; border: 1px solid #e5e7eb; border-radius: 6px; padding: 5px 10px; }
    .fx-sem summary { font-weight: 800; font-size: 12.5px; cursor: pointer; color: #0b5ed7; }
    .fx-sem table { width: 100%; font-size: 12px; margin-top: 5px; border-collapse: collapse; }
    .fx-sem td, .fx-sem th { padding: 3px 5px; border-bottom: 1px solid #f0f0f0; } .fx-sem th { color: #666; font-weight: 700; text-align: left; }
    .fx-sem td.n { text-align: right; } .fx-sem tr.atual td { background: #fff3c4; font-weight: 700; } .fx-sem tr.semplano td { color: #777; }
    .fx-rodape { font-size: 11px; color: #888; margin-top: 8px; }
    .fx-sbar { position: relative; height: 12px; background: #f3f4f6; border-radius: 3px; }
    .fx-sbar .neg { position: absolute; right: 50%; top: 0; bottom: 0; background: repeating-linear-gradient(135deg, #b0127a 0 4px, #d24fa4 4px 8px); border-radius: 3px 0 0 3px; }
    .fx-sbar .pos { position: absolute; left: 50%; top: 0; bottom: 0; background: #1f9e1f; border-radius: 0 3px 3px 0; }
    .fx-sbar .zero { position: absolute; left: 50%; top: -2px; bottom: -2px; width: 2px; background: #111; }
    .fx-lista { width: 100%; font-size: 12.5px; margin-top: 10px; border-collapse: collapse; }
    .fx-lista td { padding: 4px 6px; border-bottom: 1px solid #f0f0f0; } .fx-lista td.n { text-align: right; font-weight: 800; }
    .fx-lista tr.tot td { border-top: 2px solid #ddd; font-weight: 800; }
    .ed-auto-nota { font-size: 11px; color: #6f6e69; margin-top: 4px; }
    /* Hoje: uma só moldura azul à volta da coluna inteira, como no calendário */
    .gk-tabela th.gk-hoje { box-shadow: inset 2px 0 #007bff, inset -2px 0 #007bff, inset 0 2px #007bff; color: #007bff; }
    .gk-tabela td.gk-hoje { box-shadow: inset 2px 0 #007bff, inset -2px 0 #007bff; }
    .gk-tabela tr:last-child td.gk-hoje { box-shadow: inset 2px 0 #007bff, inset -2px 0 #007bff, inset 0 -2px #007bff; }
    .gk-desvio-neg { color: #e02424; font-weight: 700; }
    .gk-desvio-pos { color: #1fa84a; font-weight: 700; }
    .gk-estado { display: inline-block; font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 9px; color: #fff; margin-left: 6px; }
    .gk-vazio { font-size: 13px; color: #8a8984; padding: 18px 0 6px; }

    /* ===== Grelha comum (usada pela vista de turnos e imitada no FullCalendar) ===== */
    .turnos-grid { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .turnos-grid th, .turnos-grid td { border: 1px solid #ddd; vertical-align: top; padding: 4px; }
    .turnos-grid thead th { background-color: #f8f9fa; text-align: center; font-size: 13px; padding: 6px 4px; }
    .turnos-grid thead th.turno-col-label { width: 115px; }
    .turnos-grid th.turno-label { width: 115px; text-align: left; vertical-align: middle; padding: 6px 8px; }
    .turno-label .turno-nome { font-weight: bold; font-size: 13px; display: block; }
    .turno-label .turno-icone { font-size: 15px; width: 18px; margin-right: 6px; text-align: center; }
    .turno-label .turno-horas { display: block; padding-left: 24px; }
    .turno-label .turno-horas { font-size: 11px; color: #555; font-weight: 600; }
    .turnos-grid td.turno-celula { height: 200px; }
    .turnos-grid tbody tr + tr th, .turnos-grid tbody tr + tr td { border-top: 2px solid #999; }
    /* Hoje: uma só moldura azul à volta do dia inteiro (cabeçalho + todos os turnos) */
    .turnos-grid thead th.hoje { color: #007bff; border: 2px solid #007bff; border-bottom-width: 1px; border-bottom-color: #ddd; }
    .turnos-grid td.hoje { border-left: 2px solid #007bff; border-right: 2px solid #007bff; }
    .turnos-grid tbody tr:last-child td.hoje { border-bottom: 2px solid #007bff; }

    /* Faixas dos turnos ligeiramente mais suaves, para dar destaque aos cartões */
    .turno-manha { background-color: #fff9e0; }
    .turno-tarde { background-color: #ffecd8; }
    .turno-noite { background-color: #e6eaf6; }
    .turno-sem   { background-color: #f3f3f3; }


    /* ===== FullCalendar (OPA / OPT) adaptado ao estilo da grelha acima ===== */
    #calendarsContainer .fc-toolbar { display: none; }                       /* usamos a barra comum */
    #calendarsContainer .fc-unthemed th,
    #calendarsContainer .fc-unthemed td,
    #calendarsContainer .fc-unthemed thead,
    #calendarsContainer .fc-unthemed tbody,
    #calendarsContainer .fc-unthemed .fc-row { border-color: #ddd; }
    #calendarsContainer .fc th.fc-day-header { background-color: #f8f9fa; font-size: 13px; font-weight: bold; padding: 6px 4px; }
    #calendarsContainer .fc th.fc-day-header.fc-today { color: #007bff; }
    #calendarsContainer .fc th.fc-week-number { background-color: #f8f9fa; font-size: 12px; }
    #calendarsContainer .fc-unthemed .fc-bg td.fc-today { background: transparent; box-shadow: inset 0 0 0 2px #007bff; }
    #calendarsContainer .fc-day-top.fc-today .fc-day-number { color: #007bff; font-weight: bold; }

    /* =====================================================================================
       VERSÃO DE TESTE (3) · «Calendário limpo»: cartões brancos que enchem com o feito,
       um número por cartão, popup com anel de progresso e mini-calendário do KA
       ===================================================================================== */
    .turnos-grid { border-collapse: separate !important; border-spacing: 6px; background: #fff; border-radius: 14px; }
    .turnos-grid th, .turnos-grid td { border: none !important; }
    .turnos-grid thead th { background: #fff !important; text-align: left !important; font-weight: 600; color: #475467; font-size: 12.5px !important; padding: 2px 6px 4px !important; }
    .turnos-grid thead th .dt { display: block; font-size: 20px; font-weight: 700; color: #101828; line-height: 1.1; }
    .turnos-grid thead th.hoje, .turnos-grid thead th.hoje .dt { color: #155eef !important; }
    .turnos-grid thead th.turno-col-label { color: #98a2b3; font-weight: 600; }
    .turnos-grid th.turno-label { background: #fff !important; text-align: center !important; padding: 6px 2px !important; border-radius: 12px; cursor: pointer; }
    .turnos-grid th.turno-label.turno-noite { background: #e6eaf6 !important; } .turnos-grid th.turno-label.turno-manha { background: #fff4cc !important; }
    .turnos-grid th.turno-label.turno-tarde { background: #ffe5cc !important; } .turnos-grid th.turno-label.turno-sem { background: #f2f4f7 !important; }
    .turnos-grid th.turno-label:hover { box-shadow: inset 0 0 0 2px rgba(21,94,239,.35); }
    .turnos-grid th.turno-label.foco, .turnos-grid thead th.col-dia.foco { box-shadow: inset 0 0 0 2px #155eef; }
    .turnos-grid thead th.col-dia { cursor: pointer; border-radius: 10px; } .turnos-grid thead th.col-dia:hover { background: #f5f8ff !important; }
    .turnos-grid .foco-x { display: inline-block; margin-left: 6px; font-size: 11px; font-weight: 800; color: #155eef; }
    .turnos-grid thead th.sub-cc { font-size: 12px !important; color: #344054; font-weight: 700; padding: 0 6px 2px !important; }
    .turnos-grid thead th.sub-cc small { display: block; font-weight: 500; color: #98a2b3; font-size: 10.5px; }
    .turnos-grid thead th.sub-area { font-size: 10.5px !important; text-transform: uppercase; letter-spacing: .5px; color: #98a2b3; border-bottom: 2px solid #eaecf0 !important; padding: 0 6px 2px !important; }
    .turnos-grid td.turno-celula.maxi { height: auto; min-height: 150px; }
    .cel-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(175px, 1fr)); gap: 0 6px; }
    .c7-org { position: relative; font-size: 10.5px; font-weight: 600; color: #667085; margin-top: -1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .foco-dica { font-size: 11.5px; color: #98a2b3; margin: 2px 6px 0; }
    .sem-selecao.it-passos { text-align: left; font-size: 13.5px; color: #344054; padding: 14px 20px; background: #f9fafb; border: 1px solid #eaecf0; border-left: 4px solid #155eef; }
    .it-passos .it-tit { font-weight: 800; font-size: 14.5px; color: #101828; margin-bottom: 6px; } .it-passos .it-tit .fa { color: #155eef; margin-right: 6px; }
    .it-passos ol { margin: 0 0 6px 18px; padding: 0; } .it-passos li { margin: 3px 0; line-height: 1.4; }
    .it-passos .it-nota { font-size: 12px; color: #667085; }
    /* Dia dividido por CC: Área como título + CC em cartão com contador (proposta C) */
    .turnos-grid thead th.sub-area { border-bottom: none !important; text-transform: none; letter-spacing: 0; padding: 2px 2px 4px !important; }
    .turnos-grid thead th.sub-area span { display: block; font-size: 18px; font-weight: 800; color: #101828; border-left: 4px solid #155eef; padding-left: 8px; line-height: 1.2; }
    .turnos-grid thead th.sub-area small { font-size: 11.5px; color: #475467; font-weight: 600; margin-left: 6px; }
    .turnos-grid thead th.sub-cc { padding: 0 0 4px !important; }
    .turnos-grid thead th.sub-cc span { display: flex; justify-content: space-between; align-items: center; gap: 6px; background: #fff; border: 1.5px solid #344054; border-radius: 10px; padding: 5px 9px; }
    .turnos-grid thead th.sub-cc b { font-size: 14px; color: #101828; white-space: nowrap; }
    .turnos-grid thead th.sub-cc i { font-style: normal; font-size: 11px; font-weight: 800; color: #fff; background: #c11574; border-radius: 999px; padding: 0 7px; white-space: nowrap; }
    .turnos-grid thead th.sub-cc i.ok { background: #12b76a; }
    .turnos-grid thead th.sep-area { border-left: 2px dashed #98a2b3 !important; padding-left: 6px !important; }
    .turno-label .turno-simbolo { display: block; line-height: 0; margin-bottom: 4px; }
    .turno-label .turno-nome { font-size: 12.5px !important; color: #344054; }
    .turno-label .turno-horas { padding-left: 0 !important; font-size: 10.5px !important; color: #98a2b3 !important; font-weight: 500 !important; }
    .turnos-grid td.turno-celula { background: #f7f8fa !important; border-radius: 12px; padding: 6px !important; height: 150px; }
    .turnos-grid td.turno-celula.hoje { background: #f0f5ff !important; }
    .turnos-grid td.turno-celula.agora { background: #e8f0ff !important; box-shadow: inset 0 0 0 2px #84adff; }
    /* Cartão */
    .pp-card.c7, .pp-card.c7[class*="st-"] { background: #fff !important; border: none !important; border-left: 3px solid #98a2b3 !important; border-radius: 10px !important;
        box-shadow: 0 1px 2px rgba(16,24,40,.10), 0 0 0 1px rgba(16,24,40,.06) !important; padding: 6px 8px 7px 9px !important; margin: 0 0 6px 0 !important; text-align: left !important; overflow: visible; }
    #calendarsContainer .fc-day-grid-event.pp-card.c7 { margin: 4px 5px !important; }
    .pp-card.c7:hover { box-shadow: 0 4px 10px rgba(16,24,40,.16), 0 0 0 1px rgba(16,24,40,.08) !important; }
    .pp-card.c7.st-preparada { border-left-color: #ef6820 !important; }
    .pp-card.c7.st-emcurso { border-left-color: #f79009 !important; box-shadow: 0 0 0 1.5px #fec84b, 0 2px 6px rgba(247,144,9,.20) !important; }
    .pp-card.c7.st-produzido { border-left-color: #12b76a !important; }
    .pp-card.c7.st-parcial { border-left-color: #c11574 !important; }
    .pp-card.c7.st-interrompido { border-left-color: #f04438 !important; }
    .pp-card.c7.st-porrecuperar { border: 1.5px dashed #e478b4 !important; border-left: 3px solid #c11574 !important; box-shadow: none !important; }
    .pp-card.c7.st-porrecuperar.em-curso { box-shadow: 0 0 0 1.5px #fec84b !important; }
    .c7-fw { position: absolute; left: 0; top: 0; right: 0; bottom: 0; border-radius: 0 10px 10px 0; overflow: hidden; pointer-events: none; }
    .c7-fw i { position: absolute; top: 0; bottom: 0; }
    .c7-fw .f-ok { background: #d1fadf; } .c7-fw .f-cur { background: #fef0c7; } .c7-fw .f-lack { background: #fce7f6; }
    .c7-h, .c7-n { position: relative; }
    .c7-h { display: flex; align-items: center; gap: 5px; }
    .c7-h .pp-ka { flex: 1; min-width: 0; font-size: 12px; font-weight: 700; color: #344054; text-align: left; }
    .c7-h .pp-bolas { margin: 0; gap: 3px; } .c7-h .pp-bola { width: 8px; height: 8px; border: none; }
    .c7-prio { flex: none; font-size: 10px; font-weight: 800; background: #1f2937; color: #fff; border-radius: 8px; padding: 0 6px; line-height: 15px; }
    .c7-n { display: flex; align-items: baseline; gap: 5px; margin-top: 2px; flex-wrap: wrap; }
    .c7-n b { font-size: 21px; font-weight: 800; letter-spacing: -.5px; line-height: 1.05; color: #101828; }
    .c7-n small { font-size: 11px; color: #475467; font-weight: 600; }
    .c7-n b.n-ok { color: #067647; } .c7-n b.n-mag { color: #c11574; } .c7-n b.n-amb { color: #b54708; } .c7-n b.n-mut { color: #98a2b3; }
    .c7-n .c7-de { font-size: 13px; font-weight: 700; color: #667085; margin-left: -2px; }
    .c7-n small.l-mag, .c7-n small.l-amb { font-size: 11px; }
    .c7-n small.l-mag { color: #c11574; font-weight: 800; } .c7-n small.l-amb { color: #b54708; font-weight: 800; } .c7-n small.l-ok { color: #067647; font-weight: 800; }
    .c7-chip { margin-left: auto; font-size: 10.5px; font-weight: 800; border-radius: 6px; padding: 0 5px; }
    .c7-chip.mag { color: #c11574; background: #fdf2fa; } .c7-chip.ok { color: #067647; background: #ecfdf3; }
    .c7-sub { position: relative; font-size: 10.5px; font-weight: 700; color: #c11574; }
    .pp-card.c7 .pp-hydra-dot { margin-left: 0; }
    /* Legenda com o mesmo aspeto */
    .legend-card[class*="st-"] { background: #fff !important; border: 1px solid #eaecf0 !important; border-left: 3px solid #98a2b3 !important; border-radius: 8px; }
    .legend-card.st-preparada { border-left-color: #ef6820 !important; } .legend-card.st-emcurso { border-left-color: #f79009 !important; box-shadow: 0 0 0 1px #fec84b; }
    .legend-card.st-produzido { border-left-color: #12b76a !important; background: linear-gradient(90deg, #d1fadf 70%, #fff 70%) !important; }
    .legend-card.st-parcial { border-left-color: #c11574 !important; background: linear-gradient(90deg, #d1fadf 45%, #fce7f6 45%) !important; }
    .legend-card.st-interrompido { border-left-color: #f04438 !important; }
    .legend-card.st-porrecuperar { border: 1.5px dashed #e478b4 !important; border-left: 3px solid #c11574 !important; }
    .legend-card.st-emcurso { background: linear-gradient(90deg, #fef0c7 40%, #fff 40%) !important; }
    .legend-card .pp-status { background: transparent !important; }
    /* Popup */
    #modalDetalhes .modal-content { border-radius: 18px !important; border: none !important; box-shadow: 0 24px 48px -12px rgba(16,24,40,.28) !important; overflow: hidden; }
    #modalDetalhes .modal-header { background: #fff !important; border-bottom: 1px solid #f2f4f7 !important; }
    .c7-cab { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
    .c7-t { font-size: 18px; font-weight: 700; color: #101828; } .c7-s { font-size: 12.5px; color: #667085; margin-top: 2px; }
    .c7-pill { border-radius: 999px; padding: 3px 11px; font-size: 12px; font-weight: 700; white-space: nowrap; background: #f2f4f7; color: #344054; border: none !important; }
    .c7-pill.st-emcurso { background: #fffaeb; color: #b54708; } .c7-pill.st-produzido { background: #ecfdf3; color: #067647; }
    .c7-pill.st-parcial, .c7-pill.st-porrecuperar { background: #fdf2fa; color: #c11574; } .c7-pill.st-preparada { background: #fef6ee; color: #b93815; }
    .c7-pill.st-interrompido { background: #fef3f2; color: #b42318; }
    .c7-ring { display: flex; gap: 22px; align-items: center; padding: 12px 2px 4px; }
    .c7-anel { flex: none; }
    .c7-rows { flex: 1; font-size: 13px; }
    .c7-rows div { display: flex; justify-content: space-between; gap: 10px; padding: 5px 0; border-bottom: 1px solid #f2f4f7; }
    .c7-rows div:last-child { border-bottom: none; } .c7-rows span { color: #667085; } .c7-rows b { white-space: nowrap; }
    .c7-sec { padding: 10px 0 2px; border-top: 1px solid #f2f4f7; margin-top: 8px; }
    .c7-sec h4 { margin: 0 0 8px; font-size: 11px; text-transform: uppercase; letter-spacing: .6px; color: #98a2b3; font-weight: 700; }
    .c7-vals { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 13px; color: #101828; }
    .c7-vals span { display: flex; align-items: center; gap: 6px; } .c7-vals small { color: #98a2b3; }
    .c7-mini { display: grid; grid-template-columns: 50px repeat(7, minmax(0, 1fr)); gap: 4px; font-size: 10.5px; color: #98a2b3; text-align: center; }
    .c7-mini .q { height: 40px; border-radius: 7px; background: #f2f4f7; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.15; overflow: hidden; }
    .c7-mini .q b { font-size: 12px; font-weight: 800; } .c7-mini .q small { font-size: 9.5px; font-weight: 600; opacity: .9; white-space: nowrap; }
    .c7-mini .q.m-ok { background: #12b76a; color: #fff; } .c7-mini .q.m-parc { background: #c11574; color: #fff; }
    .c7-mini .q.m-cur { background: #f79009; color: #fff; } .c7-mini .q.m-fut { background: #fff; border: 1px dashed #d0d5dd; color: #475467; }
    .c7-mini .q.m-sp { background: #d1fadf; color: #067647; } .c7-mini .q.m-sel { box-shadow: 0 0 0 2px #155eef; }
    .c7-mini .tl { text-align: right; padding-right: 4px; line-height: 40px; white-space: nowrap; } .c7-mini .dh { font-weight: 700; }
    .c7-nota { font-size: 12px; color: #475467; margin-top: 6px; } .c7-nota.mag { color: #c11574; font-weight: 600; } .c7-nota.ok { color: #067647; font-weight: 600; }

    /* Popup (teste 3): validações editáveis no bloco «Validações»; da Preparação só fica o Guardar */
    #ohfEdicao.c7-modo { margin-top: 4px; padding-top: 0; border-top: none; }
    #ohfEdicao.c7-modo .modal-section-title, #ohfEdicao.c7-modo > .row { display: none !important; }
    .c7-valsed { display: flex; flex-direction: column; gap: 7px; }
    .c7-vl { display: flex; align-items: center; gap: 8px; font-size: 13px; }
    .c7-vl .pp-bola { width: 12px; height: 12px; border: none; flex: none; }
    .c7-vl .pp-bola.st-planeado { background: #98a2b3; } .c7-vl .pp-bola.st-preparada { background: #ef6820; }
    .c7-vn { width: 120px; flex: none; color: #101828; }
    .c7-ops { display: flex; gap: 5px; flex-wrap: wrap; }
    .c7-op { border: 1px solid #d0d5dd; background: #fff; color: #475467; border-radius: 999px; padding: 2px 11px; font-size: 12px; font-weight: 600; cursor: pointer; line-height: 1.5; }
    .c7-op:hover { border-color: #98a2b3; }
    .c7-op.on.ok { background: #12b76a; border-color: #12b76a; color: #fff; }
    .c7-op.on.nok { background: #f04438; border-color: #f04438; color: #fff; }
    .c7-op.on.pend { background: #fdb022; border-color: #fdb022; color: #4a3a00; }
    .c7-op.on.na, .c7-op.on.s-plan { background: #475467; border-color: #475467; color: #fff; }
    .c7-op.on.s-prep { background: #ef6820; border-color: #ef6820; color: #fff; }

    /* Ensaio de ferramenta (E1): mesmo formato dos cartões de produção, em azul */
    .pp-card.c7.st-ensaio { border-left-color: #2e90fa !important; }
    .ens-ic { flex: none; width: 18px; height: 18px; border-radius: 50%; background: #2e90fa; display: inline-flex; align-items: center; justify-content: center; }
    .c7-n b.n-ens { color: #175cd3; } .c7-n b.n-ens + small { color: #175cd3; }
    .ens-hora { position: relative; display: inline-block; margin-top: 3px; font-size: 10.5px; font-weight: 800; letter-spacing: .3px; text-transform: uppercase; color: #175cd3; background: #eff8ff; border-radius: 6px; padding: 1px 7px; }
    .ens-hora b { font-size: 13px; letter-spacing: 0; }
    .legend-card.st-ensaio { border-left-color: #2e90fa !important; }
    .legend-card .pp-tag-ensaio { background: transparent !important; color: #175cd3; }

    /* Planeamento: modo de arrastar, janelas e secção do popup */
    .plan-modo { border: 1.5px solid #155eef; color: #155eef; background: #fff; border-radius: 8px; padding: 3px 11px; font-weight: 700; font-size: 12.5px; margin-right: 10px; cursor: pointer; }
    .plan-modo.on { background: #155eef; color: #fff; }
    #shiftCalendar.modo-plan .turno-evento[draggable="true"] { cursor: grab; outline: 1.5px dashed #84adff; outline-offset: 1px; }
    #shiftCalendar.modo-plan td.turno-celula.drop-ok { box-shadow: inset 0 0 0 2px #12b76a !important; background: #ecfdf3 !important; }
    #shiftCalendar.modo-plan td.turno-celula.drop-sobre { box-shadow: inset 0 0 0 3px #067647 !important; background: #d1fadf !important; }
    .plan-dlg-fundo { position: fixed; top: 0; right: 0; bottom: 0; left: 0; background: rgba(16,24,40,.45); z-index: 2000; display: flex; align-items: center; justify-content: center; }
    .plan-dlg { width: 440px; max-width: 92vw; background: #fff; border-radius: 16px; box-shadow: 0 24px 48px -12px rgba(16,24,40,.35); padding: 18px 20px; font-size: 13.5px; color: #344054; }
    .plan-dlg-t { font-size: 17px; font-weight: 800; color: #101828; margin-bottom: 8px; }
    .plan-dlg-x { line-height: 1.5; }
    .plan-dlg-l { display: block; font-weight: 700; margin: 12px 0 4px; } .plan-dlg-l span { font-weight: 500; color: #98a2b3; }
    .plan-dlg textarea { width: 100%; border: 1px solid #d0d5dd; border-radius: 8px; padding: 6px 8px; font-size: 13px; }
    .plan-dlg textarea.erro { border-color: #f04438; box-shadow: 0 0 0 3px rgba(240,68,56,.15); }
    .plan-dlg-b { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
    .plan-btn { border: 1px solid #d0d5dd; background: #fff; color: #344054; border-radius: 8px; padding: 5px 12px; font-weight: 700; font-size: 12.5px; cursor: pointer; }
    .plan-btn.pri { background: #155eef; border-color: #155eef; color: #fff; }
    .plan-toast { position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%); z-index: 2100; background: #101828; color: #fff; border-radius: 12px; padding: 10px 14px; font-size: 13px; display: flex; gap: 12px; align-items: center; box-shadow: 0 12px 24px rgba(16,24,40,.3); }
    .plan-toast .plan-btn { background: transparent; color: #84caff; border-color: #475467; }
    .plan-sec .plan-linha { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; font-size: 13px; color: #475467; }
    .plan-sec .plan-l { font-weight: 700; color: #344054; }
    .plan-sec select { border: 1px solid #d0d5dd; border-radius: 8px; padding: 4px 6px; font-size: 12.5px; }
    .plan-sec .plan-dica { font-size: 11.5px; color: #98a2b3; }
    .plan-sec .plan-fechado { background: #ecfdf3; color: #067647; border-radius: 10px; padding: 8px 10px; font-size: 13px; font-weight: 700; margin-bottom: 8px; }
    .plan-sec .plan-fechado span { font-weight: 500; color: #344054; }
</style>

<div class="main mt-1" style="font-family: Arial, sans-serif;">
    <div class="container-fluid">
        <h2 style="margin: 4px 0 16px 4px; font-size:25px; font-weight:700; color:#1a1a1a; letter-spacing:0.3px;">Production Plan &amp; Monitoring System</h2>
        <div class="row">
            <div class="col-md-10">
                <div class="d-flex flex-wrap align-items-center mb-1" id="linhaUnidades">
                    <span class="cc-title">Unidade:</span>
                    <div id="unidadeButtonsContainer" class="d-flex flex-wrap align-items-center"></div>
                </div>

                <div class="d-flex flex-wrap align-items-center mb-1">
                    <span class="cc-title">Áreas:</span>
                    <div id="areaButtonsContainer" class="d-flex flex-wrap align-items-center"></div>
                </div>

                <div class="d-flex flex-wrap justify-content-between align-items-center mb-2">
                    <div class="d-flex flex-wrap align-items-center">
                        <span class="cc-title">Centros de Custo:</span>
                        <!-- Botões de CC gerados dinamicamente a partir dos dados das 3 listas -->
                        <div id="ccButtonsContainer" class="d-flex flex-wrap align-items-center"></div>
                    </div>

                </div>

                <hr style="margin-top: 6px; margin-bottom: 10px;"/>

                <!-- Barra de ferramentas comum (navegação, título, 5/7 dias, Mês/Semana) -->
                <div id="calToolbar"></div>
                <!-- Calendários FullCalendar (OPA/OPT) criados dinamicamente: um por Área + CC -->
                <div id="calendarsContainer"></div>
                <!-- Vista semanal por turnos (áreas da lista OHF) -->
                <div id="shiftCalendar" style="display:none;"></div>
                <!-- Sem Centro de Custo escolhido: o calendário fica escondido -->
                <div id="semSelecao" class="sem-selecao it-passos" style="display:none;">
                    <div class="it-tit"><i class="fa fa-list-ol"></i> Como consultar o plano de produção</div>
                    <ol>
                        <li>Escolha a <b>Unidade</b> e/ou a <b>Área</b>: o calendário aparece logo, com todos os Centros de Custo da seleção.</li>
                        <li><i>(Opcional)</i> Escolha um <b>Centro de Custo</b> para ver só essa máquina.</li>
                        <li>No calendário, carregue num <b>turno</b> (à esquerda) ou num <b>dia</b> (em cima) para o ver em grande; carregue num cartão para ver o detalhe.</li>
                    </ol>
                    <div class="it-nota">Por baixo do calendário fica o resumo da seleção: gráfico e tabela Planeado vs Produzido por KA.</div>
                </div>
            </div>

            <div class="col-md-2" style="border-left: 1px solid #e2e8f0; padding-left: 15px; margin-top: 0;">
                <div class="legend-panel">
                    <div class="legend-header"><i class="fa fa-tags"></i> Legendas</div>

                    <!-- STATUS: só os estados que existem na seleção (Unidade / Área / CC) e na semana mostrada -->
                    <!-- PRIORIDADE: primeira legenda, sempre visível em qualquer área -->
                    <div id="legendaPrioridade">
                        <div class="legend-sec">PRIORIDADE:</div>
                        <div class="legend-prio"><span class="pp-prio">1</span><span>Ordem de produção no dia/turno<br/><small>1 = mais prioritário</small></span></div>
                    </div>

                    <div id="legendaStatus">
                        <div class="legend-sec sep">STATUS:</div>
                        <div class="legend-vazio" style="display:none;font-size:11px;color:#888;font-style:italic;">Sem registos nesta seleção.</div>
                        <div data-estado="planeado" class="legend-card st-planeado"><span class="pp-status"><i></i>Planeado</span></div>
                        <div data-estado="preparada" class="legend-card st-preparada"><span class="pp-status"><i></i>Preparada</span></div>
                        <div data-estado="emcurso" class="legend-card st-emcurso"><span class="pp-status"><i></i>Em curso</span></div>
                        <div data-estado="produzido" class="legend-card st-produzido"><span class="pp-status"><i></i>Produzido</span></div>
                        <div data-estado="parcial" class="legend-card st-parcial" title="Turno fechado abaixo de 85% do que havia a fazer: o que falta passa para a linha seguinte do mesmo KA"><span class="pp-status"><i></i>Parcial (falta transita)</span></div>
                        <div data-estado="porrecuperar" class="legend-card st-porrecuperar" title="Falta de turnos anteriores sem nova linha planeada desse KA"><span class="pp-status"><i></i>Por recuperar</span></div>
                        <div data-estado="arecuperar" class="legend-card st-porrecuperar em-curso" title="Falta de turnos anteriores a ser produzida neste turno"><span class="pp-status"><i></i>A recuperar</span></div>
                        <div data-estado="interrompido" class="legend-card st-interrompido"><span class="pp-status"><i></i>Interrompido</span></div>
                    </div>

                    <!-- Só nas áreas OPA / OPT -->
                    <div id="legendaProducao">
                        <div class="legend-sec sep">ENGENHARIA:</div>
                        <div class="legend-card st-ensaio"><span class="pp-tag-ensaio"><i class="fa fa-flask"></i>Ensaio Ferramenta</span></div>

                        <div class="legend-sec sep">VALIDAÇÕES:</div>
                        <div class="legend-bolas">
                            <span><i class="pp-bola ok"></i>OK</span>
                            <span><i class="pp-bola nok"></i>NOK</span>
                            <span><i class="pp-bola pend"></i>Pendente</span>
                        </div>
                    </div>

                </div>
            </div>
        </div>
        <!-- Planeado vs Produzido acumulado da semana (Área + CC + semana do calendário).
             Ocupa a largura toda: os dias ficam por baixo do calendário e o resumo e a legenda
             por baixo da coluna das Legendas. -->
        <div class="row"><div class="col-12" id="graficoKA"></div></div>
    </div>
</div>

<div class="modal fade" id="modalDetalhes" tabindex="-1" role="dialog" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered" role="document" style="max-width: 600px;">
        <div class="modal-content" style="border-radius: 6px; border: 1px solid #bbb; box-shadow: 0 4px 12px rgba(0,0,0,0.15);">
            <div class="modal-header" style="border-bottom: 1px solid #eee; padding: 12px 20px; background-color: #f8f9fa;">
                <h4 class="modal-title" id="modalTitle" style="font-weight: bold; color: #222; font-size: 16px;">Detalhes da Operação</h4>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close" style="font-size: 1.5rem; background: none; border: none; line-height: 1;">&times;</button>
            </div>
            <div class="modal-body" style="padding: 15px 20px; font-family: Arial, sans-serif;">
                <div id="fichaOHF" style="display:none;"></div>
                <div class="row" id="modalLinhaBase">
                    <div class="col-6" id="colEsquerda" style="border-right: 1px solid #eee;">
                        <div class="modal-section-title">Dados Base</div>
                        <div class="row">
                            <div class="col-6 modal-metadata-label">Material (KA):</div>
                            <div class="col-6 modal-metadata-value" id="lblKA">-</div>

                            <div class="col-6 modal-metadata-label">Centro Custo:</div>
                            <div class="col-6 modal-metadata-value" id="lblCC">-</div>

                            <div class="col-6 modal-metadata-label" id="lblStatusLabel">Status:</div>
                            <div class="col-6 modal-metadata-value" id="lblStatus">-</div>

                            <div class="col-6 modal-metadata-label">Data:</div>
                            <div class="col-6 modal-metadata-value" id="lblData">-</div>

                            <div class="col-6 modal-metadata-label" id="lblTurnoLabel" style="display:none;">Turno:</div>
                            <div class="col-6 modal-metadata-value" id="lblTurno" style="display:none;">-</div>
                        </div>
                    </div>

                    <div class="col-6" id="colDireita">
                        <div id="containerValidacoes">
                            <div class="modal-section-title" id="lblValidacoesTitle">Validações</div>
                            <div class="row">
                                <div class="col-6 modal-metadata-label" id="lblVal1Label">Ferramenta:</div>
                                <div class="col-6 modal-metadata-value" id="lblPopFerramenta">-</div>

                                <div class="col-6 modal-metadata-label" id="lblVal2Label">Matéria-Prima:</div>
                                <div class="col-6 modal-metadata-value" id="lblPopDispMP">-</div>

                                <div class="col-6 modal-metadata-label" id="lblVal3Label">Abastecimento:</div>
                                <div class="col-6 modal-metadata-value" id="lblPopAbastecida">-</div>
                            </div>
                        </div>

                        <div id="containerMétricas">
                            <div class="modal-section-title" id="rightSectionTitle">PLANEAMENTO</div>
                            <div class="row" id="rowMétricasProducao">
                                <div class="col-7 modal-metadata-label">Horas Prod. Plan.:</div>
                                <div class="col-5 modal-metadata-value" id="lblHorasPlan">-</div>

                                <div class="col-7 modal-metadata-label">Qtd Planeada:</div>
                                <div class="col-5 modal-metadata-value" id="lblQtdPlan">-</div>

                                <div class="col-7 modal-metadata-label">Qtd Produzida:</div>
                                <div class="col-5 modal-metadata-value" id="lblQtdProd">-</div>

                                <div class="col-7 modal-metadata-label">Falta Produzir:</div>
                                <div class="col-5 modal-metadata-value" id="lblFaltaProd">-</div>

                                <div class="col-7 modal-metadata-label">Qtd Mínima:</div>
                                <div class="col-5 modal-metadata-value" id="lblQtdMin">-</div>

                                <div class="col-7 modal-metadata-label">MP Necessária:</div>
                                <div class="col-5 modal-metadata-value" id="lblMPNecessaria">-</div>

                                <div class="col-7 modal-metadata-label">MP Mínima:</div>
                                <div class="col-5 modal-metadata-value" id="lblMPMinima">-</div>
                            </div>
                            <div class="row" id="rowMétricasEnsaio" style="display:none;">
                                <div class="col-7 modal-metadata-label">Qtd. Ensaio:</div>
                                <div class="col-5 modal-metadata-value" id="lblQtdEnsaio">-</div>
                            </div>
                            <div class="row" id="rowMetricasOHF" style="display:none;">
                                <div class="col-12" style="padding:0 15px;"><div class="modal-section-title" id="lblTurnoTitle">Este turno</div></div>
                                <div class="col-7 modal-metadata-label">Horas Prod. Plan.:</div>
                                <div class="col-5 modal-metadata-value" id="lblHorasPlanOHF">-</div>

                                <div class="col-7 modal-metadata-label">Qtd Planeada:</div>
                                <div class="col-5 modal-metadata-value" id="lblQtdPlanOHF">-</div>

                                <div class="col-7 modal-metadata-label" title="Quantidade produzida neste turno, registada pelo operador (campo Qtd Produzida)">Qtd Produzida:</div>
                                <div class="col-5 modal-metadata-value" id="lblQtdProdOHF">-</div>

                                <div class="col-7 modal-metadata-label">Falta Produzir:</div>
                                <div class="col-5 modal-metadata-value" id="lblFaltaOHF">-</div>

                                <div class="col-12" id="extratoOHF" style="display:none;padding:0 15px;"></div>
                                <div class="col-12 mt-2" style="padding:0 15px;"><div class="modal-section-title" id="lblSeqTitle" style="display:none;">Sequência</div></div>
                                <div class="col-7 modal-metadata-label seq-ohf" style="display:none;" title="Soma da Qtd Planeada dos turnos seguidos com o mesmo KA">Qtd Total:</div>
                                <div class="col-5 modal-metadata-value seq-ohf" id="lblQtdTotalOHF" style="display:none;">-</div>

                                <div class="col-7 modal-metadata-label seq-ohf" style="display:none;" title="Soma da Qtd Produzida dos turnos da sequência">Total Produzido:</div>
                                <div class="col-5 modal-metadata-value seq-ohf" id="lblTotalProdOHF" style="display:none;">-</div>

                                <div class="col-7 modal-metadata-label seq-ohf" style="display:none;">Falta Produzir:</div>
                                <div class="col-5 modal-metadata-value seq-ohf" id="lblTotalFaltaOHF" style="display:none;">-</div>

                                <div class="col-12 ohf-ajuda" id="ohfAjuda">A <b>Qtd Produzida</b> vem do Hydra e fica gravada quando o registo passa a <b>Produzido</b>. Basta mudar o <b>Status</b> em baixo e carregar em <b>Guardar</b>.</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div id="ohfEdicao" class="ohf-edicao" style="display:none;">
                    <div class="modal-section-title" id="edTitulo">Registo do turno</div>
                    <div class="row">
                        <div class="col-12 ed-campo"><label id="edStatusLabel">Status</label><select id="edStatus" class="ed-oculto"></select><div class="ed-opcoes ed-opcoes-status" data-para="edStatus"></div></div>
                        <div class="col-4 ed-campo ed-ferramenta"><label>Ferramenta</label><select id="edFerramenta" class="ed-oculto"></select><div class="ed-opcoes" data-para="edFerramenta"></div></div>
                        <div class="col-4 ed-campo ed-mp"><label>Matéria-Prima</label><select id="edMP" class="ed-oculto"></select><div class="ed-opcoes" data-para="edMP"></div></div>
                        <div class="col-4 ed-campo ed-abast"><label>Abastecimento</label><select id="edAbast" class="ed-oculto"></select><div class="ed-opcoes" data-para="edAbast"></div></div>
                        <div class="col-12 ed-campo"><label for="edComentarios">Comentários</label><textarea id="edComentarios" rows="2" class="form-control form-control-sm"></textarea></div>
                    </div>
                    <div class="ed-acoes">
                        <span id="edMensagem"></span>
                        <button type="button" id="btnGuardarOHF" class="btn btn-sm btn-success"><i class="fa fa-check"></i> Guardar</button>
                    </div>
                </div>

                <div class="text-center mt-3 pt-2" style="border-top: 1px solid #eee;">
                    <a id="btnEditarItem" href="#" class="btn btn-primary" style="background-color: #007bff; border-color: #007bff; min-width: 120px; font-weight: bold; font-size: 13px;">Editar Registo</a>
                </div>
            </div>
        </div>
    </div>
</div>

<script type="text/javascript">
$(document).ready(function () {
    var site = _spPageContextInfo.webAbsoluteUrl;
    // ---------- Janela de dados carregada ----------
    // Carrega os registos a partir de (hoje - SEMANAS_HISTORICO), mas nunca antes do arranque
    // do sistema. Para ver mais histórico, aumentar SEMANAS_HISTORICO.
    var DATA_INICIO_SISTEMA = '2026-08-10';
    var SEMANAS_HISTORICO = 8;
    var DATA_MINIMA = (function () {
        var relativa = moment().subtract(SEMANAS_HISTORICO, 'weeks').startOf('isoWeek').format('YYYY-MM-DD');
        return relativa > DATA_INICIO_SISTEMA ? relativa : DATA_INICIO_SISTEMA;
    })();

    // ---------- Lista: Plano de Produção (OPA / OPT) ----------
    var listGuidProd = "D973A15A-A49F-406C-98AB-1D7110F753D2";
    var urlProd = site + "/_api/web/lists(guid'" + listGuidProd + "')/items?$select=ID,CC,Data,Title,Status,Disponibilidade_x0020_Ferramenta,Disponibilidade,MP_x0020_Abastecida,Horas_x0020_de_x0020_Produ_x00e7,MP_x0020__x0028_Kg_x0029_,Qtd_x0020_Planeada,Qtd_x0020_Produzida,dz8f,vs4x,Prioridade,OData__x00c1_rea";

    // ---------- Lista: Ensaios de Ferramenta ----------
    var listGuidEnsaio = "A89875EF-B351-4844-AEE2-0C44A059374A";
    var urlEnsaio = site + "/_api/web/lists(guid'" + listGuidEnsaio + "')/items?$select=ID,C_x002e__x0020_Custo,Data,KA_x0020_BIP,Disponibilidade_x0020_da_x0020_F,MP_x0020_e_x0020_BIPS,Qtd_x002e__x0020_Ensaio,OData__x00c1_rea";

    // ---------- Listas com vista por TURNOS (mesmas colunas da lista OHF) ----------
    // Nota: o campo interno "_x00c1_rea" é devolvido pela REST API como "OData__x00c1_rea".
    // Para ligar outra lista com as mesmas colunas, basta acrescentá-la aqui.
    var listGuidOHF = "95EC5EF9-D77B-4C96-B0B0-7409E4365325";
    // colunas: nomes internos que mudam de lista para lista (null = a lista não tem a coluna)
    var LISTAS_TURNOS = [
        { guid: listGuidOHF, nome: 'OHF | Plano Produção',
          colunas: { dispFerramenta: 'DisponibilidadeFerramenta', dispMP: 'DisponibilidadeMP', mpAbastecida: 'MPAbastecida',
                     prioridade: 'Prioridade', qtdTotalDia: 'QtdTotalDia', hydra: true } },
        { guid: '4D4B39C5-CE6C-4158-AE8B-A9E31C9D6644', nome: 'OSP & OSR | Plano Produção',
          colunas: { dispFerramenta: 'Disponibilidade_x0020_Ferramenta', dispMP: 'Disponibilidade_x0020_MP', mpAbastecida: 'MP_x0020_Abastecida',
                     prioridade: null, qtdTotalDia: null, hydra: false } }
    ];
    function listaTurnos(guid) {
        return LISTAS_TURNOS.filter(function (x) { return x.guid === (guid || listGuidOHF); })[0] || LISTAS_TURNOS[0];
    }
    function nomeListaTurnos(guid) { return listaTurnos(guid).nome; }
    // Nome interno de uma coluna editável na lista do registo (status, validações, comentários)
    var COLUNAS_PROD = { status: 'Status', dispFerramenta: 'Disponibilidade_x0020_Ferramenta', dispMP: 'Disponibilidade', mpAbastecida: 'MP_x0020_Abastecida' };
    function nomeColuna(guid, prop) {
        if (guid === listGuidProd) return COLUNAS_PROD[prop];
        var c = listaTurnos(guid).colunas;
        if (c[prop]) return c[prop];
        return { status: 'Status', comentarios: 'Coment_x00e1_rios' }[prop];
    }
    function urlListaTurnos(lt) {
        var c = lt.colunas;
        var sel = ['ID', 'OData__x00c1_rea', 'CC', 'Data', 'DataProducao', 'KA', 'Turno', 'Status', 'Qtd_x0020_Planeada',
                   'Horas_x0020_Produ_x00e7__x00e3_o', c.prioridade, c.dispFerramenta, c.dispMP, c.mpAbastecida,
                   'Qtd_x0020_Produzida', c.qtdTotalDia, 'Modified', 'Created'].filter(Boolean);
        return site + "/_api/web/lists(guid'" + lt.guid + "')/items?$select=" + sel.join(',');
    }
    // Identificador único de um registo (as listas podem ter IDs iguais)
    function uidRegisto(guid, id) {
        return guid === listGuidOHF ? String(id) : guid.substr(0, 8) + '-' + id;
    }

    // Definição dos turnos (ordem = ordem das faixas no calendário: Noite → Manhã → Tarde)
    var TURNOS = [
        { chave: 'Noite', nome: 'Noite', horario: '23:00 – 06:00', classe: 'turno-noite', icone: 'fa-moon-o', simbolo: '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M20 14.6A8.2 8.2 0 0 1 9.4 4 8.4 8.4 0 1 0 20 14.6z" fill="#475467"/></svg>' },
        { chave: 'Manha', nome: 'Manhã', horario: '06:00 – 14:30', classe: 'turno-manha', icone: 'fa-sun-o', simbolo: '<svg width="22" height="22" viewBox="0 0 24 24" stroke="#475467" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2" fill="#475467"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7L7 17M17 7l1.7-1.7"/></svg>' },
        { chave: 'Tarde', nome: 'Tarde', horario: '14:30 – 23:00', classe: 'turno-tarde', icone: 'fa-adjust', simbolo: '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="none" stroke="#475467" stroke-width="2"/><path d="M12 4a8 8 0 0 0 0 16z" fill="#475467"/></svg>' }
    ];

    // Alternância 5 / 7 dias (comum a todos os calendários). Começa em 5 dias (Seg–Sex).
    var mostrarFimDeSemana = true;      // a vista mostra sempre a semana inteira (7 dias)

    var currentUnidade = null;
    var currentArea = null;
    var currentCC = null;
    // Unidade -> Área -> Centros de Custo (a Unidade vem da coluna Unidade das listas)
    var unidadeAreaCC = {};
    var allEvents = [];
    var areaCCMap = {};
    var areasTurnos = new Set();          // Áreas vindas da lista OHF -> vista por turnos
    var initializedCalendars = new Set(); // chaves "Área|CC" já inicializadas no FullCalendar
    // Semana de referência PARTILHADA por todas as áreas e CCs (segunda-feira da semana).
    // Ao trocar de área ou CC, o calendário abre sempre nesta semana.
    var dataReferencia = moment().startOf('isoWeek');

    // ---------- Regresso do formulário ----------
    // Ao abrir "Editar Registo", a página envia no parâmetro Source o endereço desta página com a
    // Área, o CC e a semana atuais. Ao Guardar/Cancelar, o SharePoint volta a esse endereço e o
    // calendário reabre exatamente onde estava.
    function lerParametro(nome) {
        var m = new RegExp('[?&]' + nome + '=([^&#]*)', 'i').exec(window.location.search);
        return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : null;
    }
    var areaInicial = lerParametro('area');
    var ccInicial = lerParametro('cc');
    var unidadeInicial = lerParametro('unidade');

    // Última seleção do utilizador (guardada neste navegador). Usada ao abrir a página quando o
    // endereço não traz a seleção (vindo do formulário, o endereço tem prioridade).
    var CHAVE_PREFS = 'cronogramaPP.selecao';
    function lerPreferencias() {
        try { return JSON.parse(window.localStorage.getItem(CHAVE_PREFS) || '{}') || {}; } catch (e) { return {}; }
    }
    function guardarPreferencias() {
        try {
            window.localStorage.setItem(CHAVE_PREFS, JSON.stringify({
                unidade: currentUnidade || '', area: currentArea || '', cc: currentCC || '',
                seteDias: !!mostrarFimDeSemana, ordemKA: ordemKA
            }));
        } catch (e) { /* navegador sem armazenamento: ignora */ }
    }
    var prefsIniciais = lerPreferencias();
    if (unidadeInicial === null && areaInicial === null && ccInicial === null) {
        unidadeInicial = prefsIniciais.unidade || null;
        areaInicial = prefsIniciais.area || null;
        ccInicial = prefsIniciais.cc || null;
    }
    // (5 / 7 dias deixou de existir: a vista é sempre de 7 dias)
    var ordemInicialKA = prefsIniciais.ordemKA;
    (function () {
        var sem = lerParametro('semana');
        if (sem && moment(sem, 'YYYY-MM-DD', true).isValid()) dataReferencia = moment(sem, 'YYYY-MM-DD').startOf('isoWeek');
    })();

    function urlRegresso() {
        var outros = window.location.search.replace(/^\?/, '').split('&').filter(function (p) {
            return p && !/^(unidade|area|cc|semana)=/i.test(p);
        });
        outros.push('unidade=' + encodeURIComponent(currentUnidade || ''));
        outros.push('area=' + encodeURIComponent(currentArea || ''));
        outros.push('cc=' + encodeURIComponent(currentCC || ''));
        outros.push('semana=' + dataReferencia.format('YYYY-MM-DD'));
        return window.location.protocol + '//' + window.location.host + window.location.pathname + '?' + outros.join('&');
    }

    function urlEditar(listGuid, id) {
        return site + "/_layouts/15/listform.aspx?PageType=6&ListId=%7B" + listGuid + "%7D&ID=" + id +
               "&Source=" + encodeURIComponent(urlRegresso());
    }

    // Lista explícita de Áreas Permitidas (apenas para as listas de Produção e Ensaio)
    var areasPermitidas = ["OPA", "OPT"];

    // Áreas com vista por TURNOS: todas as opções do campo Área da lista OHF (mesmo sem
    // registos) + qualquer área cujo nome comece por este prefixo (ex: OHF1, OHF2, OHF3).
    var PREFIXO_AREAS_TURNOS = 'OHF';

    // Validações mostradas nos registos da lista OHF, por Área.
    // 'ferramenta' = Disponibilidade Ferramenta | 'mp' = Disponibilidade MP | 'abast' = MP Abastecida
    // Áreas não listadas usam o valor de 'default'.
    var VALIDACOES_OHF = {
        'OHF1': ['ferramenta', 'mp'],
        'OSP': ['ferramenta', 'mp'],
        'OSR': ['ferramenta', 'mp'],
        'default': ['ferramenta']
    };
    function validacoesOHF(area) {
        var a = String(area || '').trim().toUpperCase();
        if (VALIDACOES_OHF[a]) return VALIDACOES_OHF[a];
        // Áreas numeradas (OSP1, OSR2, ...) usam a regra do prefixo (OSP, OSR)
        var prefixo = Object.keys(VALIDACOES_OHF).filter(function (k) { return k !== 'default' && a.indexOf(k) === 0; })
                                                .sort(function (x, y) { return y.length - x.length; })[0];
        return prefixo ? VALIDACOES_OHF[prefixo] : VALIDACOES_OHF['default'];
    }

    // ---------- Gravar na lista OHF as validações partilhadas da sequência ----------
    // true  = a página atualiza os registos da lista OHF para ficarem com o valor da sequência
    // false = só muda o que é mostrado no calendário
    // Requer o Controlo de Versões ativo na lista OHF (Definições da lista → Definições de controlo de versões).
    var GRAVAR_VALIDACOES_SEQUENCIA = true;
    var CAMPOS_VALIDACAO_OHF = {   // propriedade no calendário -> [nome interno na lista, chave em VALIDACOES_OHF]
        dispFerramenta: ['DisponibilidadeFerramenta', 'ferramenta'],
        dispMP:         ['DisponibilidadeMP', 'mp'],
        mpAbastecida:   ['MPAbastecida', 'abast']
    };

    function textoValidacao(v) { return String(v || '').replace(/<[^>]*>/g, '').trim(); }

    // ================= Hydra (quantidades por turno) =================
    // A lista OHF guarda, por ações Infowise (B1/B2/B3), o início da contagem (Hydra desde)
    // e a quantidade do Hydra. A página lê também a lista Hydra SQL diretamente, para ter a
    // quantidade do turno a cada 15 minutos (a lista OHF só é atualizada de hora a hora).
    var listGuidHydra = "6A0C988B-557F-4812-A21D-A486C6B3770A";
    var urlHydra = site + "/_api/web/lists(guid'" + listGuidHydra + "')/items?$select=Title,Workplace,TShift,DataUntil,Total_x0020_good_x0020_quantity,Status,Modified&$top=5000";
    function urlTurnosHydra(guid) {
        return site + "/_api/web/lists(guid'" + guid + "')/items?$select=ID,Data,Hydra_x0020_desde,Qtd_x0020_Hydra,Qtd_x0020_Hydra_x0020_turno,Qtd_x0020_Hydra_x0020_fechados,Coment_x00e1_rios";
    }
    var indiceHydra = {};       // 'cc|ka|aaaa-mm-dd|Turno' -> quantidade (Turno: Noite, Manha, Tarde, Total)
    var hydraAte = null;        // hora da última atualização do Hydra (moment)
    var hydraDisponivel = false;

    function chaveHydra(cc, ka, dia, turno) {
        return String(cc || '').trim().toUpperCase() + '|' + String(ka || '').trim().toUpperCase() + '|' + dia + '|' + turno;
    }

    function turnoHydra(tshift) {
        var t = String(tshift || '').trim().toLowerCase();
        if (t.indexOf('night') === 0 || t.indexOf('noit') === 0) return 'Noite';
        if (t.indexOf('morn') === 0 || t.indexOf('manh') === 0) return 'Manha';
        if (t.indexOf('after') === 0 || t.indexOf('tard') === 0) return 'Tarde';
        if (t.indexOf('total') === 0) return 'Total';
        return '';
    }

    // Lê a lista Hydra SQL; resolve sempre (sem ela a página funciona como antes)
    function obterHydra() {
        var d = $.Deferred();
        lerTodasAsPaginas(urlHydra)
            .done(function (r) { hydraDisponivel = true; d.resolve(r); })
            .fail(function () {
                // Sem a coluna Status: lê sem ela (os turnos ficam todos «a confirmar»)
                lerTodasAsPaginas(urlHydra.replace(',Status,', ','))
                    .done(function (r) { hydraDisponivel = true; d.resolve(r); })
                    .fail(function (xhr) { console.warn('Lista Hydra SQL indisponível:', xhr && xhr.status); hydraDisponivel = false; d.resolve([]); });
            });
        return d.promise();
    }

    // Colunas Hydra da lista OPA/OPT (ações B1/B2/B3): resolve sempre. Os nomes internos
    // longos ficam cortados a 32 caracteres pelo SharePoint.
    // Sem $select: os nomes internos variam (cortados a 32 caracteres, ou com um «0» no fim
    // quando a coluna foi recriada) e um nome errado no $select fazia falhar o pedido todo.
    // Os campos encontram-se depois pelo nome (ver campoLista).
    var urlProdHydra = site + "/_api/web/lists(guid'" + listGuidProd + "')/items?$filter=" +
        encodeURIComponent("Data ge datetime'" + moment().subtract(60, 'days').format('YYYY-MM-DD') + "T00:00:00Z'");
    function obterProdHydra() {
        var d = $.Deferred();
        lerTodasAsPaginas(urlProdHydra + '&$top=5000')
            .done(function (r) { d.resolve(r); })
            .fail(function () {
                // Filtro por Data recusado (coluna não indexada numa lista grande): lê tudo
                lerTodasAsPaginas(site + "/_api/web/lists(guid'" + listGuidProd + "')/items?$top=5000")
                    .done(function (r) { d.resolve(r); })
                    .fail(function (xhr) { console.warn('Colunas Hydra da lista OPA/OPT não disponíveis:', xhr && xhr.status); d.resolve([]); });
            });
        return d.promise();
    }

    /* Valor de uma coluna pelo nome interno: tal e qual, com o prefixo OData_, ou comparando
       sem os espaços codificados e sem um algarismo no fim (colunas recriadas). Cada nome em
       «nomes» também apanha as versões cortadas a 32 caracteres. */
    function campoLista(item, nomes) {
        var norm = function (c) {
            return String(c).replace(/^OData_/, '').replace(/_x0020_?/g, '').replace(/\d+$/, '').toLowerCase();
        };
        for (var i = 0; i < nomes.length; i++) {
            if (item[nomes[i]] !== undefined && item[nomes[i]] !== null) return item[nomes[i]];
            if (item['OData_' + nomes[i]] !== undefined && item['OData_' + nomes[i]] !== null) return item['OData_' + nomes[i]];
        }
        var chaves = Object.keys(item);
        for (var j = 0; j < nomes.length; j++) {
            var alvo = norm(nomes[j]);
            for (var k = 0; k < chaves.length; k++) {
                var c = norm(chaves[k]);
                // Igual, ou nome cortado: o alvo completo começa pelo nome que a lista tem
                if (c && (c === alvo || (chaves[k].replace(/^OData_/, '').length >= 30 && alvo.indexOf(c) === 0))) {
                    var v = item[chaves[k]];
                    if (v !== undefined && v !== null) return v;
                }
            }
        }
        return undefined;
    }

    // Data só (aaaa-mm-dd) de um valor de data da lista, ou ''
    function diaLista(v) {
        return v ? moment(v).format('YYYY-MM-DD') : '';
    }

    /* Quantidade do Hydra de uma ordem OPA/OPT:
       - Em curso / Interrompida: os dias já fechados (ação B3) mais os dias do Hydra SQL a
         seguir ao último fechado (ou desde o dia em que começou), até hoje;
       - Produzida: a Qtd Hydra que a lista guardou. */
    function aplicarHydraProd(evt) {
        evt.qtdHydra = null;
        var st = textoValidacao(evt.status).toLowerCase();
        if (st === 'produzido') {
            if (evt.qtdHydraLista > 0) evt.qtdHydra = evt.qtdHydraLista;
            return;
        }
        if (st !== 'em curso' && st.indexOf('interrompid') !== 0) return;
        var inicio = evt.hydraUltimoDia ? moment(evt.hydraUltimoDia, 'YYYY-MM-DD').add(1, 'day') : (evt.hydraDiaHoje ? moment(evt.hydraDiaHoje, 'YYYY-MM-DD') : null);
        if (!inicio) {
            // Sem as colunas da lista: os últimos 10 dias, a partir do dia a seguir ao último
            // fecho de outra ordem do mesmo C.C. + KA (a mesma regra do statusOPT)
            inicio = moment().startOf('day').subtract(10, 'days');
            allEvents.forEach(function (o) {
                if (o === evt || o.tipoLista !== 'Producao' || !o.dataProducao) return;
                if (String(o.cc) !== String(evt.cc) || chaveKA(o.title) !== chaveKA(evt.title)) return;
                if (textoValidacao(o.status).toLowerCase() !== 'produzido') return;
                var seguinte = moment(o.dataProducao).startOf('day').add(1, 'day');
                if (seguinte.isAfter(inicio)) inicio = seguinte;
            });
        }
        if (hydraDisponivel && inicio) {
            var soma = evt.qtdHydraFechados || 0, tem = soma > 0;
            var hoje = moment().format('YYYY-MM-DD');
            for (var d = inicio.clone(); d.format('YYYY-MM-DD') <= hoje; d.add(1, 'day')) {
                var q = qtdHydraDe(evt.cc, evt.title, d.format('YYYY-MM-DD'), 'Total');
                if (q === null) continue;
                soma += q; tem = true;
            }
            if (tem) { evt.qtdHydra = soma; return; }
        }
        if (evt.qtdHydraLista > 0) evt.qtdHydra = evt.qtdHydraLista;
    }

    // Colunas Hydra de uma lista por turnos (podem ainda não existir): resolve sempre
    function obterOHFHydra(guid) {
        var d = $.Deferred();
        if (!listaTurnos(guid).colunas.hydra) {
            // Lista ainda sem as colunas Hydra: só os comentários
            lerTodasAsPaginas(site + "/_api/web/lists(guid'" + guid + "')/items?$select=ID,Coment_x00e1_rios&$top=5000")
                .done(function (r) { d.resolve(r); })
                .fail(function () { d.resolve([]); });
            return d.promise();
        }
        lerTodasAsPaginas(urlTurnosHydra(guid) + '&$top=5000')
            .done(function (r) { d.resolve(r); })
            .fail(function (xhr) {
                // Sem as colunas Hydra (ainda não criadas): lê só os campos do popup
                console.warn('Colunas Hydra da lista ' + nomeListaTurnos(guid) + ' ainda não disponíveis:', xhr && xhr.status);
                lerTodasAsPaginas(site + "/_api/web/lists(guid'" + guid + "')/items?$top=5000")
                    .done(function (r) { d.resolve(r); })
                    .fail(function () { d.resolve([]); });
            });
        return d.promise();
    }

    function indexarHydra(itens) {
        indiceHydra = {};
        hydraFechado = {};
        hydraTurnosCCKA = {};
        hydraNomes = {};
        hydraAte = null;
        (itens || []).forEach(function (h) {
            var turno = turnoHydra(h.TShift);
            if (!turno || !h.DataUntil) return;
            var dia = moment(h.DataUntil).format('YYYY-MM-DD');
            var k = chaveHydra(h.Workplace, h.Title, dia, turno);
            var q = parseFloat(h.Total_x0020_good_x0020_quantity);
            indiceHydra[k] = (indiceHydra[k] || 0) + (isNaN(q) ? 0 : q);
            if (!hydraNomes[k]) hydraNomes[k] = { cc: String(h.Workplace || '').trim(), ka: String(h.Title || '').trim() };
            // Turno fechado no Hydra: só então a quantidade é a final (100% fiável)
            if (/closed/i.test(String(h.Status || ''))) hydraFechado[k] = true;
            if (turno !== 'Total') {
                var kc = chaveCCKA(h.Workplace, h.Title);
                (hydraTurnosCCKA[kc] = hydraTurnosCCKA[kc] || {})[dia + '|' + turno] = true;
            }
            if (h.Modified) {
                var m = moment(h.Modified);
                if (!hydraAte || m.isAfter(hydraAte)) hydraAte = m;
            }
        });
        juntarRegisto();
    }

    function qtdHydraDe(cc, ka, dia, turno) {
        var v = indiceHydra[chaveHydra(cc, ka, dia, turno)];
        return v === undefined ? null : v;
    }

    function textoHydraAte() {
        if (!hydraDisponivel) return 'Hydra indisponível';
        return hydraAte ? 'Hydra até ' + hydraAte.format('HH:mm') : 'Hydra sem dados';
    }

    // ================= Extrato por CC + KA (ideia F) =================
    // Fase 1: calcula e mostra; NÃO grava nada nas listas.
    // Para cada CC + KA, as linhas planeadas (listas por turnos) e as peças de cada turno no Hydra
    // são postas por ordem (dia; Noite → Manhã → Tarde). As peças pagam primeiro o que ficou por
    // fazer das linhas anteriores (herdado), depois o planeado da linha; o que sobra é adiantado.
    //  · Turno terminado com produzido ≥ 85% de (planeado + herdado): Produzido, a diferença não transita.
    //  · Turno terminado abaixo de 85%: Parcial, o que falta transita para a linha seguinte do CC + KA
    //    (ou fica «por recuperar» até ser feito).
    //  · Produção num turno sem linha planeada abate o que está por recuperar (o mais antigo primeiro).
    //  · Turnos que ainda não terminaram: assume-se que fazem o que têm a fazer (para prever o herdado).
    // Só o turno «Closed» no Hydra é definitivo; antes disso o valor fica «a confirmar».
    var EXTRATO_INICIO = '2026-12-07';
    var EXTRATO_CUMPRIDO = 0.85;
    var EXTRATO_DIAS_HYDRA = 8;          // dias que o Hydra SQL guarda
    var ORDEM_TURNO = { Noite: 0, Manha: 1, Tarde: 2 };
    var NOME_TURNO = { Noite: 'Noite', Manha: 'Manhã', Tarde: 'Tarde' };
    var hydraFechado = {};               // chave Hydra -> true (turno Closed)
    var hydraTurnosCCKA = {};            // 'CC|KA' -> { 'dia|turno': true }
    // Planeamento (lista «Contactos Planeamento»): definidos aqui, antes do carregamento arrancar
    var LISTA_PLANEAMENTO = '6F7B5C1F-8626-4448-A5BF-112C736A11D0', COLUNA_CONTA_PLANEAMENTO = 'Conta_x0020_ShP';
    var ehPlaneamento = false, modoPlaneamento = false, arrasto = null;
    var PUBLICAR_CRONOGRAMA, pubBloqueada, pubAtiva, pubPendente, pubTemporizador;   // (ver «Publicação oficial»)
    // Registo Produção (histórico permanente do Hydra): definido aqui, antes do carregamento arrancar
    var LISTA_REGISTO = 'Registo Produção';
    var registo = { ok: false, tipo: null, col: {}, itens: {}, desde: null, bloqueado: false, ativo: false };
    var hydraNomes = {};                 // chave Hydra -> { cc, ka } (como vêm do Hydra)
    var hydraDoRegisto = {};             // chave Hydra -> true (valor vindo do Registo, já não está no Hydra SQL)
    var porRecuperar = [];               // saldos sem linha seguinte (cartões «por recuperar»)
    var saldoTurnoSemPlano = {};         // 'CC|KA|dia|turno' -> saldo do KA depois de um turno sem plano

    function chaveCCKA(cc, ka) {
        return String(cc || '').trim().toUpperCase() + '|' + String(ka || '').trim().toUpperCase();
    }

    // Início e fim de um turno (a Noite do dia D começa às 23:00 de D-1)
    function janelaTurno(dia, turno) {
        var d = moment(dia, 'YYYY-MM-DD');
        if (turno === 'Noite') return { ini: d.clone().subtract(1, 'day').hours(23).minutes(0), fim: d.clone().hours(6).minutes(0) };
        if (turno === 'Manha') return { ini: d.clone().hours(6).minutes(0), fim: d.clone().hours(14).minutes(30) };
        return { ini: d.clone().hours(14).minutes(30), fim: d.clone().hours(23).minutes(0) };
    }

    function rotuloTurno(dia, turno) {
        return moment(dia, 'YYYY-MM-DD').locale('pt').format('ddd DD/MM') + ' ' + NOME_TURNO[turno];
    }

    function linhaNoExtrato(e) {
        return e.tipoLista === 'OHF' && ORDEM_TURNO.hasOwnProperty(e.turno) && e.start >= EXTRATO_INICIO;
    }

    function calcularExtrato() {
        porRecuperar = [];
        saldoTurnoSemPlano = {};
        allEvents.forEach(function (e) { e.extrato = null; });
        if (!hydraDisponivel) return;    // sem Hydra não se faz contas (seria tudo zero)
        var grupos = {};
        allEvents.forEach(function (e) {
            if (!linhaNoExtrato(e)) return;
            var k = chaveCCKA(e.cc, e.title);
            (grupos[k] = grupos[k] || { chave: k, cc: e.cc, ka: e.title, linhas: [] }).linhas.push(e);
        });
        var agora = moment();
        Object.keys(grupos).forEach(function (k) { extratoCCKA(grupos[k], agora); });
        agendarPublicacao();
    }

    // Paga o que está por recuperar (o mais antigo primeiro); devolve o que sobra
    // Paga o que está por recuperar (o mais antigo primeiro); devolve o que sobra.
    // filtro (opcional): só as faltas que o cumprem (ex.: só as da mesma semana)
    function pagarDividas(dividas, disponivel, rotulo, filtro) {
        for (var i = 0; i < dividas.length && disponivel > 0; i++) {
            var d = dividas[i];
            if (filtro && !filtro(d)) continue;
            var x = Math.min(d.falta, disponivel);
            d.falta -= x; disponivel -= x;
            d.evt.extrato.porRecuperar = d.falta;
            d.evt.extrato.recuperado += x;
            d.evt.extrato.recuperadoEm.push({ rotulo: rotulo, qtd: x });
            if (d.falta <= 0) d.evt.extrato.estado = 'Produzido';      // já tudo recuperado
        }
        limparDividas(dividas);
        return disponivel;
    }

    function limparDividas(dividas) {
        for (var i = dividas.length - 1; i >= 0; i--) if (dividas[i].falta <= 0) dividas.splice(i, 1);
    }

    function somaDividas(dividas, filtro) {
        return dividas.reduce(function (a, d) { return a + (!filtro || filtro(d) ? d.falta : 0); }, 0);
    }

    // Semana (segunda a domingo) de um dia: o herdado e o adiantado só passam dentro da mesma semana
    function semanaDe(dia) {
        return moment(dia, 'YYYY-MM-DD').format('GGGG-WW');
    }

    function extratoCCKA(g, agora) {
        var turnos = {};
        g.linhas.forEach(function (e) { var t = e.start + '|' + e.turno; (turnos[t] = turnos[t] || []).push(e); });
        var hs = hydraTurnosCCKA[g.chave] || {};
        Object.keys(hs).forEach(function (t) { if (t.split('|')[0] >= EXTRATO_INICIO && !turnos[t]) turnos[t] = []; });
        var ordem = Object.keys(turnos).sort(function (a, b) {
            var A = a.split('|'), B = b.split('|');
            if (A[0] !== B[0]) return A[0] < B[0] ? -1 : 1;
            return ORDEM_TURNO[A[1]] - ORDEM_TURNO[B[1]];
        });

        var semanaAtual = semanaDe(turnoReal(agora).dia);
        var dividas = [];   // { evt, falta, semana } por ordem de antiguidade
        var recAgora = null; // produção do turno atual (sem plano) a recuperar faltas
        var credito = 0;    // adiantado (produzido a mais) para as linhas seguintes da mesma semana
        var semanaCredito = '';

        ordem.forEach(function (t) {
            var p = t.split('|'), dia = p[0], turno = p[1];
            var semana = semanaDe(dia);
            if (semana !== semanaCredito) {
                // Nada passa de semana: nem o adiantado nem o que ficou por recuperar. As faltas da
                // semana anterior ficam registadas nas suas linhas (Parcial, «por recuperar») e o
                // plano da semana nova já é feito com base nelas.
                credito = 0; semanaCredito = semana;
                // (só quando a semana nova já começou; uma semana futura não apaga as faltas de hoje)
                if (semana <= semanaAtual) {
                    dividas.forEach(function (d) { d.evt.extrato.semanaFechada = true; });
                    dividas.length = 0;
                }
            }
            var daSemana = function (d) { return d.semana === semana; };
            // Falta com «recuperar em» marcado pelo planeamento: só entra a partir desse turno
            var chaveAqui = chaveSlot(dia, turno);
            var paraEsta = function (d) { return d.semana === semana && (!d.destino || chaveAqui >= d.destino); };
            var j = janelaTurno(dia, turno);
            var terminou = !agora.isBefore(j.fim);
            var decorre = !terminou && !agora.isBefore(j.ini);
            var q = qtdHydraDe(g.cc, g.ka, dia, turno);
            var confirmado = !!hydraFechado[chaveHydra(g.cc, g.ka, dia, turno)];
            var linhas = turnos[t].slice().sort(function (a, b) { return (a.prioridade - b.prioridade) || (a.id - b.id); });
            var fonte = 'hydra';
            // Turno que já saiu do Hydra SQL: usa a Qtd Produzida gravada na lista
            if (q === null && terminou && linhas.length && agora.diff(j.fim, 'days') >= EXTRATO_DIAS_HYDRA) {
                q = linhas.reduce(function (a, e) { var v = parseFloat(e.qtdProduzida); return a + (isNaN(v) ? 0 : v); }, 0);
                confirmado = true; fonte = 'lista';
            }
            // Turno terminado há mais de 1 hora sem nada no Hydra: não houve produção (confirmado)
            var semProducao = false;
            if (q === null && terminou && agora.diff(j.fim, 'minutes') >= 60) { confirmado = true; semProducao = true; }
            var P = (terminou || decorre) ? (q || 0) : 0;
            var rotulo = rotuloTurno(dia, turno);

            if (!linhas.length) {             // produção num turno sem linha planeada: abate o mais antigo
                if (decorre && P > 0 && dividas.length) {
                    // Turno atual a recuperar: lembra o que estava em falta antes desta produção
                    recAgora = { antes: somaDividas(dividas), feito: P, origens: dividas.map(function (d) { return { evt: d.evt, falta: d.falta }; }) };
                }
                if (P > 0) credito += pagarDividas(dividas, P, rotulo, daSemana);
                // O que ainda falta depois da produção deste turno (antes de uma linha seguinte
                // da semana passar a contar com estas peças na previsão)
                if (decorre && recAgora) recAgora.falta = somaDividas(dividas);
                saldoTurnoSemPlano[g.chave + '|' + t] = credito - somaDividas(dividas, daSemana);
                return;
            }

            linhas.forEach(function (e, idx) {
                var plan = parseFloat(e.qtdPlan); if (isNaN(plan)) plan = 0;
                // Só herda as faltas da mesma semana; as de semanas anteriores ficam «por recuperar»
                var herdado = somaDividas(dividas, paraEsta), adiantado = credito;
                var aFazer = Math.max(0, plan + herdado - adiantado);
                var prod = idx === linhas.length - 1 ? P : Math.min(P, aFazer);
                P -= prod;
                var x = e.extrato = {
                    planeado: plan, herdado: herdado, adiantado: adiantado, aFazer: aFazer, produzido: prod,
                    origens: dividas.filter(paraEsta).map(function (d) { return { rotulo: d.evt.extrato.rotulo, falta: d.falta, evt: d.evt }; }),
                    terminou: terminou, decorre: decorre, confirmado: confirmado, fonte: fonte, rotulo: rotulo, semProducao: semProducao,
                    recuperado: 0, recuperadoEm: [], feitoProprio: 0, porRecuperar: 0, sobra: 0, perdoado: 0, cumprimento: null, aRecuperarEm: '',
                    ini: j.ini, fim: j.fim, dia: dia, turno: turno, faltaOriginal: 0
                };
                if (terminou) {
                    var base = plan + herdado;
                    x.cumprimento = base > 0 ? (adiantado + prod) / base : null;
                    // 1.º as faltas herdadas (mesma semana), 2.º o planeado desta linha
                    var disp = pagarDividas(dividas, credito + prod, rotulo, paraEsta);
                    // O que a produção deste turno fez para o seu próprio plano (a parte que pagou o
                    // herdado conta na linha de onde veio, como recuperado)
                    x.feitoProprio = Math.max(0, prod - Math.max(0, (credito + prod - disp) - credito));
                    // Para o mosaico: o que esta linha tem feito, por ordem cronológica (inclui o
                    // adiantado de turnos anteriores), até ao planeado
                    x.alocadoBase = Math.min(plan, disp);
                    credito = 0;
                    var faltaPropria = Math.max(0, plan - disp);
                    var sobra = Math.max(0, disp - plan);
                    if (e.fecho && e.fecho.sim) {
                        // Dado como produzido pelo planeamento: a falta desta linha desaparece
                        x.estado = 'Produzido';
                        x.fechoManual = e.fecho;
                        x.perdoado = faltaPropria;
                    } else if (base === 0 || x.cumprimento >= EXTRATO_CUMPRIDO) {
                        x.estado = 'Produzido';
                        x.perdoado = faltaPropria + somaDividas(dividas, paraEsta);   // diferença que não transita
                        dividas.forEach(function (d) {
                            if (!paraEsta(d)) return;
                            d.evt.extrato.porRecuperar = 0; d.evt.extrato.fechadoPor = rotulo; d.evt.extrato.estado = 'Produzido'; d.falta = 0;
                        });
                        limparDividas(dividas);
                    } else {
                        x.estado = 'Parcial';
                        if (faltaPropria > 0) {
                            x.porRecuperar = faltaPropria; x.faltaOriginal = faltaPropria;
                            // «Recuperar em» (planeamento): só conta a partir desse turno, na mesma semana
                            var dest = e.recuperarEm && semanaDe(e.recuperarEm.dia) === semana && chaveSlot(e.recuperarEm.dia, e.recuperarEm.turno) > chaveAqui
                                ? chaveSlot(e.recuperarEm.dia, e.recuperarEm.turno) : '';
                            x.recuperarEm = dest ? e.recuperarEm : null;
                            dividas.push({ evt: e, falta: faltaPropria, semana: semana, destino: dest });
                        }
                    }
                    // 3.º o que sobra fica adiantado (só para esta semana)
                    x.sobra = sobra;
                    credito = sobra;
                    // Saldo do KA na semana depois deste turno (negativo = atrás do plano)
                    x.saldoDepois = credito - somaDividas(dividas, daSemana);
                } else {
                    var preparada = textoValidacao(e.status).toLowerCase() === 'preparada';
                    x.estado = decorre && prod > 0 ? 'Em curso' : (preparada ? 'Preparada' : 'Planeado');
                    // Já coberta pelo adiantado (produção de turnos anteriores): fica Produzido
                    if (plan > 0 && aFazer <= 0) { x.estado = 'Produzido'; x.cobertoAdiantado = true; }
                    // Previsão: esta linha faz o que tem a fazer; as faltas da mesma semana ficam com ela
                    dividas.forEach(function (d) { if (paraEsta(d)) { d.evt.extrato.aRecuperarEm = rotulo; d.falta = 0; } });
                    limparDividas(dividas);
                    // Só desconta na linha seguinte do CC + KA se o saldo ficar positivo, ou seja,
                    // se esta linha (e as anteriores) já não tiverem nada em falta: no turno a
                    // decorrer conta o que já foi feito; nos turnos por começar assume-se que fazem
                    // o que têm a fazer
                    x.alocadoBase = Math.min(plan, Math.max(0, adiantado + (decorre ? prod : 0)));
                    credito = Math.max(0, adiantado + (decorre ? prod : 0) - plan - herdado);
                }
            });
        });

        // Saldo sem nenhuma linha seguinte: cartão «por recuperar» no turno atual
        // (se o turno atual está a recuperar, o cartão fica até o turno acabar, mesmo já sem falta)
        var atual = turnoReal(agora);
        // Só na semana atual: faltas de semanas anteriores não passam para a semana nova
        for (var di = dividas.length - 1; di >= 0; di--) {
            if (dividas[di].semana !== semanaAtual) { dividas[di].evt.extrato.semanaFechada = true; dividas.splice(di, 1); }
        }
        var chaveAtual = chaveSlot(atual.dia, atual.turno), marcadas = {};
        var agoraD = dividas.filter(function (d) {
            if (d.destino && d.destino > chaveAtual) { (marcadas[d.destino] = marcadas[d.destino] || []).push(d); return false; }
            return true;
        });
        Object.keys(marcadas).forEach(function (k) {
            var lst = marcadas[k], re = lst[0].evt.recuperarEm, f = somaDividas(lst);
            porRecuperar.push({
                cc: g.cc, ka: g.ka, area: lst[0].evt.area, dia: re.dia, turno: re.turno, aFazer: f, falta: f, emCurso: false, feitoAgora: 0,
                origens: lst.map(function (d) { return { evt: d.evt, falta: d.falta }; }), seguinte: '', marcado: true,
                uid: chaveCCKA(g.cc, g.ka) + '|' + re.dia + '|' + re.turno
            });
        });
        if (agoraD.length || recAgora) {
            var origens = recAgora ? recAgora.origens : agoraD.map(function (d) { return { evt: d.evt, falta: d.falta }; });
            var falta = recAgora ? recAgora.falta : somaDividas(agoraD);
            // Linha seguinte do KA nesta semana que já conta com estas peças (se houver)
            var seguinte = '';
            origens.forEach(function (o) { if (!seguinte && o.evt.extrato.aRecuperarEm) seguinte = o.evt.extrato.aRecuperarEm; });
            porRecuperar.push({
                cc: g.cc, ka: g.ka, area: origens[0].evt.area, dia: atual.dia, turno: atual.turno,
                aFazer: recAgora ? recAgora.antes : falta, falta: falta,
                emCurso: !!recAgora, feitoAgora: recAgora ? recAgora.feito : 0, origens: origens, seguinte: seguinte,
                uid: chaveCCKA(g.cc, g.ka) + '|' + atual.dia + '|' + atual.turno
            });
        }
    }

    // Chave ordenável de um turno: «AAAA-MM-DD|n» (n = 0 Noite, 1 Manhã, 2 Tarde)
    function chaveSlot(dia, turno) { return dia + '|' + ORDEM_TURNO[turno]; }

    // Dia e turno reais de uma data/hora (Noite 23:00–06:00 conta para o dia seguinte)
    function turnoReal(dataHora) {
        var m = moment(dataHora);
        var min = m.hours() * 60 + m.minutes();
        var turno = (min >= 1380 || min < 360) ? 'Noite' : (min < 870 ? 'Manha' : 'Tarde');
        return { dia: diaDoTurno(dataHora), turno: turno };
    }

    /* Quantidade do Hydra de um registo OHF: os turnos já fechados (gravados pela ação B3)
       mais o turno em que está a contar, lido do Hydra SQL (15 min) ou, sem ele, da lista. */
    function aplicarHydraOHF(evt) {
        evt.qtdHydra = null;
        evt.hydraFonte = '';
        if (evt.hydraDesde) {
            var r = turnoReal(evt.hydraDesde);
            var aoVivo = qtdHydraDe(evt.cc, evt.title, r.dia, r.turno);
            evt.turnoHydra = r;
            evt.qtdHydraTurnoAoVivo = aoVivo;
            if (aoVivo !== null) {
                evt.qtdHydra = (evt.qtdHydraFechados || 0) + aoVivo;
                evt.hydraFonte = 'aovivo';
            } else if (evt.qtdHydraLista !== null) {
                evt.qtdHydra = evt.qtdHydraLista;
                evt.hydraFonte = 'lista';
            } else if (evt.qtdHydraFechados) {
                evt.qtdHydra = evt.qtdHydraFechados;
                evt.hydraFonte = 'lista';
            }
        } else if (textoValidacao(evt.status).toLowerCase() === 'em curso') {
            // Em curso sem «Hydra desde» (a ação B1 ainda não a gravou na lista): mostra o turno
            // atual do Hydra, como provisório, para a quantidade não desaparecer ao atualizar
            var agora = turnoReal(moment());
            var q = qtdHydraDe(evt.cc, evt.title, agora.dia, agora.turno);
            evt.turnoHydra = agora;
            evt.qtdHydraTurnoAoVivo = q;
            if (q !== null) {
                evt.qtdHydra = q;
                evt.hydraFonte = 'aovivo';
            }
        }
        // Sem «Hydra desde» e sem estar Em curso o registo ainda não começou: o 0 da lista não é produção
    }

    function numOuNulo(v) {
        if (v === undefined || v === null || v === '') return null;
        var n = parseFloat(v);
        return isNaN(n) ? null : n;
    }

    // Qtd Produzida do registo: a da lista ou, enquanto não houver, a do Hydra (provisória)
    // Quantidade produzida: a do Hydra sempre que existe (é a mais real); senão a da lista
    function qtdProduzidaEfetiva(evt) {
        if ((evt.tipoLista === 'OHF' || evt.tipoLista === 'Producao') && evt.qtdHydra > 0) return { v: evt.qtdHydra, hydra: true };
        var q = numOuNulo(evt.qtdProduzida);
        if (q !== null) return { v: q, hydra: false };
        if (evt.tipoLista === 'OHF' && evt.qtdHydra !== null && evt.qtdHydra !== undefined) return { v: evt.qtdHydra, hydra: true };
        return null;
    }

    function etiquetaHydraHtml(titulo) {
        return ' <span class="pp-tag-hydra" title="' + escHtml(titulo || textoHydraAte()) + '">Hydra</span>';
    }

    // ================= Edição no popup (OHF) =================
    var OPCOES_STATUS_OHF = ['Planeado', 'Preparada', 'Em curso', 'Produzido', 'Interrompido'];
    var OPCOES_VALIDACAO = ['OK', 'NOK', 'Pendente'];
    var eventoEmEdicao = null;

    function opcoesHtml(opcoes, atual) {
        var a = textoValidacao(atual);
        var h = '';
        if (a && opcoes.indexOf(a) === -1) h += '<option value="' + escHtml(a) + '" selected>' + escHtml(a) + '</option>';
        if (!a) h += '<option value="" selected>—</option>';
        opcoes.forEach(function (o) { h += '<option value="' + escHtml(o) + '"' + (o === a ? ' selected' : '') + '>' + escHtml(o) + '</option>'; });
        return h;
    }

    /* Botões com as cores da legenda em vez da lista de opções: o Status como os cartões
       da legenda e as validações como os chips OK / NOK / Pendente. A escolha fica no
       <select> escondido, que é o que se grava. */
    function desenharOpcoes(idSelect) {
        var $sel = $('#' + idSelect);
        var status = idSelect === 'edStatus';
        var atual = String($sel.val() || '');
        var h = '';
        $sel.find('option').each(function () {
            var v = String($(this).val() || '');
            if (!v) return;
            var ativo = v === atual ? ' ativo' : '';
            if (status) {
                var rotulo = (rotulosStatus && rotulosStatus[v]) || v;
                h += '<button type="button" class="ed-op legend-card ' + classeStatus(v) + ativo + '" data-valor="' + escHtml(v) + '">' +
                     '<span class="pp-status"><i></i>' + escHtml(rotulo) + '</span></button>';
            } else {
                var e = estadoValidacao(v);
                h += '<button type="button" class="ed-op pp-chip ' + e + ativo + '" data-valor="' + escHtml(v) + '">' +
                     '<i class="fa ' + ICONE_VALIDACAO[e] + '"></i>' + escHtml(v) + '</button>';
            }
        });
        $('.ed-opcoes[data-para="' + idSelect + '"]').html(h);
    }

    $(document).on('click', '.ed-opcoes .ed-op', function () {
        var $op = $(this);
        var idSelect = $op.closest('.ed-opcoes').attr('data-para');
        $('#' + idSelect).val($op.attr('data-valor'));
        if (idSelect === 'edStatus') statusTocado = true;
        $op.siblings().removeClass('ativo');
        $op.addClass('ativo');
    });

    // Linhas com extrato: o Status é calculado com o Hydra; à mão só se marca a carga como
    // Preparada (enquanto o turno não começou a produzir)
    var statusTocado = false;
    var rotulosStatus = null;   // rótulos dos botões do Status (linhas com extrato: «Por preparar» / «Preparada»)
    function podeMarcarPreparada(evt) {
        if (evt.tipoLista === 'Producao') {
            var st = textoValidacao(evt.status).toLowerCase();
            return (st === '' || st === 'planeado' || st === 'preparada') && !qtdProduzidaEfetiva(evt);
        }
        return !!evt.extrato && !evt.extrato.terminou && !(evt.extrato.produzido > 0);
    }

    function preencherEdicaoOHF(evt) {
        eventoEmEdicao = evt;
        statusTocado = false;
        var vals = validacoesDe(evt);
        var auto = !!evt.extrato || evt.tipoLista === 'Producao', prep = textoValidacao(evt.status).toLowerCase() === 'preparada';
        rotulosStatus = null;
        if (!auto) $('#edStatus').html(opcoesHtml(OPCOES_STATUS_OHF, evt.status));
        else if (podeMarcarPreparada(evt)) $('#edStatus').html(opcoesHtml(['Planeado', 'Preparada'], prep ? 'Preparada' : 'Planeado'));
        else $('#edStatus').html(opcoesHtml([textoValidacao(evt.status) || 'Planeado'], evt.status));
        $('#edStatusLabel').text('Status');
        $('#ohfAjuda').toggle(!auto).html(auto
            ? 'O <b>Status</b> e a <b>quantidade</b> são calculados com o Hydra. Aqui só se marca a produção como <b>Preparada</b>, as validações e os comentários.'
            : 'A <b>Qtd Produzida</b> vem do Hydra e fica gravada quando o registo passa a <b>Produzido</b>. Basta mudar o <b>Status</b> em baixo e carregar em <b>Guardar</b>.');
        $('#edFerramenta').html(opcoesHtml(OPCOES_VALIDACAO, evt.dispFerramenta));
        $('#edMP').html(opcoesHtml(OPCOES_VALIDACAO, evt.dispMP));
        $('#edAbast').html(opcoesHtml(OPCOES_VALIDACAO, evt.mpAbastecida));
        $('.ed-ferramenta').toggle(vals.indexOf('ferramenta') !== -1);
        $('.ed-mp').toggle(vals.indexOf('mp') !== -1);
        $('.ed-abast').toggle(vals.indexOf('abast') !== -1);
        $('#edComentarios').val(evt.comentarios || '');
        $('#edComentarios').closest('.ed-campo').toggle(evt.tipoLista !== 'Producao');   // a lista OPA/OPT não tem Comentários
        ['edStatus', 'edFerramenta', 'edMP', 'edAbast'].forEach(desenharOpcoes);
        // Linhas com extrato: o Status só aparece para marcar a carga antes de o turno começar
        $('#edStatus').closest('.ed-campo').toggle(!auto || podeMarcarPreparada(evt));
        $('#edMensagem').text('').removeClass('erro ok');
        $('#ohfEdicao').show();
    }

    // Campos alterados no formulário do popup, com os nomes internos da lista
    function dadosEditadosOHF(evt) {
        var d = {};
        var muda = function (campo, valor, atual) {
            if (String(valor === null ? '' : valor) !== String(atual === null || atual === undefined ? '' : atual)) d[nomeColuna(evt.listGuid, campo)] = valor;
        };
        // Linhas com extrato: o Status só segue para a lista se foi mexido (Preparada / Planeado)
        var auto = !!evt.extrato || evt.tipoLista === 'Producao';
        if (!auto || statusTocado) muda('status', $('#edStatus').val() || null, textoValidacao(evt.status) || '');
        var vals = validacoesDe(evt);
        if (vals.indexOf('ferramenta') !== -1) muda('dispFerramenta', $('#edFerramenta').val() || null, textoValidacao(evt.dispFerramenta));
        if (vals.indexOf('mp') !== -1) muda('dispMP', $('#edMP').val() || null, textoValidacao(evt.dispMP));
        if (vals.indexOf('abast') !== -1) muda('mpAbastecida', $('#edAbast').val() || null, textoValidacao(evt.mpAbastecida));
        if (evt.tipoLista !== 'Producao') muda('comentarios', $('#edComentarios').val() || null, evt.comentarios || '');
        return d;
    }

    /* Ao fechar (Produzido), a Qtd Produzida fica com a quantidade do Hydra acabada de ler,
       para o turno seguinte saber logo quanto foi produzido. A quantidade do turno também vai
       para a lista (Qtd Hydra turno), para a ação B4 não a substituir por um valor mais antigo. */
    function juntarQtdAoFechar(evt, dados) {
        if (dados.Status !== 'Produzido') return dados;
        if (evt.qtdHydra > 0) dados.Qtd_x0020_Produzida = evt.qtdHydra;
        // Data Produção = dia produtivo do turno em que produziu (a Noite conta para o dia
        // seguinte). Só se ainda estiver vazia.
        if (!evt.dataProducao) {
            var diaProd = evt.hydraDesde ? turnoReal(evt.hydraDesde).dia : turnoReal(moment()).dia;
            dados.DataProducao = diaProd + 'T12:00:00Z';
        }
        if (evt.temColunasHydra && evt.qtdHydraTurnoAoVivo !== null && evt.qtdHydraTurnoAoVivo !== undefined) {
            dados.Qtd_x0020_Hydra_x0020_turno = evt.qtdHydraTurnoAoVivo;
        }
        return dados;
    }

    // Volta a ler o Hydra SQL antes de fechar um registo (resolve sempre)
    function refrescarHydra() {
        var d = $.Deferred();
        obterHydra().done(function (itens) {
            if (hydraDisponivel) indexarHydra(itens);
            allEvents.forEach(function (e) { if (e.tipoLista === 'OHF') aplicarHydraOHF(e); });
            try { calcularExtrato(); } catch (errExt) { console.warn('Erro no extrato por CC + KA:', errExt); }
            d.resolve();
        });
        return d.promise();
    }

    // Ecrã sempre aberto (operadores): volta a ler o Hydra de 5 em 5 minutos e redesenha
    var MINUTOS_ATUALIZAR_HYDRA = 5;
    setInterval(function () {
        if (!allEvents.length) return;
        refrescarHydra().done(function () {
            if (haSelecao() && modoTurnos()) renderShiftCalendar();
            agendarGraficoKA();
        });
    }, MINUTOS_ATUALIZAR_HYDRA * 60 * 1000);

    // Se o registo vai passar a Produzido, lê primeiro o Hydra; senão segue logo
    function antesDeFechar(dados) {
        return dados.Status === 'Produzido' ? refrescarHydra() : $.Deferred().resolve().promise();
    }

    function valorOuVazio(v) { return (v === undefined || v === null) ? '' : v; }

    // Colunas (nomes internos) de cada lista por turnos: na gravação só seguem as que a lista
    // tem (uma lista nova pode ainda não ter todas as colunas da OHF)
    var camposLista = {};   // guid -> pedido com { nomeInterno: true }
    function obterCamposLista(guid) {
        if (!camposLista[guid]) {
            var d = $.Deferred();
            $.ajax({ type: 'GET', url: site + "/_api/web/lists(guid'" + guid + "')/fields?$select=InternalName&$top=1000",
                     headers: { 'Accept': 'application/json;odata=verbose' } })
                .done(function (r) {
                    var m = {};
                    ((r && r.d && r.d.results) || []).forEach(function (f) { m[f.InternalName] = true; });
                    d.resolve(m);
                })
                .fail(function () { d.resolve(null); });   // sem a lista de colunas: envia tudo
            camposLista[guid] = d.promise();
        }
        return camposLista[guid];
    }
    function soColunasExistentes(dados, campos, guid) {
        if (!campos) return dados;
        var out = {};
        Object.keys(dados).forEach(function (k) {
            if (campos[k] || (/Id$/.test(k) && campos[k.replace(/Id$/, '')])) out[k] = dados[k];
            else console.warn('A lista ' + nomeListaTurnos(guid) + ' não tem a coluna ' + k + ': valor não gravado.');
        });
        return out;
    }

    function gravarOHF(evt, dados) {
        var guid = evt.listGuid || listGuidOHF;
        return $.when(obterDigest(), obterTipoItemOHF(guid), obterCamposLista(guid)).then(function (digest, tipo, campos) {
            dados = soColunasExistentes(dados, campos, guid);
            if (!Object.keys(dados).length) return $.Deferred().resolve().promise();
            return $.ajax({
                type: 'POST',
                url: site + "/_api/web/lists(guid'" + guid + "')/items(" + evt.id + ")",
                data: JSON.stringify($.extend({ __metadata: { type: tipo } }, dados)),
                contentType: 'application/json;odata=verbose',
                headers: { 'Accept': 'application/json;odata=verbose', 'X-RequestDigest': digest, 'IF-MATCH': '*', 'X-HTTP-Method': 'MERGE' }
            }).fail(function (x) { if (x) x.listaNome = guid === listGuidProd ? 'Plano de Produção (OPA/OPT)' : nomeListaTurnos(guid); });
        });
    }

    // Depois de gravar: atualiza o registo em memória com o que foi para a lista
    function aplicarGravado(evt, dados) {
        if (dados.hasOwnProperty('Status')) evt.status = dados.Status || '';
        ['dispFerramenta', 'dispMP', 'mpAbastecida'].forEach(function (prop) {
            var nome = nomeColuna(evt.listGuid, prop);
            if (dados.hasOwnProperty(nome)) {
                evt[prop] = dados[nome] || '';
                if (evt.valOrig) evt.valOrig[prop] = dados[nome] || '';
            }
        });
        if (dados.hasOwnProperty('Coment_x00e1_rios')) evt.comentarios = dados.Coment_x00e1_rios || '';
        if (dados.hasOwnProperty('Qtd_x0020_Produzida')) evt.qtdProduzida = dados.Qtd_x0020_Produzida;
        if (dados.hasOwnProperty('DataProducao')) evt.dataProducao = dados.DataProducao;
        if (dados.hasOwnProperty('Qtd_x0020_Hydra_x0020_turno')) {
            evt.qtdHydraLista = (evt.qtdHydraFechados || 0) + dados.Qtd_x0020_Hydra_x0020_turno;
        }
        // Em curso agora: começa a contar o Hydra já (a ação B1 grava o mesmo na lista)
        if (dados.Status === 'Em curso' && !evt.hydraDesde) {
            evt.hydraDesde = moment().format();
            aplicarHydraOHF(evt);
        }
    }

    function mensagemEdicao(texto, tipo) {
        $('#edMensagem').text(texto).removeClass('erro ok').addClass(tipo || '');
    }

    function erroGravacao(x) {
        if (x && x.status === 403) return 'Sem permissão para gravar na lista «' + (x.listaNome || 'OHF | Plano Produção') + '».\n\nO SharePoint recusou a gravação (403). Peça permissão de edição nesta lista (Contribuir ou Editar).';
        return 'Não foi possível gravar' + (x && x.status ? ' (erro ' + x.status + ')' : '') + '. Tente outra vez.';
    }

    function redesenharDepoisDeGravar(evtAbrir) {
        try { calcularExtrato(); } catch (errExt) { console.warn('Erro no extrato por CC + KA:', errExt); }
        if (haSelecao() && modoTurnos()) renderShiftCalendar();
        else { var $calG = calendarioAtual(); if ($calG) $calG.fullCalendar('refetchEvents'); }
        agendarGraficoKA();
        if (evtAbrir) abrirModalDetalhes(evtAbrir);
    }

    $(document).on('click', '#btnGuardarOHF', function () {
        var evt = eventoEmEdicao;
        if (!evt) return;
        var dados = dadosEditadosOHF(evt);
        if (!Object.keys(dados).length) { mensagemEdicao('Sem alterações para gravar.'); return; }
        var $b = $(this).prop('disabled', true);
        mensagemEdicao(dados.Status === 'Produzido' ? 'A ler a quantidade no Hydra…' : 'A gravar…');
        antesDeFechar(dados)
            .then(function () {
                juntarQtdAoFechar(evt, dados);
                mensagemEdicao('A gravar…');
                return gravarOHF(evt, dados);
            })
            .done(function () {
                aplicarGravado(evt, dados);
                redesenharDepoisDeGravar(null);
                $('#modalDetalhes').modal('hide');
            })
            .fail(function (x) { mensagemEdicao(erroGravacao(x), 'erro'); })
            .always(function () { $b.prop('disabled', false); });
    });

    function obterDigest() {
        var d = $.Deferred();
        var local = $('#__REQUESTDIGEST').val();
        if (local) return d.resolve(local).promise();
        $.ajax({ type: 'POST', url: site + '/_api/contextinfo', headers: { 'Accept': 'application/json;odata=verbose' } })
            .done(function (r) { d.resolve(r.d.GetContextWebInformation.FormDigestValue); })
            .fail(function (x) { d.reject(x); });
        return d.promise();
    }

    var tiposItem = {};   // guid -> pedido do tipo de item (um por lista)
    function obterTipoItemOHF(guid) {
        guid = guid || listGuidOHF;
        if (!tiposItem[guid]) {
            tiposItem[guid] = $.ajax({ type: 'GET', url: site + "/_api/web/lists(guid'" + guid + "')?$select=ListItemEntityTypeFullName",
                                       headers: { 'Accept': 'application/json;odata=verbose' } })
                .then(function (r) { return r.d.ListItemEntityTypeFullName; });
            tiposItem[guid].fail(function () { delete tiposItem[guid]; });
        }
        return tiposItem[guid];
    }

    // ---------- Validações partilhadas: "a última alteração ganha" ----------
    // Para cada sequência OHF e cada validação em que os registos NÃO estão todos iguais:
    //  1. lê o histórico de versões desse campo em cada registo (Lists.asmx GetVersionCollection);
    //  2. calcula quando o valor atual foi posto (a última mudança do campo, não do registo,
    //     por isso alterar a Qtd Produzida não conta);
    //  3. o valor posto mais recentemente ganha — OK, NOK ou Pendente — e é mostrado em todos;
    //  4. se GRAVAR_VALIDACOES_SEQUENCIA = true, grava esse valor nos registos diferentes.
    // Um Pendente/vazio que vem desde a criação do registo não conta como decisão (um registo
    // novo na sequência não apaga um OK). Sem histórico disponível, usa a data de modificação.
    var resolucaoSeq = {};   // 'cadeiaId|campo' -> { valor, origemId }

    function lerHistoricoCampo(evt, campoInterno) {
        var d = $.Deferred();
        var env = '<?xml version="1.0" encoding="utf-8"?><soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/"><soap:Body>' +
                  '<GetVersionCollection xmlns="http://schemas.microsoft.com/sharepoint/soap/"><strlistID>{' + (evt.listGuid || listGuidOHF) + '}</strlistID>' +
                  '<strlistItemID>' + evt.id + '</strlistItemID><strFieldName>' + campoInterno + '</strFieldName></GetVersionCollection></soap:Body></soap:Envelope>';
        $.ajax({ type: 'POST', url: site + '/_vti_bin/Lists.asmx', data: env, dataType: 'xml',
                 contentType: 'text/xml; charset=utf-8',
                 headers: { 'SOAPAction': 'http://schemas.microsoft.com/sharepoint/soap/GetVersionCollection' } })
            .done(function (xml) {
                var versoes = [];
                $(xml).find('*').filter(function () { return this.localName === 'Version' || this.nodeName === 'Version'; }).each(function () {
                    versoes.push({ v: this.getAttribute(campoInterno) || '', t: this.getAttribute('Modified') || '' });
                });
                versoes.sort(function (a, b) { return moment(b.t).valueOf() - moment(a.t).valueOf(); });   // mais recente primeiro
                d.resolve(versoes.length ? versoes : null);
            })
            .fail(function () { d.resolve(null); });
        return d.promise();
    }

    // Quando é que o valor atual do campo foi posto, e se vem desde a criação do registo
    function quandoFoiPosto(evt, prop, versoes) {
        var atual = estadoValidacao(evt.valOrig[prop]);
        if (versoes && versoes.length) {
            var i = 0;
            while (i + 1 < versoes.length && estadoValidacao(versoes[i + 1].v) === atual) i++;
            return { t: moment(versoes[i].t).valueOf(), desdeCriacao: i === versoes.length - 1, estado: atual };
        }
        var tm = moment(evt.modificado).valueOf(), tc = moment(evt.criado).valueOf();
        return { t: tm, desdeCriacao: !isNaN(tc) && Math.abs(tm - tc) < 60000, estado: atual };
    }

    function resolverValidacoesSequencias() {
        // 1) Sequências de todas as áreas/CCs OHF carregadas
        var pares = {};
        allEvents.forEach(function (e) {
            if (e.tipoLista === 'OHF' && e.area && e.cc) pares[e.area + '|' + e.cc] = [e.area, e.cc];
        });
        Object.keys(pares).forEach(function (k) { agruparTurnosOrdenados(pares[k][0], pares[k][1]); });

        var cadeias = {};
        allEvents.forEach(function (e) {
            if (e.tipoLista === 'OHF' && e.cadeiaN > 1 && e.valOrig) (cadeias[e.cadeiaId] = cadeias[e.cadeiaId] || []).push(e);
        });

        // 2) Pares (sequência, campo) com valores diferentes
        var pendentes = [];
        Object.keys(cadeias).forEach(function (cid) {
            var lista = cadeias[cid];
            var permitidas = validacoesOHF(lista[0].area);
            Object.keys(CAMPOS_VALIDACAO_OHF).forEach(function (prop) {
                if (permitidas.indexOf(CAMPOS_VALIDACAO_OHF[prop][1]) === -1) return;
                var estados = {};
                lista.forEach(function (e) { estados[estadoValidacao(e.valOrig[prop])] = true; });
                if (Object.keys(estados).length > 1) pendentes.push({ cid: cid, prop: prop, lista: lista });
            });
        });
        if (!pendentes.length) return;

        // 3) Histórico de cada registo envolvido (um pedido por registo e campo)
        var pedidos = {};
        pendentes.forEach(function (p) {
            p.lista.forEach(function (e) {
                var k = e.uid + '|' + p.prop;
                if (!pedidos[k]) pedidos[k] = lerHistoricoCampo(e, nomeColuna(e.listGuid, p.prop));
            });
        });
        var chaves = Object.keys(pedidos);
        $.when.apply($, chaves.map(function (k) { return pedidos[k]; })).done(function () {
            var hist = {}, args = arguments;
            chaves.forEach(function (k, i) { hist[k] = args[i]; });

            // 4) Vencedor de cada (sequência, campo)
            var alteracoes = {};
            pendentes.forEach(function (p) {
                var venc = null, vencInfo = null;
                p.lista.forEach(function (e) {
                    var info = quandoFoiPosto(e, p.prop, hist[e.uid + '|' + p.prop]);
                    var conta = !info.desdeCriacao || info.estado === 'ok' || info.estado === 'nok';
                    if (conta && !isNaN(info.t) && (!vencInfo || info.t > vencInfo.t)) { venc = e; vencInfo = info; }
                });
                if (!venc) return;
                var valor = venc.valOrig[p.prop];
                resolucaoSeq[p.cid + '|' + p.prop] = { valor: valor, origemId: venc.uid };
                p.lista.forEach(function (e) {
                    if (estadoValidacao(e.valOrig[p.prop]) === estadoValidacao(valor)) return;
                    var a = alteracoes[e.uid] = alteracoes[e.uid] || { evt: e, dados: {} };
                    a.dados[nomeColuna(e.listGuid, p.prop)] = textoValidacao(valor);
                });
            });

            // Atualizar o que está no ecrã
            if (haSelecao() && modoTurnos()) renderShiftCalendar();

            // 5) Gravar na lista
            var lista = Object.keys(alteracoes).map(function (k) { return alteracoes[k]; });
            if (GRAVAR_VALIDACOES_SEQUENCIA && lista.length) gravarValidacoes(lista);
        });
    }

    function gravarValidacoes(alteracoes) {
        var guids = [];
        alteracoes.forEach(function (a) { var g = a.evt.listGuid || listGuidOHF; if (guids.indexOf(g) === -1) guids.push(g); });
        $.when.apply($, [obterDigest()].concat(guids.map(obterTipoItemOHF), guids.map(obterCamposLista))).done(function (digest) {
            var tipos = {}, campos = {}, args = arguments;
            guids.forEach(function (g, n) { tipos[g] = args[n + 1]; campos[g] = args[guids.length + n + 1]; });
            var i = 0, ok = 0;
            (function seguinte() {
                if (i >= alteracoes.length) {
                    console.info('Validações da sequência gravadas nas listas por turnos: ' + ok + ' de ' + alteracoes.length + ' registo(s).');
                    return;
                }
                var a = alteracoes[i++];
                var guidA = a.evt.listGuid || listGuidOHF;
                var corpo = $.extend({ __metadata: { type: tipos[guidA] } }, soColunasExistentes(a.dados, campos[guidA], guidA));
                $.ajax({
                    type: 'POST',
                    url: site + "/_api/web/lists(guid'" + guidA + "')/items(" + a.evt.id + ")",
                    data: JSON.stringify(corpo),
                    contentType: 'application/json;odata=verbose',
                    headers: { 'Accept': 'application/json;odata=verbose', 'X-RequestDigest': digest,
                               'IF-MATCH': '*', 'X-HTTP-Method': 'MERGE' }
                }).done(function () {
                    ok++;
                    Object.keys(CAMPOS_VALIDACAO_OHF).forEach(function (prop) {
                        var nome = nomeColuna(a.evt.listGuid, prop);
                        if (a.dados.hasOwnProperty(nome)) a.evt.valOrig[prop] = a.dados[nome];
                    });
                }).fail(function (x) {
                    console.warn('Não foi possível gravar as validações do registo ' + a.evt.id + ' (' + nomeListaTurnos(a.evt.listGuid) + '):', x && x.status, x && x.responseText);
                }).always(seguinte);
            })();
        }).fail(function (x) {
            console.warn('Gravação das validações OHF não efetuada (sem permissão ou sem ligação):', x && x.responseText);
        });
    }

    carregarTodasAsListas();

    // ================= Utilitários =================

    function lerArea(value) {
        var a = value.OData__x00c1_rea || value._x005f_x00c1_rea || value._x00C1_rea || value._x00c1_rea || '';
        return String(a).trim();
    }

    function escHtml(s) {
        return String(s === undefined || s === null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function normalizarTurno(t) {
        var s = String(t || '').trim().toLowerCase();
        if (s.indexOf('manh') === 0) return 'Manha';
        if (s.indexOf('tard') === 0) return 'Tarde';
        if (s.indexOf('noit') === 0) return 'Noite';
        return 'SemTurno';
    }

    // Turno de um ensaio a partir da hora: Manhã 06:00–14:30 | Tarde 14:30–23:00 | Noite 23:00–06:00.
    // Hora 00:00 = ensaio sem hora definida -> "Sem turno".
    function turnoPorHora(data) {
        var m = moment(data);
        var min = m.hours() * 60 + m.minutes();
        if (min === 0) return 'SemTurno';
        if (min >= 360 && min < 870) return 'Manha';
        if (min >= 870 && min < 1380) return 'Tarde';
        return 'Noite';
    }

    // Dia em que o turno aparece: a Noite que começa às 23:00 pertence ao dia seguinte
    // (mesma regra da vista: Noite → Manhã → Tarde de cada dia).
    function diaDoTurno(data) {
        var m = moment(data);
        var min = m.hours() * 60 + m.minutes();
        return (min >= 1380 ? m.clone().add(1, 'day') : m).format('YYYY-MM-DD');
    }

    function obterTurno(chave) {
        for (var i = 0; i < TURNOS.length; i++) { if (TURNOS[i].chave === chave) return TURNOS[i]; }
        return { chave: 'SemTurno', nome: 'Sem turno', horario: '', classe: 'turno-sem', icone: 'fa-question-circle-o' };
    }

    function chaveCalendario(area, cc) {
        return 'cal_' + (String(area) + '_' + String(cc)).replace(/[^A-Za-z0-9_-]/g, '_');
    }

    function eDiaUtil(dataStr) {
        return moment(dataStr, 'YYYY-MM-DD').isoWeekday() <= 5;
    }

    function tituloSemana(inicio, fim) {
        return 'Semana ' + inicio.isoWeek() + ' · ' +
            inicio.clone().locale('pt').format('D MMM') + ' – ' + fim.clone().locale('pt').format('D MMM YYYY');
    }

    function eAreaTurnos(area) {
        var a = String(area || '').trim();
        return areasTurnos.has(a) || a.toUpperCase().indexOf(PREFIXO_AREAS_TURNOS) === 0;
    }

    // Lê as opções do campo de escolha "Área" da lista OHF (resolve sempre; [] se falhar)
    function obterOpcoesAreaOHF(guid) {
        var d = $.Deferred();
        var url = site + "/_api/web/lists(guid'" + guid + "')/fields?$select=InternalName,Choices&$filter=" +
                  encodeURIComponent("InternalName eq '_x00c1_rea'");
        $.ajax({ type: "GET", url: url, headers: { "Accept": "application/json;odata=verbose" } })
            .done(function (data) {
                var f = (data && data.d && data.d.results && data.d.results[0]) || null;
                var ch = (f && f.Choices && f.Choices.results) ? f.Choices.results : [];
                d.resolve(ch.map(function (c) { return String(c).trim(); }).filter(Boolean));
            })
            .fail(function (xhr) { console.warn("Não foi possível ler as opções de Área da lista " + nomeListaTurnos(guid) + ":", xhr && xhr.responseText); d.resolve([]); });
        return d.promise();
    }

    // Lê TODAS as páginas de um pedido REST (segue "__next"). Rejeita se alguma página falhar.
    function lerTodasAsPaginas(url) {
        var d = $.Deferred();
        var resultados = [];
        (function pagina(u) {
            $.ajax({ type: "GET", url: u, headers: { "Accept": "application/json;odata=verbose" } })
                .done(function (data) {
                    var r = (data && data.d && data.d.results) ? data.d.results : [];
                    Array.prototype.push.apply(resultados, r);
                    if (data && data.d && data.d.__next) pagina(data.d.__next);
                    else d.resolve(resultados);
                })
                .fail(function (xhr) { d.reject(xhr); });
        })(url);
        return d.promise();
    }

    // Carrega os registos de uma lista a partir de DATA_MINIMA, com paginação.
    // 1.º tenta filtrar no servidor pela coluna Data (rápido; recomenda-se a coluna Data
    //    estar indexada na lista). Se o SharePoint recusar (ex: limite de 5000 itens numa
    //    coluna não indexada), 2.º lê a lista toda em páginas e filtra no browser.
    // Resolve SEMPRE (com [] em último caso) para que uma lista com problemas não impeça
    // as outras de aparecer.
    function obterLista(urlBase, nome) {
        var d = $.Deferred();
        // Um dia de margem por causa do fuso horário (o filtro fino é feito depois no browser)
        var dataFiltro = moment(DATA_MINIMA, 'YYYY-MM-DD').subtract(1, 'day').format('YYYY-MM-DD') + 'T00:00:00Z';
        var urlFiltrado = urlBase + "&$filter=" + encodeURIComponent("Data ge datetime'" + dataFiltro + "'") + "&$top=5000";
        var urlCompleto = urlBase + "&$top=5000";

        // Sem $select: se a lista ainda não tiver alguma das colunas pedidas, o SharePoint
        // recusa o pedido todo; assim lê as colunas que existirem
        var semSelect = function () {
            var base = urlBase.replace(/\$select=[^&]*&?/, '').replace(/[?&]$/, '');
            base += (base.indexOf('?') === -1 ? '?' : '&');
            console.warn("Lista " + nome + ": falta alguma coluna pedida; a ler sem escolher colunas.");
            lerTodasAsPaginas(base + "$filter=" + encodeURIComponent("Data ge datetime'" + dataFiltro + "'") + "&$top=5000")
                .done(function (r) { d.resolve(r); })
                .fail(function () {
                    lerTodasAsPaginas(base + "$top=5000")
                        .done(function (r) { d.resolve(r); })
                        .fail(function (xhr3) { console.error("Erro na Lista " + nome + ":", xhr3 && xhr3.responseText); d.resolve([]); });
                });
        };
        // O SharePoint responde 400 com «O campo ou propriedade "X" não existe» (o «ã» pode vir
        // escrito como \u00e3 no texto da resposta)
        var colunaEmFalta = function (xhr) {
            var t = String((xhr && xhr.responseText) || '');
            try { t += ' ' + JSON.parse(t).error.message.value; } catch (e) { /* resposta sem JSON */ }
            return /n(\\u00e3|\u00e3|a)o existe|does not exist/i.test(t);
        };

        lerTodasAsPaginas(urlFiltrado)
            .done(function (r) { d.resolve(r); })
            .fail(function (xhr) {
                if (colunaEmFalta(xhr)) { semSelect(); return; }
                console.warn("Lista " + nome + ": filtro por Data recusado pelo servidor; a ler a lista completa em páginas. " +
                             "Sugestão: indexar a coluna 'Data' nesta lista.", xhr && xhr.responseText);
                lerTodasAsPaginas(urlCompleto)
                    .done(function (r) { d.resolve(r); })
                    .fail(function (xhr2) {
                        if (colunaEmFalta(xhr2)) { semSelect(); return; }
                        console.error("Erro na Lista " + nome + ":", xhr2 && xhr2.responseText); d.resolve([]);
                    });
            });
        return d.promise();
    }

    // Centros de Custo de um campo que pode ser texto ou escolha múltipla: «16178»,
    // «16178,16167», «16178;16167», «;#16178;#16167;#» ou { results: ['16178', '16167'] }
    function listaCCs(v) {
        if (v === null || v === undefined) return [];
        if (v && typeof v === 'object' && v.results) v = v.results;
        var arr = $.isArray(v) ? v : String(v).split(/;#|[,;]/);
        var out = [];
        arr.forEach(function (c) {
            c = String(c === null || c === undefined ? '' : c).trim();
            if (c && c !== 'undefined' && c !== 'null' && out.indexOf(c) === -1) out.push(c);
        });
        return out;
    }

    // Ensaios com vários CC aparecem uma vez por CC; quando se vê mais do que um CC ao mesmo
    // tempo, fica só um (o mesmo ensaio)
    function semRepetidos(lista) {
        var vistos = {};
        return lista.filter(function (e) {
            if (!e.grupoEnsaio || !e.ccs || e.ccs.length < 2) return true;
            if (vistos[e.grupoEnsaio]) return false;
            vistos[e.grupoEnsaio] = true;
            return true;
        });
    }

    function registarAreaCC(area, cc, ignorarFiltroAreas, unidade) {
        if (!area || !cc) return;
        var areaLimpa = String(area).trim();
        var ccLimpo = String(cc).trim();

        // Filtro estrito para Produção/Ensaio: apenas OPA e OPT.
        // A lista OHF traz as suas próprias áreas, por isso ignora este filtro.
        if (!ignorarFiltroAreas && areasPermitidas.indexOf(areaLimpa) === -1) return;
        if (!ccLimpo || ccLimpo === 'undefined' || ccLimpo === 'null') return;

        if (!areaCCMap[areaLimpa]) areaCCMap[areaLimpa] = new Set();
        areaCCMap[areaLimpa].add(ccLimpo);

        var un = String(unidade || '').trim();
        unidadeAreaCC[un] = unidadeAreaCC[un] || {};
        (unidadeAreaCC[un][areaLimpa] = unidadeAreaCC[un][areaLimpa] || new Set()).add(ccLimpo);
    }

    // Coluna Unidade (Escolha) de uma lista: ID -> Unidade. Resolve sempre.
    function obterUnidades(listGuid) {
        var d = $.Deferred();
        var base = site + "/_api/web/lists(guid'" + listGuid + "')/items?";
        var mapa = function (r) {
            var m = {};
            (r || []).forEach(function (x) {
                var u = campoLista(x, ['Unidade']);
                if (u && typeof u === 'object' && u.results) u = u.results[0];
                if (u) m[String(x.ID)] = String(u).replace(/<[^>]*>/g, '').trim();
            });
            return m;
        };
        lerTodasAsPaginas(base + '$select=ID,Unidade&$top=5000')
            .done(function (r) { d.resolve(mapa(r)); })
            .fail(function () {
                // Nome interno diferente: lê tudo e procura a coluna pelo nome
                lerTodasAsPaginas(base + '$top=5000')
                    .done(function (r) { d.resolve(mapa(r)); })
                    .fail(function () { console.warn('Coluna Unidade não disponível na lista ' + listGuid); d.resolve({}); });
            });
        return d.promise();
    }

    // ================= Carregamento =================

    // Uma lista por turnos: registos, colunas Hydra, opções de Área e Unidades (resolve sempre)
    // Ajusta o mapa de colunas da lista às colunas que ela tem mesmo. Assim, quando se criam
    // colunas novas numa lista (Prioridade, QtdTotalDia, colunas Hydra), a página passa a
    // usá-las sem alterar o código.
    function detetarColunas(lt, campos) {
        if (!campos) return;
        var c = lt.colunas;
        var primeira = function (nomes) { return nomes.filter(function (n) { return campos[n]; })[0] || null; };
        c.dispFerramenta = primeira([c.dispFerramenta, 'DisponibilidadeFerramenta', 'Disponibilidade_x0020_Ferramenta']) || c.dispFerramenta;
        c.dispMP = primeira([c.dispMP, 'DisponibilidadeMP', 'Disponibilidade_x0020_MP']) || c.dispMP;
        c.mpAbastecida = primeira([c.mpAbastecida, 'MPAbastecida', 'MP_x0020_Abastecida']) || c.mpAbastecida;
        c.prioridade = primeira(['Prioridade']);
        c.qtdTotalDia = primeira(['QtdTotalDia']);
        c.hydra = !!(campos['Hydra_x0020_desde'] && campos['Qtd_x0020_Hydra_x0020_turno']);
        // Planeamento: fecho manual («dar como produzido») e «recuperar em»
        var tem = function (n) { return campos[n] ? n : null; };
        c.fecho = tem('Fecho_x0020_Planeamento'); c.fechoMotivo = tem('Motivo_x0020_Fecho');
        c.fechoPor = tem('Fecho_x0020_Por'); c.fechoData = tem('Data_x0020_Fecho');
        c.recEm = tem('Recuperar_x0020_Em'); c.recTurno = tem('Recuperar_x0020_Turno');
        // Publicação oficial (o cronograma gravado em cada linha)
        c.pub = { porFazer: tem('Por_x0020_Fazer_x0020_Turno'), herdado: tem('Herdado'), adiantado: tem('Adiantado'), falta: tem('Falta_x0020_Turno'),
                  recuperado: tem('Recuperado'), cumprimento: tem('Cumprimento'), estadoFalta: tem('Estado_x0020_Falta'), origem: tem('Origem_x0020_Herdado'),
                  confirmado: tem('Hydra_x0020_Confirmado'), publicado: tem('Publicado_x0020_Em') };
        console.info('Lista ' + lt.nome + ': publicação do cronograma ' + (c.pub.publicado ? 'ativa (' + Object.keys(c.pub).filter(function (k) { return c.pub[k]; }).length + ' de 10 colunas)' : 'desligada (falta a coluna Publicado Em)'));
        console.info('Lista ' + lt.nome + ': planeamento · fecho manual ' + (c.fecho && c.fechoMotivo ? 'sim' : 'não') + ' · recuperar em ' + (c.recEm && c.recTurno ? 'sim' : 'não'));
        console.info('Lista ' + lt.nome + ': colunas Hydra ' + (c.hydra ? 'encontradas' : 'NÃO encontradas (Hydra_x0020_desde / Qtd_x0020_Hydra_x0020_turno)') +
                     ' · Prioridade ' + (c.prioridade ? 'sim' : 'não') + ' · QtdTotalDia ' + (c.qtdTotalDia ? 'sim' : 'não'));
    }

    // Colunas do planeamento de uma lista por turnos (só se existirem): ID -> valores
    function obterPlaneamentoLista(lt) {
        var d = $.Deferred(), c = lt.colunas;
        var colsPub = c.pub ? Object.keys(c.pub).map(function (k) { return c.pub[k]; }).filter(Boolean) : [];
        var sel = ['ID', c.fecho, c.fechoMotivo, c.fechoData, c.recEm, c.recTurno].concat(colsPub).filter(Boolean);
        if (sel.length === 1 && !c.fechoPor) { d.resolve({}); return d.promise(); }
        var url = site + "/_api/web/lists(guid'" + lt.guid + "')/items?$select=" + sel.join(',') +
                  (c.fechoPor ? ',' + c.fechoPor + '/Title,' + c.fechoPor + 'Id&$expand=' + c.fechoPor : '') + '&$top=5000';
        lerTodasAsPaginas(url).done(function (r) {
            var m = {};
            (r || []).forEach(function (x) {
                var por = c.fechoPor && x[c.fechoPor] ? (x[c.fechoPor].Title || '') : '';
                m[String(x.ID)] = {
                    fecho: c.fecho ? (x[c.fecho] === true || String(x[c.fecho]).toLowerCase() === 'sim' || x[c.fecho] === 1) : false,
                    motivo: c.fechoMotivo ? String(x[c.fechoMotivo] || '') : '', por: por,
                    data: c.fechoData ? (x[c.fechoData] || '') : '',
                    recEm: c.recEm && x[c.recEm] ? moment(x[c.recEm]).format('YYYY-MM-DD') : '',
                    recTurno: c.recTurno && x[c.recTurno] ? normalizarTurno(x[c.recTurno]) : '',
                    pub: colsPub.reduce(function (o, k) { o[k] = x[k]; return o; }, {})
                };
            });
            d.resolve(m);
        }).fail(function (xhr) { console.warn('Colunas do planeamento da lista ' + lt.nome + ' não lidas:', xhr && xhr.status); d.resolve({}); });
        return d.promise();
    }

    function carregarListaTurnos(lt) {
        return obterCamposLista(lt.guid).then(function (campos) {
            detetarColunas(lt, campos);
            return $.when(
                obterLista(urlListaTurnos(lt), lt.nome),
                obterOHFHydra(lt.guid),
                obterOpcoesAreaOHF(lt.guid),
                obterUnidades(lt.guid),
                obterPlaneamentoLista(lt)
            ).then(function (itens, extra, opcoes, unidades, plan) {
                return { lt: lt, itens: itens || [], extra: extra || [], opcoes: opcoes || [], unidades: unidades || {}, plan: plan || {} };
            });
        });
    }

    function carregarTodasAsListas() {
        verificarPlaneamento();
        console.info('Cronograma PPMS · versão TESTE 3 · 2026-12-16b (registo produção)');
        $.when.apply($, [
            obterLista(urlProd, 'Produção'),
            obterLista(urlEnsaio, 'Ensaios'),
            obterHydra(),
            obterProdHydra(),
            obterUnidades(listGuidProd),
            obterRegisto()
        ].concat(LISTAS_TURNOS.map(carregarListaTurnos))).done(function (resProd, resEnsaio, resHydra, resProdHydra, unidadesProd) {
            var listasTurnos = Array.prototype.slice.call(arguments, 6);
            unidadeAreaCC = {};
            var extraProd = {};
            (resProdHydra || []).forEach(function (x) { extraProd[String(x.ID)] = x; });
            // Hydra: quantidades por turno
            indexarHydra(resHydra);
            allEvents = [];
            areaCCMap = {};
            areasTurnos = new Set();
            listasTurnos.forEach(function (L) { L.opcoes.forEach(function (a) { areasTurnos.add(a); }); });

            $.each(resProd, function (index, value) {
                if (value.Data && moment(value.Data).format('YYYY-MM-DD') >= DATA_MINIMA) {
                    var numeroPrioridade = (value.Prioridade !== null && value.Prioridade !== undefined) ? parseInt(value.Prioridade) : 999;
                    var areaBruta = lerArea(value);
                    var campoCC = String(value.CC).trim();

                    var event = {
                        tipoLista: 'Producao',
                        listGuid: listGuidProd,
                        uid: 'P' + value.ID,
                        title: value.Title ? value.Title : 'Sem Material',
                        start: moment(value.Data).format('YYYY-MM-DD'),
                        dataOriginal: value.Data,
                        id: value.ID,
                        status: value.Status,
                        cc: campoCC,
                        sortLevel: 1,
                        prioridade: numeroPrioridade,
                        dispFerramenta: value.Disponibilidade_x0020_Ferramenta || '',
                        dispMP: value.Disponibilidade || '',
                        mpAbastecida: value.MP_x0020_Abastecida || '',
                        horasPlan: value.Horas_x0020_de_x0020_Produ_x00e7 !== undefined ? value.Horas_x0020_de_x0020_Produ_x00e7 : '',
                        mpNecessaria: value.MP_x0020__x0028_Kg_x0029_ !== undefined ? value.MP_x0020__x0028_Kg_x0029_ : '',
                        qtdPlan: value.Qtd_x0020_Planeada !== undefined ? value.Qtd_x0020_Planeada : '',
                        qtdProduzida: (value.Qtd_x0020_Produzida !== undefined && value.Qtd_x0020_Produzida !== null) ? value.Qtd_x0020_Produzida : '',
                        mpMinima: value.dz8f !== undefined ? value.dz8f : '',
                        qtdMinima: value.vs4x !== undefined ? value.vs4x : '',
                        area: areaBruta,
                        allDay: true
                    };
                    // Hydra (ações B1/B2/B3 da lista OPA/OPT)
                    var xp = extraProd[String(value.ID)] || {};
                    event.qtdHydraLista = numOuNulo(campoLista(xp, ['Qtd_x0020_Hydra']));
                    event.qtdHydraHoje = numOuNulo(campoLista(xp, ['Qtd_x0020_Hydra_x0020_hoje']));
                    event.hydraDiaHoje = diaLista(campoLista(xp, ['Dia_x0020_Hydra_x0020_hoje']));
                    event.qtdHydraFechados = numOuNulo(campoLista(xp, ['Qtd_x0020_Hydra_x0020_dias_x0020_fechados'])) || 0;
                    event.hydraUltimoDia = diaLista(campoLista(xp, ['_x00da_ltimo_x0020_dia_x0020_acumulado']));
                    event.dataProducao = campoLista(xp, ['Data_x0020_Produ_x00e7__x00e3_o', 'DataProducao']) || '';
                    event.unidade = unidadesProd[String(value.ID)] || '';
                    if (areaBruta && campoCC) registarAreaCC(areaBruta, campoCC, false, event.unidade);
                    allEvents.push(event);
                }
            });

            $.each(resEnsaio, function (index, value) {
                if (value.Data && moment(value.Data).format('YYYY-MM-DD') >= DATA_MINIMA) {
                    var ccsEnsaio = listaCCs(value.C_x002e__x0020_Custo);
                    var campoQtd = value.Qtd_x002e__x0020_Ensaio;
                    var areaBruta = lerArea(value);

                    var horaTexto = moment(value.Data).format('HH:mm');
                    var displaySub = (horaTexto !== "00:00") ? 'Ensaio ' + horaTexto : 'Ensaio';

                    var event = {
                        tipoLista: 'Ensaio',
                        title: value.KA_x0020_BIP ? value.KA_x0020_BIP : 'Sem Ref',
                        start: moment(value.Data).format('YYYY-MM-DD'),
                        dataOriginal: value.Data,
                        subTitulo: displaySub,
                        id: value.ID,
                        status: 'Ensaio',
                        cc: ccsEnsaio[0] || '',
                        ccs: ccsEnsaio,
                        grupoEnsaio: 'E' + value.ID,
                        horaEnsaio: (horaTexto !== "00:00") ? horaTexto : '',
                        // Para a vista por turnos (áreas OHF): turno e dia calculados pela hora do ensaio
                        turno: turnoPorHora(value.Data),
                        diaTurno: diaDoTurno(value.Data),
                        sortLevel: 0,
                        prioridade: 0,
                        dispFerramenta: value.Disponibilidade_x0020_da_x0020_F || '',
                        dispMP: value.MP_x0020_e_x0020_BIPS || '',
                        mpAbastecida: '',
                        qtdEnsaio: campoQtd !== undefined ? campoQtd : '',
                        area: areaBruta,
                        allDay: true
                    };
                    // Um registo por Centro de Custo escolhido (o campo passou a escolha múltipla)
                    (ccsEnsaio.length ? ccsEnsaio : ['']).forEach(function (cc, n) {
                        var ev = n === 0 ? event : $.extend({}, event);
                        ev.cc = cc;
                        if (ccsEnsaio.length > 1) ev.uid = 'E' + value.ID + '-' + cc;
                        if (areaBruta && cc) registarAreaCC(areaBruta, cc, false);
                        allEvents.push(ev);
                    });
                }
            });

            // Listas por turnos (OHF, OSP & OSR, ...): todas com as mesmas colunas
            listasTurnos.forEach(function (L) {
            var guidLista = L.lt.guid, col = L.lt.colunas, unidadesOHF = L.unidades, extraOHF = {}, planOHF = L.plan || {};
            L.extra.forEach(function (x) { extraOHF[String(x.ID)] = x; });
            $.each(L.itens, function (index, value) {
                if (!value.Data) return;
                var dia = moment(value.Data).format('YYYY-MM-DD');
                if (dia < DATA_MINIMA) return;

                var areaBruta = lerArea(value);
                var campoCC = String(value.CC || '').trim();
                var extra = extraOHF[String(value.ID)] || {};

                allEvents.push({
                    tipoLista: 'OHF',
                    listGuid: guidLista,
                    uid: uidRegisto(guidLista, value.ID),
                    title: value.KA ? String(value.KA).trim() : 'Sem KA',
                    start: dia,
                    dataOriginal: value.Data,
                    id: value.ID,
                    cc: campoCC,
                    area: areaBruta,
                    turno: normalizarTurno(value.Turno),
                    status: value.Status || '',
                    qtdPlan: valorOuVazio(campoLista(value, ['Qtd_x0020_Planeada', 'Quantidade_x0020_Planeada'])),
                    qtdProduzida: valorOuVazio(campoLista(value, ['Qtd_x0020_Produzida', 'Quantidade_x0020_Produzida'])),
                    qtdTotalDia: col.qtdTotalDia ? valorOuVazio(value[col.qtdTotalDia]) : '',
                    modificado: value.Modified || '',
                    criado: value.Created || '',
                    // Valores originais da lista (as validações mostradas podem vir da sequência)
                    valOrig: { dispFerramenta: value[col.dispFerramenta] || '', dispMP: value[col.dispMP] || '', mpAbastecida: value[col.mpAbastecida] || '' },
                    dispFerramenta: value[col.dispFerramenta] || '',
                    dispMP: value[col.dispMP] || '',
                    mpAbastecida: value[col.mpAbastecida] || '',
                    horasPlan: (value.Horas_x0020_Produ_x00e7__x00e3_o !== undefined && value.Horas_x0020_Produ_x00e7__x00e3_o !== null) ? value.Horas_x0020_Produ_x00e7__x00e3_o : '',
                    prioridade: (col.prioridade && value[col.prioridade] !== undefined && value[col.prioridade] !== null && value[col.prioridade] !== '' && !isNaN(parseInt(value[col.prioridade]))) ? parseInt(value[col.prioridade]) : 999,
                    // Hydra (ações Infowise B1/B2/B3) e campos editados no popup
                    dataProducao: value.DataProducao || '',
                    temColunasHydra: extra.hasOwnProperty('Qtd_x0020_Hydra_x0020_turno'),
                    hydraDesde: extra.Hydra_x0020_desde || '',
                    qtdHydraLista: numOuNulo(extra.Qtd_x0020_Hydra),
                    qtdHydraFechados: numOuNulo(extra.Qtd_x0020_Hydra_x0020_fechados) || 0,
                    comentarios: String(extra.Coment_x00e1_rios || '').replace(/<[^>]*>/g, '').trim(),
                    allDay: true
                });
                aplicarHydraOHF(allEvents[allEvents.length - 1]);
                allEvents[allEvents.length - 1].unidade = unidadesOHF[String(value.ID)] || '';
                var pl = planOHF[String(value.ID)];
                if (pl) {
                    allEvents[allEvents.length - 1].pub = pl.pub || {};
                    allEvents[allEvents.length - 1].fecho = pl.fecho ? { sim: true, motivo: pl.motivo, por: pl.por, data: pl.data } : null;
                    allEvents[allEvents.length - 1].recuperarEm = pl.recEm && pl.recTurno ? { dia: pl.recEm, turno: pl.recTurno } : null;
                }

                if (areaBruta && campoCC) {
                    registarAreaCC(areaBruta, campoCC, true, unidadesOHF[String(value.ID)] || '');
                    areasTurnos.add(areaBruta);
                }
            });
            });

            // Extrato por CC + KA das listas por turnos (ideia F)
            try { calcularExtrato(); } catch (errExt) { console.warn('Erro no extrato por CC + KA:', errExt); }

            // Quantidades do Hydra das ordens OPA/OPT (depois de todas carregadas)
            allEvents.forEach(function (evt) { if (evt.tipoLista === 'Producao') aplicarHydraProd(evt); });

            // Ensaios cuja Área é uma área OHF: entram na vista por turnos dessa área
            allEvents.forEach(function (evt) {
                if (evt.tipoLista === 'Ensaio' && evt.area && evt.cc && eAreaTurnos(evt.area)) {
                    areasTurnos.add(evt.area);
                    registarAreaCC(evt.area, evt.cc, true);
                }
            });

            renderAreaButtons();

            // Gravar na lista as validações assumidas pelas sequências (só OHF)
            try { resolverValidacoesSequencias(); } catch (errSync) { console.warn('Erro nas validações das sequências OHF:', errSync); }

            requestAnimationFrame(function () {
                // Reabrir na seleção de onde se saiu (vindo do formulário); senão, sem seleção
                currentUnidade = unidadeInicial || null;
                currentArea = areaInicial || null;
                currentCC = ccInicial || null;
                unidadeInicial = areaInicial = ccInicial = null;
                if (currentUnidade && !unidadeAreaCC[currentUnidade]) currentUnidade = null;
                if (currentArea && areasDaUnidade().indexOf(currentArea) === -1) currentArea = null;
                if (currentCC && ccsDaSelecao().indexOf(currentCC) === -1) currentCC = null;
                mostrarSelecao();
            });
        });
    }

    // ================= Botões de Área e CC =================

    // Unidades com registos (a vazia, de registos sem Unidade, não tem botão)
    function unidadesDisponiveis() {
        return Object.keys(unidadeAreaCC).filter(function (u) { return u; }).sort();
    }

    // Áreas da Unidade escolhida; sem Unidade, todas
    function areasDaUnidade() {
        if (!currentUnidade) return Object.keys(areaCCMap).sort();
        var areas = Object.keys(unidadeAreaCC[currentUnidade] || {});
        return areas.filter(function (a) { return areaCCMap[a]; }).sort();
    }

    // Centros de Custo da Área escolhida (e da Unidade, se houver). Os registos sem Unidade
    // (ex.: ensaios) entram sempre.
    function ccsDaSelecao() {
        if (!currentArea || !areaCCMap[currentArea]) return [];
        var todos;
        if (!currentUnidade) {
            todos = Array.from(areaCCMap[currentArea]);
        } else {
            var set = new Set();
            [currentUnidade, ''].forEach(function (u) {
                var s2 = unidadeAreaCC[u] && unidadeAreaCC[u][currentArea];
                if (s2) s2.forEach(function (cc) { set.add(cc); });
            });
            todos = Array.from(set);
        }
        todos.sort();
        var ccs = todos.filter(function (cc) { return ccTemRegistos(currentArea, cc); });
        return ccs.length ? ccs : todos;
    }

    function botaoFiltro(classe, texto, attr, valor, ativo) {
        var b = $('<button/>', { type: 'button', text: texto, 'class': 'btn calendar-button ' + classe + ' ' + (ativo ? 'btn-success' : 'btn-secondary') });
        b.attr(attr, valor);
        return b;
    }

    function renderUnidadeButtons() {
        var unidades = unidadesDisponiveis();
        $('#linhaUnidades').toggle(unidades.length > 0);
        var c = $('#unidadeButtonsContainer').empty();
        unidades.forEach(function (u) { c.append(botaoFiltro('unidade-button', u, 'data-unidade', u, u === currentUnidade)); });
    }

    function renderAreaButtons() {
        var c = $('#areaButtonsContainer').empty();
        areasDaUnidade().forEach(function (a) { c.append(botaoFiltro('area-button', a, 'data-area', a, a === currentArea)); });
    }

    function renderCCButtons() {
        var c = $('#ccButtonsContainer').empty();
        if (!currentArea) {
            c.append('<span class="filtro-dica">Escolha uma área</span>');
            return [];
        }
        var ccs = ccsDaSelecao();
        ccs.forEach(function (cc) { c.append(botaoFiltro('cc-button', cc, 'data-cc', cc, cc === currentCC)); });
        return ccs;
    }

    // Desenha os filtros e mostra o calendário só se houver Centro de Custo escolhido
    function mostrarSelecao() {
        guardarPreferencias();
        filtroKA = ''; todosKA = false;
        renderUnidadeButtons();
        renderAreaButtons();
        renderCCButtons();
        if (haSelecao()) {
            $('#semSelecao').hide();
            atualizarCalendario();
        } else {
            esconderCalendario();
        }
    }

    // Sem Centro de Custo: esconde o calendário, mas mantém a barra da semana, o gráfico e a
    // tabela, com os dados da seleção (Unidade / Área) ou de tudo
    function esconderCalendario() {
        $('#calendarsContainer > div').hide();
        $('#shiftCalendar').hide();
        $('#semSelecao').show();
        renderToolbarResumo();
    }

    function renderToolbarResumo() {
        var inicio = dataReferencia.clone().startOf('isoWeek');
        var fim = inicio.clone().add(mostrarFimDeSemana ? 6 : 4, 'days');
        var iS = inicio.format('YYYY-MM-DD'), fS = fim.format('YYYY-MM-DD');
        var contagem = allEvents.filter(function (e) {
            var d = e.diaTurno || e.start;
            return registoNaSelecao(e) && d >= iS && d <= fS;
        }).length;
        renderToolbar({
            titulo: tituloSemana(inicio, fim),
            hojeDesativado: moment().startOf('isoWeek').isSame(inicio, 'day'),
            contagem: contagem,
            vistas: false
        });
    }

    // Carregar num filtro escolhido tira a escolha; escolher um nível de cima limpa os de baixo
    // que deixam de fazer sentido
    $(document).on('click', '.unidade-button', function (e) {
        e.preventDefault();
        var u = String($(this).attr('data-unidade'));
        currentUnidade = currentUnidade === u ? null : u;
        if (currentArea && areasDaUnidade().indexOf(currentArea) === -1) { currentArea = null; currentCC = null; }
        if (currentCC && ccsDaSelecao().indexOf(currentCC) === -1) currentCC = null;
        mostrarSelecao();
    });

    $(document).on('click', '.area-button', function (e) {
        e.preventDefault();
        var a = String($(this).attr('data-area')).trim();
        currentArea = currentArea === a ? null : a;
        currentCC = null;
        mostrarSelecao();
    });

    // Um CC só tem botão se tiver registos desta Área entre SEMANAS_CC_ANTES semanas antes e
    // SEMANAS_CC_DEPOIS semanas depois da semana de HOJE (dia da consulta), inclusive.
    // A janela é fixa: não muda ao navegar no calendário.
    var SEMANAS_CC_ANTES = 3;
    var SEMANAS_CC_DEPOIS = 3;
    function ccTemRegistos(area, cc) {
        var desde = moment().startOf('isoWeek').subtract(SEMANAS_CC_ANTES, 'weeks').format('YYYY-MM-DD');
        var ate = moment().endOf('isoWeek').add(SEMANAS_CC_DEPOIS, 'weeks').format('YYYY-MM-DD');
        var turnos = areasTurnos.has(area);
        return allEvents.some(function (evt) {
            if (String(evt.cc) !== String(cc)) return false;
            if (turnos) {
                if (evt.tipoLista !== 'OHF' && evt.tipoLista !== 'Ensaio') return false;
                if (String(evt.area) !== String(area)) return false;
            } else {
                if (evt.tipoLista === 'OHF') return false;
                if (evt.area && String(evt.area) !== String(area)) return false;
            }
            var dia = evt.diaTurno || evt.start;
            return dia >= desde && dia <= ate;
        });
    }

    $(document).on('click', '.cc-button', function (event) {
        event.preventDefault();
        var cc = String($(this).attr('data-cc')).trim();
        currentCC = currentCC === cc ? null : cc;
        mostrarSelecao();
    });

    // ================= Mostrar o calendário certo =================

    function modoTurnos() {
        if (currentArea) return areasTurnos.has(currentArea);
        if (currentUnidade) return areasDaUnidade().some(function (a) { return areasTurnos.has(a); });
        return false;
    }

    // Há seleção suficiente para mostrar um calendário (Unidade, Área ou ambos; o CC é opcional)
    function haSelecao() { return !!(currentUnidade || currentArea); }
    function chaveCalendarioAtual() {
        return chaveCalendario((currentUnidade || 'todas') + '_' + (currentArea || 'todas'), currentCC || 'todos');
    }

    function calendarioAtual() {
        if (!haSelecao()) return null;
        var $cal = $('#' + chaveCalendarioAtual());
        return ($cal.length && $cal.data('fullCalendar')) ? $cal : null;
    }

    function atualizarCalendario() {
        if (!haSelecao()) return;

        $('.cc-button').addClass('btn-secondary').removeClass('btn-success');
        $('.cc-button').filter(function () { return $(this).attr('data-cc') === currentCC; })
            .addClass('btn-success').removeClass('btn-secondary');

        $('#calendarsContainer > div').hide();

        // Áreas da lista OHF -> vista por turnos
        // A legenda de STATUS fica sempre visível; só Engenharia/Validações e Turnos alternam.
        if (modoTurnos()) {
            $('#legendaProducao').show();
            $('#shiftCalendar').show();
            renderShiftCalendar();
            return;
        }

        $('#shiftCalendar').hide();
        $('#legendaProducao').show();

        var key = chaveCalendarioAtual();
        var divId = chaveCalendarioAtual();
        var $cal = $('#' + divId);

        if (!initializedCalendars.has(key) || !$cal.length) {
            if (!$cal.length) $cal = $('<div/>', { id: divId }).appendTo('#calendarsContainer');
            $cal.show();
            GenerateCalendar('#' + divId);
            initializedCalendars.add(key);
        } else {
            $cal.show();
            // Se o 5/7 dias foi alterado noutro calendário, sincroniza este ao mostrá-lo
            if ($cal.fullCalendar('option', 'weekends') !== mostrarFimDeSemana) {
                $cal.fullCalendar('option', 'weekends', mostrarFimDeSemana);
            }
            // Abrir na semana partilhada (pode ter mudado noutra área/CC)
            $cal.fullCalendar('gotoDate', dataParaCalendario());
            $cal.fullCalendar('refetchEvents');
        }
        atualizarToolbarFC($cal.fullCalendar('getView'));
    }

    // ================= Barra de ferramentas comum =================

    function grupoBotoes(botoes) {
        var h = '<div class="btn-group ml-2">';
        botoes.forEach(function (b) {
            h += '<button type="button" class="btn btn-sm ' + (b.ativo ? 'btn-secondary' : 'btn-outline-secondary') + '" ' + b.attr + '>' + b.texto + '</button>';
        });
        return h + '</div>';
    }

    // o = { titulo, hojeDesativado, contagem, vistas (bool), vistaAtual }
    function renderToolbar(o) {
        var h = '<div class="cal-toolbar">';
        h += '<div class="cal-toolbar-lado">';
        h +=   '<div class="btn-group">';
        h +=     '<button type="button" class="btn btn-secondary btn-sm" data-nav="prev" title="Anterior"><i class="fa fa-chevron-left"></i></button>';
        h +=     '<button type="button" class="btn btn-secondary btn-sm" data-nav="next" title="Seguinte"><i class="fa fa-chevron-right"></i></button>';
        h +=   '</div>';
        h +=   '<button type="button" class="btn btn-outline-secondary btn-sm ml-2" data-nav="today"' + (o.hojeDesativado ? ' disabled' : '') + '>Hoje</button>';
        h += '</div>';
        h += '<div class="cal-titulo">' + escHtml(o.titulo) + '</div>';
        h += '<div class="cal-toolbar-lado cal-toolbar-dir">';
        h +=   '<span class="cal-contagem">' + o.contagem + ' registo(s)</span>';
        if (o.vistas) {
            h += grupoBotoes([
                   { attr: 'data-vista="month"', texto: 'Mês', ativo: o.vistaAtual === 'month' },
                   { attr: 'data-vista="basicWeek"', texto: 'Semana', ativo: o.vistaAtual !== 'month' }
               ]);
        }
        h += '</div></div>';
        $('#calToolbar').html(h);
        agendarGraficoKA();
    }

    function eventosFC() {
        return semRepetidos(allEvents.filter(function (evt) {
            if (evt.tipoLista === 'OHF') return false;
            if (currentCC && String(evt.cc) !== String(currentCC)) return false;
            if (evt.tipoLista === 'Producao') return registoNaSelecao(evt);
            // Ensaios (podem não ter Área)
            if (currentArea) return !evt.area || String(evt.area) === String(currentArea);
            return !!evt.area && areasDaUnidade().indexOf(String(evt.area)) !== -1 && !areasTurnos.has(String(evt.area));
        }));
    }

    function atualizarToolbarFC(view) {
        if (!view || modoTurnos()) return;
        var inicio = moment(view.intervalStart.format('YYYY-MM-DD'), 'YYYY-MM-DD');
        var fimExcl = moment(view.intervalEnd.format('YYYY-MM-DD'), 'YYYY-MM-DD');
        var iS = inicio.format('YYYY-MM-DD');
        var fS = fimExcl.format('YYYY-MM-DD');

        var titulo;
        if (view.name === 'month') {
            var t = inicio.clone().locale('pt').format('MMMM YYYY');
            titulo = t.charAt(0).toUpperCase() + t.slice(1);
        } else {
            var fim = mostrarFimDeSemana ? fimExcl.clone().subtract(1, 'day') : inicio.clone().add(4, 'days');
            titulo = tituloSemana(inicio, fim);
        }

        var hojeStr = moment().format('YYYY-MM-DD');
        var contagem = eventosFC().filter(function (e) {
            return e.start >= iS && e.start < fS && (mostrarFimDeSemana || eDiaUtil(e.start));
        }).length;

        renderToolbar({
            titulo: titulo,
            hojeDesativado: hojeStr >= iS && hojeStr < fS,
            contagem: contagem,
            vistas: true,
            vistaAtual: view.name
        });
    }

    // Eventos da barra (delegados, ligados uma única vez)
    $('#calToolbar').on('click', '[data-nav]', function (e) {
        e.preventDefault();
        var nav = $(this).attr('data-nav');
        if (!haSelecao() || modoTurnos()) {
            if (nav === 'prev') dataReferencia = dataReferencia.clone().subtract(1, 'week');
            else if (nav === 'next') dataReferencia = dataReferencia.clone().add(1, 'week');
            else dataReferencia = moment().startOf('isoWeek');
            if (haSelecao()) renderShiftCalendar(); else renderToolbarResumo();
        } else {
            var $cal = calendarioAtual();
            if ($cal) {
                $cal.fullCalendar(nav);   // 'prev' | 'next' | 'today'
                atualizarToolbarFC($cal.fullCalendar('getView'));
            }
        }
    });

    $('#calToolbar').on('click', '[data-dias]', function (e) {
        e.preventDefault();
        definirDias($(this).attr('data-dias') === '7');
    });

    $('#calToolbar').on('click', '[data-vista]', function (e) {
        e.preventDefault();
        var $cal = calendarioAtual();
        if ($cal) {
            $cal.fullCalendar('changeView', $(this).attr('data-vista'));
            atualizarToolbarFC($cal.fullCalendar('getView'));
        }
    });

    // ================= Semana partilhada =================

    // Data a passar ao FullCalendar: a quinta-feira da semana de referência, para que na
    // vista de Mês se abra o mês a que essa semana pertence (regra ISO).
    function dataParaCalendario() {
        return dataReferencia.clone().add(3, 'days');
    }

    // Atualiza a semana partilhada a partir da vista visível do FullCalendar
    function guardarDataDaVista(view) {
        var ini = moment(view.intervalStart.format('YYYY-MM-DD'), 'YYYY-MM-DD');
        var fim = moment(view.intervalEnd.format('YYYY-MM-DD'), 'YYYY-MM-DD');
        if (view.name === 'month') {
            // Mantém a semana escolhida se ainda pertencer a este mês; senão, 1.ª semana do mês
            var quinta = dataReferencia.clone().add(3, 'days');
            if (quinta.isBefore(ini, 'day') || !quinta.isBefore(fim, 'day')) {
                dataReferencia = ini.clone().add(3, 'days').startOf('isoWeek');
            }
        } else {
            dataReferencia = ini.clone().startOf('isoWeek');
        }
    }

    // ================= Alternar 5 / 7 dias =================

    function definirDias(seteDias) {
        mostrarFimDeSemana = seteDias;
        guardarPreferencias();
        if (!haSelecao()) {
            renderToolbarResumo();
            return;
        }
        if (modoTurnos()) {
            renderShiftCalendar();
        } else {
            var $cal = calendarioAtual();
            if ($cal) {
                $cal.fullCalendar('option', 'weekends', seteDias);
                atualizarToolbarFC($cal.fullCalendar('getView'));
            }
        }
    }

    // ================= Vista semanal por TURNOS (OHF) =================

    // Ordem dentro de cada turno:
    //   1.º o(s) registo(s) com o MESMO KA do último registo de produção do turno anterior
    //       (ordem cronológica Noite → Manhã → Tarde → Noite do dia seguinte…), para mostrar a
    //       continuidade do que já estava a correr;
    //   2.º os restantes por Prioridade (1, 2, 3…; sem prioridade no fim) e depois por KA.
    // Turnos vazios são saltados (conta o último KA produzido). É calculado sobre TODOS os
    // registos carregados deste CC, por isso funciona também entre semanas (ex: Sex → Seg).
    function chaveKA(t) { return String(t || '').trim().toUpperCase(); }

    function agruparTurnosOrdenados(area, cc) {
        var ordemTurno = {};
        TURNOS.forEach(function (t, i) { ordemTurno[t.chave] = i; });

        var grupos = {};
        allEvents.forEach(function (evt) {
            if ((evt.tipoLista !== 'OHF' && evt.tipoLista !== 'Ensaio') ||
                String(evt.cc) !== String(cc) || String(evt.area) !== String(area)) return;
            var k = (evt.diaTurno || evt.start) + '|' + evt.turno;
            (grupos[k] = grupos[k] || []).push(evt);
        });

        var porPrioridade = function (a, b) {
            return (a.prioridade - b.prioridade) || String(a.title).localeCompare(String(b.title));
        };

        // Chaves em ordem cronológica (Sem turno fica de fora da cadeia)
        var chaves = Object.keys(grupos).sort(function (a, b) {
            var pa = a.split('|'), pb = b.split('|');
            if (pa[0] !== pb[0]) return pa[0] < pb[0] ? -1 : 1;
            var ia = (pa[1] in ordemTurno) ? ordemTurno[pa[1]] : 99;
            var ib = (pb[1] in ordemTurno) ? ordemTurno[pb[1]] : 99;
            return ia - ib;
        });

        var ultimoKA = null;
        var ultimaCadeia = null;   // cadeia do último registo de produção (para continuar no turno seguinte)
        var cadeias = {};          // id -> lista de registos da mesma sequência
        chaves.forEach(function (k) {
            var lista = grupos[k];
            if (k.split('|')[1] === 'SemTurno') { lista.sort(porPrioridade); return; }

            var continua = ultimoKA ? lista.filter(function (e) { return e.tipoLista === 'OHF' && chaveKA(e.title) === ultimoKA; }) : [];
            var resto = lista.filter(function (e) { return continua.indexOf(e) === -1; }).sort(porPrioridade);
            continua.sort(porPrioridade);
            continua.forEach(function (e) { e.continuaTurnoAnterior = true; e.cadeiaId = ultimaCadeia; });
            resto.forEach(function (e) { e.continuaTurnoAnterior = false; e.cadeiaId = e.tipoLista + '-' + (e.uid || e.id); });
            grupos[k] = continua.concat(resto);
            grupos[k].forEach(function (e) {
                if (e.tipoLista === 'OHF') (cadeias[e.cadeiaId] = cadeias[e.cadeiaId] || []).push(e);
            });

            // Último registo de PRODUÇÃO deste turno passa para o turno seguinte
            var producao = grupos[k].filter(function (e) { return e.tipoLista === 'OHF'; });
            if (producao.length) {
                var ult = producao[producao.length - 1];
                ultimoKA = chaveKA(ult.title);
                ultimaCadeia = ult.cadeiaId;
            }
        });

        // Quantidade total de cada sequência (só interessa quando tem 2 ou mais registos)
        Object.keys(cadeias).forEach(function (id) {
            var lista = cadeias[id];
            var total = lista.reduce(function (acc, e) {
                var n = parseFloat(e.qtdPlan);
                return acc + (isNaN(n) ? 0 : n);
            }, 0);
            // Produzido da sequência = soma da Qtd Produzida dos turnos (ou do Hydra, enquanto provisória)
            var diasSeq = [];
            lista.forEach(function (e) { var d = e.diaTurno || e.start; if (diasSeq.indexOf(d) === -1) diasSeq.push(d); });
            var totalProd = 0, provSeq = false;
            lista.forEach(function (e) {
                var ef = qtdProduzidaEfetiva(e);
                if (!ef) return;
                totalProd += ef.v;
                provSeq = provSeq || ef.hydra;
            });
            lista.forEach(function (e) {
                e.cadeiaN = lista.length; e.cadeiaDias = diasSeq.length; e.cadeiaTotal = total;
                e.cadeiaProduzida = totalProd; e.cadeiaProv = provSeq;
            });

            // Validações partilhadas: a última ALTERAÇÃO feita a uma validação (OK, NOK ou Pendente)
            // em qualquer registo da sequência vale para todos. Quem é a última é decidido por
            // resolverValidacoesSequencias() a partir do histórico de versões do campo; enquanto
            // não houver resolução, cada registo mostra o seu próprio valor.
            ['dispFerramenta', 'dispMP', 'mpAbastecida'].forEach(function (campo) {
                var res = (lista.length > 1) ? resolucaoSeq[id + '|' + campo] : null;
                lista.forEach(function (e) {
                    var orig = e.valOrig ? e.valOrig[campo] : e[campo];
                    e.herdado = e.herdado || {};
                    if (res) {
                        e[campo] = res.valor;
                        e.herdado[campo] = String(res.origemId) !== String(e.uid) && estadoValidacao(orig) !== estadoValidacao(res.valor);
                    } else {
                        e[campo] = orig;
                        e.herdado[campo] = false;
                    }
                });
            });
        });
        return grupos;
    }

    // Foco (clicar no turno ou no dia): mostra só esse turno e / ou esse dia, maximizado
    var focoTurno = null, focoDia = null;

    // O registo entra no calendário por turnos com a seleção atual (Unidade / Área / CC)?
    function naSelecaoTurnos(evt) {
        if (evt.tipoLista === 'OHF') return registoNaSelecao(evt);
        if (evt.tipoLista !== 'Ensaio') return false;
        var area = String(evt.area || '');
        if (!areasTurnos.has(area)) return false;
        if (currentArea && area !== String(currentArea)) return false;
        if (!currentArea && currentUnidade && areasDaUnidade().indexOf(area) === -1) return false;
        return !currentCC || String(evt.cc) === String(currentCC);
    }

    function renderShiftCalendar() {
        var inicio = dataReferencia.clone().startOf('isoWeek');
        var nDias = mostrarFimDeSemana ? 7 : 5;
        var dias = [];
        for (var i = 0; i < nDias; i++) dias.push(inicio.clone().add(i, 'days'));
        var fim = dias[dias.length - 1];
        var inicioStr = inicio.format('YYYY-MM-DD');
        var fimStr = fim.format('YYYY-MM-DD');
        if (focoDia && (focoDia < inicioStr || focoDia > fimStr)) focoDia = null;

        var eventos = allEvents.filter(function (evt) {
            var dia = evt.diaTurno || evt.start;
            return naSelecaoTurnos(evt) && dia >= inicioStr && dia <= fimStr;
        });

        try { calcularExtrato(); } catch (errExt) { console.warn('Erro no extrato por CC + KA:', errExt); }

        // Pares Área + CC da seleção (com registos nesta semana); cada um agrupado e ordenado
        var pares = {}, ordemPares = [];
        allEvents.forEach(function (evt) {
            if (!naSelecaoTurnos(evt)) return;
            var k = evt.area + '|' + evt.cc;
            if (!pares[k]) { pares[k] = { area: String(evt.area), cc: String(evt.cc) }; ordemPares.push(k); }
        });
        porRecuperar.forEach(function (pr) {
            var k = pr.area + '|' + pr.cc;
            if (pares[k] || !naSelecaoTurnos({ tipoLista: 'OHF', area: pr.area, cc: pr.cc, unidade: '' })) return;
            pares[k] = { area: String(pr.area), cc: String(pr.cc) }; ordemPares.push(k);
        });
        ordemPares.sort();
        var mapas = {};
        ordemPares.forEach(function (k) { mapas[k] = agruparTurnosOrdenados(pares[k].area, pares[k].cc); });
        var paresSemana = ordemPares.filter(function (k) {
            return eventos.some(function (e) { return e.area + '|' + e.cc === k; }) ||
                   porRecuperar.some(function (pr) { return pr.area + '|' + pr.cc === k && pr.dia >= inicioStr && pr.dia <= fimStr; });
        });
        var cartoes = function (ds, chaveT, so) {
            var h = '', vistosE = {};
            (so || ordemPares).forEach(function (k) {
                var p = pares[k];
                porRecuperar.forEach(function (pr) {
                    if (pr.dia === ds && pr.turno === chaveT && String(pr.cc) === p.cc && String(pr.area) === p.area) h += porRecuperarHtml(pr);
                });
                (mapas[k][ds + '|' + chaveT] || []).forEach(function (evt) {
                    if (evt.grupoEnsaio && evt.ccs && evt.ccs.length > 1) { if (vistosE[evt.grupoEnsaio]) return; vistosE[evt.grupoEnsaio] = true; }
                    var arr = modoPlaneamento && ehPlaneamento && tipoArrasto(evt);
                    h += '<div class="' + classeCartao(evt) + ' turno-evento' + (arr ? ' arr-' + arr : '') + '" data-tipo="' + evt.tipoLista + '" data-id="' + escHtml(evt.uid || evt.id) + '"' +
                         (arr ? ' draggable="true" title="Arraste para ' + (arr === 'mover' ? 'mudar de dia / turno' : 'escolher onde recuperar a falta') + '"' : ' title="Ver detalhes"') + '>' + cartaoInnerHtml(evt) + '</div>';
                });
            });
            return h;
        };

        var temSemTurno = eventos.some(function (evt) { return evt.turno === 'SemTurno'; });
        var linhas = TURNOS.slice();
        if (temSemTurno) linhas.push(obterTurno('SemTurno'));
        if (focoTurno && !linhas.some(function (t) { return t.chave === focoTurno; })) focoTurno = null;
        var linhasVer = focoTurno ? linhas.filter(function (t) { return t.chave === focoTurno; }) : linhas;
        var diasVer = focoDia ? dias.filter(function (d) { return d.format('YYYY-MM-DD') === focoDia; }) : dias;
        // Dia em foco com vários CC: o dia divide-se em colunas por CC (agrupadas por Área)
        var porCC = !!focoDia && !currentCC && paresSemana.length > 1;

        var hoje = moment().format('YYYY-MM-DD');
        var agoraT = turnoReal(moment());

        renderToolbar({
            titulo: tituloSemana(inicio, fim),
            hojeDesativado: moment().startOf('isoWeek').isSame(inicio, 'day'),
            contagem: semRepetidos(eventos).length,
            vistas: false
        });

        var html = '<table class="turnos-grid"><thead><tr><th class="turno-col-label"' + (porCC ? ' rowspan="' + (currentArea ? 2 : 3) + '"' : '') + '>Turno</th>';
        diasVer.forEach(function (d) {
            var ds = d.format('YYYY-MM-DD');
            var nd = d.clone().locale('pt').format('ddd');
            html += '<th class="col-dia' + (ds === hoje ? ' hoje' : '') + (focoDia ? ' foco' : '') + '" data-dia="' + ds + '"' + (porCC ? ' colspan="' + paresSemana.length + '"' : '') +
                    ' title="' + (focoDia ? 'Voltar à semana' : 'Ver só este dia') + '">' + escHtml(nd.charAt(0).toUpperCase() + nd.slice(1)) + (ds === hoje ? ' · hoje' : '') +
                    (focoDia ? '<span class="foco-x">✕ semana</span>' : '') + '<span class="dt">' + escHtml(d.format('DD')) + '</span></th>';
        });
        html += '</tr>';
        if (porCC) {
            if (!currentArea) {
                html += '<tr>';
                var grupos = [];
                paresSemana.forEach(function (k) { var a = pares[k].area; if (!grupos.length || grupos[grupos.length - 1].a !== a) grupos.push({ a: a, n: 0 }); grupos[grupos.length - 1].n++; });
                grupos.forEach(function (g, gi) { html += '<th class="sub-area' + (gi ? ' sep-area' : '') + '" colspan="' + g.n + '"><span>' + escHtml(g.a) + '<small>' + g.n + ' CC</small></span></th>'; });
                html += '</tr>';
            }
            html += '<tr>' + paresSemana.map(function (k, i) {
                var sep = !currentArea && i > 0 && pares[paresSemana[i - 1]].area !== pares[k].area;
                return '<th class="sub-cc' + (sep ? ' sep-area' : '') + '"><span><b>CC ' + escHtml(pares[k].cc) + '</b></span></th>';
            }).join('') + '</tr>';
        }
        html += '</thead><tbody>';

        linhasVer.forEach(function (t) {
            html += '<tr>';
            html += '<th class="turno-label ' + t.classe + (focoTurno ? ' foco' : '') + '" data-turno="' + t.chave + '" title="' + (focoTurno ? 'Mostrar todos os turnos' : 'Ver só este turno') + '">' +
                    (t.simbolo ? '<span class="turno-simbolo">' + t.simbolo + '</span>' : '') +
                    '<span class="turno-nome">' + (!t.simbolo && t.icone ? '<i class="fa ' + t.icone + ' turno-icone"></i>' : '') + escHtml(t.nome) + '</span>' +
                    (t.horario ? '<span class="turno-horas">' + escHtml(t.horario) + '</span>' : '') + (focoTurno ? '<span class="foco-x">✕ todos</span>' : '') + '</th>';
            diasVer.forEach(function (d) {
                var ds = d.format('YYYY-MM-DD');
                var cls = 'turno-celula ' + t.classe + (ds === hoje ? ' hoje' : '') + (ds === agoraT.dia && t.chave === agoraT.turno ? ' agora' : '') + (focoTurno || focoDia ? ' maxi' : '');
                if (porCC) {
                    semOrigemCartao = true;
                    paresSemana.forEach(function (k) { html += '<td class="' + cls + '" data-dia="' + ds + '" data-turno="' + t.chave + '" data-cc="' + escHtml(pares[k].cc) + '">' + cartoes(ds, t.chave, [k]) + '</td>'; });
                    semOrigemCartao = false;
                } else {
                    var c = cartoes(ds, t.chave);
                    html += '<td class="' + cls + '" data-dia="' + ds + '" data-turno="' + t.chave + '"' + (currentCC ? ' data-cc="' + escHtml(currentCC) + '"' : '') + '>' + (focoDia ? '<div class="cel-grid">' + c + '</div>' : c) + '</td>';
                }
            });
            html += '</tr>';
        });
        html += '</tbody></table>';
        if (!focoTurno && !focoDia) html += '<div class="foco-dica">Dica: carregue num turno (à esquerda) ou num dia (em cima) para ver só esse turno ou esse dia.</div>';

        $('#shiftCalendar').html(html).toggleClass('modo-plan', modoPlaneamento && ehPlaneamento);
        botaoModoPlaneamento();
        if (modoPlaneamento && ehPlaneamento) $('#shiftCalendar .foco-dica').text('Modo planeamento: arraste uma linha por começar para mudar de dia/turno, ou uma falta (Parcial, Por recuperar, A recuperar) para o turno onde a quer recuperar. As células verdes aceitam o mosaico.');
        ajustarKA($('#shiftCalendar'));
    }

    $('#shiftCalendar').on('click', 'th.turno-label', function () {
        var t = $(this).attr('data-turno');
        focoTurno = focoTurno === t ? null : t;
        renderShiftCalendar();
        agendarGraficoKA();
    });
    $('#shiftCalendar').on('click', 'thead th.col-dia', function () {
        var d = $(this).attr('data-dia');
        focoDia = focoDia === d ? null : d;
        renderShiftCalendar();
        agendarGraficoKA();
    });

    // ================= Planeamento: acesso, «dar como produzido», «recuperar em», mover =================
    // Quem pode: contas (ou grupos) da lista «Contactos Planeamento» (coluna Conta ShP) e os
    // administradores do site

    function verificarPlaneamento() {
        var uid = (typeof _spPageContextInfo !== 'undefined' && _spPageContextInfo.userId) ? parseInt(_spPageContextInfo.userId, 10) : null;
        if (!uid) return;
        var ids = function (v) { return v && v.results ? v.results : (v === null || v === undefined ? [] : [v]); };
        var pedir = function (url) {
            var d = $.Deferred();
            $.ajax({ url: url, headers: { Accept: 'application/json;odata=verbose' } }).done(function (r) { d.resolve(r && r.d); }).fail(function () { d.resolve(null); });
            return d.promise();
        };
        $.when(pedir(site + "/_api/web/lists(guid'" + LISTA_PLANEAMENTO + "')/items?$select=" + COLUNA_CONTA_PLANEAMENTO + 'Id&$top=5000'),
               pedir(site + '/_api/web/currentuser/groups?$select=Id'),
               pedir(site + '/_api/web/currentuser?$select=IsSiteAdmin')).done(function (c, g, a) {
            var permitidos = {};
            ((c && c.results) || []).forEach(function (it) { ids(it[COLUNA_CONTA_PLANEAMENTO + 'Id']).forEach(function (i) { permitidos[i] = true; }); });
            var meus = ((g && g.results) || []).map(function (x) { return x.Id; });
            ehPlaneamento = !!permitidos[uid] || meus.some(function (i) { return permitidos[i]; }) || !!(a && a.IsSiteAdmin);
            console.info('Planeamento: ' + (ehPlaneamento ? 'utilizador com acesso (Contactos Planeamento)' : 'sem acesso às funções de planeamento'));
            if (ehPlaneamento && haSelecao() && modoTurnos()) renderShiftCalendar();
        });
    }

    function colunasPlan(evt) { return listaTurnos(evt.listGuid).colunas; }
    function podeFecho(evt) { var c = colunasPlan(evt); return !!(c.fecho && c.fechoMotivo); }
    function podeRecEm(evt) { var c = colunasPlan(evt); return !!(c.recEm && c.recTurno); }
    function evtPorUid(uid) { return allEvents.filter(function (e) { return e.tipoLista === 'OHF' && String(e.uid || e.id) === String(uid); })[0]; }

    // O que se pode arrastar no modo planeamento
    function tipoArrasto(evt) {
        if (!evt || evt.tipoLista !== 'OHF' || !evt.extrato) return '';
        var x = evt.extrato;
        if (!x.terminou && !x.decorre) return 'mover';                               // ainda por começar: muda de dia / turno
        if (x.terminou && x.porRecuperar > 0 && podeRecEm(evt)) return 'recuperar';   // falta: escolher onde recuperar
        return '';
    }
    function origensPR(pr) { return pr.origens.map(function (o) { return o.evt; }).filter(function (e) { return e.extrato && e.extrato.porRecuperar > 0; }); }
    function podeRecuperarPR(pr) { var o = origensPR(pr); return o.length > 0 && podeRecEm(o[0]); }

    // Turnos válidos para «recuperar em»: a partir do turno atual (e depois da falta), na mesma semana
    function slotsRecuperar(origens) {
        if (!origens.length) return [];
        var atual = turnoReal(moment()), chAtual = chaveSlot(atual.dia, atual.turno);
        var ult = origens.reduce(function (a, e) { var k = chaveSlot(e.extrato.dia, e.extrato.turno); return k > a ? k : a; }, '');
        var sem = semanaDe(origens[0].extrato.dia), ini = moment(origens[0].extrato.dia, 'YYYY-MM-DD').startOf('isoWeek'), out = [];
        for (var i = 0; i < 7; i++) {
            var dia = ini.clone().add(i, 'days').format('YYYY-MM-DD');
            TURNOS.forEach(function (t) {
                var k = chaveSlot(dia, t.chave);
                if (semanaDe(dia) === sem && k > ult && k >= chAtual) out.push({ dia: dia, turno: t.chave, rotulo: rotuloTurno(dia, t.chave) });
            });
        }
        return out;
    }

    // Gravar várias linhas (uma de cada vez) e redesenhar
    function gravarVarias(itens) {
        var d = $.Deferred(), i = 0;
        (function seg() {
            if (i >= itens.length) { d.resolve(); return; }
            var it = itens[i++];
            gravarOHF(it.evt, it.dados).done(function () { if (it.depois) it.depois(); seg(); }).fail(function (x) { d.reject(x); });
        })();
        return d.promise();
    }
    function aposGravarPlan(texto, anular) {
        $('#modalDetalhes').modal('hide');
        redesenharDepoisDeGravar(null);
        toastPlan(texto, anular);
    }

    function dadosRecuperar(evt, re) {
        var c = colunasPlan(evt), d = {};
        d[c.recEm] = re ? moment(re.dia, 'YYYY-MM-DD').toISOString() : null;
        d[c.recTurno] = re ? obterTurno(re.turno).nome : null;
        return d;
    }
    function aplicarRecuperar(origens, re) {
        var antes = origens.map(function (e) { return { evt: e, re: e.recuperarEm }; });
        return gravarVarias(origens.map(function (e) { return { evt: e, dados: dadosRecuperar(e, re), depois: function () { e.recuperarEm = re; } }; }))
            .done(function () {
                aposGravarPlan(re ? 'Falta marcada para recuperar em ' + rotuloTurno(re.dia, re.turno) + '.' : 'A falta volta a seguir a ordem automática.', function () {
                    gravarVarias(antes.map(function (a) { return { evt: a.evt, dados: dadosRecuperar(a.evt, a.re), depois: function () { a.evt.recuperarEm = a.re; } }; }))
                        .done(function () { aposGravarPlan('Alteração anulada.'); }).fail(function (x) { alert(erroGravacao(x)); });
                });
            }).fail(function (x) { alert(erroGravacao(x)); });
    }

    function dadosFecho(evt, sim, motivo) {
        var c = colunasPlan(evt), d = {};
        d[c.fecho] = !!sim;
        d[c.fechoMotivo] = sim ? motivo : '';
        if (c.fechoData) d[c.fechoData] = sim ? new Date().toISOString() : null;
        if (c.fechoPor) d[c.fechoPor + 'Id'] = sim ? parseInt(_spPageContextInfo.userId, 10) : null;
        return d;
    }
    function aplicarFecho(origens, sim, motivo) {
        var quem = (typeof _spPageContextInfo !== 'undefined' && _spPageContextInfo.userDisplayName) || '';
        var antes = origens.map(function (e) { return { evt: e, f: e.fecho }; });
        return gravarVarias(origens.map(function (e) {
            return { evt: e, dados: dadosFecho(e, sim, motivo), depois: function () { e.fecho = sim ? { sim: true, motivo: motivo, por: quem, data: new Date().toISOString() } : null; } };
        })).done(function () {
            aposGravarPlan(sim ? 'Dado como produzido (' + origens.length + (origens.length === 1 ? ' turno' : ' turnos') + ').' : 'Fecho anulado.', function () {
                gravarVarias(antes.map(function (a) { return { evt: a.evt, dados: dadosFecho(a.evt, !!a.f, a.f ? a.f.motivo : ''), depois: function () { a.evt.fecho = a.f; } }; }))
                    .done(function () { aposGravarPlan('Alteração anulada.'); }).fail(function (x) { alert(erroGravacao(x)); });
            });
        }).fail(function (x) { alert(erroGravacao(x)); });
    }

    function aplicarMover(evt, dia, turno) {
        var antes = { dia: evt.start, turno: evt.turno };
        var grava = function (d, t) {
            var dados = { Data: moment(d, 'YYYY-MM-DD').toISOString(), Turno: obterTurno(t).nome };
            return gravarOHF(evt, dados).done(function () { evt.start = d; evt.dataOriginal = dados.Data; evt.turno = t; });
        };
        return grava(dia, turno).done(function () {
            aposGravarPlan(evt.title + ' passou para ' + rotuloTurno(dia, turno) + '.', function () {
                grava(antes.dia, antes.turno).done(function () { aposGravarPlan('Alteração anulada.'); }).fail(function (x) { alert(erroGravacao(x)); });
            });
        }).fail(function (x) { alert(erroGravacao(x)); });
    }

    // Janela de confirmação (com motivo obrigatório, se pedido)
    function confirmarPlan(o) {
        $('#planDlg').remove();
        var h = '<div id="planDlg" class="plan-dlg-fundo"><div class="plan-dlg"><div class="plan-dlg-t">' + escHtml(o.titulo) + '</div>' +
                '<div class="plan-dlg-x">' + o.html + '</div>' +
                (o.motivo ? '<label class="plan-dlg-l">Motivo <span>(obrigatório)</span></label><textarea id="planMotivo" rows="2" placeholder="Ex.: produção feita noutra máquina, encomenda cancelada…"></textarea>' : '') +
                '<div class="plan-dlg-b"><button type="button" class="plan-btn" data-r="nao">Cancelar</button><button type="button" class="plan-btn pri" data-r="sim">' + escHtml(o.botao || 'Confirmar') + '</button></div></div></div>';
        // O popup (Bootstrap) prende o foco dentro dele: sem isto não se consegue escrever no motivo
        $(document).off('focusin.bs.modal');
        $('body').append(h);
        if (o.motivo) setTimeout(function () { $('#planMotivo').focus(); }, 50);
        $('#planDlg').on('click', '[data-r]', function () {
            var sim = $(this).attr('data-r') === 'sim', motivo = $.trim($('#planMotivo').val() || '');
            if (sim && o.motivo && !motivo) { $('#planMotivo').addClass('erro').focus(); return; }
            $('#planDlg').remove();
            if (sim) o.ok(motivo);
        });
    }

    function toastPlan(texto, anular) {
        $('#planToast').remove();
        $('body').append('<div id="planToast" class="plan-toast"><span>' + escHtml(texto) + '</span>' + (anular ? '<button type="button" class="plan-btn">Anular</button>' : '') + '</div>');
        var t = setTimeout(function () { $('#planToast').fadeOut(300, function () { $(this).remove(); }); }, 9000);
        if (anular) $('#planToast button').on('click', function () { clearTimeout(t); $('#planToast').remove(); anular(); });
    }

    // Secção «Planeamento» dos popups (linha Parcial / cartão Por recuperar ou A recuperar)
    function planeamentoFichaHtml(origens) {
        if (!ehPlaneamento || !origens.length) return '';
        var e0 = origens[0];
        var h = '<div class="c7-sec plan-sec"><h4>Planeamento</h4>';
        var fechadas = origens.filter(function (e) { return e.fecho && e.fecho.sim; });
        if (fechadas.length) {
            var f = fechadas[0].fecho;
            h += '<div class="plan-fechado">✔ Dado como produzido pelo planeamento' + (f.por ? ' · ' + escHtml(f.por) : '') + (f.data ? ' · ' + escHtml(moment(f.data).format('DD/MM HH:mm')) : '') +
                 (f.motivo ? '<br><span>Motivo: ' + escHtml(f.motivo) + '</span>' : '') + '</div>' +
                 '<button type="button" class="plan-btn plan-anular" data-uids="' + escHtml(fechadas.map(function (e) { return e.uid || e.id; }).join(',')) + '">Anular fecho</button>';
            return h + '</div>';
        }
        var abertas = origens.filter(function (e) { return e.extrato && e.extrato.porRecuperar > 0; });
        if (!abertas.length) return '';
        var uids = abertas.map(function (e) { return e.uid || e.id; }).join(',');
        var falta = abertas.reduce(function (a, e) { return a + e.extrato.porRecuperar; }, 0);
        if (podeFecho(e0)) h += '<div class="plan-linha"><button type="button" class="plan-btn pri plan-fechar" data-uids="' + escHtml(uids) + '">Dar como produzido</button>' +
                                '<span>A falta de ' + fmtQ(falta) + ' desaparece' + (abertas.length > 1 ? ' (' + abertas.length + ' turnos)' : '') + '.</span></div>';
        if (podeRecEm(e0)) {
            var slots = slotsRecuperar(abertas), atualRe = abertas[0].recuperarEm;
            h += '<div class="plan-linha"><span class="plan-l">Recuperar em</span><select class="plan-rec-sel">' +
                 '<option value="">Automático (próxima linha deste KA)</option>' +
                 slots.map(function (sl) { var v = sl.dia + '|' + sl.turno; return '<option value="' + v + '"' + (atualRe && atualRe.dia + '|' + atualRe.turno === v ? ' selected' : '') + '>' + escHtml(sl.rotulo) + '</option>'; }).join('') +
                 '</select><button type="button" class="plan-btn plan-rec" data-uids="' + escHtml(uids) + '">Aplicar</button></div>' +
                 '<div class="plan-dica">Também pode arrastar o mosaico para o turno onde quer recuperar (botão «Modo planeamento»).</div>';
        }
        if (!podeFecho(e0) && !podeRecEm(e0)) h += '<div class="plan-dica">A lista ainda não tem as colunas do planeamento (Fecho Planeamento, Motivo Fecho, Recuperar Em, Recuperar Turno).</div>';
        return h + '</div>';
    }

    $(document).on('click', '.plan-fechar', function () {
        var origens = String($(this).attr('data-uids')).split(',').map(evtPorUid).filter(Boolean);
        if (!origens.length) return;
        var falta = origens.reduce(function (a, e) { return a + (e.extrato ? e.extrato.porRecuperar : 0); }, 0);
        confirmarPlan({ titulo: 'Dar como produzido', motivo: true, botao: 'Dar como produzido',
            html: '<b>' + escHtml(origens[0].title) + '</b> · CC ' + escHtml(origens[0].cc) + '<br>' + origens.map(function (e) { return escHtml(e.extrato.rotulo) + ': falta ' + fmtQ(e.extrato.porRecuperar); }).join('<br>') +
                  '<br><br>A falta de <b>' + fmtQ(falta) + '</b> desaparece (não passa para outras linhas nem fica por recuperar).',
            ok: function (motivo) { aplicarFecho(origens, true, motivo); } });
    });
    $(document).on('click', '.plan-anular', function () {
        var origens = String($(this).attr('data-uids')).split(',').map(evtPorUid).filter(Boolean);
        if (!origens.length) return;
        confirmarPlan({ titulo: 'Anular o fecho do planeamento', botao: 'Anular fecho', html: 'A falta volta a contar (herdado ou por recuperar).', ok: function () { aplicarFecho(origens, false, ''); } });
    });
    $(document).on('click', '.plan-rec', function () {
        var origens = String($(this).attr('data-uids')).split(',').map(evtPorUid).filter(Boolean);
        if (!origens.length) return;
        var v = $(this).siblings('.plan-rec-sel').val(), re = v ? { dia: v.split('|')[0], turno: v.split('|')[1] } : null;
        aplicarRecuperar(origens, re);
    });

    // Botão «Modo planeamento» na barra do calendário
    function botaoModoPlaneamento() {
        if (!ehPlaneamento) return;
        $('#calToolbar .cal-toolbar-dir').prepend('<button type="button" id="btnModoPlan" class="plan-modo' + (modoPlaneamento ? ' on' : '') + '" title="Arrastar mosaicos: linhas por começar mudam de dia/turno; faltas escolhem onde recuperar">' +
            '✎ Modo planeamento' + (modoPlaneamento ? ' · ligado' : '') + '</button>');
    }
    $(document).on('click', '#btnModoPlan', function () { modoPlaneamento = !modoPlaneamento; renderShiftCalendar(); });

    // Arrastar e largar (só no modo planeamento)
    function infoArrasto(el) {
        var $c = $(el), tipo = $c.attr('data-tipo'), id = String($c.attr('data-id'));
        if (tipo === 'PorRecuperar') {
            var pr = porRecuperar.filter(function (p) { return (p.uid || chaveCCKA(p.cc, p.ka)) === id; })[0];
            return pr && podeRecuperarPR(pr) ? { modo: 'recuperar', origens: origensPR(pr), cc: pr.cc } : null;
        }
        var evt = allEvents.filter(function (x) { return x.tipoLista === tipo && String(x.uid || x.id) === id; })[0], m = tipoArrasto(evt);
        return m ? { modo: m, evt: evt, origens: m === 'recuperar' ? [evt] : [], cc: evt.cc } : null;
    }
    function alvoValido(a, $td) {
        if (!a) return false;
        var dia = $td.attr('data-dia'), turno = $td.attr('data-turno'), cc = $td.attr('data-cc');
        if (!dia || !ORDEM_TURNO.hasOwnProperty(turno)) return false;
        if (cc && String(cc) !== String(a.cc)) return false;
        var atual = turnoReal(moment()), k = chaveSlot(dia, turno);
        if (a.modo === 'mover') return k >= chaveSlot(atual.dia, atual.turno) && !(dia === a.evt.start && turno === a.evt.turno);
        return slotsRecuperar(a.origens).some(function (sl) { return sl.dia === dia && sl.turno === turno; });
    }
    $('#shiftCalendar').on('dragstart', '.turno-evento[draggable="true"]', function (ev) {
        arrasto = infoArrasto(this);
        try { ev.originalEvent.dataTransfer.setData('text', 'ppms'); ev.originalEvent.dataTransfer.effectAllowed = 'move'; } catch (e2) { /* navegadores antigos */ }
        var a = arrasto;
        $('#shiftCalendar td.turno-celula').each(function () { $(this).toggleClass('drop-ok', alvoValido(a, $(this))); });
    });
    $('#shiftCalendar').on('dragend', '.turno-evento', function () { arrasto = null; $('#shiftCalendar td.turno-celula').removeClass('drop-ok drop-sobre'); });
    $('#shiftCalendar').on('dragover', 'td.turno-celula', function (ev) {
        if (!arrasto || !$(this).hasClass('drop-ok')) return;
        ev.preventDefault();
        $('#shiftCalendar td.drop-sobre').not(this).removeClass('drop-sobre');
        $(this).addClass('drop-sobre');
    });
    $('#shiftCalendar').on('drop', 'td.turno-celula', function (ev) {
        ev.preventDefault();
        var a = arrasto, $td = $(this); arrasto = null;
        $('#shiftCalendar td.turno-celula').removeClass('drop-ok drop-sobre');
        if (!a || !alvoValido(a, $td)) return;
        largarEm(a, $td.attr('data-dia'), $td.attr('data-turno'));
    });
    function largarEm(a, dia, turno) {
        var rot = rotuloTurno(dia, turno);
        if (a.modo === 'mover') {
            confirmarPlan({ titulo: 'Mudar a linha de turno', botao: 'Mudar',
                html: '<b>' + escHtml(a.evt.title) + '</b> · CC ' + escHtml(a.evt.cc) + ' · ' + fmtQ(parseFloat(a.evt.qtdPlan) || 0) + ' pçs<br>' + escHtml(a.evt.extrato.rotulo) + ' → <b>' + escHtml(rot) + '</b>',
                ok: function () { aplicarMover(a.evt, dia, turno); } });
        } else {
            var f = a.origens.reduce(function (x, e) { return x + e.extrato.porRecuperar; }, 0);
            confirmarPlan({ titulo: 'Recuperar a falta noutro turno', botao: 'Recuperar aí',
                html: '<b>' + escHtml(a.origens[0].title) + '</b> · CC ' + escHtml(a.cc) + '<br>Falta de <b>' + fmtQ(f) + '</b> (' + a.origens.map(function (e) { return escHtml(e.extrato.rotulo); }).join(', ') + ')<br>vai ser recuperada em <b>' + escHtml(rot) + '</b>.',
                ok: function () { aplicarRecuperar(a.origens, { dia: dia, turno: turno }); } });
        }
    }


    // ================= Publicação oficial: gravar o cronograma nas listas por turnos =================
    // Cada página aberta grava, em segundo plano, o que mudou nas linhas a partir de EXTRATO_INICIO:
    // Status calculado (Em curso / Produzido / Parcial), Qtd Produzida (turno fechado no Hydra) e as
    // colunas da publicação. Linhas Interrompido não são tocadas. Sem permissão (403) pára.
    var PUBLICAR_CRONOGRAMA = true;
    var pubBloqueada = false, pubAtiva = false, pubPendente = false, pubTemporizador = null;

    function agendarPublicacao() {
        if (!PUBLICAR_CRONOGRAMA || pubBloqueada) return;
        clearTimeout(pubTemporizador);
        pubTemporizador = setTimeout(publicarCronograma, 3000);
    }

    function estadoFaltaPub(x) {
        if (x.fechoManual) return 'Fechada planeamento';
        if (x.porRecuperar > 0) return x.semanaFechada ? 'Semana fechada' : ((x.aRecuperarEm || x.recuperarEm) ? 'A recuperar' : 'Por recuperar');
        if (x.faltaOriginal > 0) return x.fechadoPor ? 'Fechada 85%' : 'Recuperada';
        if (x.perdoado > 0) return 'Fechada 85%';
        return 'Sem falta';
    }

    // Valores a publicar numa linha (nomes internos), ou null se ainda não há nada a publicar
    function valoresPublicacao(evt) {
        var x = evt.extrato, c = colunasPlan(evt).pub || {};
        if (!x || !c.publicado || x.dia < EXTRATO_INICIO) return null;
        // Semanas anteriores à passada ficam como foram publicadas (o Hydra SQL já não as tem)
        if (semanaDe(x.dia) < semanaDe(moment(turnoReal(moment()).dia, 'YYYY-MM-DD').subtract(7, 'days').format('YYYY-MM-DD'))) return null;
        var porComecar = !x.terminou && !x.decorre;
        // Linhas por começar: só as da semana atual (têm herdado / adiantado; as das semanas seguintes ainda não)
        if (porComecar && semanaDe(x.dia) !== semanaDe(turnoReal(moment()).dia)) return null;
        if (x.terminou && !x.confirmado) return null;          // espera pelo fecho (Closed) no Hydra
        var d = {}, n = function (k, v) { if (c[k]) d[c[k]] = Math.round(v || 0); };
        n('porFazer', x.aFazer); n('herdado', x.herdado); n('adiantado', x.adiantado);
        // Falta só existe depois de o turno começar (por começar: fica vazia, o que falta fazer está em Por Fazer)
        if (porComecar) { if (c.falta) d[c.falta] = x.cobertoAdiantado ? 0 : null; }
        else n('falta', x.terminou ? x.porRecuperar : Math.max(0, x.aFazer - x.produzido));
        n('recuperado', x.recuperado);
        // Cumprimento: fração (a coluna mostra-a como percentagem: 0,34 = 34%)
        var cump = x.terminou ? x.cumprimento : (x.cobertoAdiantado ? 1 : null);
        if (c.cumprimento) d[c.cumprimento] = cump === null || cump === undefined ? null : Math.round(cump * 10000) / 10000;
        if (c.estadoFalta) d[c.estadoFalta] = x.terminou ? estadoFaltaPub(x) : (x.cobertoAdiantado ? 'Sem falta' : null);
        if (c.origem) d[c.origem] = x.origens.length ? x.origens.map(function (o) { return o.rotulo + ': ' + fmtQ(o.falta); }).join('\n') : null;
        if (c.confirmado) d[c.confirmado] = !!x.confirmado;
        if (textoValidacao(evt.status).toLowerCase() !== 'interrompido') {
            var st = x.terminou ? x.estado : (x.cobertoAdiantado ? 'Produzido' : (x.estado === 'Em curso' ? 'Em curso' : null));
            // Deixou de estar coberto pelo adiantado (ex.: plano mudou): volta a Planeado
            if (!st && porComecar && textoValidacao(evt.status).toLowerCase() === 'produzido') st = 'Planeado';
            if (st === 'Produzido' || st === 'Parcial' || st === 'Em curso' || st === 'Planeado') d.Status = st;
        }
        if (x.terminou && x.confirmado && x.fonte === 'hydra') d.Qtd_x0020_Produzida = Math.round(x.produzido || 0);
        return d;
    }

    function valorAtualPub(evt, campo) {
        if (campo === 'Status') return textoValidacao(evt.status);
        if (campo === 'Qtd_x0020_Produzida') return evt.qtdProduzida;
        return evt.pub ? evt.pub[campo] : undefined;
    }
    function iguaisPub(a, b) {
        var n = function (v) {
            if (v === null || v === undefined || v === '') return '';
            if (v === true || v === false) return v ? '1' : '0';
            if (typeof v === 'string' && /^(true|false)$/i.test(v)) return /true/i.test(v) ? '1' : '0';
            if (!isNaN(parseFloat(v)) && isFinite(v)) return String(Math.round(parseFloat(v) * 10000) / 10000);
            return String(v).replace(/\r\n/g, '\n').trim();
        };
        return n(a) === n(b);
    }

    function publicarCronograma() {
        if (pubBloqueada) return;
        if (pubAtiva) { pubPendente = true; return; }
        var fila = [];
        allEvents.forEach(function (evt) {
            if (evt.tipoLista !== 'OHF') return;
            var alvo = valoresPublicacao(evt);
            if (!alvo) return;
            var dif = {};
            Object.keys(alvo).forEach(function (k) { if (!iguaisPub(alvo[k], valorAtualPub(evt, k))) dif[k] = alvo[k]; });
            if (!Object.keys(dif).length) return;
            dif[colunasPlan(evt).pub.publicado] = new Date().toISOString();
            fila.push({ evt: evt, dados: dif });
        });
        if (!fila.length) { registarProducao(); return; }
        pubAtiva = true;
        var feitas = 0, i = 0;
        (function seguinte() {
            if (i >= fila.length || pubBloqueada) {
                pubAtiva = false;
                console.info('Publicação do cronograma: ' + feitas + ' linha(s) atualizada(s) nas listas.');
                if (pubPendente) { pubPendente = false; agendarPublicacao(); }
                else registarProducao();
                return;
            }
            var it = fila[i++];
            gravarOHF(it.evt, it.dados).done(function () {
                feitas++;
                var e = it.evt; e.pub = e.pub || {};
                Object.keys(it.dados).forEach(function (k) {
                    if (k === 'Status') e.status = it.dados[k];
                    else if (k === 'Qtd_x0020_Produzida') e.qtdProduzida = it.dados[k];
                    else e.pub[k] = it.dados[k];
                });
                setTimeout(seguinte, 150);
            }).fail(function (x) {
                if (x && x.status === 403) {
                    pubBloqueada = true;
                    console.warn('Publicação do cronograma parada: sem permissão de edição na lista «' + (x.listaNome || '') + '» (403).');
                } else {
                    console.warn('Publicação do cronograma: não foi possível gravar a linha ' + it.evt.id + ' (' + (x && x.status) + ').', x && x.responseText);
                }
                setTimeout(seguinte, 150);
            });
        })();
    }


    // ================= Registo Produção: histórico permanente do Hydra =================
    // O Hydra SQL só guarda ~1 semana. Cada página aberta grava na lista «Registo Produção» uma
    // linha por CC + KA + dia + turno, quando o turno fecha no Hydra (Closed): a produção real
    // (com e sem plano) e o planeado desse turno. Os turnos planeados sem nada no Hydra ficam com 0.
    // Quando o Hydra SQL já não tem um turno, o cronograma usa o valor do Registo.
    // Sem a lista criada, não faz nada.
    var REG_TITULOS = {
        cc: ['CC'], ka: ['KA'], dia: ['Dia'], turno: ['Turno'], semana: ['Semana'], area: ['Área', 'Area'],
        qtd: ['Qtd Produzida'], plan: ['Planeado'], comPlano: ['Com Plano'], registado: ['Registado Em']
    };

    function semAcentos(t) { return String(t || '').toLowerCase().replace(/[áàâã]/g, 'a').replace(/[éê]/g, 'e').replace(/[í]/g, 'i').replace(/[óôõ]/g, 'o').replace(/[ú]/g, 'u').replace(/ç/g, 'c').trim(); }

    function urlRegisto(resto) {
        return site + "/_api/web/lists/getbytitle('" + LISTA_REGISTO.replace(/'/g, "''") + "')" + (resto || '');
    }

    // Lê a lista (tipo, colunas e linhas desde o início da semana passada). Resolve sempre.
    function obterRegisto() {
        var d = $.Deferred();
        var get = function (u) { return $.ajax({ type: 'GET', url: u, headers: { 'Accept': 'application/json;odata=verbose' } }); };
        get(urlRegisto('?$select=ListItemEntityTypeFullName')).done(function (r) {
            registo.tipo = r.d.ListItemEntityTypeFullName;
            get(urlRegisto('/fields?$select=InternalName,Title&$filter=Hidden eq false')).done(function (f) {
                var campos = (f.d && f.d.results) || [];
                registo.col = {};
                Object.keys(REG_TITULOS).forEach(function (k) {
                    var alvo = REG_TITULOS[k].map(semAcentos);
                    var c = campos.filter(function (x) { return alvo.indexOf(semAcentos(x.Title)) !== -1; })[0];
                    if (c) registo.col[k] = c.InternalName;
                });
                var falta = ['cc', 'ka', 'dia', 'turno', 'qtd'].filter(function (k) { return !registo.col[k]; });
                if (falta.length) {
                    console.warn('Registo Produção: faltam as colunas ' + falta.map(function (k) { return REG_TITULOS[k][0]; }).join(', ') + ' (o registo fica desligado).');
                    return d.resolve();
                }
                var desde = moment().startOf('isoWeek').subtract(7, 'days');
                if (desde.format('YYYY-MM-DD') < EXTRATO_INICIO) desde = moment(EXTRATO_INICIO, 'YYYY-MM-DD');
                registo.desde = desde.format('YYYY-MM-DD');
                var sel = ['ID', 'Title'].concat(Object.keys(registo.col).map(function (k) { return registo.col[k]; })).join(',');
                var base = urlRegisto('/items?$select=' + sel + '&$top=5000');
                var ler = function (itens) {
                    registo.itens = {};
                    (itens || []).forEach(function (it) {
                        var p = String(it.Title || '').split('|');
                        if (p.length !== 4 || p[2] < registo.desde) return;
                        registo.itens[String(it.Title)] = it;
                    });
                    registo.ok = true;
                    console.info('Registo Produção ativo: ' + Object.keys(registo.itens).length + ' turno(s) desde ' + registo.desde + '.');
                    d.resolve();
                };
                lerTodasAsPaginas(base + "&$filter=" + registo.col.dia + " ge datetime'" + desde.format('YYYY-MM-DD') + "T00:00:00Z'")
                    .done(ler)
                    .fail(function () {
                        console.warn('Registo Produção: filtro por Dia recusado (indexar a coluna Dia); a ler a lista toda.');
                        lerTodasAsPaginas(base).done(ler).fail(function (x) { console.warn('Registo Produção indisponível:', x && x.status); d.resolve(); });
                    });
            }).fail(function () { d.resolve(); });
        }).fail(function (x) {
            if (x && x.status === 404) console.info('Registo Produção: lista «' + LISTA_REGISTO + '» ainda não existe (registo desligado).');
            else console.warn('Registo Produção indisponível:', x && x.status);
            d.resolve();
        });
        return d.promise();
    }

    function chaveRegisto(cc, ka, dia, turno) { return String(cc).trim().toUpperCase() + '|' + String(ka).trim().toUpperCase() + '|' + dia + '|' + turno; }

    // Turnos que já saíram do Hydra SQL: usa o valor do Registo (fechado)
    function juntarRegisto() {
        hydraDoRegisto = {};
        if (!registo.ok || !hydraDisponivel) return;
        Object.keys(registo.itens).forEach(function (t) {
            var it = registo.itens[t], p = t.split('|');
            var k = chaveHydra(p[0], p[1], p[2], p[3]);
            if (indiceHydra[k] !== undefined) return;
            var q = parseFloat(it[registo.col.qtd]);
            indiceHydra[k] = isNaN(q) ? 0 : q;
            hydraFechado[k] = true;
            hydraDoRegisto[k] = true;
            hydraNomes[k] = { cc: String(it[registo.col.cc] || p[0]), ka: String(it[registo.col.ka] || p[1]) };
            if (indiceHydra[k] > 0) {
                var kc = chaveCCKA(p[0], p[1]);
                (hydraTurnosCCKA[kc] = hydraTurnosCCKA[kc] || {})[p[2] + '|' + p[3]] = true;
            }
        });
    }

    // O que devia estar no Registo agora: chave -> valores (nomes internos)
    function valoresRegisto() {
        var alvo = {}, planos = {}, areaDoCC = {};
        Object.keys(areaCCMap).forEach(function (a) { areaCCMap[a].forEach(function (cc) { if (!areaDoCC[cc]) areaDoCC[cc] = a; }); });
        allEvents.forEach(function (e) {
            if (!linhaNoExtrato(e)) return;
            var k = chaveRegisto(e.cc, e.title, e.start, e.turno);
            var pl = planos[k] = planos[k] || { cc: String(e.cc).trim(), ka: String(e.title).trim(), dia: e.start, turno: e.turno, plan: 0, area: e.area || '', x: e.extrato };
            var v = parseFloat(e.qtdPlan); pl.plan += isNaN(v) ? 0 : v;
            if (e.area && !areaDoCC[pl.cc]) areaDoCC[pl.cc] = e.area;
        });
        var linha = function (cc, ka, dia, turno, qtd, plan, area) {
            var c = registo.col, d = {};
            d.Title = chaveRegisto(cc, ka, dia, turno);
            d[c.cc] = cc; d[c.ka] = ka; d[c.turno] = NOME_TURNO[turno]; d[c.qtd] = Math.round(qtd || 0);
            d[c.dia] = moment(dia, 'YYYY-MM-DD').toISOString();
            if (c.semana) d[c.semana] = semanaDe(dia);
            if (c.area) d[c.area] = area || areaDoCC[cc] || null;
            if (c.plan) d[c.plan] = Math.round(plan || 0);
            if (c.comPlano) d[c.comPlano] = plan > 0;
            return d;
        };
        // Produção do Hydra (turnos fechados ainda no Hydra SQL), com e sem plano
        Object.keys(indiceHydra).forEach(function (k) {
            var p = k.split('|');
            if (p[3] === 'Total' || !ORDEM_TURNO.hasOwnProperty(p[3]) || p[2] < registo.desde || !hydraFechado[k] || hydraDoRegisto[k]) return;
            var n = hydraNomes[k] || { cc: p[0], ka: p[1] };
            var pl = planos[k];
            alvo[k] = linha(pl ? pl.cc : n.cc, pl ? pl.ka : n.ka, p[2], p[3], indiceHydra[k], pl ? pl.plan : 0, pl && pl.area);
        });
        // Turnos planeados que terminaram sem nada no Hydra: produção 0
        Object.keys(planos).forEach(function (k) {
            var pl = planos[k], x = pl.x;
            if (alvo[k] || pl.dia < registo.desde || !x || !x.terminou || !x.semProducao) return;
            alvo[k] = linha(pl.cc, pl.ka, pl.dia, pl.turno, 0, pl.plan, pl.area);
        });
        return alvo;
    }

    function registarProducao() {
        if (!registo.ok || registo.bloqueado || registo.ativo || !hydraDisponivel) return;
        var alvo = valoresRegisto(), c = registo.col, fila = [];
        Object.keys(alvo).forEach(function (k) {
            var d = alvo[k], atual = registo.itens[k];
            if (!atual) { fila.push({ novo: true, k: k, dados: d }); return; }
            var dif = {};
            [c.qtd, c.plan, c.comPlano, c.area, c.semana].forEach(function (col) {
                if (col && d.hasOwnProperty(col) && !iguaisPub(d[col], atual[col])) dif[col] = d[col];
            });
            if (Object.keys(dif).length) fila.push({ novo: false, k: k, id: atual.ID, dados: dif });
        });
        if (!fila.length) return;
        registo.ativo = true;
        var feitas = 0, i = 0;
        obterDigest().done(function (digest) {
            (function seguinte() {
                if (i >= fila.length || registo.bloqueado) {
                    registo.ativo = false;
                    console.info('Registo Produção: ' + feitas + ' turno(s) gravado(s).');
                    return;
                }
                var it = fila[i++], dados = $.extend({}, it.dados);
                if (c.registado) dados[c.registado] = new Date().toISOString();
                $.ajax({
                    type: 'POST',
                    url: urlRegisto('/items' + (it.novo ? '' : '(' + it.id + ')')),
                    data: JSON.stringify($.extend({ __metadata: { type: registo.tipo } }, dados)),
                    contentType: 'application/json;odata=verbose',
                    headers: it.novo
                        ? { 'Accept': 'application/json;odata=verbose', 'X-RequestDigest': digest }
                        : { 'Accept': 'application/json;odata=verbose', 'X-RequestDigest': digest, 'IF-MATCH': '*', 'X-HTTP-Method': 'MERGE' }
                }).done(function (r) {
                    feitas++;
                    if (it.novo) registo.itens[it.k] = (r && r.d) ? r.d : $.extend({ ID: null }, dados);
                    else $.extend(registo.itens[it.k], dados);
                    setTimeout(seguinte, 150);
                }).fail(function (x) {
                    if (x && x.status === 403) {
                        registo.bloqueado = true;
                        console.warn('Registo Produção parado: sem permissão de edição na lista «' + LISTA_REGISTO + '» (403).');
                    } else {
                        // Ex.: outra página criou a mesma linha ao mesmo tempo (Título único): fica para a próxima leitura
                        console.warn('Registo Produção: não foi possível gravar ' + it.k + ' (' + (x && x.status) + ').');
                    }
                    setTimeout(seguinte, 150);
                });
            })();
        }).fail(function () { registo.ativo = false; });
    }


    $('#shiftCalendar').on('click', '.turno-evento', function () {
        var id = String($(this).attr('data-id'));
        var tipo = $(this).attr('data-tipo');
        if (tipo === 'PorRecuperar') {
            var pr = porRecuperar.filter(function (p) { return (p.uid || chaveCCKA(p.cc, p.ka)) === id; })[0];
            if (pr) abrirPorRecuperar(pr);
            return;
        }
        var evt = allEvents.filter(function (x) { return x.tipoLista === tipo && String(x.uid || x.id) === id; })[0];
        if (evt) abrirModalDetalhes(evt);
    });

    // ================= Helpers de apresentação =================

    function getStatusIconHtml(value, sizeClass) {
        if (!value) return '';
        var cleanValue = value.replace(/<[^>]*>/g, "").trim();
        var iconUrl = '';
        if (cleanValue === 'OK' || cleanValue === 'Sim') { iconUrl = '/_layouts/images/kpidefaultlarge-0.gif'; }
        else if (cleanValue === 'NOK' || cleanValue === 'Não') { iconUrl = '/_layouts/images/kpidefaultlarge-2.gif'; }
        else if (cleanValue === 'Pendente') { iconUrl = '/_layouts/images/kpidefaultlarge-1.gif'; }

        if (iconUrl !== '') {
            var sizeStyle = sizeClass ? 'width:13px;height:13px;' : '';
            return ' ' + '<img src="' + iconUrl + '" class="infowise-icon" style="' + sizeStyle + '" alt="' + cleanValue + '" />';
        }
        return cleanValue;
    }

    // Falta Produzir = Planeada - Produzida (nunca negativo; se produziu a mais, mostra o excedente)
    function faltaHtml(planeada, produzida) {
        var p = parseFloat(planeada), q = parseFloat(produzida);
        if (isNaN(p)) return '-';
        if (isNaN(q)) q = 0;
        var falta = p - q;
        if (falta > 0) return '<span style="color:#b00000;">' + escHtml(formatNumeric(falta, 'pçs')) + '</span>';
        if (falta === 0) return '<span style="color:#176e17;">0 pçs</span>';
        return '<span style="color:#176e17;">0 pçs</span> <small style="color:#666;font-weight:600;">(+' + escHtml(formatNumeric(-falta, '')) + ')</small>';
    }

    function formatNumeric(val, unit) {
        if(val === undefined || val === null || val === '') return '-';
        var num = parseFloat(val);
        if(isNaN(num)) return val;
        return num.toLocaleString('pt-PT') + (unit ? ' ' + unit : '');
    }

    // ================= Cartões (iguais em todas as áreas) =================

    // Status -> classe CSS (cor da faixa e do rótulo). Comparação sem maiúsculas/minúsculas.
    var STATUS_CLASSES = {
        'planeado': 'st-planeado',
        'preparada': 'st-preparada',
        'em curso': 'st-emcurso',
        'produzido': 'st-produzido',
        'interrompido': 'st-interrompido'
    };

    function classeStatus(status) {
        var k = String(status || '').replace(/<[^>]*>/g, '').trim().toLowerCase();
        return STATUS_CLASSES[k] || 'st-planeado';
    }

    function estadoValidacao(value) {
        var v = String(value || '').replace(/<[^>]*>/g, '').trim();
        if (v === 'OK' || v === 'Sim') return 'ok';
        if (v === 'NOK' || v === 'Não') return 'nok';
        if (v === 'Pendente') return 'pend';
        return 'na';
    }

    var ICONE_VALIDACAO = { ok: 'fa-check', nok: 'fa-times', pend: 'fa-clock-o', na: 'fa-minus' };

    function chipHtml(rotulo, value) {
        var e = estadoValidacao(value);
        return '<span class="pp-chip ' + e + '"><i class="fa ' + ICONE_VALIDACAO[e] + '"></i>' + escHtml(rotulo) + '</span>';
    }

    // Número sem unidade, formatado pt-PT; '' se vazio
    function num(val) {
        if (val === undefined || val === null || val === '') return '';
        var n = parseFloat(val);
        return isNaN(n) ? escHtml(val) : n.toLocaleString('pt-PT');
    }

    function metricasHtml(partes) {
        var p = partes.filter(function (x) { return x.v !== ''; })
                      .map(function (x) { return '<b>' + x.v + '</b> ' + x.u; });
        return p.length ? '<div class="pp-metrics">' + p.join(' · ') + '</div>' : '';
    }

    function statusHtml(status) {
        var s = String(status || '').replace(/<[^>]*>/g, '').trim() || 'Planeado';
        return '<span class="pp-status"><i></i>' + escHtml(s) + '</span>';
    }

    // Classe do cartão (para o elemento exterior)
    function temPrioridade(evt) {
        return (evt.tipoLista === 'Producao' || evt.tipoLista === 'OHF') && evt.prioridade !== 999 && !isNaN(evt.prioridade);
    }

    function classeCartao(evt) {
        var st = evt.tipoLista === 'Ensaio' ? 'st-ensaio' : classeStatus(evt.extrato ? evt.extrato.estado : evt.status);
        if (evt.extrato && evt.extrato.estado === 'Parcial') st = 'st-parcial';
        var c7 = evt.tipoLista === 'Producao' || evt.tipoLista === 'Ensaio' || (evt.tipoLista === 'OHF' && evt.extrato);
        return 'pp-card ' + st + (c7 ? ' c7' : (temPrioridade(evt) ? ' com-prio' : ''));
    }

    function fmtQ(v) { return Math.round(v).toLocaleString('pt-PT'); }

    // Validações de um registo: OPA/OPT tem as três; listas por turnos conforme a área
    function validacoesDe(evt) {
        return evt.tipoLista === 'Producao' ? ['ferramenta', 'mp', 'abast'] : validacoesOHF(evt.area);
    }

    // Números de uma ordem OPA/OPT (sem turnos): planeado, feito (Hydra ou lista), falta / adiantado
    function contaProducao(evt) {
        var plan = parseFloat(evt.qtdPlan); if (isNaN(plan)) plan = 0;
        var ef = qtdProduzidaEfetiva(evt), feito = ef ? ef.v : 0;
        var st = textoValidacao(evt.status).toLowerCase();
        return { plan: plan, feito: feito, hydra: !!(ef && ef.hydra), temFeito: !!ef, st: st,
                 produzido: st === 'produzido', comecou: !!ef || st === 'em curso' || st === 'produzido' };
    }

    // Cartão K2 de uma ordem OPA/OPT: barra feito / por fazer e números
    function producaoCartaoHtml(evt) {
        var c = contaProducao(evt), falta = Math.max(0, c.plan - c.feito), base = Math.max(c.plan, 1);
        var d = { fill: [], chips: [], dot: c.hydra && !c.produzido, de: fmtQ(c.plan) };
        var pf = Math.min(100, 100 * c.feito / base);
        if (c.produzido) {
            if (falta > 0) { d.num = fmtQ(c.feito); d.lbl = 'em falta'; d.lcls = 'l-mag'; d.fill = [{ w: pf, c: 'f-ok' }, { l: pf, w: 100 - pf, c: 'f-lack' }]; }
            else { d.num = '✔ ' + fmtQ(c.feito); d.cls = 'n-ok'; d.fill = [{ w: 100, c: 'f-ok' }]; }
        } else if (c.comecou) {
            d.num = fmtQ(c.feito);
            if (falta > 0) { d.lbl = 'em falta'; d.lcls = 'l-amb'; } else d.cls = 'n-ok';
            d.fill = [{ w: pf, c: 'f-cur' }];
        } else { d.num = '0'; d.cls = 'n-mut'; d.lbl = c.st === 'preparada' ? 'preparada' : 'por fazer'; }
        return cartaoC7Html(evt, d);
    }

    // Dados do cartão de uma linha com extrato: um número grande + o preenchimento
    function dadosCartaoExtrato(x) {
        // Produzido / planeado, com o que falta (falta = por fazer no início do turno − produzido)
        var d = { fill: [], chips: [], dot: x.decorre || (x.terminou && !x.confirmado), de: fmtQ(x.planeado) };
        var base = Math.max(x.aFazer, 1);
        if (x.terminou) {
            var falta = emFaltaExtrato(x), real = Math.min(x.planeado, (x.alocadoBase || 0) + (x.recuperado || 0)), pf = Math.min(100, 100 * real / Math.max(x.planeado, 1));
            if (falta > 0) { d.num = fmtQ(real); d.lbl = 'em falta'; d.lcls = 'l-mag'; d.fill = [{ w: pf, c: 'f-ok' }, { l: pf, w: 100 - pf, c: 'f-lack' }]; }
            else { d.num = '✔ ' + fmtQ(real); d.cls = 'n-ok'; d.fill = [{ w: 100, c: 'f-ok' }]; }
            if (x.fechoManual) { d.lbl = 'fecho planeamento'; d.lcls = 'l-ok'; }
            else if (x.recuperarEm && falta > 0) { d.lbl = 'em falta → ' + rotuloCurto(rotuloTurno(x.recuperarEm.dia, x.recuperarEm.turno)); }
        } else if (x.decorre) {
            var f2 = Math.max(0, x.aFazer - x.produzido), al = x.alocadoBase || 0;
            d.num = (f2 > 0 ? '' : '✔ ') + fmtQ(al);
            if (f2 > 0) { d.lbl = 'em falta'; d.lcls = 'l-amb'; } else d.cls = 'n-ok';
            d.fill = [{ w: Math.min(100, 100 * al / Math.max(x.planeado, 1)), c: 'f-cur' }];
        } else if (x.aFazer <= 0 && x.planeado > 0) {
            // Já coberto pelo adiantado (produção de turnos anteriores): aparece como feito
            d.num = '✔ ' + fmtQ(x.alocadoBase || x.planeado); d.cls = 'n-ok'; d.fill = [{ w: 100, c: 'f-ok' }]; d.lbl = 'adiantado'; d.lcls = 'l-ok';
        } else if ((x.alocadoBase || 0) > 0) {
            // Parte coberta pelo adiantado: o resto ainda está por fazer
            d.num = fmtQ(x.alocadoBase); d.fill = [{ w: Math.min(100, 100 * x.alocadoBase / Math.max(x.planeado, 1)), c: 'f-ok' }];
            d.lbl = x.estado === 'Preparada' ? 'preparada' : 'por fazer';
        } else {
            d.num = '0'; d.cls = 'n-mut';
            d.lbl = x.estado === 'Preparada' ? 'preparada' : 'por fazer';
        }
                return d;
    }

    // Cartão «calendário limpo»: KA · prioridade · bolas / número grande + etiqueta, com o
    // fundo a encher com o que já foi feito
    // Quando o calendário mostra vários CC (sem CC escolhido): «Área · CC» (só Unidade) ou «CC» (só Área)
    var semOrigemCartao = false;   // dia dividido por CC: a origem já está no cabeçalho da coluna
    function origemCartao(evt) {
        if (currentCC || semOrigemCartao || !evt || !evt.cc) return '';
        return (!currentArea && evt.area ? evt.area + ' · ' : '') + 'CC ' + (evt.ccs && evt.ccs.length > 1 ? evt.ccs.join(', ') : evt.cc);
    }

    function cartaoC7Html(evt, d) {
        var h = '<div class="c7-fw">' + d.fill.map(function (f) {
            return '<i class="' + f.c + '" style="left:' + (f.l || 0).toFixed(1) + '%;width:' + Math.max(0, f.w).toFixed(1) + '%"></i>';
        }).join('') + '</div>';
        h += '<div class="c7-h"><span class="pp-ka">' + (evt.continuaTurnoAnterior ? '<i class="fa fa-level-up fa-rotate-90 pp-continua" title="Continua do turno anterior"></i>' : '') + escHtml(evt.title) + '</span>' +
             (temPrioridade(evt) ? '<span class="c7-prio" title="Prioridade">' + escHtml(evt.prioridade) + '</span>' : '') + bolasValidacaoHtml(evt) + '</div>';
        if (origemCartao(evt)) h += '<div class="c7-org">' + escHtml(origemCartao(evt)) + '</div>';
        h += '<div class="c7-n"><b class="' + (d.cls || '') + '">' + d.num + '</b>' + (d.de ? '<span class="c7-de">/ ' + d.de + '</span>' : '') +
             (d.lbl ? '<small class="' + (d.lcls || '') + '">' + escHtml(d.lbl) + '</small>' : '') +
             (d.dot ? '<span class="pp-hydra-dot" title="Quantidade do Hydra · ' + escHtml(textoHydraAte()) + '"></span>' : '') +
             d.chips.map(function (c) { return '<span class="c7-chip ' + c.c + '" title="' + escHtml(c.title || '') + '">' + c.t + '</span>'; }).join('') + '</div>';
        return h;
    }

    // Ficha do popup de uma ordem OPA/OPT
    function fichaProducaoHtml(evt) {
        var c = contaProducao(evt);
        var est = textoValidacao(evt.status) || 'Planeado';
        var sub = 'Planeado para ' + moment(evt.dataOriginal).locale('pt').format('ddd DD/MM') + (temPrioridade(evt) ? ' · prioridade ' + evt.prioridade : '') + ' · CC ' + evt.cc + ' · ' + (evt.area || '');
        var h = c7CabHtml(evt.title, sub, est, classeStatus(est));
        var falta = Math.max(0, c.plan - c.feito), nTxt, lbl, cor = '#12b76a';
        nTxt = (c.produzido && falta <= 0 ? '✔ ' : '') + fmtQ(c.temFeito ? c.feito : 0); lbl = 'produzido';
        if (c.produzido) { if (falta > 0) cor = '#c11574'; } else if (c.comecou) cor = '#f79009';
        var linhas = [['Planeado', fmtQ(c.plan)], ['Por fazer · início do turno', fmtQ(c.plan)],
                      ['Produzido' + (c.hydra ? ' · Hydra ' + escHtml(horaHydra()) : (c.temFeito ? ' · lista' : '')), c.temFeito ? fmtQ(c.feito) : '—', '#067647'],
                      ['Falta', falta > 0 ? fmtQ(falta) : '✔', falta > 0 ? '#c11574' : '#067647']];
        h += '<div class="c7-ring">' + c7AnelHtml(c.feito, c.plan, nTxt, lbl, cor) + c7LinhasHtml(linhas) + '</div>';
        var diaProd = diaRealOHF(evt);
        var det = [];
        if (c.comecou && diaProd) det.push('Dia de produção: <b>' + escHtml(moment(diaProd, 'YYYY-MM-DD').locale('pt').format('ddd DD/MM')) + '</b>');
        if (num(evt.horasPlan)) det.push('Horas planeadas: <b>' + num(evt.horasPlan) + ' h</b>');
        if (num(evt.mpNecessaria)) det.push('MP necessária: <b>' + num(evt.mpNecessaria) + ' kg</b>');
        if (num(evt.qtdMinima)) det.push('Qtd mínima: <b>' + num(evt.qtdMinima) + ' pçs</b>');
        if (num(evt.mpMinima)) det.push('MP mínima: <b>' + num(evt.mpMinima) + ' kg</b>');
        if (det.length) h += '<div class="c7-nota">' + det.join(' · ') + '</div>';
        if (c.hydra && !c.produzido) h += '<div class="c7-nota">Quantidade provisória do Hydra (' + escHtml(textoHydraAte()) + ').</div>';
        h += c7ValidacoesHtml(evt);
        return h;
    }

    // Bolas de validação (Ferramenta · Matéria-Prima · Abastecimento, conforme a área)
    function bolasValidacaoHtml(evt) {
        var vals = validacoesDe(evt);
        var defs = [['ferramenta', 'Ferramenta', evt.dispFerramenta], ['mp', 'Matéria-Prima', evt.dispMP], ['abast', 'Abastecimento', evt.mpAbastecida]];
        return '<div class="pp-bolas">' + defs.filter(function (d) { return vals.indexOf(d[0]) !== -1; }).map(function (d) {
            return '<i class="pp-bola ' + estadoValidacao(d[2]) + '" title="' + escHtml(d[1] + ': ' + (textoValidacao(d[2]) || 'por definir')) + '"></i>';
        }).join('') + '</div>';
    }

    function rotuloCurto(rotulo) {   // «qui 10/12 Manhã» -> «qui 10/12 M»
        return String(rotulo || '').replace(/ (Noite|Manhã|Tarde)$/, function (m, t) { return ' ' + t.charAt(0); });
    }

    // O que ainda falta dos que a linha tinha a fazer: a sua falta + o herdado ainda não recuperado
    // Falta de uma linha: turno fechado = só a SUA falta (o herdado que ainda falta continua na
    // linha de onde veio; o cartão «Por recuperar» mostra a soma de todas)
    function emFaltaExtrato(x) {
        if (!x.terminou) return Math.max(0, x.aFazer - x.produzido);
        return x.porRecuperar;
    }

    // Tudo o que ainda falta dos que a linha tinha a fazer (a sua falta + o herdado ainda por recuperar)
    function emFaltaComHerdado(x) {
        if (!x.terminou) return Math.max(0, x.aFazer - x.produzido);
        return x.porRecuperar + x.origens.reduce(function (a, o) {
            return a + Math.min(o.falta, (o.evt && o.evt.extrato) ? o.evt.extrato.porRecuperar : 0);
        }, 0);
    }

    // Feito real de uma linha: o que fez no próprio turno + o que foi recuperado depois
    function feitoRealExtrato(x) {
        // Repartido por ordem cronológica: o que o turno fez para o seu plano + o que foi
        // recuperado depois para a falta desta linha (o que pagou herdado conta na linha de origem)
        if (!x.terminou) return x.produzido;
        return (x.feitoProprio || 0) + (x.recuperado || 0);
    }

    // Três números do cartão: Planeado · Por fazer (em cima) e Falta (em baixo, pintada)
    function tresNumerosHtml(plan, aFazer, falta, extraFalta, classeFalta) {
        var c = function (l, v, cls) { return '<span class="q4' + (cls ? ' ' + cls : '') + '"><small>' + l + '</small><b>' + v + '</b></span>'; };
        return '<div class="pp-q4">' + c('Planeado', plan) + c('Por fazer', aFazer) + c('Falta', falta + (extraFalta || ''), (classeFalta || 'qx') + ' q4l') + '</div>';
    }

    // Quatro números do cartão: Planeado · Por fazer · Feito · Falta
    function quatroNumerosHtml(plan, aFazer, feito, falta, extraFeito, classeFalta) {
        var c = function (l, v, cls) { return '<span class="q4' + (cls ? ' ' + cls : '') + '"><small>' + l + '</small><b>' + v + '</b></span>'; };
        return '<div class="pp-q4">' + c('Planeado', plan) + c('Por fazer', aFazer) + c('Feito', feito + (extraFeito || ''), 'qf') + c('Falta', falta, classeFalta || 'qx') + '</div>';
    }

    // Partes da barra: feito (verde) · herdado por fazer (magenta) · resto por fazer / em falta
    function segmentosExtrato(x) {
        var feito = (x.terminou || x.decorre) ? x.produzido : 0;
        var total = Math.max(x.aFazer, feito, 1);
        var herd = 0, rec = 0, resto = Math.max(0, x.aFazer - feito);
        if (!x.terminou) {
            herd = Math.min(resto, Math.max(0, x.herdado - x.adiantado - feito));
            resto -= herd;
        } else {
            rec = Math.min(resto, x.recuperado);          // recuperado depois, noutro turno (verde claro)
            resto -= rec;
            herd = Math.min(resto, x.porRecuperar);       // o que ainda falta: transita / por recuperar
            resto -= herd;                                // o resto não transita (≥ 85%)
        }
        return { total: total, feito: feito, rec: rec, herd: herd, resto: resto };
    }

    // Cartão K2: KA · bolas · barra segmentada · números (esquerda: feito / por fazer; direita: o saldo)
    function extratoCartaoHtml(evt) {
        return cartaoC7Html(evt, dadosCartaoExtrato(evt.extrato));
    }

    // Popup: a conta do extrato desta linha
    function extratoPopupHtml(evt) {
        var x = evt.extrato;
        var h = '<div class="modal-section-title mt-2">Extrato do KA neste CC</div><table class="ext-tab">';
        h += '<tr><td>Planeado</td><td>' + fmtQ(x.planeado) + ' pçs</td></tr>';
        if (x.herdado > 0) h += '<tr><td style="color:#b00000">Herdado <small>(' + escHtml(x.origens.map(function (o) { return o.rotulo + ' ' + fmtQ(o.falta); }).join(' · ')) + ')</small></td><td style="color:#b00000">+' + fmtQ(x.herdado) + '</td></tr>';
        if (x.adiantado > 0) h += '<tr><td style="color:#176e17">Adiantado</td><td style="color:#176e17">−' + fmtQ(x.adiantado) + '</td></tr>';
        h += '<tr class="tot"><td>Por fazer</td><td>' + fmtQ(x.aFazer) + ' pçs</td></tr>';
        if (x.terminou || x.decorre) h += '<tr><td>Produzido no turno (Hydra)</td><td>' + fmtQ(x.produzido) + '</td></tr>';
        if (x.cumprimento !== null) h += '<tr><td>Cumprimento</td><td>' + Math.round(100 * x.cumprimento) + '%</td></tr>';
        h += '<tr><td>Estado calculado</td><td>' + escHtml(x.estado) + '</td></tr>';
        if (x.sobra > 0) h += '<tr><td style="color:#176e17">Adiantado para as linhas seguintes</td><td style="color:#176e17">+' + fmtQ(x.sobra) + '</td></tr>';
        if (x.porRecuperar > 0) h += '<tr><td style="color:#b00000">' + (x.aRecuperarEm ? 'Transita para ' + escHtml(x.aRecuperarEm) : 'Por recuperar') + '</td><td style="color:#b00000">−' + fmtQ(x.porRecuperar) + '</td></tr>';
        x.recuperadoEm.forEach(function (r) { h += '<tr><td style="color:#176e17">Recuperado em ' + escHtml(r.rotulo) + '</td><td style="color:#176e17">' + fmtQ(r.qtd) + '</td></tr>'; });
        if (x.fechadoPor && x.porRecuperar <= 0) h += '<tr><td>Fechado em ' + escHtml(x.fechadoPor) + ' (≥ 85%)</td><td></td></tr>';
        if (x.perdoado > 0) h += '<tr><td>Diferença que não transita (≥ 85%)</td><td>' + fmtQ(x.perdoado) + '</td></tr>';
        h += '</table><div class="ext-nota">Calculado pela página (fase de teste: ainda não grava na lista). ' +
             (x.terminou ? (x.confirmado ? 'Turno fechado no Hydra.' : 'Turno terminado; à espera do fecho (Closed) no Hydra.') : (x.decorre ? 'Turno a decorrer.' : 'Turno por começar: o herdado é uma previsão.')) +
             ' Status na lista: <b>' + escHtml(textoValidacao(evt.status) || '—') + '</b>.</div>';
        return h;
    }

    function classeEstadoExtrato(est) { return est === 'Parcial' ? 'st-parcial' : classeStatus(est); }

    // Ficha do popup: estado, 3 mosaicos (Por fazer · Feito · Falta), a conta e a semana do KA
    function fichaOHFHtml(evt) {
        var x = evt.extrato, t = obterTurno(evt.turno);
        var sub = moment(x.dia, 'YYYY-MM-DD').locale('pt').format('ddd DD/MM') + ' · ' + t.nome + (t.horario ? ' ' + t.horario : '') +
                  (temPrioridade(evt) ? ' · prioridade ' + evt.prioridade : '') + ' · CC ' + evt.cc + ' · ' + (evt.area || '');
        var h = c7CabHtml(evt.title, sub, x.estado, classeEstadoExtrato(x.estado));

        var comecou = x.terminou || x.decorre;
        var falta = emFaltaExtrato(x), real = feitoRealExtrato(x);
        // Ao centro do anel: o produzido (o anel mostra quanto já foi feito do que havia para fazer)
        var prog = x.terminou ? real : (x.decorre ? x.produzido : 0);
        var faltaAgora = x.terminou ? falta : Math.max(0, x.aFazer - prog);
        var cor = x.terminou ? (falta > 0 ? '#c11574' : '#12b76a') : '#f79009';
        var num = (x.terminou && falta <= 0 ? '✔ ' : '') + fmtQ(prog), lbl = 'produzido';

        var linhas = [['Planeado', fmtQ(x.planeado)]];
        if (x.herdado > 0) linhas.push(['Herdado · ' + escHtml(x.origens.map(function (o) { return o.rotulo; }).join(', ')), '+' + fmtQ(x.herdado), '#c11574']);
        if (x.adiantado > 0) linhas.push(['Já adiantado', '−' + fmtQ(x.adiantado), '#067647']);
        linhas.push(['Por fazer · início do turno', fmtQ(x.aFazer)]);
        linhas.push(['Produzido' + (x.decorre || (x.terminou && !x.confirmado) ? ' · Hydra ' + escHtml(horaHydra()) : ''), comecou ? fmtQ(real) : '—', '#067647']);
        linhas.push([x.terminou ? 'Falta' : 'Falta para o turno', faltaAgora > 0 ? fmtQ(faltaAgora) : '✔', faltaAgora > 0 ? '#c11574' : '#067647']);
        h += '<div class="c7-ring">' + c7AnelHtml(prog, x.aFazer, num, lbl, cor) + c7LinhasHtml(linhas) + '</div>';

        h += c7SemanaKAHtml(evt);
        h += semanaKAHtml(evt, { aberto: true, titulo: 'Saldo do KA turno a turno' });
        h += '<div class="fx-rodape">Status e quantidades calculados com o Hydra (fase de teste: ainda não gravados na lista). Status na lista: ' + escHtml(textoValidacao(evt.status) || '—') + '.</div>';
        h += c7ValidacoesHtml(evt);
        if (x.terminou && (x.porRecuperar > 0 || x.fechoManual)) h += planeamentoFichaHtml([evt]);
        return h;
    }

    // ---------- Popup «calendário limpo» (versão de teste 3) ----------
    function c7CabHtml(titulo, sub, estado, classe) {
        return '<div class="c7-cab"><div><div class="c7-t">' + escHtml(titulo) + '</div><div class="c7-s">' + escHtml(sub) + '</div></div>' +
               '<span class="c7-pill ' + classe + '">' + escHtml(estado) + '</span></div>';
    }

    // Anel de progresso: feito / total, com o número grande ao centro
    function c7AnelHtml(feito, total, num, lbl, cor) {
        var r = 56, C = 2 * Math.PI * r, p = total > 0 ? Math.max(0, Math.min(1, feito / total)) : 0;
        var tam = String(num).length > 5 ? 26 : 32;
        return '<svg class="c7-anel" width="138" height="138" viewBox="0 0 138 138">' +
               '<circle cx="69" cy="69" r="' + r + '" fill="none" stroke="#eaecf0" stroke-width="13"></circle>' +
               (p > 0 ? '<circle cx="69" cy="69" r="' + r + '" fill="none" stroke="' + cor + '" stroke-width="13" stroke-linecap="round" stroke-dasharray="' + (C * p).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 69 69)"></circle>' : '') +
               '<text x="69" y="74" text-anchor="middle" font-size="' + tam + '" font-weight="700" fill="#101828">' + escHtml(num) + '</text>' +
               '<text x="69" y="96" text-anchor="middle" font-size="12" fill="#667085">' + escHtml(lbl) + '</text></svg>';
    }

    function c7LinhasHtml(linhas) {
        return '<div class="c7-rows">' + linhas.map(function (l) { return '<div><span>' + l[0] + '</span><b' + (l[2] ? ' style="color:' + l[2] + '"' : '') + '>' + l[1] + '</b></div>'; }).join('') + '</div>';
    }

    function c7ValidacoesHtml(evt) {
        var vals = validacoesDe(evt);
        var defs = [['ferramenta', 'Ferramenta', evt.dispFerramenta, 'edFerramenta'], ['mp', 'Matéria-prima', evt.dispMP, 'edMP'], ['abast', 'Abastecimento', evt.mpAbastecida, 'edAbast']];
        var itens = defs.filter(function (d) { return vals.indexOf(d[0]) !== -1; });
        var linha = function (rotulo, bolaCls, para, opcoes, atual) {
            return '<div class="c7-vl"><i class="pp-bola ' + bolaCls + '" data-bola="' + para + '"></i><span class="c7-vn">' + escHtml(rotulo) + '</span><span class="c7-ops" data-para="' + para + '">' +
                   opcoes.map(function (o) {
                       return '<button type="button" class="c7-op ' + (para === 'edStatus' ? (o === 'Preparada' ? 's-prep' : 's-plan') : estadoValidacao(o)) + (o === atual ? ' on' : '') + '" data-valor="' + escHtml(o) + '">' + escHtml(o) + '</button>';
                   }).join('') + '</span></div>';
        };
        var h = itens.map(function (d) { return linha(d[1], estadoValidacao(d[2]), d[3], OPCOES_VALIDACAO, textoValidacao(d[2])); }).join('');
        // Linhas por começar: marcar a carga como Preparada (no mesmo estilo)
        if (evt.extrato && podeMarcarPreparada(evt)) {
            var prep = textoValidacao(evt.status).toLowerCase() === 'preparada' ? 'Preparada' : 'Planeado';
            h += linha('Status', 'st-' + prep.toLowerCase(), 'edStatus', ['Planeado', 'Preparada'], prep);
        }
        if (!h) return '';
        return '<div class="c7-sec"><h4>Validações</h4><div class="c7-valsed">' + h + '</div></div>';
    }

    // Botão Guardar só aparece quando há alguma alteração por gravar
    function atualizarGuardar() {
        var evt = eventoEmEdicao;
        var muda = !!evt && Object.keys(dadosEditadosOHF(evt)).length > 0;
        $('#btnGuardarOHF').toggle(muda);
        if (muda) $('#edMensagem').text('Alterações por gravar.').removeClass('erro ok');
        else $('#edMensagem').text('');
    }

    $(document).on('click', '.c7-ops .c7-op', function () {
        var $op = $(this), para = $op.closest('.c7-ops').attr('data-para'), v = $op.attr('data-valor');
        $('#' + para).val(v);
        if (para === 'edStatus') statusTocado = true;
        $op.addClass('on').siblings().removeClass('on');
        var $b = $('[data-bola="' + para + '"]');
        $b.attr('class', 'pp-bola ' + (para === 'edStatus' ? 'st-' + v.toLowerCase() : estadoValidacao(v)));
        atualizarGuardar();
    });

    function horaHydra() { return hydraAte ? hydraAte.format('HH:mm') : ''; }

    // «Este KA na semana»: mini-calendário (dias × Noite / Manhã / Tarde) deste CC + KA, com o
    // feito e o planeado de cada turno
    function c7SemanaKAHtml(evt, opcoes) {
        opcoes = opcoes || {};
        var x = evt.extrato, k = chaveCCKA(evt.cc, evt.title), sem = semanaDe(x.dia);
        var seg = moment(x.dia, 'YYYY-MM-DD').startOf('isoWeek');
        var cel = {};
        allEvents.forEach(function (e) {
            if (!e.extrato || chaveCCKA(e.cc, e.title) !== k || semanaDe(e.extrato.dia) !== sem) return;
            var ch = e.extrato.dia + '|' + e.extrato.turno;
            (cel[ch] = cel[ch] || { linhas: [] }).linhas.push(e);
        });
        var hs = hydraTurnosCCKA[k] || {};
        Object.keys(hs).forEach(function (tk) {
            var p = tk.split('|');
            if (semanaDe(p[0]) !== sem || p[0] < EXTRATO_INICIO || cel[tk]) return;
            var q = qtdHydraDe(evt.cc, evt.title, p[0], p[1]);
            if (q > 0) cel[tk] = { linhas: [], q: q };
        });
        var destacar = opcoes.destacar || [evt];
        var ultimo = null;
        Object.keys(cel).sort().forEach(function (ch) {
            var c = cel[ch];
            c.linhas.forEach(function (e) { if (e.extrato.terminou) ultimo = e.extrato.saldoDepois; });
            if (!c.linhas.length && typeof saldoTurnoSemPlano[k + '|' + ch] === 'number') ultimo = saldoTurnoSemPlano[k + '|' + ch];
        });
        var h = '<div class="c7-sec"><h4>Este KA na semana' + (typeof ultimo === 'number' ? ' · saldo ' + (ultimo < 0 ? '−' + fmtQ(-ultimo) : (ultimo > 0 ? '+' + fmtQ(ultimo) : '0')) : '') + '</h4><div class="c7-mini"><span></span>';
        for (var i = 0; i < 7; i++) h += '<span class="dh">' + escHtml(seg.clone().add(i, 'days').locale('pt').format('ddd DD')) + '</span>';
        TURNOS.forEach(function (t) {
            h += '<span class="tl">' + escHtml(t.nome) + '</span>';
            for (var i = 0; i < 7; i++) {
                var dia = seg.clone().add(i, 'days').format('YYYY-MM-DD'), c = cel[dia + '|' + t.chave];
                if (!c) { h += '<span class="q"></span>'; continue; }
                if (!c.linhas.length) { h += '<span class="q m-sp" title="Produção sem plano (Hydra)"><b>' + fmtQ(c.q) + '</b><small>sem plano</small></span>'; continue; }
                var plan = 0, feito = 0, term = true, dec = false, falta = 0, sel = false;
                c.linhas.forEach(function (e) {
                    var y = e.extrato; plan += y.planeado; feito += (y.terminou || y.decorre) ? y.produzido : 0;   // = «Feito no turno» da tabela do saldo
                    if (!y.terminou) term = false; if (y.decorre) dec = true; if (y.terminou) falta += emFaltaExtrato(y);
                    if (destacar.indexOf(e) !== -1) sel = true;
                });
                var cls = term ? (falta > 0 ? 'm-parc' : 'm-ok') : (dec ? 'm-cur' : 'm-fut');
                var tit = c.linhas.map(function (e) { var y = e.extrato; return y.rotulo + ': planeado ' + fmtQ(y.planeado) + ', por fazer ' + fmtQ(y.aFazer) + ((y.terminou || y.decorre) ? ', feito no turno ' + fmtQ(y.produzido) : '') + (y.recuperado > 0 ? ' · ' + fmtQ(y.recuperado) + ' recuperado depois noutros turnos' : ''); }).join('\n');
                h += '<span class="q ' + cls + (sel ? ' m-sel' : '') + '" title="' + escHtml(tit) + '"><b>' + fmtQ((term || dec) ? feito : 0) + '</b><small>plan. ' + fmtQ(plan) + '</small></span>';
            }
        });
        return h + '</div></div>';
    }

    // Tabela «Semana do KA» (S1): os turnos da semana deste CC + KA, com e sem plano, e o saldo
    // do KA depois de cada turno (como um extrato bancário: negativo = atrás do plano)
    function semanaKAHtml(evt, opcoes) {
        opcoes = opcoes || {};
        var x = evt.extrato, k = chaveCCKA(evt.cc, evt.title), sem = semanaDe(x.dia);
        var linhas = [];
        allEvents.forEach(function (e) {
            if (!e.extrato || chaveCCKA(e.cc, e.title) !== k || semanaDe(e.extrato.dia) !== sem) return;
            linhas.push({ dia: e.extrato.dia, turno: e.extrato.turno, e: e });
        });
        var hs = hydraTurnosCCKA[k] || {};
        Object.keys(hs).forEach(function (tk) {
            var p = tk.split('|');
            if (semanaDe(p[0]) !== sem || p[0] < EXTRATO_INICIO) return;
            if (linhas.some(function (l) { return l.dia === p[0] && l.turno === p[1]; })) return;
            var q = qtdHydraDe(evt.cc, evt.title, p[0], p[1]);
            if (q > 0) linhas.push({ dia: p[0], turno: p[1], q: q, saldo: saldoTurnoSemPlano[k + '|' + tk] });
        });
        if (linhas.length < 2 && !opcoes.sempre) return '';
        linhas.sort(function (a, b) { return a.dia !== b.dia ? (a.dia < b.dia ? -1 : 1) : ORDEM_TURNO[a.turno] - ORDEM_TURNO[b.turno]; });
        linhas.forEach(function (l) { if (l.e && l.e.extrato.terminou) l.saldo = l.e.extrato.saldoDepois; });
        var maxAbs = linhas.reduce(function (a, l) { return typeof l.saldo === 'number' ? Math.max(a, Math.abs(l.saldo)) : a; }, 1);
        var ultimo = null;
        linhas.forEach(function (l) { if (typeof l.saldo === 'number') ultimo = l.saldo; });
        var aberto = opcoes.aberto || x.herdado > 0 || x.adiantado > 0 || x.recuperado > 0 || x.estado === 'Parcial' || x.porRecuperar > 0;
        var barra = function (v) {
            var w = Math.min(50, 50 * Math.abs(v) / maxAbs).toFixed(1) + '%';
            return '<div class="fx-sbar">' + (v < 0 ? '<i class="neg" style="width:' + w + '"></i>' : (v > 0 ? '<i class="pos" style="width:' + w + '"></i>' : '')) + '<i class="zero"></i></div>';
        };
        var saldoTxt = function (v) {
            if (typeof v !== 'number') return '';
            return v < 0 ? '<span style="color:#8e0e62">−' + fmtQ(-v) + '</span>' : (v > 0 ? '<span style="color:#176e17">+' + fmtQ(v) + '</span>' : '<span style="color:#176e17">0 ✔</span>');
        };
        var h = '<details class="fx-sem"' + (aberto ? ' open' : '') + '><summary>' + (opcoes.titulo ? escHtml(opcoes.titulo) : 'Semana do KA neste CC (' + linhas.length + ' turnos)') +
                (typeof ultimo === 'number' ? ' · saldo ' + (ultimo < 0 ? '−' + fmtQ(-ultimo) : (ultimo > 0 ? '+' + fmtQ(ultimo) : '0')) : '') + '</summary><table>' +
                '<tr><th>Turno</th><th class="n">Plan.</th><th class="n">Feito no turno</th><th style="width:30%">Saldo do KA</th><th class="n">Saldo</th></tr>';
        linhas.forEach(function (l) {
            var rot = rotuloTurno(l.dia, l.turno);
            if (!l.e) {
                h += '<tr class="semplano"><td>' + escHtml(rot) + ' · sem plano</td><td class="n">—</td><td class="n" style="color:#176e17">' + fmtQ(l.q) + '</td><td>' +
                     (typeof l.saldo === 'number' ? barra(l.saldo) : '') + '</td><td class="n">' + saldoTxt(l.saldo) + '</td></tr>';
                return;
            }
            var y = l.e.extrato, sTxt, sBar = '';
            if (y.terminou) { sTxt = saldoTxt(l.saldo); sBar = barra(l.saldo); }
            else if (y.decorre) sTxt = '<span style="color:#7a5b00">a decorrer</span>';
            else sTxt = '<span style="color:#888">por fazer</span>';
            var dest = opcoes.destacar ? opcoes.destacar.indexOf(l.e) !== -1 : l.e === evt;
            h += '<tr' + (dest ? ' class="atual"' : '') + '><td>' + escHtml(rot) + '</td><td class="n">' + fmtQ(y.planeado) + '</td><td class="n">' +
                 ((y.terminou || y.decorre) ? fmtQ(y.produzido) : '—') + '</td><td>' + sBar + '</td><td class="n">' + sTxt + '</td></tr>';
        });
        return h + '</table></details>';
    }

    // Popup do cartão «Por recuperar»: todas as faltas em aberto deste CC + KA
    function fichaPorRecuperarHtml(pr) {
        var recuperado = pr.origens.reduce(function (a, o) { return a + o.evt.extrato.recuperado; }, 0);
        var faltaDe = function (o) { return Math.max(0, o.evt.extrato.porRecuperar); };
        var sub = pr.origens.length + (pr.origens.length === 1 ? ' turno em falta' : ' turnos em falta') + ' · CC ' + pr.cc + ' · ' + (pr.area || '');
        var h = c7CabHtml(pr.ka, sub, pr.emCurso ? 'A recuperar' : 'Por recuperar', pr.emCurso ? 'st-emcurso' : 'st-porrecuperar');
        var linhas = [['Por fazer · início do turno', fmtQ(pr.aFazer)]];
        if (pr.emCurso) linhas.push(['Feitos neste turno · Hydra ' + escHtml(horaHydra()), fmtQ(pr.feitoAgora), '#067647']);
        else if (recuperado > 0) linhas.push(['Já recuperado', fmtQ(recuperado), '#067647']);
        linhas.push(['Falta', pr.falta > 0 ? fmtQ(pr.falta) : '✔', pr.falta > 0 ? '#c11574' : '#067647']);
        h += '<div class="c7-ring">' + c7AnelHtml(pr.aFazer - pr.falta, pr.aFazer, (pr.falta <= 0 ? '✔ ' : '') + fmtQ(pr.aFazer - pr.falta), pr.emCurso ? 'produzido' : 'recuperado', pr.emCurso ? '#f79009' : '#12b76a') + c7LinhasHtml(linhas) + '</div>';
        h += '<table class="fx-lista">';
        pr.origens.forEach(function (o) {
            var y = o.evt.extrato;
            h += '<tr><td>' + escHtml(y.rotulo) + '</td><td>planeado ' + fmtQ(y.planeado) + ' · feito ' + fmtQ(y.produzido) +
                 (y.recuperado > 0 ? ' · <span style="color:#067647">recuperado ' + fmtQ(y.recuperado) + '</span>' : '') + '</td>' +
                 '<td class="n" style="color:' + (faltaDe(o) > 0 ? '#c11574">−' + fmtQ(faltaDe(o)) : '#067647">✔') + '</td></tr>';
        });
        h += '</table>';
        h += '<div class="c7-nota">' + (pr.seguinte
                ? 'O que faltar no fim deste turno passa para a próxima linha deste KA nesta semana (' + escHtml(pr.seguinte) + ').'
                : 'Não há nova linha deste KA nesta semana: estas peças ficam por recuperar até serem produzidas nesta semana (em qualquer turno) ou encerradas pelo planeador.') +
             ' Não passam para a semana seguinte.</div>';
        var evtRef = pr.origens[pr.origens.length - 1].evt;
        h += c7SemanaKAHtml(evtRef, { destacar: pr.origens.map(function (o) { return o.evt; }) });
        h += semanaKAHtml(evtRef, { aberto: true, sempre: true, titulo: 'Saldo do KA turno a turno', destacar: pr.origens.map(function (o) { return o.evt; }) });
        h += planeamentoFichaHtml(origensPR(pr));
        return h;
    }

    function abrirPorRecuperar(pr) {
        $('#fichaOHF').html(fichaPorRecuperarHtml(pr)).show();
        $('#modalLinhaBase').hide();
        $('#ohfEdicao').hide();
        eventoEmEdicao = null;
        $('#modalTitle').text('Por recuperar · ' + (pr.area || ''));
        $('#btnEditarItem').closest('div').hide();
        $('#modalDetalhes').modal('show');
    }

    // Cartão «por recuperar»: falta de turnos anteriores sem nova linha planeada desse KA
    function porRecuperarHtml(pr) {
        var orig = pr.origens.map(function (o) { return o.evt.extrato.rotulo + ': ' + (o.evt.extrato.porRecuperar > 0 ? '−' + fmtQ(o.evt.extrato.porRecuperar) : '✔'); }).join('\n');
        var dica = (pr.emCurso ? 'A recuperar neste turno: ' + fmtQ(pr.feitoAgora) + ' feitas\n' : '') + 'Por recuperar de:\n' + orig;
        var base = Math.max(pr.aFazer, 1);
        var d = pr.emCurso
            ? { fill: [{ w: Math.min(100, 100 * (pr.aFazer - pr.falta) / base), c: 'f-cur' }], chips: [], dot: true, num: fmtQ(pr.aFazer - pr.falta), de: fmtQ(pr.aFazer),
                lbl: pr.falta > 0 ? 'em falta' : 'recuperado', lcls: pr.falta > 0 ? 'l-amb' : 'l-ok' }
            : { fill: [], chips: [], dot: false, num: pr.falta > 0 ? fmtQ(pr.falta) : '✔', lbl: pr.marcado ? 'recuperar aqui' : 'por recuperar', cls: pr.falta > 0 ? 'n-mag' : 'n-ok' };
        var falso = { title: pr.ka, tipoLista: 'PorRecuperar', prioridade: 999, area: pr.area, cc: pr.cc };
        return '<div class="pp-card c7 st-porrecuperar' + (pr.emCurso ? ' em-curso' : '') + ' turno-evento" data-tipo="PorRecuperar" data-id="' + escHtml(pr.uid || chaveCCKA(pr.cc, pr.ka)) + '"' + (modoPlaneamento && ehPlaneamento && podeRecuperarPR(pr) ? ' draggable="true"' : '') + ' title="' + escHtml(dica) + '">' +
               cartaoC7Html(falso, d).replace(/<div class="pp-bolas">.*?<\/div>/, '') + '</div>';
    }

    // Conteúdo interior do cartão
    // Cartão do ensaio (E1): como os de produção, em azul; frasco num círculo, KA, bolas
    // (Ferramenta · Matéria-prima + BIPS), as peças em grande e a etiqueta «Ensaio · hora»
    function ensaioCartaoHtml(evt) {
        var bola = function (rot, v) { return '<i class="pp-bola ' + estadoValidacao(v) + '" title="' + escHtml(rot + ': ' + (textoValidacao(v) || 'por definir')) + '"></i>'; };
        var h = '<div class="c7-h"><span class="ens-ic" title="Ensaio de ferramenta"><svg width="11" height="11" viewBox="0 0 24 24"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>' +
                '<span class="pp-ka">' + escHtml(evt.title) + '</span><div class="pp-bolas">' + bola('Ferramenta', evt.dispFerramenta) + bola('Matéria-Prima + BIPS', evt.dispMP) + '</div></div>';
        if (origemCartao(evt)) h += '<div class="c7-org">' + escHtml(origemCartao(evt)) + '</div>';
        var q = num(evt.qtdEnsaio);
        h += '<div class="c7-n"><b class="n-ens">' + (q || '—') + '</b><small>pçs ensaio</small></div>';
        h += '<span class="ens-hora">Ensaio' + (evt.horaEnsaio ? ' · <b>' + escHtml(evt.horaEnsaio) + '</b>' : '') + '</span>';
        return h;
    }

    function cartaoInnerHtml(evt) {
        if (evt.tipoLista === 'Ensaio') return ensaioCartaoHtml(evt);
        var h = '<div class="pp-top' + (evt.tipoLista === 'Ensaio' ? ' com-icone' : '') + '"><div class="pp-ka">' +
                (evt.continuaTurnoAnterior ? '<i class="fa fa-level-up fa-rotate-90 pp-continua" title="Continua do turno anterior"></i>' : '') +
                escHtml(evt.title) + '</div>';
        if (evt.tipoLista === 'Ensaio') {
            h += '<i class="fa fa-flask pp-icone-ensaio" title="Ensaio de Ferramenta' + (evt.horaEnsaio ? ' · ' + escHtml(evt.horaEnsaio) : '') + '"></i>';
        }
        if (temPrioridade(evt)) {
            h += '<div class="pp-prio">' + escHtml(evt.prioridade) + '</div>';
        }
        h += '</div>';

        if (origemCartao(evt)) h += '<div class="c7-org" style="text-align:center">' + escHtml(origemCartao(evt)) + '</div>';
        if (evt.tipoLista === 'Ensaio') {
            h += '<div class="pp-chips">' + chipHtml('Ferramenta', evt.dispFerramenta) + chipHtml('Matéria-Prima + BIPS', evt.dispMP) + '</div>';
            h += metricasHtml([{ v: num(evt.qtdEnsaio), u: 'pçs ensaio' }]);
        }
        else if (evt.tipoLista === 'Producao') {
            return producaoCartaoHtml(evt);
        }
        else if (false) {
            var efP = qtdProduzidaEfetiva(evt);
            h += metricasHtml([
                { v: efP ? num(efP.v) + ' / ' + num(evt.qtdPlan) : num(evt.qtdPlan),
                  u: 'pçs' + (efP && efP.hydra ? ' <span class="pp-hydra-dot" title="Quantidade do Hydra · ' + escHtml(textoHydraAte()) + '"></span>' : '') },
                { v: num(evt.horasPlan), u: 'h' }
            ]);
        }
        else { // OHF
            var vals = validacoesOHF(evt.area);
            var chips = '';
            if (vals.indexOf('ferramenta') !== -1) chips += chipHtml('Ferramenta', evt.dispFerramenta);
            if (vals.indexOf('mp') !== -1)         chips += chipHtml('Matéria-Prima', evt.dispMP);
            if (vals.indexOf('abast') !== -1)      chips += chipHtml('Abastecimento', evt.mpAbastecida);
            if (evt.extrato) return extratoCartaoHtml(evt);
            if (chips) h += '<div class="pp-chips">' + chips + '</div>';
            // Produzido / planeado; com marca roxa enquanto o valor é do Hydra (provisório)
            var ef = qtdProduzidaEfetiva(evt);
            h += metricasHtml([
                { v: ef ? num(ef.v) + ' / ' + num(evt.qtdPlan) : num(evt.qtdPlan),
                  u: 'pçs' + (ef && ef.hydra ? ' <span class="pp-hydra-dot" title="Quantidade do Hydra · ' + escHtml(textoHydraAte()) + '"></span>' : '') },
                { v: num(evt.horasPlan), u: 'h' }
            ]);
        }
        return h;
    }

    // ================= Gráfico Planeado vs Produzido (acumulado da semana, por KA) =================
    // Usa a Área, o CC e a semana mostrados no calendário, com 5 ou 7 dias conforme o filtro.
    // Áreas OHF: Qtd Planeada e Qtd Produzida da lista OHF. OPA/OPT: só há Qtd Planeada.
    var kaGrafico = 'Todos';
    // Muitos KAs: lista de escolha com pesquisa em vez de botões, e a tabela mostra só os
    // primeiros (pela ordem escolhida), com pesquisa e "Mostrar todos"
    var MAX_CHIPS_KA = 12, LIMITE_LINHAS_KA = 10;
    var ordemKA = /^(atraso|plan|ka)$/.test(ordemInicialKA || '') ? ordemInicialKA : 'atraso';   // 'atraso' | 'plan' | 'ka'
    var filtroKA = '', todosKA = false;
    var ultimoGK = null;               // último desenho, para redesenhar só a tabela ao pesquisar
    var ddAberto = false, ddTexto = '';   // a lista de KA continua aberta se o gráfico for redesenhado
    var GK = { plan: '#6f6e69', prod: '#2a78d6', grid: '#e6e5e0', txt: '#52514e', muted: '#8a8984' };

    function gkNum(n) { return Math.round(n).toLocaleString('pt-PT').replace(/ /g, ' '); }

    // % = produzido acumulado / planeado acumulado (até esse dia)
    //   verde:    ≥ 90% e < 110%  (No plano)
    //   amarelo:  ≥ 80% e < 90%   (Ligeiro atraso)
    //   vermelho: < 80% (Atrasado)
    //   tijolo:   ≥ 110% (Acima do plano: sobreprodução, também é desvio mas de outra natureza)
    var GK_CORES = { ok: '#1fa84a', warn: '#d98a00', bad: '#e02424', over: '#8f3412' };
    function gkEstado(produzido, planeado) {
        if (!planeado) return produzido > 0 ? { cls: 'over', txt: 'Acima do plano (sem planeado)', pct: null } : null;
        var r = produzido / planeado, pct = Math.round(100 * r);
        if (r >= 1.1) return { cls: 'over', txt: 'Acima do plano', pct: pct };
        if (r >= 0.9) return { cls: 'ok', txt: 'No plano', pct: pct };
        if (r >= 0.8) return { cls: 'warn', txt: 'Ligeiro atraso', pct: pct };
        return { cls: 'bad', txt: 'Atrasado', pct: pct };
    }

    // Dia em que um registo OHF foi (ou está a ser) produzido: o do Hydra, senão a Data Produção,
    // senão o dia planeado
    function diaRealOHF(e) {
        if (e.tipoLista === 'Producao') {
            // Último dia com produção no Hydra (ações B2/B3), senão a Data Produção / planeada
            var stP = textoValidacao(e.status).toLowerCase();
            if (stP === 'em curso') return moment().format('YYYY-MM-DD');
            if (e.qtdHydraHoje > 0 && e.hydraDiaHoje) return e.hydraDiaHoje;
            if (e.hydraUltimoDia) return e.hydraUltimoDia;
            if (e.hydraDiaHoje) return e.hydraDiaHoje;
            return e.diaTurno || e.start;
        }
        if (e.hydraDesde) return turnoReal(e.hydraDesde).dia;
        if (e.dataProducao) return moment(e.dataProducao).format('YYYY-MM-DD');
        return e.diaTurno || e.start;
    }

    /* Produção real de um KA num dia (pela data em que foi produzido, não pela planeada):
       1. o Total do dia no Hydra (dias recentes; inclui produção sem registo em curso);
       2. senão, a Qtd Total Dia dos registos produzidos nesse dia (a ação diária procura-a
          pela Data Produção; serve para os dias que já saíram do Hydra);
       3. senão, a soma da Qtd Produzida dos registos produzidos nesse dia. */
    function produzidoDiaKA(regsKA, dia) {
        var r = { prod: 0, prov: false, conflito: false };
        var hy = regsKA.length ? qtdHydraDe(regsKA[0].cc, regsKA[0].title, dia, 'Total') : null;
        if (hy !== null) {
            r.prod = hy;
            return r;
        }
        var valores = [];
        regsKA.forEach(function (e) {
            var diaTotal = e.dataProducao ? moment(e.dataProducao).format('YYYY-MM-DD') : (e.diaTurno || e.start);
            if (diaTotal !== dia) return;
            var t = parseFloat(e.qtdTotalDia);
            if (!isNaN(t) && valores.indexOf(t) === -1) valores.push(t);
        });
        if (valores.length) {
            r.prod = Math.max.apply(null, valores);
            r.conflito = valores.length > 1;
            return r;
        }
        regsKA.forEach(function (e) {
            if (diaRealOHF(e) !== dia) return;
            var ef = qtdProduzidaEfetiva(e);
            if (!ef) return;
            r.prod += ef.v;
            r.prov = true;
        });
        return r;
    }

    /* Registo dentro da seleção de filtros (Unidade / Área / Centro de Custo, todos
       opcionais). Áreas de turnos usam a lista OHF; as outras, a lista OPA/OPT. */
    function registoNaSelecao(e) {
        if (e.tipoLista !== 'OHF' && e.tipoLista !== 'Producao') return false;
        var area = String(e.area || '').trim();
        if (!area || !areaCCMap[area]) return false;
        if ((e.tipoLista === 'OHF') !== areasTurnos.has(area)) return false;
        if (currentArea && area !== String(currentArea)) return false;
        if (currentUnidade) {
            if (e.unidade && e.unidade !== currentUnidade) return false;
            if (!e.unidade && areasDaUnidade().indexOf(area) === -1) return false;
        }
        if (currentCC && String(e.cc) !== String(currentCC)) return false;
        return true;
    }

    // Texto da seleção para o título do gráfico
    function descricaoSelecao() {
        var p = [];
        if (currentUnidade) p.push('Unidade <b>' + escHtml(currentUnidade) + '</b>');
        p.push(currentArea ? 'Área <b>' + escHtml(currentArea) + '</b>' : (currentUnidade ? 'todas as áreas' : 'Todas as unidades e áreas'));
        if (currentCC) p.push('CC <b>' + escHtml(currentCC) + '</b>');
        else if (currentArea) p.push('todos os CC');
        return p.join(' · ');
    }

    function dadosGraficoKA() {
        var inicio = dataReferencia.clone().startOf('isoWeek');
        var n = mostrarFimDeSemana ? 7 : 5;
        var dias = [];
        for (var i = 0; i < n; i++) dias.push(inicio.clone().add(i, 'days'));
        var iniStr = dias[0].format('YYYY-MM-DD'), fimStr = dias[n - 1].format('YYYY-MM-DD');
        var temProd = true;   // OHF: QtdTotalDia · OPA/OPT: Qtd Produzida

        var registos = allEvents.filter(function (e) {
            if (!registoNaSelecao(e)) return false;
            var d = e.diaTurno || e.start;
            return d >= iniStr && d <= fimStr;
        });

        // Planeado: agrupa por KA e pelo dia planeado
        var zeros = function (v) { return dias.map(function () { return v; }); };
        var grupos = {};
        registos.forEach(function (e) {
            var idx = moment(e.diaTurno || e.start, 'YYYY-MM-DD').diff(dias[0], 'days');
            if (idx < 0 || idx >= n) return;
            var k = String(e.title || '').trim();
            var g = grupos[k] = grupos[k] || dias.map(function () { return []; });
            g[idx].push(e);
        });
        // O produzido vai para o dia em que foi mesmo produzido (Hydra), não para o planeado.
        // Entram também os KAs planeados noutra semana mas produzidos nesta.
        var regsArea = allEvents.filter(registoNaSelecao);
        // Registos por KA e por C.C. (a produção do Hydra é por C.C. + KA); a linha do KA
        // soma os C.C. da seleção
        var porKA = {};
        regsArea.forEach(function (e) {
            var k = String(e.title || '').trim();
            var kc = String(e.cc) + '|' + k;
            porKA[k] = porKA[k] || {};
            (porKA[k][kc] = porKA[k][kc] || []).push(e);
            var dr = diaRealOHF(e);
            if (!grupos[k] && dr >= iniStr && dr <= fimStr && qtdProduzidaEfetiva(e)) grupos[k] = dias.map(function () { return []; });
        });
        var lista = Object.keys(grupos).sort().map(function (k) {
            var o = { ka: k, plan: zeros(0), prod: zeros(0), prov: zeros(false), conflito: zeros(false) };
            grupos[k].forEach(function (regs, i) {
                regs.forEach(function (e) { var p = parseFloat(e.qtdPlan); if (!isNaN(p)) o.plan[i] += p; });
            });
            dias.forEach(function (d, i) {
                var porCC = porKA[k] || {};
                Object.keys(porCC).forEach(function (kc) {
                    var a = produzidoDiaKA(porCC[kc], d.format('YYYY-MM-DD'));
                    o.prod[i] += a.prod;
                    o.prov[i] = o.prov[i] || a.prov;
                    o.conflito[i] = o.conflito[i] || a.conflito;
                });
            });
            return o;
        });

        // Dia de hoje dentro da semana: o produzido só se mostra até hoje
        var hojeStr = moment().format('YYYY-MM-DD');
        var hoje = hojeStr < iniStr ? -1 : (hojeStr > fimStr ? n - 1 : moment(hojeStr, 'YYYY-MM-DD').diff(dias[0], 'days'));
        var marcaHoje = (hojeStr >= iniStr && hojeStr <= fimStr) ? hoje : -1;

        var total = { ka: 'Todos', plan: zeros(0), prod: zeros(0), prov: zeros(false), conflito: zeros(false) };
        lista.forEach(function (o) {
            o.plan.forEach(function (v, i) {
                total.plan[i] += v; total.prod[i] += o.prod[i];
                total.prov[i] = total.prov[i] || o.prov[i];
                total.conflito[i] = total.conflito[i] || o.conflito[i];
            });
        });
        [total].concat(lista).forEach(function (o) {
            var a = 0, b = 0, c = false;
            o.pa = o.plan.map(function (v) { return a += v; });
            o.ra = o.prod.map(function (v) { return b += v; });
            o.provAc = o.prov.map(function (v) { return c = c || v; });   // acumulado inclui algum valor provisório
        });
        return { dias: dias, lista: lista, total: total, hoje: hoje, marcaHoje: marcaHoje, temProd: temProd };
    }

    // Redesenha depois de o calendário terminar de desenhar (para medir as colunas certas)
    var temporizadorGrafico = null;
    function agendarGraficoKA() {
        clearTimeout(temporizadorGrafico);
        temporizadorGrafico = setTimeout(renderGraficoKA, 0);
    }

    // Posição das colunas dos dias no calendário visível, relativa ao elemento $ref
    function colunasCalendario($ref, n) {
        var $ths = modoTurnos()
            ? $('#shiftCalendar .turnos-grid thead th.col-dia')
            : (calendarioAtual() ? calendarioAtual().find('.fc-head .fc-day-header:visible') : $());
        var base = $ref[0].getBoundingClientRect().left, cols = [];
        $ths.slice(0, n).each(function () {
            var r = this.getBoundingClientRect();
            cols.push({ l: r.left - base, w: r.width });
        });
        if (cols.length !== n || !cols[0].w) {                     // sem calendário visível: divisão igual
            // como a vista por turnos: coluna do KA à esquerda e espaço à direita para a
            // legenda e o resumo da semana
            var W = $ref.width(), l0 = 115, w = (W - l0 - 250) / n;
            cols = [];
            for (var i = 0; i < n; i++) cols.push({ l: l0 + i * w, w: w });
        }
        return cols;
    }

    // Legenda do Status dinâmica: só os estados presentes na seleção (Unidade / Área / CC),
    // na semana mostrada
    function atualizarLegendaStatus() {
        var ini = dataReferencia.clone().startOf('isoWeek').format('YYYY-MM-DD');
        var fim = dataReferencia.clone().startOf('isoWeek').add(6, 'days').format('YYYY-MM-DD');
        var presentes = {};
        allEvents.forEach(function (e) {
            if (!registoNaSelecao(e)) return;
            var d = e.diaTurno || e.start;
            if (d < ini || d > fim) return;
            var est = e.extrato ? e.extrato.estado : (textoValidacao(e.status) || 'Planeado');
            var k = String(est).toLowerCase().replace(/\s+/g, '');
            if (k === 'interrompida') k = 'interrompido';
            presentes[k] = true;
        });
        var areasOk = currentArea ? [String(currentArea)] : (currentUnidade ? areasDaUnidade() : null);
        porRecuperar.forEach(function (pr) {
            if (pr.dia < ini || pr.dia > fim) return;
            if (areasOk && areasOk.indexOf(String(pr.area)) === -1) return;
            if (currentCC && String(pr.cc) !== String(currentCC)) return;
            presentes[pr.emCurso ? 'arecuperar' : 'porrecuperar'] = true;
        });
        var algum = false;
        $('#legendaStatus [data-estado]').each(function () {
            var on = !!presentes[$(this).attr('data-estado')];
            $(this).toggle(on);
            if (on) algum = true;
        });
        $('#legendaStatus .legend-vazio').toggle(!algum);
    }

    function renderGraficoKA() {
        try { atualizarLegendaStatus(); } catch (errLeg) { console.warn('Legenda do Status:', errLeg); }
        var $box = $('#graficoKA');
        var D = dadosGraficoKA();
        if (kaGrafico !== 'Todos' && !D.lista.some(function (o) { return o.ka === kaGrafico; })) kaGrafico = 'Todos';
        var sel = kaGrafico === 'Todos' ? D.total : D.lista.filter(function (o) { return o.ka === kaGrafico; })[0];
        var n = D.dias.length;
        var semana = 'Semana ' + D.dias[0].isoWeek() + ' · ' + D.dias[0].clone().locale('pt').format('D MMM') + ' – ' + D.dias[n - 1].clone().locale('pt').format('D MMM');

        var h = '<div class="gk"><div class="gk-cab"><div>';
        h += '<div class="gk-titulo">Planeado vs Produzido acumulado</div>';
        h += '<div class="gk-sub">' + descricaoSelecao() + ' · ' + escHtml(semana) + '</div>';

        if (!D.lista.length) {
            $box.html(h + '</div></div><div class="gk-vazio">Sem registos de produção para esta seleção nesta semana.</div></div>');
            return;
        }
        if (D.lista.length <= MAX_CHIPS_KA) {
            h += '<div class="gk-chips">';
            ['Todos'].concat(D.lista.map(function (o) { return o.ka; })).forEach(function (k) {
                h += '<span class="gk-chip' + (k === kaGrafico ? ' on' : '') + '" data-ka="' + escHtml(k) + '">' + escHtml(k) + '</span>';
            });
            h += '</div>';
        } else {
            h += controlosKA(D);
        }
        h += '</div></div>';
        var leg = '<div class="gk-legenda"><div class="gk-leg-sec">Gráfico</div><span><i class="gk-sw-dash"></i>Planeado acumulado</span>' +
             (D.temProd ? '<span><i class="gk-sw-line"></i>Produzido acumulado</span><span><i class="gk-sw-bar"></i>Produzido no dia</span>' : '') +
             (D.marcaHoje >= 0 ? '<span><i class="gk-sw-hoje"></i>Hoje</span>' : '') + '</div>';
        h += '<div class="gk-corpo"><div class="gk-graf"></div>' + leg + '<div class="gk-tab"></div></div></div>';
        $box.html(h);

        var $graf = $box.find('.gk-graf');
        var cols = colunasCalendario($graf, n);
        var xFim = cols[n - 1].l + cols[n - 1].w;
        $box.find('.gk-legenda').css({ left: xFim + 20, width: Math.max(120, $graf.width() - xFim - 24) });
        desenharGraficoKA($graf, D, sel, cols);
        ultimoGK = { D: D, sel: sel, cols: cols, W: $graf.width() };
        if (ddAberto && $box.find('.gk-dd').length) {
            var $dd = $box.find('.gk-dd').addClass('aberto');
            $dd.find('.gk-dd-pesq').val(ddTexto);
            filtrarListaKA($dd);
            $dd.find('.gk-dd-pesq').focus();
        }
        $box.find('.gk-tab').html(tabelaGraficoKA(D, sel, cols, $graf.width()));
    }

    // Produzido até agora, planeado da semana e desvio de uma linha (KA ou total)
    function resumoSemanaKA(o, D) {
        var n = D.dias.length, prod = D.hoje >= 0 ? o.ra[D.hoje] : 0, plan = o.pa[n - 1];
        return { prod: prod, plan: plan, desvio: prod - plan };
    }

    function ordenarKAs(lista, D) {
        return lista.slice().sort(function (a, b) {
            var ra = resumoSemanaKA(a, D), rb = resumoSemanaKA(b, D);
            if (ordemKA === 'atraso' && ra.desvio !== rb.desvio) return ra.desvio - rb.desvio;
            if (ordemKA === 'plan' && ra.plan !== rb.plan) return rb.plan - ra.plan;
            return a.ka < b.ka ? -1 : (a.ka > b.ka ? 1 : 0);
        });
    }

    function badgePct(o, D) {
        var r = resumoSemanaKA(o, D), e = gkEstado(r.prod, r.plan);
        return e ? '<span class="gk-pct" style="background:' + GK_CORES[e.cls] + '">' + (e.pct !== null ? e.pct + '%' : '—') + '</span>' : '';
    }

    // Seletor do KA do gráfico (lista com pesquisa), ordem e pesquisa da tabela
    function controlosKA(D) {
        var h = '<div class="gk-ctrl">';
        h += '<div><span class="gk-ctrl-lbl">Gráfico:</span><div class="gk-dd">';
        h += '<button type="button" class="gk-dd-btn' + (kaGrafico !== 'Todos' ? ' on' : '') + '">' +
             (kaGrafico === 'Todos' ? 'Todos os KA (' + D.lista.length + ')' : 'KA ' + escHtml(kaGrafico)) + '<i class="fa fa-caret-down"></i></button>';
        h += '<div class="gk-dd-menu"><input type="text" class="gk-dd-pesq" placeholder="Pesquisar KA…" autocomplete="off"><div class="gk-dd-lista">';
        h += '<div class="gk-dd-item' + (kaGrafico === 'Todos' ? ' on' : '') + '" data-ka="Todos" data-pesq="todos">Todos os KA <small>' + D.lista.length + ' KA</small></div>';
        ordenarKAs(D.lista, D).forEach(function (o) {
            h += '<div class="gk-dd-item' + (o.ka === kaGrafico ? ' on' : '') + '" data-ka="' + escHtml(o.ka) + '" data-pesq="' + escHtml(o.ka.toLowerCase()) + '">' +
                 '<span>' + escHtml(o.ka) + '</span>' + badgePct(o, D) + '</div>';
        });
        h += '<div class="gk-dd-vazio" style="display:none">Nenhum KA encontrado.</div></div></div></div></div>';
        h += '<div><span class="gk-ctrl-lbl">Ordenar:</span><div class="btn-group gk-ordem">';
        [['atraso', 'Maior atraso'], ['plan', 'Maior planeado'], ['ka', 'KA']].forEach(function (b) {
            h += '<button type="button" class="btn btn-sm ' + (ordemKA === b[0] ? 'btn-secondary' : 'btn-outline-secondary') + '" data-ordem="' + b[0] + '">' + b[1] + '</button>';
        });
        h += '</div></div>';
        h += '<div><input type="text" class="gk-filtro" placeholder="Pesquisar KA na tabela…" value="' + escHtml(filtroKA) + '" autocomplete="off"></div>';
        return h + '</div>';
    }

    // Linhas de KA da tabela: ordenadas, filtradas pela pesquisa e limitadas quando são muitas
    function linhasTabelaKA(D) {
        var lista = D.lista;
        if (lista.length <= MAX_CHIPS_KA) return { linhas: lista, total: lista.length, escondidas: 0, filtradas: lista.length };
        lista = ordenarKAs(lista, D);
        var f = String(filtroKA || '').trim().toLowerCase();
        if (f) lista = lista.filter(function (o) { return o.ka.toLowerCase().indexOf(f) !== -1; });
        var vis = (todosKA || f) ? lista : lista.slice(0, LIMITE_LINHAS_KA);
        if (kaGrafico !== 'Todos' && vis.every(function (o) { return o.ka !== kaGrafico; })) {
            var s = D.lista.filter(function (o) { return o.ka === kaGrafico; })[0];
            if (s) vis = vis.concat([s]);
        }
        return { linhas: vis, total: D.lista.length, filtradas: lista.length, escondidas: Math.max(0, lista.length - vis.length) };
    }

    function desenharGraficoKA($alvo, D, o, cols) {
        var W = Math.floor(cols[cols.length - 1].l + cols[cols.length - 1].w + 2), H = 280;
        var m = { t: 24, b: 30 };
        var n = D.dias.length;
        var ateHoje = D.temProd ? D.hoje : -1;
        var max = Math.max.apply(null, o.pa.concat(o.ra.slice(0, ateHoje + 1)).concat([1])) * 1.15;
        var X = function (i) { return cols[i].l + cols[i].w / 2; };
        var Y = function (v) { return m.t + (H - m.t - m.b) * (1 - v / max); };
        var xIni = cols[0].l, xFim = cols[n - 1].l + cols[n - 1].w;
        var eixoFora = xIni >= 44;                                  // há espaço à esquerda (vista por turnos)
        var p10 = Math.pow(10, Math.floor(Math.log(max) / Math.LN10));
        var passo = max / p10 > 5 ? p10 : (max / p10 > 2 ? p10 / 2 : p10 / 5);

        var s = '<svg width="' + W + '" height="' + H + '" font-family="Arial" font-size="12">';
        // Linhas de grelha + eixo Y
        for (var v = 0; v <= max; v += passo) {
            s += '<line x1="' + xIni + '" x2="' + xFim + '" y1="' + Y(v) + '" y2="' + Y(v) + '" stroke="' + GK.grid + '"/>';
            s += eixoFora
                ? '<text x="' + (xIni - 8) + '" y="' + (Y(v) + 4) + '" text-anchor="end" fill="' + GK.muted + '">' + gkNum(v) + '</text>'
                : '<text x="' + (xIni + 4) + '" y="' + (Y(v) - 4) + '" fill="' + GK.muted + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + gkNum(v) + '</text>';
        }
        // Separadores das colunas (como no calendário)
        cols.forEach(function (c, i) { if (i) s += '<line x1="' + c.l + '" x2="' + c.l + '" y1="' + m.t + '" y2="' + (H - m.b) + '" stroke="#efeee9"/>'; });
        // Dias (eixo X)
        D.dias.forEach(function (d, i) {
            var hj = i === D.marcaHoje;
            s += '<text x="' + X(i) + '" y="' + (H - 9) + '" text-anchor="middle" fill="' + (hj ? '#007bff' : GK.txt) + '" font-weight="' + (hj ? 700 : 400) + '">' +
                 escHtml(d.clone().locale('pt').format('ddd DD/MM')) + '</text>';
        });
        // Barras: produzido no dia
        if (D.temProd) {
            o.prod.forEach(function (q, i) {
                if (i > ateHoje || !q) return;
                var bw = Math.min(36, cols[i].w * 0.3);
                s += '<rect x="' + (X(i) - bw / 2) + '" y="' + Y(q) + '" width="' + bw + '" height="' + (Y(0) - Y(q)) + '" rx="3" fill="' + GK.prod + '" opacity=".28"/>';
            });
        }
        // Planeado acumulado
        s += '<polyline fill="none" stroke="' + GK.plan + '" stroke-width="2" stroke-dasharray="5 4" points="' + o.pa.map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ') + '"/>';
        s += '<text x="' + (xFim - 6) + '" y="' + (Y(o.pa[n - 1]) - 8) + '" text-anchor="end" fill="' + GK.txt + '" font-weight="700" stroke="#fff" stroke-width="3" paint-order="stroke">Planeado ' + gkNum(o.pa[n - 1]) + '</text>';
        // Produzido acumulado (até hoje)
        if (ateHoje >= 0) {
            var pts = o.ra.slice(0, ateHoje + 1).map(function (v, i) { return X(i) + ',' + Y(v); }).join(' ');
            s += '<polygon fill="' + GK.prod + '" fill-opacity=".10" points="' + X(0) + ',' + Y(0) + ' ' + pts + ' ' + X(ateHoje) + ',' + Y(0) + '"/>';
            s += '<polyline fill="none" stroke="' + GK.prod + '" stroke-width="2.5" points="' + pts + '"/>';
            o.ra.slice(0, ateHoje + 1).forEach(function (v, i) {
                s += '<circle cx="' + X(i) + '" cy="' + Y(v) + '" r="' + (i === ateHoje ? 4.5 : 3) + '" fill="' + GK.prod + '" stroke="#fff" stroke-width="2"/>';
            });
            var ultimo = ateHoje === n - 1;
            s += '<text x="' + (ultimo ? X(ateHoje) - 8 : X(ateHoje) + 8) + '" y="' + (Y(o.ra[ateHoje]) + 18) + '" text-anchor="' + (ultimo ? 'end' : 'start') +
                 '" fill="#0b5cad" font-weight="700" stroke="#fff" stroke-width="3" paint-order="stroke">Produzido ' + gkNum(o.ra[ateHoje]) + '</text>';
        }
        // Hoje: contorno azul da coluna, como no calendário
        if (D.marcaHoje >= 0) {
            var c = cols[D.marcaHoje];
            s += '<rect x="' + (c.l + 1) + '" y="' + (m.t - 6) + '" width="' + (c.w - 2) + '" height="' + (H - m.t - m.b + 6) + '" fill="none" stroke="#007bff" stroke-width="2"/>';
        }
        // Zonas de hover por dia
        cols.forEach(function (c, i) {
            s += '<rect class="gk-zona" data-i="' + i + '" x="' + c.l + '" y="' + m.t + '" width="' + c.w + '" height="' + (H - m.t - m.b) + '" fill="transparent"/>';
        });
        s += '</svg><div class="gk-dica"></div>';
        $alvo.html(s);

        var $dica = $alvo.find('.gk-dica');
        $alvo.find('.gk-zona').on('mouseenter click', function () {
            var i = +$(this).attr('data-i');
            var t = '<b>' + escHtml(D.dias[i].clone().locale('pt').format('ddd DD/MM')) + ' · ' + escHtml(o.ka) + '</b><br>' +
                    'Planeado acumulado: <b>' + gkNum(o.pa[i]) + '</b> pçs';
            if (D.temProd && i <= D.hoje) {
                var desvio = o.ra[i] - o.pa[i];
                t += '<br>Produzido acumulado: <b>' + gkNum(o.ra[i]) + '</b> pçs' +
                     '<br>No dia: ' + (o.prov[i] ? '≈ ' : '') + gkNum(o.prod[i]) + ' de ' + gkNum(o.plan[i]) + ' planeadas' +
                     (o.prov[i] ? '<br><span style="color:#b26b00">≈ Sem Hydra nem Qtd Total Dia: soma da Qtd Produzida dos turnos</span>' : '') +
                     (o.conflito[i] ? '<br><span style="color:#b26b00">⚠ Qtd Total Dia diferente entre turnos (usado o maior)</span>' : '') +
                     '<br><b style="color:' + (desvio < 0 ? '#e02424' : '#1fa84a') + '">Desvio: ' + gkDesvioTxt(desvio) + ' pçs</b>';
            } else {
                t += '<br>No dia: ' + gkNum(o.plan[i]) + ' planeadas';
            }
            $dica.html(t).show();
            var x = X(i) + 14, w = $dica.outerWidth();
            if (x + w > W) x = X(i) - 14 - w;
            $dica.css({ left: x, top: m.t + 8 });
        }).on('mouseleave', function () { $dica.hide(); });
    }

    function gkDesvioTxt(d) { return (d > 0 ? '+' : (d < 0 ? '−' : '')) + gkNum(Math.abs(d)); }

    // Tabela: uma linha por KA. Colunas dos dias alinhadas com o calendário; o resumo (Semana,
    // Desvio, %) fica à direita, por baixo da coluna das Legendas. Cada dia mostra o desvio
    // acumulado e a cor de fundo segue a % produzido / planeado acumulado até esse dia.
    function tabelaGraficoKA(D, sel, cols, W) {
        var n = D.dias.length;
        var poucos = D.lista.length <= MAX_CHIPS_KA;
        var LT = linhasTabelaKA(D);
        var linhas = (poucos && sel.ka !== 'Todos') ? [sel] : (D.lista.length > 1 ? LT.linhas.concat([D.total]) : LT.linhas);
        var esq = Math.max(0, Math.round(cols[0].l));
        var kaEsq = esq >= 100;                                   // vista por turnos: KA na coluna "Turno"
        var xFim = cols[n - 1].l + cols[n - 1].w, gap = 12;
        var dirW = Math.max(160, W - xFim - gap);

        // Colunas do resumo (à direita)
        var res = [];
        if (!kaEsq) res.push({ id: 'ka', t: 'KA', p: D.temProd ? 0.36 : 0.55 });
        if (D.temProd) res.push({ id: 'sem', t: 'Semana', p: 0.34, dica: 'Produzido até agora / planeado da semana inteira' }, { id: 'dv', t: 'Desvio', p: 0.2, dica: 'Produzido até agora − planeado da semana inteira' }, { id: 'pct', t: '%', p: 0.18, dica: 'Produzido até agora / planeado da semana inteira' });
        else res.push({ id: 'sem', t: 'Semana (plan.)', p: 0.45 });
        var soma = res.reduce(function (a, c) { return a + c.p; }, 0);
        res.forEach(function (c) { c.w = Math.floor(dirW * c.p / soma); });

        var h = '<table class="gk-tabela" style="width:' + Math.round(xFim + gap + res.reduce(function (a, c) { return a + c.w; }, 0)) + 'px"><colgroup>';
        h += '<col style="width:' + esq + 'px">';
        cols.forEach(function (c) { h += '<col style="width:' + c.w + 'px">'; });
        h += '<col style="width:' + gap + 'px">';
        res.forEach(function (c) { h += '<col style="width:' + c.w + 'px">'; });
        h += '</colgroup><tr><th style="text-align:left">' + (kaEsq ? 'KA' : '') + '</th>';
        D.dias.forEach(function (d, i) {
            h += '<th class="' + (i === D.marcaHoje ? 'gk-hoje' : '') + '">' + escHtml(d.clone().locale('pt').format('ddd DD/MM')) + '</th>';
        });
        h += '<th class="gk-gap"></th>';
        res.forEach(function (c, k) { h += '<th class="gk-res' + (k === 0 ? ' gk-res-1' : '') + '"' + (c.dica ? ' title="' + escHtml(c.dica) + '"' : '') + '>' + c.t + '</th>'; });
        h += '</tr>';

        linhas.forEach(function (o) {
            var tot = o.ka === 'Todos', nome = tot ? (currentCC ? 'Total do CC' : 'Total') : escHtml(o.ka);
            var clsTr = tot ? 'gk-total' : (poucos ? '' : 'gk-linha' + (o.ka === kaGrafico ? ' gk-sel' : ''));
            h += '<tr' + (clsTr ? ' class="' + clsTr + '"' : '') + (tot || poucos ? '' : ' data-ka="' + escHtml(o.ka) + '" title="Clique para ver este KA no gráfico"') +
                 '><td class="gk-kacel">' + (kaEsq ? nome : '') + '</td>';
            D.dias.forEach(function (d, i) {
                var hj = i === D.marcaHoje ? ' gk-hoje' : '';
                if (!D.temProd) { h += '<td class="' + hj + '">' + gkNum(o.pa[i]) + '</td>'; return; }
                var prov = o.provAc[i] ? '<span class="gk-prov">≈</span>' : '';
                var conf = o.conflito[i] ? '<span class="gk-conf" title="Qtd Total Dia diferente entre turnos (usado o maior)">⚠</span>' : '';
                if (i > D.hoje) {
                    // Dias seguintes: acumulado previsto (sem cor) = o que falta para cumprir o plano até esse dia
                    h += '<td class="gk-fut' + hj + '" title="Dia por produzir · falta ' + gkNum(Math.max(0, o.pa[i] - o.ra[i])) + ' pçs para cumprir o acumulado">' +
                         '<span class="gk-big">' + gkDesvioTxt(o.ra[i] - o.pa[i]) + '</span>' +
                         '<span class="gk-small">' + prov + gkNum(o.ra[i]) + ' / ' + gkNum(o.pa[i]) + '</span></td>';
                    return;
                }
                var e = gkEstado(o.ra[i], o.pa[i]);
                h += '<td class="' + (e ? 'gk-c-' + e.cls : '') + hj + '" title="' + (e ? e.txt + (e.pct !== null ? ' · ' + e.pct + '%' : '') : '') + (o.provAc[i] ? ' · inclui valores provisórios' : '') + '">' +
                     '<span class="gk-big">' + gkDesvioTxt(o.ra[i] - o.pa[i]) + conf + '</span>' +
                     '<span class="gk-small">' + prov + gkNum(o.ra[i]) + ' / ' + gkNum(o.pa[i]) + '</span></td>';
            });
            h += '<td class="gk-gap"></td>';
            var planTot = o.pa[n - 1];
            // Resumo da semana: o produzido até agora face ao planeado da SEMANA INTEIRA
            // (o desvio até hoje já se vê na coluna do dia de hoje)
            var prodAte = D.hoje >= 0 ? o.ra[D.hoje] : 0, devia = planTot;
            res.forEach(function (c, k) {
                var cl = 'gk-res' + (k === 0 ? ' gk-res-1' : '');
                if (c.id === 'ka') h += '<td class="' + cl + ' gk-kacel">' + nome + '</td>';
                else if (c.id === 'sem') h += '<td class="' + cl + '">' + (D.temProd ? '<b>' + gkNum(prodAte) + '</b> <span class="p">/ ' + gkNum(planTot) + '</span>' : '<b>' + gkNum(planTot) + '</b>') + '</td>';
                else if (c.id === 'dv') h += '<td class="' + cl + '"><b>' + gkDesvioTxt(prodAte - devia) + '</b></td>';
                else if (c.id === 'pct') {
                    var e = gkEstado(prodAte, devia);
                    h += '<td class="' + cl + '">' + (e ? '<span class="gk-pct" style="background:' + GK_CORES[e.cls] + '" title="' + e.txt + '">' + (e.pct !== null ? e.pct + '%' : '—') + '</span>' : '—') + '</td>';
                }
            });
            h += '</tr>';
        });
        h += '</table>';
        if (!poucos) {
            var f = String(filtroKA || '').trim();
            h += '<div class="gk-mais">';
            if (f) h += '<span>' + LT.filtradas + ' de ' + LT.total + ' KA com «' + escHtml(f) + '»</span><button type="button" class="btn btn-outline-secondary btn-sm" data-gk="limpar">Limpar pesquisa</button>';
            else if (LT.escondidas > 0) h += '<span>A mostrar ' + (LT.total - LT.escondidas) + ' de ' + LT.total + ' KA</span><button type="button" class="btn btn-outline-secondary btn-sm" data-gk="todos">Mostrar todos (' + LT.total + ')</button>';
            else if (todosKA) h += '<span>' + LT.total + ' KA</span><button type="button" class="btn btn-outline-secondary btn-sm" data-gk="menos">Mostrar só os primeiros ' + LIMITE_LINHAS_KA + '</button>';
            h += '<span>· Clique numa linha para ver esse KA no gráfico. O total inclui todos os KA.</span></div>';
        }

        // Nota e cores por baixo da tabela
        h += '<div class="gk-rodape"><span>' + (D.temProd
            ? 'Em cada dia: <b>desvio acumulado</b> (produzido − planeado) e, por baixo, produzido / planeado acumulado (pçs). Produzido = <b>' + (modoTurnos() ? 'Hydra / Qtd Total Dia' : 'Hydra / Qtd Produzida') + '</b>, no dia em que foi mesmo produzido' + '; dias seguintes a cinzento.' +
              (linhas.some(function (o) { return o.provAc[D.hoje < 0 ? 0 : D.hoje]; }) ? ' <span class="gk-prov">≈</span> Sem Hydra nem Qtd Total Dia: usada a soma da Qtd Produzida dos turnos.' : '')
            : 'Em cada dia: planeado acumulado (pçs).') + '</span>';
        if (D.temProd) {
            h += '<span class="gk-cores">% produzido / planeado: ' +
                 '<span><i class="gk-sw-cor gk-c-bad"></i>&lt; 80%</span>' +
                 '<span><i class="gk-sw-cor gk-c-warn"></i>80% a 90%</span>' +
                 '<span><i class="gk-sw-cor gk-c-ok"></i>90% a 110%</span>' +
                 '<span><i class="gk-sw-cor gk-c-over"></i>≥ 110%</span></span>';
        }
        return h + '</div>';
    }

    $('#graficoKA').on('click', '.gk-chip', function () {
        kaGrafico = $(this).attr('data-ka');
        renderGraficoKA();
    });

    // Lista de escolha do KA do gráfico
    function filtrarListaKA($dd) {
        var f = $.trim(ddTexto).toLowerCase();
        var $itens = $dd.find('.gk-dd-item'), vis = 0;
        $itens.each(function () {
            var ok = !f || String($(this).attr('data-pesq')).indexOf(f) !== -1;
            $(this).toggle(ok);
            if (ok) vis++;
        });
        $dd.find('.gk-dd-vazio').toggle(!vis);
    }
    function fecharListaKA() {
        ddAberto = false;
        $('#graficoKA .gk-dd').removeClass('aberto');
    }
    $('#graficoKA').on('click', '.gk-dd-btn', function (e) {
        e.stopPropagation();
        if (ddAberto) { fecharListaKA(); return; }
        ddAberto = true; ddTexto = '';
        var $dd = $(this).closest('.gk-dd').addClass('aberto');
        $dd.find('.gk-dd-pesq').val('');
        filtrarListaKA($dd);
        $dd.find('.gk-dd-pesq').focus();
    });
    $('#graficoKA').on('input keyup', '.gk-dd-pesq', function (e) {
        var $dd = $(this).closest('.gk-dd');
        ddTexto = $(this).val();
        filtrarListaKA($dd);
        if (e.type === 'keyup' && e.which === 13) $dd.find('.gk-dd-item').filter(function () { return this.style.display !== 'none'; }).first().trigger('click');   // Enter: o primeiro
        if (e.type === 'keyup' && e.which === 27) fecharListaKA();                                  // Esc: fecha
    });
    $('#graficoKA').on('click', '.gk-dd-item', function () {
        kaGrafico = $(this).attr('data-ka');
        fecharListaKA();
        renderGraficoKA();
    });
    $(document).on('click', function (e) {
        if (ddAberto && !$(e.target).closest('.gk-dd').length) fecharListaKA();
    });

    // Clique numa linha da tabela: esse KA no gráfico (clicar outra vez volta a Todos)
    $('#graficoKA').on('click', 'tr.gk-linha', function () {
        var k = $(this).attr('data-ka');
        kaGrafico = kaGrafico === k ? 'Todos' : k;
        renderGraficoKA();
    });
    $('#graficoKA').on('click', '[data-ordem]', function () {
        ordemKA = $(this).attr('data-ordem');
        guardarPreferencias();
        renderGraficoKA();
    });
    $('#graficoKA').on('click', '[data-gk]', function () {
        var a = $(this).attr('data-gk');
        if (a === 'todos') todosKA = true;
        else if (a === 'menos') todosKA = false;
        else if (a === 'limpar') { filtroKA = ''; $('#graficoKA .gk-filtro').val(''); }
        redesenharTabelaKA();
    });
    // Pesquisa na tabela: redesenha só a tabela (a caixa de pesquisa mantém o cursor)
    $('#graficoKA').on('input', '.gk-filtro', function () {
        filtroKA = $(this).val();
        redesenharTabelaKA();
    });
    function redesenharTabelaKA() {
        if (!ultimoGK) { renderGraficoKA(); return; }
        $('#graficoKA .gk-tab').html(tabelaGraficoKA(ultimoGK.D, ultimoGK.sel, ultimoGK.cols, ultimoGK.W));
    }

    // ================= KA numa só linha =================
    // Reduz o tamanho da letra do KA (13 px → mínimo 9 px) até caber na largura do cartão,
    // para o formato NNNNN.NN.NNN.NN nunca partir em duas linhas (ex: vista de 7 dias).
    function ajustarKA($ctx) {
        ($ctx || $(document)).find('.pp-ka').each(function () {
            var el = this, tam = 13;
            el.style.fontSize = tam + 'px';
            el.style.letterSpacing = '';
            if (!el.clientWidth) return;                                   // escondido: ajusta quando aparecer
            if (el.scrollWidth > el.clientWidth) el.style.letterSpacing = '0';
            while (el.scrollWidth > el.clientWidth && tam > 9) {
                tam -= 0.5;
                el.style.fontSize = tam + 'px';
            }
        });
    }

    var temporizadorKA = null;
    $(window).on('resize', function () {
        clearTimeout(temporizadorKA);
        temporizadorKA = setTimeout(function () { ajustarKA($('#shiftCalendar, #calendarsContainer')); renderGraficoKA(); }, 150);
    });

    // ================= Calendário FullCalendar (OPA / OPT) =================
    // A barra nativa do FullCalendar está desligada (header: false); a navegação é feita
    // pela barra comum (#calToolbar), para ter o mesmo aspeto da vista de turnos.

    function GenerateCalendar(selector) {
        $(selector).fullCalendar({
            locale: 'pt',
            defaultView: 'basicWeek',
            defaultDate: dataParaCalendario(),
            header: false,
            weekNumbers: false,
            weekends: mostrarFimDeSemana,
            contentHeight: 650,
            views: {
                basicWeek: { columnFormat: 'ddd DD/MM', columnHeaderFormat: 'ddd DD/MM' },
                month: { weekNumbers: true }
            },
            viewRender: function (view) {
                if ($(selector).is(':visible')) {
                    guardarDataDaVista(view);
                    atualizarToolbarFC(view);
                }
            },
            events: function (start, end, timezone, callback) {
                callback(eventosFC());
            },
            eventOrder: "sortLevel,prioridade",
            eventAfterAllRender: function () { ajustarKA($(selector)); },
            eventRender: function(event, element) {
                // Substitui o conteúdo do evento do FullCalendar pelo cartão comum
                element.addClass(classeCartao(event)).html(cartaoInnerHtml(event));
            },
            eventClick: function (event) {
                var orig = allEvents.filter(function (x) { return x.tipoLista === event.tipoLista && String(x.id) === String(event.id); })[0];
                abrirModalDetalhes(orig || event);
            }
        });
    }

    // ================= Modal de detalhes (3 tipos) =================

    function abrirModalDetalhes(event) {
        $('#lblKA').text(event.title);
        $('#lblCC').text(event.ccs && event.ccs.length > 1 ? event.ccs.join(', ') : (event.cc ? event.cc : 'N/A'));

        var momentData = moment(event.dataOriginal);
        var stringDataFormatada = (momentData.format('HH:mm') !== '00:00') ? momentData.format('YYYY-MM-DD HH:mm') : momentData.format('YYYY-MM-DD');
        $('#lblData').text(stringDataFormatada);

        // Repor layout base (pode ter sido alterado por um registo OHF)
        $('#fichaOHF').hide().empty();
        $('#modalLinhaBase').show();
        $('#btnEditarItem').closest('div').show();
        $('#edTitulo').text('Registo do turno');
        $('#containerValidacoes').show();
        $('#lblVal1Label, #lblPopFerramenta, #lblVal2Label, #lblPopDispMP, #lblVal3Label, #lblPopAbastecida').show();
        $('#lblVal1Label').text('Ferramenta:');
        $('#lblVal3Label').text('Abastecimento:');
        $('#rowMetricasOHF').hide();
        $('#lblTurnoLabel').hide(); $('#lblTurno').hide();
        $('#ohfEdicao').hide().removeClass('c7-modo');
        $('#btnGuardarOHF').show();
        eventoEmEdicao = null;
        $('#btnEditarItem').text('Editar Registo').removeClass('btn-ohf-form');

        if (event.tipoLista === 'OHF') {
            var t = obterTurno(event.turno);
            $('#modalTitle').text('Plano de Produção - ' + (event.area || 'OHF'));
            $('#lblData').text(momentData.format('YYYY-MM-DD'));
            $('#lblStatusLabel').show(); $('#lblStatus').show().text(event.status || '-');
            $('#lblTurnoLabel').show();
            $('#lblTurno').show().text(t.horario ? t.nome + ' (' + t.horario + ')' : t.nome);

            // Validações conforme a área (OHF1: as 3 | restantes: só Ferramenta) + Planeamento
            var valsM = validacoesOHF(event.area);
            $('#containerValidacoes').prependTo('#colDireita').show();
            $('#lblValidacoesTitle').removeClass('mt-2');
            $('#lblVal1Label').text('Ferramenta:');
            var notaSeq = function (campo) {
                return (event.herdado && event.herdado[campo]) ? ' <small style="color:#666;font-weight:600;" title="Valor assumido da sequência do mesmo KA">(sequência)</small>' : '';
            };
            $('#lblPopFerramenta').html((getStatusIconHtml(event.dispFerramenta, true) || '-') + notaSeq('dispFerramenta'));
            $('#lblVal1Label, #lblPopFerramenta').toggle(valsM.indexOf('ferramenta') !== -1);
            $('#lblVal2Label').text('Matéria-Prima:');
            $('#lblPopDispMP').html((getStatusIconHtml(event.dispMP, true) || '-') + notaSeq('dispMP'));
            $('#lblVal2Label, #lblPopDispMP').toggle(valsM.indexOf('mp') !== -1);
            $('#lblVal3Label').text('Abastecimento:');
            $('#lblPopAbastecida').html((getStatusIconHtml(event.mpAbastecida, true) || '-') + notaSeq('mpAbastecida'));
            $('#lblVal3Label, #lblPopAbastecida').toggle(valsM.indexOf('abast') !== -1);
            $('#rightSectionTitle').text('PLANEAMENTO').addClass('mt-3');
            $('#rowMétricasProducao').hide();
            $('#rowMétricasEnsaio').hide();
            $('#rowMetricasOHF').show();
            $('#lblHorasPlanOHF').text(formatNumeric(event.horasPlan, 'h'));
            $('#lblQtdPlanOHF').text(formatNumeric(event.qtdPlan, 'pçs'));
            var ef = qtdProduzidaEfetiva(event);
            $('#lblTurnoTitle').text('Este turno' + (event.turno ? ' · ' + event.turno : ''));
            $('#lblQtdProdOHF').html(ef
                ? escHtml(formatNumeric(ef.v, 'pçs')) + (ef.hydra ? etiquetaHydraHtml('Provisório: vem do Hydra (' + textoHydraAte() + '). Fica gravado na Qtd Produzida quando o registo passa a Produzido.') : '')
                : '<span class="ohf-porpreencher">aguarda Hydra</span>');
            $('#lblFaltaOHF').html(ef ? faltaHtml(event.qtdPlan, ef.v) : '-');
            var xe = event.extrato;
            $('#extratoOHF').toggle(!!xe).html(xe ? extratoPopupHtml(event) : '');
            if (xe) {
                $('#lblQtdProdOHF').html((xe.terminou || xe.decorre)
                    ? escHtml(fmtQ(xe.produzido) + ' pçs') + ((xe.decorre || !xe.confirmado) ? etiquetaHydraHtml(xe.decorre ? 'Turno a decorrer (' + textoHydraAte() + ')' : 'Turno terminado, ainda não fechado (Closed) no Hydra') : '')
                    : '<span class="ohf-porpreencher">turno por começar</span>');
                $('#lblFaltaOHF').html(faltaHtml(xe.aFazer, (xe.terminou || xe.decorre) ? xe.produzido : 0));
            }

            // Sequência do mesmo KA em turnos seguidos (incluindo o 1.º): totais
            var emSequencia = event.cadeiaN > 1 && !xe;   // 2 ou mais turnos seguidos do mesmo KA (sem extrato)
            $('#lblSeqTitle, .seq-ohf').toggle(emSequencia);
            if (emSequencia) {
                $('#lblSeqTitle').text('Sequência · ' + event.cadeiaN + ' turnos · ' + event.cadeiaDias + (event.cadeiaDias === 1 ? ' dia' : ' dias'));
                $('#lblQtdTotalOHF').text(formatNumeric(event.cadeiaTotal, 'pçs'));
                $('#lblTotalProdOHF').html((event.cadeiaProv ? '<span class="gk-prov" title="Inclui quantidades provisórias do Hydra">≈</span>' : '') + escHtml(formatNumeric(event.cadeiaProduzida, 'pçs')));
                $('#lblTotalFaltaOHF').html(faltaHtml(event.cadeiaTotal, event.cadeiaProduzida));
            }

            $('#btnEditarItem').attr('href', urlEditar(event.listGuid || listGuidOHF, event.id)).text('Abrir formulário').addClass('btn-ohf-form');
            // Edição no próprio popup: o Status e as validações ficam editáveis aqui
            $('#containerValidacoes').hide();
            preencherEdicaoOHF(event);
            $('#ohfEdicao').toggleClass('c7-modo', !!event.extrato);
            if (event.extrato) atualizarGuardar();
            // Linhas com extrato: ficha simples no lugar dos «Dados base / Planeamento»
            if (event.extrato) {
                $('#modalTitle').text('Plano de Produção · ' + (event.area || ''));
                $('#fichaOHF').html(fichaOHFHtml(event)).show();
                $('#modalLinhaBase').hide();
                $('#edTitulo').text('Preparação');
            }
        }
        else if (event.tipoLista === 'Producao') {
            $('#lblPopFerramenta').html(getStatusIconHtml(event.dispFerramenta, true));
            $('#modalTitle').text('Detalhes Gerais da Operação - Produção');
            $('#lblStatusLabel').show(); $('#lblStatus').show().text(event.status);

            $('#containerValidacoes').appendTo('#colEsquerda');
            $('#lblValidacoesTitle').addClass('mt-2');

            $('#lblVal2Label').text('Matéria-Prima:');
            $('#lblPopDispMP').html(getStatusIconHtml(event.dispMP, true));
            $('#lblVal3Label').show(); $('#lblPopAbastecida').show().html(getStatusIconHtml(event.mpAbastecida, true));

            $('#rightSectionTitle').text('PLANEAMENTO').removeClass('mt-3');
            $('#rowMétricasProducao').show();
            $('#rowMétricasEnsaio').hide();

            $('#lblHorasPlan').text(formatNumeric(event.horasPlan, 'h'));
            $('#lblQtdPlan').text(formatNumeric(event.qtdPlan, 'pçs'));
            var efPop = qtdProduzidaEfetiva(event);
            $('#lblQtdProd').html(efPop
                ? escHtml(formatNumeric(efPop.v, 'pçs')) + (efPop.hydra ? etiquetaHydraHtml('Quantidade do Hydra (' + textoHydraAte() + ')') : '')
                : '<span class="ohf-porpreencher">por preencher</span>');
            $('#lblFaltaProd').html(efPop ? faltaHtml(event.qtdPlan, efPop.v) : '-');
            $('#lblQtdMin').text(formatNumeric(event.qtdMinima, 'pçs'));
            $('#lblMPNecessaria').text(formatNumeric(event.mpNecessaria, 'Kg'));
            $('#lblMPMinima').text(formatNumeric(event.mpMinima, 'Kg'));

            $('#btnEditarItem').attr('href', urlEditar(listGuidProd, event.id)).text('Abrir formulário').addClass('btn-ohf-form');
            // Mesmo formato das listas por turnos: ficha + preparação (carga e validações)
            $('#modalTitle').text('Plano de Produção · ' + (event.area || ''));
            $('#fichaOHF').html(fichaProducaoHtml(event)).show();
            $('#modalLinhaBase').hide();
            preencherEdicaoOHF(event);
            $('#ohfEdicao').addClass('c7-modo');
            atualizarGuardar();
            $('#edTitulo').text('Preparação');
        }
        else {
            $('#lblPopFerramenta').html(getStatusIconHtml(event.dispFerramenta, true));
            $('#modalTitle').text('Detalhes do Ensaio do Ferramenta');
            if (areasTurnos.has(event.area) && event.turno) {
                var tE = obterTurno(event.turno);
                $('#lblTurnoLabel').show();
                $('#lblTurno').show().text(tE.horario ? tE.nome + ' (' + tE.horario + ')' : tE.nome);
            }
            $('#lblStatusLabel').hide(); $('#lblStatus').hide();

            $('#containerValidacoes').prependTo('#colDireita');
            $('#lblValidacoesTitle').removeClass('mt-2');

            $('#lblVal2Label').text('Matéria-Prima + BIPS:');
            $('#lblPopDispMP').html(getStatusIconHtml(event.dispMP, true));
            $('#lblVal3Label').hide(); $('#lblPopAbastecida').hide();

            $('#rightSectionTitle').text('MÉTRICAS DO ENSAIO').addClass('mt-3');
            $('#rowMétricasProducao').hide();
            $('#rowMétricasEnsaio').show();

            $('#lblQtdEnsaio').text(formatNumeric(event.qtdEnsaio, 'pçs'));

            $('#btnEditarItem').attr('href', urlEditar(listGuidEnsaio, event.id));
        }

        $('#modalDetalhes').modal('show');
    }
});
</script>
