/*
 * Rastreamento do site CECF (padrão Virtù).
 * Só envia eventos para o dataLayer; o Google Tag Manager decide para onde vão (GA4, Ads, Meta).
 * Nenhum dado pessoal (nome, nome da criança, telefone) é enviado.
 *
 * Eventos:
 *  - click_whatsapp  { local, etapa }   qualquer link para wa.me
 *  - generate_lead   { tipo: "agendar_visita", serie, turno }   formulário de visita enviado (válido)
 *  - click_telefone  { local }
 *  - click_instagram { local }
 *  - click_agendar   { local }          botões "Agendar uma visita" que levam ao formulário
 */
(function () {
  window.dataLayer = window.dataLayer || [];

  function enviar(evento, dados) {
    window.dataLayer.push(Object.assign({ event: evento }, dados || {}));
  }

  // Onde o clique aconteceu: botão flutuante, menu, topo, rodapé ou a seção da página.
  function localDo(el) {
    if (el.closest('.whats-flutua')) return 'flutuante';
    if (el.closest('#menu')) return 'menu';
    if (el.closest('.hero')) return 'topo';
    if (el.closest('.visita')) return 'informacoes_rapidas';
    if (el.closest('.rodape')) return 'rodape';
    if (el.closest('.insta')) return 'instagram';
    var secao = el.closest('section[id]');
    return secao ? secao.id : 'outro';
  }

  // Etapa de ensino, quando o clique vem de um card de etapa.
  function etapaDo(el) {
    var card = el.closest('.etapa');
    var titulo = card && card.querySelector('h3');
    return titulo ? titulo.textContent.trim() : undefined;
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href]');
    if (!link) return;
    var href = link.getAttribute('href') || '';
    var local = localDo(link);

    if (href.indexOf('wa.me/') !== -1 || href.indexOf('whatsapp') !== -1) {
      enviar('click_whatsapp', { local: local, etapa: etapaDo(link) });
    } else if (href.indexOf('tel:') === 0) {
      enviar('click_telefone', { local: local });
    } else if (href.indexOf('instagram.com') !== -1) {
      enviar('click_instagram', { local: local });
    } else if (href === '#agendar') {
      enviar('click_agendar', { local: local });
    }
  }, true);

  // Formulário de visita: conta como lead só quando o nome foi preenchido (o envio abre o WhatsApp).
  var form = document.getElementById('form-visita');
  if (form) {
    form.addEventListener('submit', function () {
      if (!form.nome.value.trim()) return;
      enviar('generate_lead', {
        tipo: 'agendar_visita',
        serie: form.serie.value || 'nao_informada',
        turno: form.turno.value
      });
    }, true);
  }
})();
