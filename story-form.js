/* "Share Your Story" form only (ChabadOne form 7785848). Does nothing on any other page. */
(function () {
  'use strict';
  function setup() {
    var form = document.querySelector('form[id="7785848"]');
    if (!form || form.dataset.story) return;
    var list = form.querySelector('ul.form-section');
    var q = function (n) { return form.querySelector('#id_' + n); };
    if (!list || !q(4) || !q(10) || !q(2)) return;
    /* whatever sits above the email and story questions is the name field(s), so swapping the name field in the builder keeps the design */
    var nameIds = [];
    Array.prototype.some.call(list.children, function (li) {
      var m = /^id_(\d+)$/.exec(li.id);
      if (!m) return false;
      if (+m[1] === 3 || +m[1] === 4) return true;
      nameIds.push(+m[1]);
      return false;
    });
    form.dataset.story = '1';

    var el = function (tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text) n.textContent = text;
      return n;
    };

    /* "None of these" and the places are mutually exclusive, separately for story and photo */
    form.addEventListener('change', function (e) {
      var box = e.target;
      if (!box || box.type !== 'checkbox' || !box.checked) return;
      var group = box.closest('#id_9, #id_10');
      if (!group) return;
      var none = box.value === 'None of these';
      group.querySelectorAll('input[type=checkbox]').forEach(function (other) {
        if (other !== box && (none || other.value === 'None of these')) other.checked = false;
      });
    });

    /* help text sits above its input, as in the approved design */
    [3, 4, 6].forEach(function (n) {
      var help = q(n).querySelector('.form-sub-label');
      var cell = q(n).querySelector('.form-input');
      if (help && cell) { help.classList.add('story-help'); cell.insertBefore(help, cell.firstChild); }
    });
    var upload = q(7).querySelector('.form-input');
    upload.insertBefore(el('p', 'story-help', 'If you give us permission to share it, this helps donors connect with your story. Please upload a photo of yourself that you have permission to share.'), upload.firstChild);

    var hero = el('div', 'story-hero');
    hero.appendChild(el('p', 'story-eyebrow', 'Chabad of Skagit County'));
    var title = el('div', 'story-title', 'Share Your Story');
    title.setAttribute('role', 'heading');
    title.setAttribute('aria-level', '1');
    hero.appendChild(title);
    hero.appendChild(el('p', 'story-reqhint', '* Required fields'));
    form.insertBefore(hero, form.firstChild);

    /* phone: one card in form order. desktop: three cards */
    var groups = [['Contact', nameIds.concat([3, 7])], ['Your story', [4, 6]], ['', [5, 8, 9, 10]]];
    var order = nameIds.concat([3, 4, 5, 6, 7, 8, 9, 10]);
    var cards = groups.map(function (g) {
      var card = el('div', 'story-card');
      if (g[0]) card.appendChild(el('div', 'story-card-title', g[0]));
      return card;
    });
    var submit = q(2);
    var wide = window.matchMedia('(min-width:1000px)');
    /* cache the rows so they are found even while a card is detached */
    var rows = {};
    order.forEach(function (n) { rows[n] = q(n); });
    function place() {
      var focused = document.activeElement;
      if (wide.matches) {
        cards.forEach(function (card, i) {
          list.insertBefore(card, submit);
          groups[i][1].forEach(function (n) { card.appendChild(rows[n]); });
        });
      } else {
        order.forEach(function (n) { list.insertBefore(rows[n], submit); });
        cards.forEach(function (card) { card.remove(); });
      }
      list.classList.toggle('story-wide', wide.matches);
      if (focused && form.contains(focused) && document.activeElement !== focused) focused.focus({ preventScroll: true });
    }
    if (wide.addEventListener) wide.addEventListener('change', place); else wide.addListener(place);
    place();

    var F = 'html body.cco_body #formContainer form[id="7785848"]';
    var css = [
      'html body.cco_body:has(form[id="7785848"]){background:linear-gradient(140deg,#eee5cc 0,#f8f4e7 340px,#f9f5e8 90%,#f1e9d3 100%)!important}',
      'F{display:block;box-sizing:border-box;max-width:752px;margin:0 auto!important;padding:34px 14px 40px!important;color:#282419;font:16px/1.48 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important}',
      'F *{box-sizing:border-box}',
      'F .form-all{width:100%!important;max-width:100%!important;margin:0!important;padding:0!important}',
      'F .story-hero{text-align:center;margin:0 0 20px}',
      'F .story-eyebrow{color:#645122;font:750 11px/1.4 system-ui,sans-serif!important;text-transform:uppercase;letter-spacing:.18em;margin:0 0 14px}',
      'F .story-title{font:400 clamp(47px,13vw,62px)/1 Georgia,"Times New Roman",serif!important;letter-spacing:-.05em;color:#282419!important;max-width:315px;margin:0 auto}',
      'F .story-title:after{content:"";display:block;width:40px;height:1px;background:#a88952;margin:19px auto 0}',
      'F .story-reqhint{font:12px/1.4 system-ui,sans-serif!important;color:#5b4d2e;margin:16px 0 0;text-align:center}',
      'F ul.form-section{display:block;width:100%!important;max-width:100%!important;list-style:none;margin:0!important;padding:21px 16px 24px!important;background:#fff!important;border:1px solid #e4dccb!important;border-radius:16px;box-shadow:0 4px 15px #5442180b}',
      'F li.form-line{display:block;float:none!important;width:100%!important;margin:0 0 20px!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}',
      'F .form-line-error{background:#fdf0ee!important;border-radius:9px;padding:8px!important}',
      'F :is(.form-label-left,.form-label-top){display:block;float:none!important;width:100%!important;margin:0;padding:0!important;text-align:left}',
      'F .form-label-left>label:first-child{display:block;font:700 16px/1.34 system-ui,sans-serif!important;color:#282419!important;width:auto}',
      'F .form-required{color:#645122!important}',
      'F .label-message{display:block;font:normal 14px/1.5 system-ui,sans-serif!important;color:#514b3e!important;margin-top:6px}',
      'F .label-message:empty{display:none}',
      'F .story-help{display:block;font:normal 14px/1.5 system-ui,sans-serif!important;color:#514b3e!important;margin:6px 0 0!important;text-align:left}',
      'F :is(.form-input,.form-input-wide){display:block;float:none!important;width:100%!important;max-width:100%!important;margin:0;padding:0!important}',
      'F .form-sub-label-container{display:block;width:100%;margin:0}',
      'F :is(input.form-textbox,textarea.form-textarea){display:block;width:100%!important;max-width:100%!important;min-height:48px;margin:8px 0 0!important;padding:10px 12px!important;border-radius:9px!important;border:1px solid #d9ceba!important;background:#faf7ef!important;color:#282419!important;font:16px/1.4 system-ui,sans-serif!important;box-shadow:none!important;height:auto}',
      'F textarea.form-textarea{min-height:112px;resize:vertical}',
      /* ChabadOne Full Name field: first and last side by side, as on his donation form */
      'F .form-input:has(>.form-sub-label-container~.form-sub-label-container){display:flex!important;flex-wrap:wrap!important;gap:10px}',
      'F .form-input:has(>.form-sub-label-container~.form-sub-label-container)>:not(.form-sub-label-container){flex:0 0 100%}',
      'F .form-input>.form-sub-label-container~.form-sub-label-container,F .form-input>.form-sub-label-container:first-child:not(:only-child){flex:1 1 calc(50% - 5px)!important;max-width:calc(50% - 5px);min-width:0!important;width:auto!important;margin:0!important;padding:0!important}',
      'F .form-input>.form-sub-label-container>.form-sub-label{display:block;font:normal 13px/1.4 system-ui,sans-serif!important;color:#514b3e!important;margin:4px 0 0!important;text-align:left}',

      'F #id_6 textarea{min-height:86px}',
      'F .form-single-column{display:block;width:100%}',
      'F .form-single-column .clearfix{display:none}',
      'F :is(.form-checkbox-item,.form-radio-item){display:flex!important;float:none!important;clear:none!important;align-items:center;gap:9px;width:100%!important;min-height:46px;margin:6px 0 0!important;padding:0 11px!important;background:#faf7ef!important;border:1px solid #d9ceba!important;border-radius:9px}',
      'F :is(.form-checkbox-item,.form-radio-item)>input:is([type=checkbox],[type=radio]){position:static!important;width:17px!important;height:17px!important;flex:0 0 17px;margin:0!important;accent-color:#645122;appearance:auto!important;-webkit-appearance:auto!important;opacity:1!important}',
      'F :is(.form-checkbox-item,.form-radio-item)>label{flex:1;margin:0!important;padding:10px 0!important;font:14px/1.35 system-ui,sans-serif!important;color:#282419!important;cursor:pointer;text-align:left}',
      'F :is(.form-checkbox-item,.form-radio-item)>label:before,F :is(.form-checkbox-item,.form-radio-item)>label:after{content:none!important}',
      'F .form-radio-item>span{flex:1;min-width:0}',
      'F .form-radio-item>br{display:none}',
      'F input.form-radio-other-input{min-height:36px;margin:4px 0!important;font-size:14px!important;background:#fff!important}',
      'F input.form-radio-other-input:disabled{border-color:transparent!important;background:transparent!important}',
      'F magen-file-drop-zone{display:block;width:100%;margin-top:9px}',
      'F magen-file-drop-zone::part(dropzone-button){filter:hue-rotate(170deg) saturate(.75) brightness(.8)}',
      'F .sys-consent{border-top:1px solid #e7dfce;padding-top:19px;text-align:left}',
      'F .sys-consent h2{font:400 24px/1.1 Georgia,serif!important;color:#282419!important;margin:0 0 6px!important;text-align:left}',
      'F .sys-consent p{font:14px/1.5 system-ui,sans-serif!important;color:#514b3e!important;margin:0!important;text-align:left}',
      'F #id_2{margin:4px 0 0!important;text-align:center}',
      'F .form-buttons-wrapper{text-indent:0!important;text-align:center!important;margin:0;padding:0}',
      'F button.form-submit-button{width:auto!important;min-width:0!important;display:inline-block;background:#625023!important;color:#fff!important;border:0!important;border-radius:9px!important;min-height:50px;padding:0 24px!important;font:700 16px/1.2 system-ui,sans-serif!important;letter-spacing:0;text-indent:0}',
      'F button.form-submit-button:after{content:" \\2197";margin-left:24px}',
      '@media(min-width:1000px){',
      'F{max-width:1246px;padding:34px 38px 40px!important}',
      'F .story-hero{margin-bottom:24px}',
      'F .story-title{font-size:79px!important;max-width:none}',
      'F .story-title:after{margin-top:16px}',
      'F ul.form-section.story-wide{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.24fr) minmax(0,1.13fr);gap:15px;align-items:start;background:none!important;border:0!important;box-shadow:none;border-radius:0;padding:0!important}',
      'F .story-card{min-width:0;background:#fff;padding:23px 20px 10px;border:1px solid #e3d6ba;border-top:4px solid #b69a5f;border-radius:14px;box-shadow:0 7px 22px #5943180a}',
      'F .story-card-title{font:400 26px/1.18 Georgia,serif;color:#4b3a20;margin:0 0 17px;padding-bottom:11px;border-bottom:1px solid #e8dfca;text-align:left}',
      'F .story-card li.form-line{margin-bottom:16px!important}',
      'F .story-card .form-label-left>label:first-child{font-size:15px!important}',
      'F .story-card .story-help,F .story-card .label-message{font-size:13px!important}',
      'F .story-card :is(.form-checkbox-item,.form-radio-item){min-height:38px}',
      'F .story-card :is(.form-checkbox-item,.form-radio-item)>label{font-size:13px!important;padding:8px 0!important}',
      'F .story-card #id_4 textarea{min-height:188px}',
      'F .story-card .sys-consent{border-top:0;padding-top:0}',
      'F ul.story-wide>li{grid-column:1/-1}',
      '}'
    ].join('\n').replace(/(^|[,\n{])F(?=[ .:{])/g, '$1' + F);
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
})();
