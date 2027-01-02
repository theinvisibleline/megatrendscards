/* Megatrends Cards · MTC Player. Archivo armado por scripts/build_player.py: no editar aquí */
(function () { var h = document.getElementById('mtc-mp'); if (!h) { h = document.createElement('div'); h.id = 'mtc-mp'; h.hidden = true; h.tabIndex = -1; h.setAttribute('role', 'dialog'); h.setAttribute('aria-modal', 'true'); h.setAttribute('aria-label', 'MTC Player'); h.setAttribute('data-nt', ''); document.body.appendChild(h); } h.innerHTML = "<div id=\"mp-hueco\"><div id=\"mp-marco\"><\/div><\/div><div id=\"mp-esc\" hidden><\/div><div id=\"mp-hoja\" role=\"dialog\" aria-label=\"Tarjeta de datos\" data-t=\"aria\" hidden><img id=\"mp-foto\" alt=\"Tarjeta de datos\" data-t=\"alt\"><p data-t=\"1\">Mantén pulsada la imagen para guardarla<\/p><button id=\"mp-cie\" data-t=\"1\">Cerrar<\/button><\/div><template id=\"mp-plantilla\"><div style=\"width: 390px; height: 755px; position: relative; overflow: hidden; background: #F2F2F2; color: #0A0A0A; font-family: Geist, sans-serif\"><div data-sc-if value=\"{{ esPlayer }}\"><div class=\"{{ clsP }}\" onPointerDown=\"{{ dedoA }}\" onPointerUp=\"{{ dedoB }}\" style=\"position: absolute; inset: 0; z-index: 0; isolation: isolate; overflow: hidden; touch-action: pan-y; background: {{ fondo }}; color: {{ tinta }}\"><div data-sc-if value=\"{{ m_texto }}\"><canvas class=\"lz\" ref=\"{{ cvTxt }}\" aria-hidden=\"true\"><\/canvas><div data-sc-if value=\"{{ xB }}\"><div class=\"nb\" ref=\"{{ rTexto }}\" style=\"position: absolute; left: 20px; right: 56px; top: 56px; height: 580px; overflow-y: auto; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 12%, #000 80%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 12%, #000 80%, transparent 100%)\"><div style=\"height: 48px\"><\/div><div data-sc-for list=\"{{ flujo }}\" as=\"p\"><div><div data-sc-if value=\"{{ p.esT }}\"><button class=\"bt\" onClick=\"{{ p.ir }}\" style=\"display: block; width: 100%; text-align: left; font-size: 27px; line-height: 37px; letter-spacing: -.028em; padding-bottom: 30px; font-weight: 600\"><div data-sc-for list=\"{{ p.ws }}\" as=\"q\"><span style=\"white-space: {{ q.wr }}; color: {{ q.c }}; background: {{ q.b }}; box-shadow: {{ q.s }}\">{{ q.w }}<\/span> <\/div><\/button><\/div><div data-sc-if value=\"{{ p.esJ }}\"><div style=\"height: 17px; line-height: 0; padding: 4px 0 24px\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ p.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ p.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ p.rot }}<\/span><\/span><\/div><\/div><div data-sc-if value=\"{{ p.esC }}\"><p style=\"margin: 0; max-width: 300px; font-size: 13px; line-height: 1.5; letter-spacing: -.003em; font-weight: 400\">{{ p.leido }}<span style=\"opacity: .6\">{{ p.falta }}<\/span><\/p><div data-sc-if value=\"{{ verFu }}\"><button class=\"bt\" onClick=\"{{ aFuentes }}\" style=\"pointer-events: auto; margin-top: 16px; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; background: {{ tinta }}; color: {{ inv }}\">Ver las fuentes<svg width=\"11\" height=\"11\" viewBox=\"0 0 13 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 11L11 2M4 2h7v7\"><\/path><\/svg><\/button><\/div><\/div><\/div><\/div><div style=\"height: 420px\"><\/div><\/div><\/div><div data-sc-if value=\"{{ xC }}\"><div data-sc-if value=\"{{ xFr }}\"><div key=\"{{ xK }}\" class=\"frase\" style=\"position: absolute; left: 20px; right: 56px; top: {{ txTop }}; margin: 0; font-size: 32px; line-height: 43px; letter-spacing: -.032em; word-spacing: .06em; font-weight: 600; pointer-events: none\"><div data-sc-for list=\"{{ xW }}\" as=\"q\"><span style=\"white-space: {{ q.wr }}; color: {{ q.c }}; background: {{ q.b }}; box-shadow: {{ q.s }}\">{{ q.w }}<\/span> <\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ xA }}\"><div data-sc-if value=\"{{ xFr }}\"><div key=\"{{ xK }}\" class=\"frase\" style=\"position: absolute; left: 20px; right: 56px; top: 168px; margin: 0; font-size: 32px; line-height: 43px; letter-spacing: -.032em; word-spacing: .06em; font-weight: 600; pointer-events: none\"><div data-sc-for list=\"{{ xW }}\" as=\"q\"><span style=\"white-space: {{ q.wr }}; color: {{ q.c }}; background: {{ q.b }}; box-shadow: {{ q.s }}\">{{ q.w }}<\/span> <\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ xM }}\"><div class=\"entra\" style=\"position: absolute; left: 20px; right: 56px; top: 56px; height: 596px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; pointer-events: none\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><div data-sc-if value=\"{{ enF }}\"><p style=\"margin: 24px 0 0; max-width: 314px; font-size: 13px; line-height: 1.5; letter-spacing: -.003em\">{{ mom.leido }}<span style=\"opacity: .6\">{{ mom.falta }}<\/span><\/p><button class=\"bt\" onClick=\"{{ aFuentes }}\" style=\"pointer-events: auto; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; margin-top: 16px; background: #FFFFFF; color: #0A0A0A\">Ver las fuentes<svg width=\"11\" height=\"11\" viewBox=\"0 0 13 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 11L11 2M4 2h7v7\"><\/path><\/svg><\/button><\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ m_portada }}\"><div data-sc-if value=\"{{ sinM }}\"><img src=\"{{ img }}\" alt=\"{{ alt }}\" style=\"position: absolute; left: 0; top: 0; width: 640px; height: 640px; transform-origin: 0 0; transform: {{ imP }}; transition: transform .9s cubic-bezier(.3,0,.1,1)\"><\/div><div data-sc-if value=\"{{ conM }}\"><div data-malla=\"{{ nMt }}\" role=\"img\" aria-label=\"{{ alt }}\" style=\"position: absolute; left: 0; top: 0; width: 640px; height: 640px; transform-origin: 0 0; transform: {{ imP }}; transition: transform .9s cubic-bezier(.3,0,.1,1)\"><\/div><\/div><div style=\"opacity: {{ tO }}; transition: {{ tT }}\"><div data-sc-if value=\"{{ xFr }}\"><div style=\"position: absolute; left: 20px; right: 20px; bottom: 110px; pointer-events: none\"><div key=\"{{ xK }}\" class=\"frase\" style=\"font-size: 20px; line-height: 28px; letter-spacing: -.02em; word-spacing: .05em; font-weight: 500; text-wrap: pretty\"><div data-sc-for list=\"{{ xW }}\" as=\"q\"><span style=\"white-space: {{ q.wr }}; color: {{ q.c }}; background: {{ q.b }}; box-shadow: {{ q.s }}\">{{ q.w }}<\/span> <\/div><\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ fJin }}\"><div class=\"entra\" style=\"position: absolute; left: 20px; bottom: 112px; pointer-events: none; line-height: 0\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><\/div><\/div><div data-sc-if value=\"{{ enF }}\"><div class=\"entra\" style=\"position: absolute; left: 20px; right: 20px; bottom: 107px; pointer-events: none; line-height: 0\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><p style=\"margin: 14px 0 0; max-width: 340px; font-size: 13px; line-height: 1.5; letter-spacing: -.003em\">{{ mom.leido }}<span style=\"opacity: .6\">{{ mom.falta }}<\/span><\/p><div style=\"display: flex; gap: 8px; margin-top: 14px\"><button class=\"bt\" onClick=\"{{ aFuentes }}\" style=\"pointer-events: auto; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; background: #0A0A0A; color: #FFFFFF\">Ver las fuentes<svg width=\"11\" height=\"11\" viewBox=\"0 0 13 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 11L11 2M4 2h7v7\"><\/path><\/svg><\/button><button class=\"bt\" onClick=\"{{ comparte }}\" style=\"pointer-events: auto; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; background: #EFEFF0; color: #0A0A0A\">Compartir<svg width=\"12\" height=\"14\" viewBox=\"0 0 17 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8.500 12V1.800M5.300 5l3.200-3.200L11.700 5M4.500 8.500h-1a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-1\"><\/path><\/svg><\/button><\/div><\/div><\/div><button class=\"bt\" aria-label=\"{{ limAria }}\" onClick=\"{{ limpia }}\" style=\"position: absolute; left: 0; right: 52px; top: 60px; height: 430px\"><\/button><\/div><div data-sc-if value=\"{{ m_color }}\"><canvas class=\"lz\" ref=\"{{ cvDatos }}\" role=\"img\" aria-label=\"{{ dAria }}\"><\/canvas><div data-sc-for list=\"{{ dZonas }}\" as=\"z\"><button class=\"bt\" aria-label=\"{{ z.n }}\" onClick=\"{{ z.ir }}\" style=\"position: absolute; left: {{ z.X }}; top: {{ z.y }}; width: {{ z.w }}; height: {{ z.al }}\"><\/button><\/div><div data-sc-if value=\"{{ dVoz }}\"><p style=\"position: absolute; left: 20px; right: 20px; bottom: 107px; margin: 0; font-size: 15px; line-height: 20px; letter-spacing: -.01em; pointer-events: none; text-wrap: pretty\">{{ frLeido }}<span style=\"color: #767679\">{{ frFalta }}<\/span><\/p><\/div><div data-sc-if value=\"{{ dJin }}\"><div class=\"entra\" style=\"position: absolute; left: 20px; right: 56px; top: 56px; height: 596px; display: flex; align-items: center; pointer-events: none\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><\/div><\/div><div data-sc-if value=\"{{ dSin }}\"><p style=\"position: absolute; left: 20px; right: 56px; top: 250px; margin: 0; font-size: 21px; line-height: 1.34; letter-spacing: -.016em; font-weight: 500\">{{ nombre }}<br><span style=\"color: #5C5C61; font-weight: 400\">Los datos de esta megatendencia aún no están montados.<\/span><\/p><\/div><div data-sc-if value=\"{{ dCie }}\"><div class=\"entra\" style=\"position: absolute; left: 20px; right: 20px; top: {{ dCieY }}; pointer-events: none; line-height: 0\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><div data-sc-if value=\"{{ enF }}\"><div class=\"entra\"><p style=\"margin: 14px 0 0; max-width: 314px; font-size: 13px; line-height: 1.5; letter-spacing: -.003em\">{{ mom.leido }}<span style=\"opacity: .6\">{{ mom.falta }}<\/span><\/p><div style=\"display: flex; gap: 8px; margin-top: 14px\"><button class=\"bt\" onClick=\"{{ aFuentes }}\" style=\"pointer-events: auto; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; background: #0A0A0A; color: #FFFFFF\">Ver las fuentes<svg width=\"11\" height=\"11\" viewBox=\"0 0 13 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 11L11 2M4 2h7v7\"><\/path><\/svg><\/button><button class=\"bt\" onClick=\"{{ compTar }}\" style=\"pointer-events: auto; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; background: #EFEFF0; color: #0A0A0A\">Compartir<svg width=\"12\" height=\"14\" viewBox=\"0 0 17 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8.500 12V1.800M5.300 5l3.200-3.200L11.700 5M4.500 8.500h-1a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-1\"><\/path><\/svg><\/button><\/div><\/div><\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ m_palabras }}\"><div data-sc-if value=\"{{ noF }}\"><div style=\"position: absolute; left: 20px; right: 68px; top: {{ palT }}; height: {{ palH }}; display: flex; flex-wrap: wrap; align-content: center; gap: 8px; transition: top .5s, height .5s\"><div data-sc-for list=\"{{ pilas }}\" as=\"q\"><span class=\"{{ q.cls }}\" style=\"display: inline-flex; align-items: center; justify-content: center; height: {{ palF }}; min-width: {{ palF }}; padding: 0 {{ q.pad }}; border-radius: 40px; box-sizing: border-box; font-size: {{ q.fs }}; letter-spacing: -.03em; background: {{ q.bg }}; color: {{ q.tx }}; box-shadow: {{ q.bs }}; animation: {{ q.an }}; transition: background .25s, color .25s, box-shadow .25s\">{{ q.w }}<\/span><\/div><div data-sc-if value=\"{{ enS }}\"><span class=\"entra\" style=\"flex: 0 0 100%; padding-top: 22px; color: {{ tinta }}\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><\/span><\/div><\/div><\/div><div data-sc-if value=\"{{ enF }}\"><div class=\"entra\" style=\"position: absolute; left: 20px; right: 56px; top: 56px; height: 596px; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; pointer-events: none\"><span style=\"display: inline-flex; align-items: center; gap: 6px; height: 17px; opacity: {{ mom.jo }}; transition: opacity .5s\"><span aria-hidden=\"true\" style=\"width: 13px; height: 17px; box-sizing: border-box; border: .8px solid currentColor; border-radius: 2.500px; font-family: RF, Geist, sans-serif; font-size: 5px; line-height: 6px; letter-spacing: .02em; display: flex; flex-direction: column; align-items: center; justify-content: center; flex: none\"><span>MT<\/span><span style=\"display: flex\"><span>C<\/span><span style=\"width: 4.500px; text-align: center; letter-spacing: 0; font-size: 4.500px\">{{ mom.simb }}<\/span><\/span><\/span><span style=\"font-family: RF, sans-serif; font-size: 7.500px; line-height: 8px; letter-spacing: .05em\">MEGATRENDS CARDS<\/span><span class=\"pix\" style=\"font-size: 7.500px; line-height: 8px; letter-spacing: .08em; opacity: .6\">{{ mom.rot }}<\/span><\/span><div data-sc-if value=\"{{ enF }}\"><p style=\"margin: 38px 0 0; max-width: 300px; font-size: 13px; line-height: 1.5; letter-spacing: -.003em\">{{ mom.leido }}<span style=\"opacity: .6\">{{ mom.falta }}<\/span><\/p><button class=\"bt\" onClick=\"{{ aFuentes }}\" style=\"pointer-events: auto; margin-top: 16px; height: 44px; padding: 0 16px; border-radius: 22px; gap: 9px; font-size: 14px; letter-spacing: -.01em; background: {{ tinta }}; color: {{ inv }}\">Ver las fuentes<svg width=\"11\" height=\"11\" viewBox=\"0 0 13 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 11L11 2M4 2h7v7\"><\/path><\/svg><\/button><\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ esPaso }}\"><div style=\"position: absolute; inset: 0; background: #FFFFFF; color: #0A0A0A; overflow: hidden\"><div class=\"{{ clVa }}\" style=\"position: absolute; inset: 0\"><div data-sale=\"1\" style=\"position: absolute; left: 0; top: 0; width: 640px; height: 640px; transform-origin: 0 0; transform: {{ imP }}\"><\/div><\/div><div class=\"{{ clVi }}\" style=\"position: absolute; inset: 0\"><div data-malla=\"{{ nPaso }}\" style=\"position: absolute; left: 0; top: 0; width: 640px; height: 640px; transform-origin: 0 0; transform: {{ pasoP }}\"><\/div><\/div><div class=\"paT\" role=\"status\" style=\"position: absolute; left: 20px; right: 20px; bottom: 110px\"><span style=\"display: block; font-size: 15px; line-height: 20px; letter-spacing: -.01em; color: #6A6A6E\">{{ pasoT }}<\/span><span style=\"display: block; margin-top: 4px; font-size: 28px; line-height: 32px; letter-spacing: -.035em; font-weight: 500; text-wrap: balance\"><span class=\"pix\" style=\"font-size: 15px; letter-spacing: 0; margin-right: 10px; vertical-align: 6px\">{{ pasoNum }}<\/span>{{ pasoN }}<\/span><\/div><button class=\"bt\" aria-label=\"Empezar ya\" onClick=\"{{ pasaYa }}\" style=\"position: absolute; left: 0; right: 0; top: 60px; height: 580px\"><\/button><\/div><\/div><div style=\"position: absolute; inset: 0; pointer-events: none; opacity: {{ cO }}; transition: opacity .6s ease .25s\"><div style=\"position: absolute; inset: 0; pointer-events: {{ cP }}; display: contents\"><div data-cromo=\"1\" style=\"pointer-events: auto; position: absolute; left: 7px; right: 7px; top: 6px; height: 44px; display: flex; align-items: center; justify-content: space-between\"><button data-cierra=\"1\" class=\"bt\" aria-label=\"Cerrar el reproductor\" onClick=\"{{ sale }}\" style=\"width: 44px; height: 44px\"><svg width=\"18\" height=\"11\" viewBox=\"0 0 18 11\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 1.500L9 9l7.500-7.500\"><\/path><\/svg><\/button><button class=\"bt\" aria-label=\"Ver la lista de las 30\" onClick=\"{{ aLista }}\" style=\"height: 44px; padding: 0\"><span style=\"display: flex; align-items: center; height: 32px; padding: 0 13px; border-radius: 16px; background: #F2F2F2; color: #0A0A0A; font-size: 13px; font-weight: 500; letter-spacing: -.01em; white-space: nowrap\">Las 30<\/span><\/button><span style=\"flex: 1\"><\/span><span style=\"display: flex\"><div data-sc-if value=\"{{ hayAlt }}\"><button class=\"bt\" aria-label=\"Escuchar en otro dispositivo\" onClick=\"{{ altavoz }}\" style=\"width: 44px; height: 44px\"><svg width=\"21\" height=\"18\" viewBox=\"0 0 21 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 3H2.500A1.500 1.500 0 001 4.500v7A1.500 1.500 0 002.500 13H7M4 16.500h3\"><\/path><rect x=\"10.200\" y=\"1\" width=\"9.800\" height=\"16\" rx=\"2\"><\/rect><circle cx=\"15.100\" cy=\"11.200\" r=\"2.500\"><\/circle><path d=\"M15.100 4.800h.010\" stroke-width=\"2.200\"><\/path><\/svg><\/button><\/div><button class=\"bt\" aria-label=\"{{ gAria }}\" aria-pressed=\"{{ gSi }}\" onClick=\"{{ gCambia }}\" style=\"width: 44px; height: 44px\"><span key=\"{{ gKey }}\" class=\"late\" style=\"display: flex\"><svg width=\"19\" height=\"18\" viewBox=\"0 0 19 18\" fill=\"{{ gFill }}\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.500 16.300C3.600 12.300 1.300 9.400 1.300 6.100 1.300 3.500 3.200 1.500 5.600 1.500c1.600 0 3 .8 3.900 2.300.9-1.500 2.300-2.300 3.900-2.300 2.400 0 4.300 2 4.300 4.600 0 3.300-2.300 6.200-8.200 10.200z\"><\/path><\/svg><\/span><\/button><button class=\"bt\" aria-label=\"Compartir\" onClick=\"{{ comparte }}\" style=\"width: 44px; height: 44px\"><svg width=\"16\" height=\"19\" viewBox=\"0 0 17 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.700\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8.500 12V1.800M5.300 5l3.200-3.200L11.700 5M4.500 8.500h-1a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-1\"><\/path><\/svg><\/button><button class=\"bt\" data-menug=\"1\" aria-label=\"Abrir el menú\" onClick=\"{{ aMenuG }}\" style=\"width: 44px; height: 44px\"><svg width=\"22\" height=\"9\" viewBox=\"0 0 22 9\" stroke=\"currentColor\" stroke-width=\"1.500\" aria-hidden=\"true\"><path d=\"M0 .750h22M0 8.250h22\"><\/path><\/svg><\/button><\/span><\/div><div data-cromo=\"1\" style=\"pointer-events: auto\"><div style=\"position: absolute; right: 0; top: 72px; width: 48px\"><button class=\"bt\" aria-label=\"Portada\" aria-pressed=\"{{ m_portada }}\" onClick=\"{{ v_portada }}\" style=\"width: 48px; height: {{ rh_portada }}; justify-content: flex-end; padding-right: 20px; box-sizing: border-box; transition: height .25s\"><span style=\"width: 5px; height: {{ rd_portada }}; border-radius: 3px; background: {{ tinta }}; opacity: {{ rs_portada }}; transition: height .25s, opacity .25s\"><\/span><\/button><button class=\"bt\" aria-label=\"Datos\" aria-pressed=\"{{ m_color }}\" onClick=\"{{ v_color }}\" style=\"width: 48px; height: {{ rh_color }}; justify-content: flex-end; padding-right: 20px; box-sizing: border-box; transition: height .25s\"><span style=\"width: 5px; height: {{ rd_color }}; border-radius: 3px; background: {{ tinta }}; opacity: {{ rs_color }}; transition: height .25s, opacity .25s\"><\/span><\/button><button class=\"bt\" aria-label=\"Texto\" aria-pressed=\"{{ m_texto }}\" onClick=\"{{ v_texto }}\" style=\"width: 48px; height: {{ rh_texto }}; justify-content: flex-end; padding-right: 20px; box-sizing: border-box; transition: height .25s\"><span style=\"width: 5px; height: {{ rd_texto }}; border-radius: 3px; background: {{ tinta }}; opacity: {{ rs_texto }}; transition: height .25s, opacity .25s\"><\/span><\/button><button class=\"bt\" aria-label=\"Palabras\" aria-pressed=\"{{ m_palabras }}\" onClick=\"{{ v_palabras }}\" style=\"width: 48px; height: {{ rh_palabras }}; justify-content: flex-end; padding-right: 20px; box-sizing: border-box; transition: height .25s\"><span style=\"width: 5px; height: {{ rd_palabras }}; border-radius: 3px; background: {{ tinta }}; opacity: {{ rs_palabras }}; transition: height .25s, opacity .25s\"><\/span><\/button><\/div><\/div><div data-sc-if value=\"{{ falloP }}\"><div role=\"alert\" class=\"frase\" style=\"pointer-events: auto; position: absolute; z-index: 6; left: 20px; right: 20px; bottom: 107px; height: 48px; box-sizing: border-box; padding: 0 4px 0 18px; border-radius: 24px; background: {{ avB }}; color: {{ avC }}; display: flex; align-items: center; font-size: 14px; letter-spacing: -.01em\"><span style=\"flex: 1\">No pudimos cargar el audio<\/span><button class=\"bt\" onClick=\"{{ reintenta }}\" style=\"height: 44px; padding: 0 14px; font-weight: 500\">Reintentar<\/button><\/div><\/div><div data-cromo=\"1\" style=\"pointer-events: auto\"><div style=\"position: absolute; left: 0; right: 0; top: 664px; height: 3px; background: {{ pista2 }}\"><canvas class=\"lz\" ref=\"{{ cvBarra }}\" aria-hidden=\"true\"><\/canvas><div data-sc-if value=\"{{ carg }}\"><span class=\"{{ cgC }}\" ref=\"{{ rLinea }}\" aria-hidden=\"true\" style=\"position: absolute; inset: 0\"><\/span><\/div><\/div><div style=\"position: absolute; left: 0; right: 0; top: 643px; height: 44px\"><input class=\"rg\" type=\"range\" min=\"0\" max=\"1000\" value=\"{{ rango }}\" onChange=\"{{ mueve }}\" aria-label=\"Avance del episodio\"><\/div><div style=\"position: absolute; left: 20px; right: 10px; top: 684px; height: 48px; display: flex; align-items: center\"><button class=\"bt\" aria-label=\"{{ bAria }}\" onClick=\"{{ play }}\" style=\"position: relative; width: 48px; height: 48px; border-radius: 24px; background: {{ tinta }}; color: {{ inv }}; flex: none\"><div data-sc-if value=\"{{ icoS }}\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 22 22\" fill=\"currentColor\" aria-hidden=\"true\"><rect x=\"5.200\" y=\"3\" width=\"4\" height=\"16\" rx=\"2\"><\/rect><rect x=\"12.800\" y=\"3\" width=\"4\" height=\"16\" rx=\"2\"><\/rect><\/svg><\/div><div data-sc-if value=\"{{ icoP }}\"><svg width=\"18\" height=\"18\" viewBox=\"0 0 22 22\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M6 4.100v13.800a1.300 1.300 0 002 1.100l10.600-6.900a1.300 1.300 0 000-2.200L8 3a1.300 1.300 0 00-2 1.100z\"><\/path><\/svg><\/div><div data-sc-if value=\"{{ fallo }}\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 20 20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.700\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16.500 10a6.500 6.500 0 11-2-4.700M16.800 2.200v3.600h-3.600\"><\/path><\/svg><\/div><\/button><span style=\"flex: 1; min-width: 0; margin-left: 14px; display: flex; flex-direction: column; gap: 4px\"><span style=\"font-size: 16px; line-height: 19px; letter-spacing: -.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis\">{{ bNom }}<\/span><span class=\"pix\" role=\"status\" style=\"font-size: 11px; opacity: {{ bTo }}\">{{ bT }}<\/span><div data-sc-if value=\"{{ carg }}\"><span class=\"{{ cgC }}\" ref=\"{{ rAviso }}\" aria-hidden=\"true\" style=\"position: absolute; left: 62px; top: 26px; width: 200px; height: 20px\"><\/span><\/div><\/span><button class=\"bt pix\" aria-label=\"Retroceder 15 segundos\" onClick=\"{{ menos15 }}\" style=\"width: 44px; height: 44px; flex: none; letter-spacing: 0; font-size: 14px; \">−15<\/button><button class=\"bt pix\" aria-label=\"Avanzar 15 segundos\" onClick=\"{{ mas15 }}\" style=\"width: 44px; height: 44px; flex: none; letter-spacing: 0; font-size: 14px; \">+15<\/button><button class=\"bt pix\" aria-label=\"{{ sigAria }}\" onClick=\"{{ sigue }}\" style=\"width: 44px; height: 44px; flex: none; letter-spacing: 0; font-size: 14px; \"><svg width=\"17\" height=\"16\" viewBox=\"0 0 17 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 2l9 6-9 6z\" fill=\"currentColor\"><\/path><path d=\"M14.500 2v12\"><\/path><\/svg><\/button><\/div><\/div><\/div><\/div><\/div><\/div><div data-sc-if value=\"{{ avS }}\"><div role=\"status\" key=\"{{ avK }}\" class=\"frase\" style=\"position: absolute; z-index: 20; left: 20px; right: 20px; top: 56px; min-height: 48px; box-sizing: border-box; padding: 4px 6px 4px 18px; border-radius: 24px; background: {{ avB }}; color: {{ avC }}; display: flex; align-items: center; font-size: 14px; line-height: 18px; letter-spacing: -.01em\"><span style=\"flex: 1; padding: 6px 0\">{{ avT }}<\/span><div data-sc-if value=\"{{ avV }}\"><button class=\"bt\" onClick=\"{{ avVer }}\" style=\"height: 40px; padding: 0 12px; font-weight: 500\">Ver<\/button><\/div><\/div><\/div><div data-sc-if value=\"{{ esLista }}\"><div style=\"position: absolute; inset: 0; background: #F2F2F2; color: #0A0A0A\"><div data-sc-if value=\"{{ lvA }}\"><h2 style=\"position: absolute; left: 20px; top: {{ lT1 }}; margin: 0; font-size: 28px; line-height: 32px; letter-spacing: -.035em; font-weight: 500\">{{ oyN }} {{ oyT }}<br><span style=\"color: #6A6A6E; font-weight: 400\">{{ faT }}<\/span><\/h2><button class=\"bt\" aria-label=\"{{ ctT }}: {{ ct.nombre }}, {{ ctQ }}\" onClick=\"{{ ctVa }}\" style=\"position: absolute; left: {{ lL2 }}; right: 20px; top: {{ lT2 }}; height: 48px; justify-content: flex-start; text-align: left\"><span style=\"flex: none; width: 36px; height: 36px; margin-right: 12px; border-radius: 18px; background: #0A0A0A; color: #FFF; display: flex; align-items: center; justify-content: center; padding-left: 2px; box-sizing: border-box\"><div data-sc-if value=\"{{ ctPausa }}\"><svg width=\"11\" height=\"13\" viewBox=\"0 0 11 13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M1 1h3v11H1zM7 1h3v11H7z\"><\/path><\/svg><\/div><div data-sc-if value=\"{{ ctPlay }}\"><svg width=\"11\" height=\"13\" viewBox=\"0 0 11 13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M1 1.200v10.600a.6.6 0 0 0 .9.500l8.400-5.300a.6.6 0 0 0 0-1L1.900.7a.6.6 0 0 0-.9.500z\"><\/path><\/svg><\/div><\/span><span style=\"flex: 1\"><span style=\"display: block; font-size: 13px; line-height: 16px; color: #6A6A6E\">{{ ctT }}<\/span><span style=\"display: block; font-size: 17px; line-height: 20px; letter-spacing: -.018em; font-weight: 500\">{{ ct.nombre }}<\/span><\/span><span class=\"pix\" style=\"font-size: 12px\">{{ ctQ }}<\/span><\/button><div class=\"nb\" ref=\"{{ rIndice }}\" style=\"position: absolute; left: 20px; right: 20px; top: {{ lT3 }}; bottom: 56px; overflow-y: auto; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 18px, #000 92%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 18px, #000 92%, transparent 100%)\"><div style=\"height: 14px\"><\/div><div data-sc-if value=\"{{ mHay }}\"><div style=\"display: flex; align-items: center; justify-content: space-between; height: 44px\"><h3 style=\"margin: 0; font-size: 13px; font-weight: 400; color: #6A6A6E\">Tus megatendencias<\/h3><button class=\"bt\" onClick=\"{{ mSeg }}\" style=\"height: 44px; font-size: 13px; font-weight: 500; gap: 7px\"><svg width=\"9\" height=\"10\" viewBox=\"0 0 9 10\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M.500.500v9L8.500 5z\"><\/path><\/svg>{{ mSegT }}<\/button><\/div><div data-sc-for list=\"{{ mE }}\" as=\"f\"><button class=\"bt\" data-es=\"no\" aria-label=\"{{ f.aria }}\" onClick=\"{{ f.va }}\" style=\"position: relative; width: 100%; height: 46px; justify-content: flex-start; text-align: left\"><span class=\"pix\" style=\"flex: none; width: 28px; font-size: 12px; font-weight: 400; color: {{ f.cn }}\">{{ f.num }}<\/span><div data-sc-if value=\"{{ f.fin }}\"><span aria-hidden=\"true\" style=\"flex: none; width: 18px; height: 18px; margin-right: 11px; border-radius: 9px; background: {{ f.color }}; color: {{ f.on }}; display: flex; align-items: center; justify-content: center\"><svg width=\"9\" height=\"8\" viewBox=\"0 0 12 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 5.300L4.500 8.200 10.500 1.600\"><\/path><\/svg><\/span><\/div><div data-sc-if value=\"{{ f.enc }}\"><span aria-hidden=\"true\" style=\"flex: none; width: 18px; height: 18px; margin-right: 11px; border-radius: 9px; background: {{ f.aro }}; -webkit-mask-image: radial-gradient(closest-side, transparent 74%, #000 79%); mask-image: radial-gradient(closest-side, transparent 74%, #000 79%)\"><\/span><\/div><span style=\"flex: 1; font-size: 16px; line-height: 1.15; letter-spacing: -.018em; font-weight: {{ f.w }}; color: {{ f.cn }}\">{{ f.nombre }}<\/span><span class=\"pix\" style=\"flex: none; font-size: 12px; font-weight: 400; color: {{ f.cd }}\">{{ f.der }}<\/span><\/button><\/div><div style=\"height: 1px; background: #DCDCDE; margin: 16px 0 6px\"><\/div><div style=\"display: flex; align-items: center; justify-content: space-between; height: 44px\"><h3 style=\"margin: 0; font-size: 13px; font-weight: 400; color: #6A6A6E\">Las 30<\/h3><\/div><\/div><div data-sc-for list=\"{{ E }}\" as=\"f\"><button class=\"bt\" data-es=\"{{ f.si }}\" aria-label=\"{{ f.aria }}\" onClick=\"{{ f.va }}\" style=\"position: relative; width: 100%; height: 46px; justify-content: flex-start; text-align: left\"><span class=\"pix\" style=\"flex: none; width: 28px; font-size: 12px; font-weight: 400; color: {{ f.cn }}\">{{ f.num }}<\/span><div data-sc-if value=\"{{ f.fin }}\"><span aria-hidden=\"true\" style=\"flex: none; width: 18px; height: 18px; margin-right: 11px; border-radius: 9px; background: {{ f.color }}; color: {{ f.on }}; display: flex; align-items: center; justify-content: center\"><svg width=\"9\" height=\"8\" viewBox=\"0 0 12 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 5.300L4.500 8.200 10.500 1.600\"><\/path><\/svg><\/span><\/div><div data-sc-if value=\"{{ f.enc }}\"><span aria-hidden=\"true\" style=\"flex: none; width: 18px; height: 18px; margin-right: 11px; border-radius: 9px; background: {{ f.aro }}; -webkit-mask-image: radial-gradient(closest-side, transparent 74%, #000 79%); mask-image: radial-gradient(closest-side, transparent 74%, #000 79%)\"><\/span><\/div><span style=\"flex: 1; font-size: 16px; line-height: 1.15; letter-spacing: -.018em; font-weight: {{ f.w }}; color: {{ f.cn }}\">{{ f.nombre }}<\/span><span class=\"pix\" style=\"flex: none; font-size: 12px; font-weight: 400; color: {{ f.cd }}\">{{ f.der }}<\/span><div data-sc-if value=\"{{ f.mia }}\"><span aria-hidden=\"true\" style=\"flex: none; margin-left: 10px; display: flex\"><svg width=\"12\" height=\"11\" viewBox=\"0 0 19 18\" fill=\"#0A0A0A\"><path d=\"M9.500 16.300C3.600 12.300 1.300 9.400 1.300 6.100 1.300 3.500 3.200 1.500 5.600 1.500c1.600 0 3 .8 3.900 2.300.9-1.500 2.300-2.300 3.900-2.300 2.400 0 4.300 2 4.300 4.600 0 3.300-2.300 6.200-8.200 10.200z\"><\/path><\/svg><\/span><\/div><\/button><\/div><div style=\"height: 48px\"><\/div><\/div><\/div><div data-sc-if value=\"{{ lvB }}\"><h2 style=\"position: absolute; left: 20px; top: 20px; margin: 0; font-size: 20px; line-height: 20px; letter-spacing: -.025em; font-weight: 500\">{{ oyN }} {{ oyT }}<span style=\"color: #6A6A6E; font-weight: 400\"> de 30<\/span><\/h2><button class=\"bt\" aria-label=\"{{ ctT }}: {{ ct.nombre }}, {{ ctQ }}\" onClick=\"{{ ctVa }}\" style=\"position: absolute; left: 20px; right: 20px; top: 62px; height: 52px; padding: 0 20px; border-radius: 26px; background: #0A0A0A; color: #FFF; justify-content: flex-start; text-align: left; font-size: 16px; letter-spacing: -.018em\"><span style=\"opacity: .62; margin-right: 8px\">{{ ctT }}<\/span><span style=\"flex: 1; font-weight: 500\">{{ ct.nombre }}<\/span><span class=\"pix\" style=\"font-size: 12px; margin-right: 14px\">{{ ctQ }}<\/span><div data-sc-if value=\"{{ ctPausa }}\"><svg width=\"11\" height=\"13\" viewBox=\"0 0 11 13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M1 1h3v11H1zM7 1h3v11H7z\"><\/path><\/svg><\/div><div data-sc-if value=\"{{ ctPlay }}\"><svg width=\"11\" height=\"13\" viewBox=\"0 0 11 13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M1 1.200v10.600a.6.6 0 0 0 .9.500l8.400-5.300a.6.6 0 0 0 0-1L1.900.7a.6.6 0 0 0-.9.500z\"><\/path><\/svg><\/div><\/button><div class=\"nb\" ref=\"{{ rIndice }}\" style=\"position: absolute; left: 20px; right: 20px; top: 124px; bottom: 56px; overflow-y: auto; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 18px, #000 92%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 18px, #000 92%, transparent 100%)\"><div style=\"height: 14px\"><\/div><div data-sc-for list=\"{{ E }}\" as=\"f\"><button class=\"bt\" data-es=\"{{ f.si }}\" aria-label=\"{{ f.aria }}\" onClick=\"{{ f.va }}\" style=\"position: relative; width: 100%; height: 46px; justify-content: flex-start; text-align: left\"><span aria-hidden=\"true\" style=\"position: absolute; left: 4px; top: 0; bottom: 0; width: 4px; border-radius: {{ f.r0 }} {{ f.r0 }} {{ f.r1 }} {{ f.r1 }}; background: {{ f.hilo }}\"><\/span><div data-sc-if value=\"{{ f.es }}\"><span aria-hidden=\"true\" style=\"position: absolute; left: 0; top: {{ f.pt }}; width: 12px; height: 12px; border-radius: 6px; background: #0A0A0A; box-shadow: 0 0 0 3px #F2F2F2\"><\/span><\/div><span class=\"pix\" style=\"flex: none; width: 30px; margin-left: 24px; font-size: 12px; font-weight: 400; color: #6A6A6E\">{{ f.num }}<\/span><span style=\"flex: 1; font-size: 16px; line-height: 1.15; letter-spacing: -.018em; font-weight: {{ f.w }}; color: {{ f.cn }}\">{{ f.nombre }}<\/span><span class=\"pix\" style=\"flex: none; font-size: 12px; font-weight: 400; color: {{ f.cd }}\">{{ f.der }}<\/span><\/button><\/div><div style=\"height: 48px\"><\/div><\/div><\/div><div data-sc-if value=\"{{ lvC }}\"><div style=\"position: absolute; left: 20px; top: 22px; width: 104px; height: 104px\"><span aria-hidden=\"true\" style=\"position: absolute; inset: 0; border-radius: 52px; background: {{ dg }}; -webkit-mask-image: radial-gradient(closest-side, transparent 88%, #000 90%); mask-image: radial-gradient(closest-side, transparent 88%, #000 90%)\"><\/span><h2 style=\"position: absolute; inset: 0; margin: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-weight: 400\"><span class=\"pix\" style=\"font-size: 30px; line-height: 32px\">{{ oyN }}<\/span><span style=\"font-size: 12px; line-height: 14px; color: #6A6A6E\">{{ oyT }}<\/span><\/h2><\/div><button class=\"bt\" aria-label=\"{{ ctT }}: {{ ct.nombre }}, {{ ctQ }}\" onClick=\"{{ ctVa }}\" style=\"position: absolute; left: 146px; right: 60px; top: 34px; height: 80px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; text-align: left\"><span style=\"font-size: 13px; line-height: 16px; color: #6A6A6E\">{{ ctT }}<\/span><span style=\"margin: 3px 0 8px; font-size: 21px; line-height: 23px; letter-spacing: -.028em; font-weight: 500\">{{ ct.nombre }}<\/span><span style=\"display: flex; align-items: center; gap: 8px\"><div data-sc-if value=\"{{ ctPausa }}\"><svg width=\"11\" height=\"13\" viewBox=\"0 0 11 13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M1 1h3v11H1zM7 1h3v11H7z\"><\/path><\/svg><\/div><div data-sc-if value=\"{{ ctPlay }}\"><svg width=\"11\" height=\"13\" viewBox=\"0 0 11 13\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M1 1.200v10.600a.6.6 0 0 0 .9.500l8.400-5.300a.6.6 0 0 0 0-1L1.900.7a.6.6 0 0 0-.9.500z\"><\/path><\/svg><\/div><span class=\"pix\" style=\"font-size: 12px; line-height: 14px\">{{ ctQ }}<\/span><\/span><\/button><div class=\"nb\" ref=\"{{ rIndice }}\" style=\"position: absolute; left: 20px; right: 20px; top: 140px; bottom: 56px; overflow-y: auto; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 18px, #000 92%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 18px, #000 92%, transparent 100%)\"><div style=\"height: 14px\"><\/div><div data-sc-for list=\"{{ E }}\" as=\"f\"><button class=\"bt\" data-es=\"{{ f.si }}\" aria-label=\"{{ f.aria }}\" onClick=\"{{ f.va }}\" style=\"position: relative; width: 100%; height: 46px; justify-content: flex-start; text-align: left\"><span class=\"pix\" style=\"flex: none; width: 34px; font-size: 12px; font-weight: 400; color: #6A6A6E\">{{ f.num }}<\/span><span style=\"flex: 1; font-size: 17px; line-height: 1.15; letter-spacing: -.018em; font-weight: {{ f.w }}; color: {{ f.cn }}\">{{ f.nombre }}<\/span><span class=\"pix\" style=\"flex: none; font-size: 12px; font-weight: 400; color: {{ f.cd }}\">{{ f.solo }}<\/span><div data-sc-if value=\"{{ f.fin }}\"><span aria-hidden=\"true\" style=\"flex: none; width: 18px; height: 18px; margin-left: 14px; border-radius: 9px; background: {{ f.color }}; color: {{ f.on }}; display: flex; align-items: center; justify-content: center\"><svg width=\"9\" height=\"8\" viewBox=\"0 0 12 10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 5.300L4.500 8.200 10.500 1.600\"><\/path><\/svg><\/span><\/div><div data-sc-if value=\"{{ f.enc }}\"><span aria-hidden=\"true\" style=\"flex: none; width: 18px; height: 18px; margin-left: 14px; border-radius: 9px; background: {{ f.aro }}; -webkit-mask-image: radial-gradient(closest-side, transparent 74%, #000 79%); mask-image: radial-gradient(closest-side, transparent 74%, #000 79%)\"><\/span><\/div><\/button><\/div><div style=\"height: 48px\"><\/div><\/div><\/div><button class=\"bt\" data-cromo=\"1\" aria-label=\"Volver al reproductor\" onClick=\"{{ aPlayer }}\" style=\"position: absolute; z-index: 3; left: 20px; top: 6px; height: 44px; padding: 0; gap: 10px; font-size: 14px; font-weight: 500; letter-spacing: -.01em\"><svg width=\"18\" height=\"14\" viewBox=\"0 0 18 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M17 7H1.500M7 1.500L1.500 7 7 12.500\"><\/path><\/svg><span>Ahora suena<\/span><\/button><div data-cromo=\"1\" style=\"position: absolute; z-index: 3; right: 7px; top: 6px\"><button class=\"bt\" data-menug=\"1\" aria-label=\"Abrir el menú\" onClick=\"{{ aMenuG }}\" style=\"width: 44px; height: 44px\"><svg width=\"22\" height=\"9\" viewBox=\"0 0 22 9\" stroke=\"currentColor\" stroke-width=\"1.500\" aria-hidden=\"true\"><path d=\"M0 .750h22M0 8.250h22\"><\/path><\/svg><\/button><\/div><div style=\"position: absolute; left: 20px; right: 20px; bottom: 6px; height: 48px; display: flex; align-items: center; justify-content: space-between; color: #0A0A0A\"><button class=\"bt\" aria-label=\"Velocidad\" onClick=\"{{ veloz }}\" style=\"min-width: 48px; height: 48px; justify-content: flex-start\"><span class=\"pix\" style=\"font-size: 14px\">{{ velTxt }}<\/span><\/button><button class=\"bt\" aria-label=\"Orden: {{ ordT }}. Cambiar\" onClick=\"{{ cambiaOrden }}\" style=\"width: 84px; height: 48px; font-size: 14px; letter-spacing: -.01em\">{{ ordT }}<\/button><button class=\"bt\" aria-label=\"{{ repTxt }}\" onClick=\"{{ repite }}\" style=\"position: relative; width: 48px; height: 48px; opacity: {{ repOpA }}\"><svg width=\"20\" height=\"16\" viewBox=\"0 0 22 18\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M2 8V7a3 3 0 013-3h15M17 1l3 3-3 3M20 10v1a3 3 0 01-3 3H2M5 11l-3 3 3 3\"><\/path><\/svg><div data-sc-if value=\"{{ repUno }}\"><span class=\"pix\" style=\"position: absolute; right: 4px; top: 6px; font-size: 10px\">1<\/span><\/div><\/button><button class=\"bt\" aria-label=\"Apagar en\" onClick=\"{{ dormir }}\" style=\"min-width: 48px; height: 48px; gap: 8px; justify-content: flex-end; font-size: 14px\"><svg width=\"16\" height=\"18\" viewBox=\"0 0 20 22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" aria-hidden=\"true\"><circle cx=\"10\" cy=\"13\" r=\"7.500\"><\/circle><path d=\"M10 9v4M7.500 1.500h5\"><\/path><\/svg><span class=\"pix\">{{ nocheL }}<\/span><\/button><\/div><\/div><\/div><div data-sc-if value=\"{{ alt2 }}\"><button class=\"bt\" aria-label=\"Cerrar altavoces\" onClick=\"{{ noAlt }}\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(10,10,10,.42)\"><\/button><div class=\"asoma\" role=\"dialog\" aria-label=\"Dónde suena\" style=\"position: absolute; z-index: 31; left: 0; right: 0; bottom: 0; background: #FFFFFF; color: #0A0A0A; border-radius: 30px 30px 0 0; padding: 10px 20px 30px; box-sizing: border-box\"><div style=\"width: 36px; height: 4px; border-radius: 2px; background: #D6D6D6; margin: 0 auto 18px\"><\/div><div style=\"display: flex; align-items: center; margin-bottom: 18px\"><span style=\"width: 72px; height: 72px; border-radius: 18px; background: #F2F2F2; overflow: hidden; flex: none\"><img src=\"{{ img }}\" alt=\"\" style=\"display: block; width: 72px; height: 72px; mix-blend-mode: multiply\"><\/span><span style=\"margin-left: 16px\"><span style=\"display: block; font-size: 22px; line-height: 25px; letter-spacing: -.03em; font-weight: 500\">{{ nombre }}<\/span><span style=\"display: block; margin-top: 4px; font-size: 14px; line-height: 18px; color: #6A6A6E\">{{ altS }}<\/span><\/span><\/div><button class=\"bt\" onClick=\"{{ aqui }}\" style=\"display: flex; align-items: center; justify-content: flex-start; text-align: left; width: 100%; height: 68px; padding: 0 20px 0 22px; border-radius: 34px; box-sizing: border-box; margin-top: 8px; background: {{ al1 }}; color: {{ al1c }}\"><span style=\"width: 24px; display: flex; justify-content: center\"><svg width=\"16\" height=\"24\" viewBox=\"0 0 16 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"14\" height=\"22\" rx=\"3.200\"><\/rect><path d=\"M6.500 19.800h3\"><\/path><\/svg><\/span><span style=\"flex: 1; margin-left: 16px\"><span style=\"display: block; font-size: 16px; line-height: 20px; letter-spacing: -.015em; font-weight: 500\">{{ altE }}<\/span><span style=\"display: block; margin-top: 1px; font-size: 13px; line-height: 17px; opacity: .68\">O los audífonos que tengas conectados<\/span><\/span><div data-sc-if value=\"{{ noInal }}\"><svg width=\"16\" height=\"13\" viewBox=\"0 0 16 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.800\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 6.800L5.800 11 14.500 1.800\"><\/path><\/svg><\/div><\/button><button class=\"bt\" onClick=\"{{ sistema }}\" style=\"display: flex; align-items: center; justify-content: flex-start; text-align: left; width: 100%; height: 68px; padding: 0 20px 0 22px; border-radius: 34px; box-sizing: border-box; margin-top: 8px; background: {{ al2 }}; color: {{ al2c }}\"><span style=\"width: 24px; display: flex; justify-content: center\"><svg width=\"18\" height=\"24\" viewBox=\"0 0 18 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"16\" height=\"22\" rx=\"3.200\"><\/rect><circle cx=\"9\" cy=\"14.800\" r=\"4.200\"><\/circle><path d=\"M9 5.800h.010\" stroke-width=\"2.600\"><\/path><\/svg><\/span><span style=\"flex: 1; margin-left: 16px\"><span style=\"display: block; font-size: 16px; line-height: 20px; letter-spacing: -.015em; font-weight: 500\">{{ altT2 }}<\/span><span style=\"display: block; margin-top: 1px; font-size: 13px; line-height: 17px; opacity: .68\">{{ altU2 }}<\/span><\/span><div data-sc-if value=\"{{ inal }}\"><svg width=\"16\" height=\"13\" viewBox=\"0 0 16 13\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.800\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 6.800L5.800 11 14.500 1.800\"><\/path><\/svg><\/div><div data-sc-if value=\"{{ noInal }}\"><svg width=\"8\" height=\"14\" viewBox=\"0 0 8 14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.600\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M1.500 1.500L6.800 7l-5.300 5.500\"><\/path><\/svg><\/div><\/button><\/div><\/div><div data-sc-if value=\"{{ comp }}\"><button class=\"bt\" aria-label=\"Cerrar compartir\" onClick=\"{{ noComparte }}\" style=\"position: absolute; inset: 0; z-index: 30; background: rgba(10,10,10,.42)\"><\/button><div class=\"asoma\" role=\"dialog\" aria-label=\"Compartir\" style=\"position: absolute; z-index: 31; left: 0; right: 0; bottom: 0; background: #FFFFFF; color: #0A0A0A; border-radius: 30px 30px 0 0; padding: 10px 20px 18px; box-sizing: border-box\"><div style=\"width: 36px; height: 4px; border-radius: 2px; background: #D6D6D6; margin: 0 auto 14px\"><\/div><div data-sc-if value=\"{{ noTar }}\"><div style=\"position: relative; height: 136px; border-radius: 24px; background: #F2F2F2; overflow: hidden\"><canvas ref=\"{{ cvComp }}\" aria-hidden=\"true\" style=\"position: absolute; right: 0; top: 0; width: 150px; height: 136px\"><\/canvas><div style=\"position: absolute; left: 18px; top: 18px; right: 160px; bottom: 16px; display: flex; flex-direction: column; justify-content: space-between\"><span style=\"font-size: {{ cpF }}; line-height: 1.05; letter-spacing: -.035em\">{{ nombre }}<\/span><span class=\"pix\" style=\"font-size: 11px; line-height: 1.4\">{{ cpS }}<\/span><\/div><\/div><\/div><div data-sc-if value=\"{{ siTar }}\"><div style=\"height: 316px; border-radius: 24px; background: #F2F2F2; display: flex; align-items: center; justify-content: center\"><canvas ref=\"{{ cvTar }}\" role=\"img\" aria-label=\"Vista previa de la tarjeta de datos\" style=\"width: 162px; height: 288px; border-radius: 8px\"><\/canvas><\/div><\/div><div style=\"display: flex; margin-top: 14px; padding: 3px; border-radius: 25px; background: #F2F2F2; font-size: 14px\"><div data-sc-if value=\"{{ hayTar }}\"><button class=\"bt\" aria-pressed=\"{{ siTar }}\" onClick=\"{{ cTar }}\" style=\"flex: 1; height: 44px; border-radius: 22px; background: {{ sg0 }}; color: {{ sg0c }}\">Tarjeta<\/button><\/div><button class=\"bt\" aria-pressed=\"{{ todo }}\" onClick=\"{{ cTodo }}\" style=\"flex: 1; height: 44px; border-radius: 22px; background: {{ sg1 }}; color: {{ sg1c }}\">Episodio<\/button><button class=\"bt\" aria-pressed=\"{{ parte }}\" onClick=\"{{ cParte }}\" style=\"flex: 1; height: 44px; border-radius: 22px; background: {{ sg2 }}; color: {{ sg2c }}\">{{ desdeT }}<\/button><\/div><div style=\"display: flex; justify-content: space-between; margin: 18px -7px 0\"><button class=\"bt\" onClick=\"{{ c_copiar }}\" style=\"width: 66px; height: 84px; flex-direction: column; gap: 9px; justify-content: flex-start\"><span style=\"width: 52px; height: 52px; border-radius: 26px; background: #F2F2F2; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 22 22\" fill=\"none\" stroke=\"#0A0A0A\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"{{ cpI }}\"><\/path><\/svg><\/span><span style=\"font-size: 12px; line-height: 1.15; white-space: nowrap\">{{ cp1 }}<\/span><\/button><button class=\"bt\" onClick=\"{{ c_whats }}\" style=\"width: 66px; height: 84px; flex-direction: column; gap: 9px; justify-content: flex-start\"><span style=\"width: 52px; height: 52px; border-radius: 26px; background: #F2F2F2; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 22 22\" fill=\"none\" stroke=\"#0A0A0A\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 18l1.200-3.600A7.500 7.500 0 1111 18.500a7.500 7.500 0 01-3.500-.900z\"><\/path><\/svg><\/span><span style=\"font-size: 12px; line-height: 1.15; white-space: nowrap\">WhatsApp<\/span><\/button><button class=\"bt\" onClick=\"{{ c_hist }}\" style=\"width: 66px; height: 84px; flex-direction: column; gap: 9px; justify-content: flex-start\"><span style=\"width: 52px; height: 52px; border-radius: 26px; background: #F2F2F2; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 22 22\" fill=\"none\" stroke=\"#0A0A0A\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"8\" stroke-dasharray=\"3.600 2.700\"><\/circle><path d=\"M11 8v6M8 11h6\"><\/path><\/svg><\/span><span style=\"font-size: 12px; line-height: 1.15; white-space: nowrap\">Historias<\/span><\/button><button class=\"bt\" onClick=\"{{ c_mens }}\" style=\"width: 66px; height: 84px; flex-direction: column; gap: 9px; justify-content: flex-start\"><span style=\"width: 52px; height: 52px; border-radius: 26px; background: #F2F2F2; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 22 22\" fill=\"none\" stroke=\"#0A0A0A\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5.500h14v9.500H10l-3.500 3v-3H4z\"><\/path><\/svg><\/span><span style=\"font-size: 12px; line-height: 1.15; white-space: nowrap\">Mensajes<\/span><\/button><button class=\"bt\" onClick=\"{{ c_mas }}\" style=\"width: 66px; height: 84px; flex-direction: column; gap: 9px; justify-content: flex-start\"><span style=\"width: 52px; height: 52px; border-radius: 26px; background: #F2F2F2; display: flex; align-items: center; justify-content: center\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 22 22\" fill=\"none\" stroke=\"#0A0A0A\" stroke-width=\"1.500\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5.500 11h.010M11 11h.010M16.500 11h.010\" stroke-width=\"2.800\"><\/path><\/svg><\/span><span style=\"font-size: 12px; line-height: 1.15; white-space: nowrap\">Más<\/span><\/button><\/div><div role=\"status\" class=\"pix\" style=\"margin-top: 8px; padding-top: 14px; border-top: 1px solid #E3E3E6; color: #5B5B5B; min-height: 16px\">{{ aviso }}<\/div><\/div><\/div><\/div><\/template>"; })();

/* MTC Player · motor de pantallas propio, sin librerías: componentes con estado y actualización solo de lo que cambia */
var MPR = (function () {
  var SVG = 'http://www.w3.org/2000/svg', FR = {};
  function h(tipo, p) { return { tipo: tipo, p: p || {}, k: Array.prototype.slice.call(arguments, 2) }; }
  /* aplana fragmentos y da a cada nodo una ruta estable */
  function plano(k, ruta, out) {
    k.forEach(function (n, i) {
      if (n == null || n === false || n === true) return;
      if (typeof n !== 'object') { out.push({ t: String(n), r: ruta + '/' + i }); return; }
      if (Array.isArray(n)) { plano(n, ruta + '/' + i, out); return; }
      var r = ruta + '/' + i + (n.p.key != null ? ':' + n.p.key : ''); if (n.tipo === FR) plano(n.k, r, out); else out.push({ n: n, r: r });
    });
    return out;
  }
  function ev(m) { return m === 'onChange' ? 'input' : m.slice(2).toLowerCase(); }
  function pon(el, a, b) {
    var m; for (m in a) if (!(m in b)) quita(el, m, a[m]);
    for (m in b) { var x = b[m], y = a[m]; if (m === 'key' || m === 'ref' || (x === y && m !== 'value')) continue;
      if (m === 'style') { var s; y = y || {}; for (s in y) if (!(s in x)) el.style[s] = ''; for (s in x) if (x[s] !== y[s]) { if (s.indexOf('--') === 0) el.style.setProperty(s, x[s]); else el.style[s] = x[s]; } }
      else if (/^on[A-Z]/.test(m)) { if (y) el.removeEventListener(ev(m), y); if (x) el.addEventListener(ev(m), x); }
      else if (m === 'className') el.setAttribute('class', x); else if (m === 'value') { if (String(el.value) !== String(x) && document.activeElement !== el || !el.__v) { el.value = x; el.__v = 1; } }
      else if (x == null || (x === false && m.indexOf('aria-') < 0)) el.removeAttribute(m); else el.setAttribute(m, x); }
  }
  function quita(el, m, v) { if (m === 'key' || m === 'ref') return; if (m === 'style') el.removeAttribute('style'); else if (/^on[A-Z]/.test(m)) { if (v) el.removeEventListener(ev(m), v); } else el.removeAttribute(m === 'className' ? 'class' : m); }
  function crea(q, svg) {
    if (q.t != null) { q.el = document.createTextNode(q.t); return q.el; }
    var n = q.n, s = svg || n.tipo === 'svg', el = q.el = s ? document.createElementNS(SVG, n.tipo) : document.createElement(n.tipo); pon(el, {}, n.p); q.h = plano(n.k, '', []); q.h.forEach(function (c) { el.appendChild(crea(c, s)); }); if (n.p.ref) refs.push([n.p.ref, el]); return el;
  }
  var refs = [];
  function suelta(q) { if (q.n) { if (q.n.p.ref) q.n.p.ref(null); q.h.forEach(suelta); } }
  function cambia(padre, A, B, svg) {
    var de = {}; A.forEach(function (q) { de[q.r] = q; });
    B.forEach(function (q) { var a = de[q.r]; if (!a || (a.t != null) !== (q.t != null) || (a.n && a.n.tipo !== q.n.tipo)) return; q.vi = a; a.sigue = 1; });
    A.forEach(function (q) { if (!q.sigue) { suelta(q); if (q.el.parentNode === padre) padre.removeChild(q.el); } });
    var ant = null; B.forEach(function (q) {
      var a = q.vi; if (a) { q.el = a.el; q.vi = null; if (q.t != null) { if (a.t !== q.t) q.el.data = q.t; } else { pon(q.el, a.n.p, q.n.p); q.h = plano(q.n.k, '', []); if (q.h.length || a.h.length) cambia(q.el, a.h, q.h, svg || q.n.tipo === 'svg'); if (a.n.p.ref !== q.n.p.ref) { if (a.n.p.ref) a.n.p.ref(null); if (q.n.p.ref) refs.push([q.n.p.ref, q.el]); } } } else crea(q, svg);
      var sig = ant ? ant.nextSibling : padre.firstChild; if (sig !== q.el) padre.insertBefore(q.el, sig); ant = q.el; });
  }
  function C(p) { this.props = p || {}; this.state = {}; this.__c = []; }
  C.prototype.setState = function (o, cb) { this.__c.push([o, cb]); this.__pide(); };
  C.prototype.forceUpdate = function () { this.__c.push([null, null]); this.__pide(); };
  C.prototype.__pide = function () { var me = this; if (me.__p || !me.__caja) return; me.__p = 1; queueMicrotask(function () { me.__p = 0; var c = me.__c; me.__c = []; c.forEach(function (x) { if (x[0]) me.state = Object.assign({}, me.state, x[0]); }); me.__pinta(); me.componentDidUpdate && me.componentDidUpdate(); c.forEach(function (x) { if (x[1]) x[1].call(me); }); }); };
  C.prototype.__pinta = function () { var B = plano([this.render()], '', []); refs = []; cambia(this.__caja, this.__v || [], B); this.__v = B; var r = refs; refs = []; r.forEach(function (x) { x[0](x[1]); }); };
  function monta(comp, caja) { comp.__caja = caja; caja.replaceChildren(); comp.__pinta(); comp.componentDidMount && comp.componentDidMount(); if (comp.__c.length) comp.__pide(); return comp; }
  return { h: h, FR: FR, C: C, monta: monta };
})();

/* MTC Player · motor de animaciones y de reproducción (sin librerías) */
(function () {
  var D = window.MTC_DATOS, TAU = Math.PI * 2;

  /* ---------- clústeres y paletas ---------- */
  var CL = {
    C01: { n: 'Planeta Tierra', c: '#00C46A', on: '#0A0A0A', p: ['#00C46A', '#B6E600', '#B9F5D0', '#00C46A', '#00603A', '*', '#00C46A', '#00BFA8'], a: ['#FFD23C', '#FF8AD0', '#2E6BFF', '#FF6A1F', '#D9C6FF'] },
    C02: { n: 'Demografía', c: '#FF1F8E', on: '#0A0A0A', p: ['#FF1F8E', '#FF6A7A', '#FFC2DF', '#FF1F8E', '#8E0050', '*', '#FF1F8E', '#D23BFF'], a: ['#FFB21F', '#2E5BFF', '#FFE3B0', '#FF4A1F', '#8FE3FF'] },
    C03: { n: 'Sociedad', c: '#FFB800', on: '#0A0A0A', p: ['#FFB800', '#FF8A00', '#FFE9A8', '#FFB800', '#A85A00', '*', '#FFB800', '#F2E200'], a: ['#FF4FA0', '#2F6BFF', '#FF3D1F', '#9A7BFF', '#18B070'] },
    C04: { n: 'Tecnología', c: '#1F6BFF', on: '#FFFFFF', p: ['#1F6BFF', '#6A4DFF', '#B5D2FF', '#1F6BFF', '#0A2499', '*', '#1F6BFF', '#00A3FF'], a: ['#FF8A3C', '#FF7AD0', '#CFFF4A', '#FFE04A', '#FF4A4A'] },
    C05: { n: 'Economía', c: '#00B8D4', on: '#0A0A0A', p: ['#00B8D4', '#00D1A7', '#B4F1F7', '#00B8D4', '#00596E', '*', '#00B8D4', '#2E8CFF'], a: ['#FFC83C', '#FFE45C', '#4A3CFF', '#FF6A2A', '#DFFF7A'] },
    C06: { n: 'Política', c: '#FF5A00', on: '#0A0A0A', p: ['#FF5A00', '#FF2E2E', '#FFD0B0', '#FF5A00', '#9A2200', '*', '#FF5A00', '#FF9A00'], a: ['#FF8AD8', '#FFE04A', '#3B4BFF', '#B8F0FF', '#8A2BFF'] }
  };
  function clDe(n) { return n === 2 ? 'C04' : n <= 6 ? 'C01' : n <= 11 ? 'C02' : n <= 16 ? 'C03' : n <= 20 ? 'C04' : n <= 25 ? 'C05' : 'C06'; }
  function kDe(n) { return n === 2 ? 0 : n === 1 ? 0 : n <= 6 ? n - 2 : n <= 11 ? n - 7 : n <= 16 ? n - 12 : n <= 20 ? n - 16 : n <= 25 ? n - 21 : n - 26; }

  /* mezcla en OKLab: los cruces de color no se ensucian */
  function lin(v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }
  function gam(v) { v = v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055; return Math.max(0, Math.min(255, Math.round(v * 255))); }
  function lab(h) {
    var r = lin(parseInt(h.substr(1, 2), 16)), g = lin(parseInt(h.substr(3, 2), 16)), b = lin(parseInt(h.substr(5, 2), 16));
    var l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b);
    return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s];
  }
  function rgb(L) {
    var l = Math.pow(L[0] + .3963377774 * L[1] + .2158037573 * L[2], 3), m = Math.pow(L[0] - .1055613458 * L[1] - .0638541728 * L[2], 3), s = Math.pow(L[0] - .0894841775 * L[1] - 1.291485548 * L[2], 3);
    return [gam(4.0767416621 * l - 3.3077115913 * m + .2309699292 * s), gam(-1.2684380046 * l + 2.6097574011 * m - .3413193965 * s), gam(-.0041960863 * l - .7034186147 * m + 1.707614701 * s)];
  }
  var LUT = {};
  function rampa(key, cols) {
    if (LUT[key]) return LUT[key];
    var L = cols.map(lab), n = L.length, css = [], px = new Uint8Array(256 * 3);
    for (var i = 0; i < 256; i++) {
      var x = i / 256 * n, a = Math.floor(x), f = x - a; f = f * f * (3 - 2 * f);
      var A = L[a % n], B = L[(a + 1) % n], c = rgb([A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f, A[2] + (B[2] - A[2]) * f]);
      css.push('rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')'); px[i * 3] = c[0]; px[i * 3 + 1] = c[1]; px[i * 3 + 2] = c[2];
    }
    return LUT[key] = { css: css, px: px, at: function (u) { return css[((Math.floor(u * 256) % 256) + 256) % 256]; } };
  }
  function rMT(n) {
    if (!n) return rampa('todas', ['#00C46A', '#FFB800', '#FF5A00', '#FF1F8E', '#6A4DFF', '#1F6BFF', '#00B8D4']);
    var c = CL[clDe(n)], k = kDe(n), p = c.p.map(function (x) { return x === '*' ? c.a[k] : x; });
    var g = p.splice(0, k); return rampa('m' + n, p.concat(g));
  }
  function rFuerte(n, claro) { /* el color del clúster vuelve entre cada tono: siempre manda */
    if (!n) return rMT(0); var c = CL[clDe(n)], k = kDe(n), p = c.p, B = c.c, q = claro ? [B, p[1], B, p[2], B, p[4], B, c.a[k], B, p[7], B, p[4]] : [B, p[1], B, p[4], B, p[7], B, c.a[k]];
    return rampa((claro ? 'l' : 'f') + n, q.concat(q.splice(0, k * 2)));
  }
  function sen(x) { return Math.sin(x); }
  function onda(x) { return .5 + .5 * Math.sin(x); }
  function suave(x) { return x * x * (3 - 2 * x); }
  function az(n) { var x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }

  /* ================= A · CÁPSULAS =================
     Cada cápsula es un círculo que se desplaza y deja rastro; el color nuevo nace en su extremo. */
  function capsula(c, x0, y0, x1, y1, r, fase, vuelta, R, paso) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.ceil(L / paso));
    for (var i = 0; i <= n; i++) {
      c.fillStyle = R.at(fase + vuelta * i / n); c.beginPath(); c.arc(x0 + dx * i / n, y0 + dy * i / n, r, 0, TAU); c.fill();
    }
    for (var j = 1; j < 9; j++) {
      c.fillStyle = R.at(fase + vuelta + .19 * suave(j / 8)); c.beginPath(); c.arc(x1, y1, r * (1 - j / 9), 0, TAU); c.fill();
    }
  }
  var CUANTAS = [5, 4, 6, 3, 7];
  function capsulas(c, w, h, t, mt, o) {
    o = o || {}; var R = rMT(o.todas ? 0 : mt), fam = o.fam != null ? o.fam : (mt - 1) % 6, k = kDe(mt), n = o.n || CUANTAS[k], v = o.v || 0;
    var s = t * .42, vert = fam === 1 || fam === 4, W = vert ? h : w, H = vert ? w : h;
    c.save();
    if (vert) { c.translate(w, 0); c.rotate(Math.PI / 2); }
    if (fam === 5) { c.translate(W / 2, H / 2); c.rotate(-.62); c.scale(.8, .8); c.translate(-W / 2, -H / 2); }
    var a = H / n, r = a / 2, m = W - a;
    for (var i = 0; i < n; i++) {
      if (o.hueco === i) continue;
      var y = a * (i + .5), q = i * 1.9 + mt * 1.37, b = onda(s * (1 + .13 * (i % 3)) + q); b = suave(b);
      b = Math.min(1, b + v * .1 * (i % 2 ? 1 : .5));
      var fase = t * .035 * (i % 2 ? 1 : -1) + i * .23 + mt * .11, dir = sen(s * .5 + q) > 0, x0, x1;
      if (fam === 0 || fam === 1) { var l = m * (.06 + .94 * b), c0 = W / 2 + sen(s * .7 + q) * (m - l) * .22; x0 = c0 - l / 2; x1 = c0 + l / 2; dir = i % 2 === 0; }
      else if (fam === 2) { var e = (i / (n - 1 || 1)); x0 = r + m * .5 * onda(s * .8 + e * 2.4); x1 = x0 + (W - r - x0) * (.12 + .88 * b); dir = true; }
      else if (fam === 3) { var l3 = m * (.08 + .92 * b); if (i % 2) { x0 = r; x1 = r + l3; } else { x0 = W - r; x1 = W - r - l3; } dir = true; }
      else if (fam === 4) {
        var cs = 2 + (i + k) % 2, u = 0; /* columnas partidas */
        var cortes = []; for (var j = 0; j < cs; j++) { cortes.push(.35 + onda(s * .9 + q + j * 2.1)); u += cortes[j]; }
        var x = 0; for (j = 0; j < cs; j++) { var seg = Math.max(a, cortes[j] / u * (W - a * 0)); if (j === cs - 1) seg = Math.max(a, W - x); capsula(c, x + r, y, Math.max(x + r, x + seg - r), y, r, fase + j * .31, .42, R, Math.max(2.5, a * .09)); x += seg; }
        continue;
      }
      else { var l5 = m * (.1 + .9 * b); x0 = r + (m - l5) * onda(s * .6 + q * 1.3); x1 = x0 + l5; dir = i % 2 === 0; }
      if (!dir) { var z = x0; x0 = x1; x1 = z; }
      capsula(c, x0, y, x1, y, r * (o.aire || 1), fase, .16 + .36 * Math.abs(x1 - x0) / W, R, Math.max(2.5, a * .085));
    }
    c.restore();
  }

  /* ================= B · PUNTOS =================
     Trama de puntos; cada megatendencia mueve el tamaño con una ecuación distinta. */
  var F = [
    function (x, y, t, k) { var d = Math.sqrt(x * x + y * y); return onda(d * (7 + 3 * k) - t * 1.5) * (1 - d * .42); },
    function (x, y, t, k) { var d = Math.sqrt(x * x + y * y), a = Math.atan2(y, x); return onda(a * (2 + k) + d * (6 + k) - t); },
    function (x, y, t, k) { var q = (Math.abs(x) + Math.abs(y)) * (5 + 1.6 * k); return onda(q - t * 1.2) * (.35 + .65 * onda((x - y) * (1.6 + k) + t * .6)); },
    function (x, y, t, k) { var d = Math.sqrt(x * x + y * y), a = Math.atan2(y, x) + t * .12, p = .32 + .5 * Math.abs(Math.cos(a * (1.5 + k))); return Math.max(0, Math.min(1, (p * (1.15 + .15 * sen(t)) - d) * 3.2 + .25)); },
    function (x, y, t, k) { var i = Math.floor((x + 1.2) * (4 + k)), e = onda(t * (.7 + az(i) * .8) + i * 2.3); return Math.max(.04, Math.min(1, (y + 1.25 - (1 - e) * 1.9) * 2)); },
    function (x, y, t, k) { return Math.pow(onda((x + y * (.5 + .4 * k)) * 5 - t * 1.1), 2.2) * (.45 + .55 * onda(y * 3 + t * .5)); },
    function (x, y, t, k) { var n = sen(x * 2.7 + t * .5) + sen(y * (2.1 + k) - t * .4) + sen((x + y) * 1.9 + t * .3) + sen(Math.sqrt(x * x + y * y + .1) * 4 - t * .6); return Math.max(0, Math.min(1, n * .28 + .45)); },
    function (x, y, t, k) { var g = 2 + k, i = Math.floor((x + 3) * g), j = Math.floor((y + 3) * g * .9); return .1 + .9 * suave(onda(t * .9 + az(i * 7 + j * 13) * TAU)); },
    function (x, y, t, k) { var s = 0; for (var i = 0; i < 2 + k; i++) { var q = t * (.4 + .12 * i) + i * 2.1, a = x - .62 * Math.cos(q), b = y - .8 * Math.sin(q * 1.3); s += .085 / (a * a + b * b + .02); } return Math.min(1, s); },
    function (x, y, t, k) { var c0 = sen(y * (2.4 + k) + t * .8) * .55; return Math.max(0, 1 - Math.abs(x - c0) * (1.5 + .3 * k)) * .95 + .06; }
  ];
  function puntos(c, w, h, t, mt, o) {
    o = o || {}; var R = rFuerte(o.todas ? 0 : mt), g = o.paso || 12, f = F[(mt - 1) % 10], k = Math.floor((mt - 1) / 10), v = o.v || 0;
    var nx = Math.floor(w / g), ny = Math.floor(h / g), ox = (w - (nx - 1) * g) / 2, oy = (h - (ny - 1) * g) / 2, e = Math.min(w, h) / 2;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var px = ox + i * g, py = oy + j * g, x = (px - w / 2) / e, y = (py - h / 2) / e, z = f(x, y, t, k);
      if (o.disco) { var d = Math.sqrt(x * x + y * y); if (d > 1) continue; }
      if (o.funde) z *= Math.min(1, (h - py) / (h * o.funde));
      var r = g * (.07 + .43 * Math.max(0, Math.min(1, z * (.9 + v * .25))));
      c.fillStyle = R.at(z * .34 + y * .12 + x * .06 + t * .02 + mt * .07); c.beginPath(); c.arc(px, py, r, 0, TAU); c.fill();
    }
  }

  /* ================= C · LUZ =================
     Campo de color de baja resolución (muy barato) visto a través de cinco vidrios distintos. */
  var G = [
    function (x, y, t) { return .5 * onda(y * 2.2 + sen(x * 2.1 + t * .5) * 1.1 + t * .3) + .5 * onda(x * 1.3 - t * .25); },
    function (x, y, t) { var a = x - .3 * sen(t * .4), b = y - .4 * Math.cos(t * .33); return Math.exp(-(a * a + b * b) * 1.5) + .35 * onda(y * 1.8 - t * .3); },
    function (x, y, t) { var d = Math.sqrt(x * x + y * y), a = Math.atan2(y, x); return onda(a + d * 2.6 - t * .45) * .7 + .3 * onda(d * 3 + t * .4); },
    function (x, y, t) { return onda(x * 1.6 + y * 2.4 + 1.3 * sen(y * 1.7 - t * .45) + t * .25); },
    function (x, y, t) { var a = x + .5 * sen(t * .31), b = y - .55, e = x - .45 * sen(t * .27 + 2), f = y + .6; return .85 * Math.exp(-(a * a + b * b) * 2) + .75 * Math.exp(-(e * e + f * f) * 1.7) + .1; },
    function (x, y, t) { return Math.abs(sen(y * 1.5 + 1.2 * sen(x * 1.4 + t * .35) - t * .2)) * .8 + .2 * onda(x * 3 + t * .5); }
  ];
  var bufs = {};
  function campo(nw, nh, t, mt, R, v) {
    var id = nw + 'x' + nh, b = bufs[id]; if (!b) { var q = document.createElement('canvas'); q.width = nw; q.height = nh; var x2 = q.getContext('2d'); b = bufs[id] = { el: q, c: x2, im: x2.createImageData(nw, nh) }; }
    var f = G[(mt - 1) % 6], d = b.im.data, p = R.px, i = 0, off = mt * .13 + t * .012;
    for (var y = 0; y < nh; y++) for (var x = 0; x < nw; x++) {
      var X = (x / nw - .5) * 2, Y = (y / nh - .5) * 2 * Math.min(1.7, nh / nw), z = f(X, Y, t, 0) * (.5 + v * .05) + off, u = z - Math.floor(z), n = Math.floor(u * 255) * 3;
      d[i++] = p[n]; d[i++] = p[n + 1]; d[i++] = p[n + 2]; d[i++] = 255;
    }
    b.c.putImageData(b.im, 0, 0); return b.el;
  }
  function luz(c, w, h, t, mt, o) {
    o = o || {}; var R = rFuerte(o.todas ? 0 : mt, true), k = kDe(mt), nw = o.fino || 48, nh = Math.max(8, Math.min(96, Math.round(nw * h / w)));
    var im = campo(nw, nh, t, mt, R, o.v || 0), i, n;
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    if (o.liso || k === 0) { c.drawImage(im, 1, 1, nw - 2, nh - 2, 0, 0, w, h); return; }
    if (k === 1) { n = o.n || 9; for (i = 0; i < n; i++) { c.drawImage(im, 1 + (nw - 2) * i / n * .72, 1, (nw - 2) * .28, nh - 2, w * i / n, 0, w / n + .6, h); } }
    else if (k === 2) { n = o.n || 11; for (i = 0; i < n; i++) { c.drawImage(im, 1, 1 + (nh - 2) * i / n * .74, nw - 2, (nh - 2) * .26, 0, h * i / n, w, h / n + .6); } }
    else if (k === 3) {
      n = o.n || 7; var M = Math.sqrt(w * w + h * h) / 2; c.drawImage(im, 1, 1, nw - 2, nh - 2, 0, 0, w, h);
      for (i = 0; i < n; i++) { var r = M * (1 - i / n), e = 1 + i * .16; c.save(); c.beginPath(); c.arc(w / 2, h * .46, r, 0, TAU); c.clip(); c.translate(w / 2, h * .46); c.rotate(i * .42); c.scale(e, e); var s = Math.max(w, h) * 1.25; c.drawImage(im, 1, 1, nw - 2, nh - 2, -s / 2, -s / 2, s, s); c.restore(); }
    } else {
      n = o.n || 10; c.save(); c.translate(w / 2, h / 2); c.rotate(-.7); var S = (w + h) * .78, a = S / n;
      for (i = 0; i < n; i++) c.drawImage(im, 1 + (nw - 2) * i / n * .7, 1, (nw - 2) * .3, nh - 2, -S / 2 + a * i, -S / 2, a + .6, S);
      c.restore();
    }
  }

  /* ================= B · DIAL =================
     30 megatendencias en una vuelta; un episodio ocupa 12 grados y el tiempo es giro. */
  function dial(c, o) {
    var cola = o.cola, i = cola.indexOf(o.mt), R = o.R, A = TAU / 30, g = o.grande, mem = o.mem;
    mem.p = mem.p || {}; for (var j = 0; j < 30; j++) { var m = cola[j], d = j - (i + o.frac); d = ((d + 15) % 30 + 30) % 30 - 15; if (mem.p[m] == null || Math.abs(d - mem.p[m]) > 29) mem.p[m] = d; else mem.p[m] += (d - mem.p[m]) * .14; }
    c.save(); c.translate(o.x, o.y); c.lineCap = 'butt';
    for (j = 0; j < 30; j++) {
      var n = cola[j], q = mem.p[n]; if (g && Math.abs(q) > 4.5) continue;
      var es = n === o.mt, a = q * A, col = CL[clDe(n)].c;
      c.save(); c.rotate(a); c.strokeStyle = col; c.lineWidth = o.gr || 5; c.beginPath(); c.moveTo(0, -R); c.lineTo(0, -R + (es ? o.largo * 1.5 : o.largo)); c.stroke();
      if (g) {
        c.fillStyle = o.tinta; c.globalAlpha = es ? 1 : .72; c.font = '15px GeistPixel'; c.textAlign = 'center'; c.fillText(('0' + n).slice(-2), 0, -R + o.largo * 1.5 + 18); c.globalAlpha = 1;
        for (var k = 1; k < 10; k++) { c.save(); c.rotate(A * k / 10); var ido = q + k / 10 <= 0 && es; c.strokeStyle = o.tinta; c.globalAlpha = ido ? 1 : .26; c.lineWidth = 1.4; c.beginPath(); c.moveTo(0, -R); c.lineTo(0, -R + (k === 5 ? 14 : 9)); c.stroke(); c.restore(); }
      }
      c.restore();
    }
    if (o.aguja) { c.strokeStyle = o.tinta; c.lineWidth = g ? 2 : 1.6; c.beginPath(); c.moveTo(0, -R - (g ? 12 : 7)); c.lineTo(0, -R + o.largo * (g ? 1.5 : 1)); c.stroke(); }
    c.restore();
  }
  function tramado(c, w, h, col) { /* velo de medio tono: el blanco sube en puntos */
    var g = 7, f = 0; c.fillStyle = col;
    for (var y = 0; y < h + g; y += g * .5, f++) { var u = y / h, r = g * Math.pow(u, 1.25) * 1.05; if (r < .3) continue; if (r > g * .72) { c.fillRect(0, y - g * .5, w, h - y + g); return; } for (var x = f % 2 ? g / 2 : 0; x <= w; x += g) { c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); } }
  }

  /* ---------- lienzos: un solo reloj de animación para todos ---------- */
  var vivos = [], quieto = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false }, corre = false, io = null;
  if (window.IntersectionObserver) io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.target.__mtc) e.target.__mtc.ve = e.isIntersecting; }); }, { rootMargin: '80px' });
  function cuadro(ms) {
    corre = false; if (!vivos.length) return;
    for (var i = 0; i < vivos.length; i++) {
      var L = vivos[i], el = L.el; if (!L.ve || !el.isConnected) continue;
      var desp = L.comp.r ? L.comp.r.despierto : false, cada = quieto.matches ? 500 : desp ? 15 : (L.lento || 66);
      if (ms - L.ms < cada) continue; L.ms = ms;
      var w = el.clientWidth, h = el.clientHeight; if (!w || !h) continue;
      var d = desp ? Math.min(2, window.devicePixelRatio || 1) : Math.min(1.5, window.devicePixelRatio || 1);
      if (d < 1.5 && !L.lento) d = 1.5;
      var W = Math.round(w * d), H = Math.round(h * d); if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
      var c = el.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
      L.fn(c, w, h, quieto.matches ? 7 : ms / 1000 + 40);
    }
    pedir();
  }
  function pedir() { if (!corre) { corre = true; requestAnimationFrame(cuadro); } }
  function lienzo(comp, clave, fn, lento) {
    comp.__l = comp.__l || {}; if (comp.__l[clave]) return comp.__l[clave];
    var L = null;
    return comp.__l[clave] = function (el) {
      if (L) { vivos.splice(vivos.indexOf(L), 1); if (io) io.unobserve(L.el); L = null; }
      if (el) { L = { el: el, fn: fn, comp: comp, ms: -999, ve: true, lento: lento }; el.__mtc = L; vivos.push(L); if (io) io.observe(el); pedir(); }
    };
  }

  /* ---------- textos y tiempos ---------- */
  function guion(mt) {
    var g = guion['g' + mt]; if (g) return g;
    /* el guion exacto de la voz; los segundos de cada palabra vienen medidos en su audio */
    var ps = D.guion[mt], pal = [], tp = D.tt[mt], i, ult = ps.length - 1, jin = D.jin[mt], cie = D.cie[mt];
    ps.forEach(function (p, n) { p.split(' ').forEach(function (w) { pal.push([w, n]); }); });
    /* frases cortas: cortan en punto, o en coma si ya van largas */
    var fr = [], ini = 0;
    function parte(a, b) {
      var n = b - a + 1, ch = 0; for (var i = a; i <= b; i++) ch += pal[i][0].length + 1;
      if (n <= 15 && ch <= 84) { fr.push([a, b]); return; }
      var m = (a + b - 1) / 2, mejor = 1e9, c = a; for (i = a + 2; i < b - 1; i++) { var k = Math.abs(i - m) - (/,$/.test(pal[i][0]) ? 5 : 0) - (/^(y|que|con|en|para|sino|pero|hasta|donde|quién|cómo|se|como|por|e|del?|and|but|or|of|to|in|for|with|from|that|which|who|as|by|than|on|at|because|while)$/i.test(pal[i + 1][0]) ? 2 : 0) + (/^(de|la|el|un|una|en|y|a|los|las|con|que|del|por|se|al|su|no|o|es|más|sin|lo|para|solo)$/i.test(pal[i][0]) ? 4 : 0); if (k < mejor) { mejor = k; c = i; } }
      parte(a, c); parte(c + 1, b);
    }
    for (i = 0; i < pal.length; i++) if (!pal[i + 1] || pal[i + 1][1] !== pal[i][1] || (/[.?:;]»?$/.test(pal[i][0]) && i - ini > 1)) { parte(ini, i); ini = i + 1; }
    var col = pal.findIndex(function (x) { return x[1] === ult; });
    return guion['g' + mt] = { ps: ps, pal: pal, t: tp, fr: fr, jin: jin, cie: cie, col: tp[col] };
  }
  function indice(g, t) { var a = 0, b = g.t.length; while (a < b) { var m = (a + b) >> 1; if (g.t[m] <= t) a = m + 1; else b = m; } return a - 1; }
  function trozo(g, a, b) { var s = []; for (var i = a; i <= b; i++) s.push(g.pal[i][0]); return s.join(' '); }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  /* ---------- reproductor ---------- */
  var CORTE = 'mp/paso.mp3?v=1';
  function Repro(comp, ini) {
    var me = this; me.comp = comp; me.despierto = false; me.audio = null; me.previo = null;
    me.orden = []; for (var i = 1; i <= 30; i++) me.orden.push(i);
    comp.state = { pan: ini.pan, modo: ini.modo, mt: ini.mt || 6, t: ini.suena ? 14.4 : 0, suena: !!ini.suena, azar: !!ini.azar, rep: 0, vel: 1, noche: 0, cola: me.orden.slice(), paso: 0, desde: 'ficha' };
    if (ini.azar) comp.state.cola = me.baraja(comp.state.mt);
  }
  Repro.prototype = {
    baraja: function (mt) { var r = this.orden.filter(function (x) { return x !== mt; }), s = 20261229 + mt; for (var i = r.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = s % (i + 1), z = r[i]; r[i] = r[j]; r[j] = z; } return [mt].concat(r); },
    monta: function () { var me = this; me.tic = setInterval(function () { me.late(); }, 100); },
    desmonta: function () { clearInterval(this.tic); if (this.audio) { this.audio.pause(); this.audio.src = ''; } },
    toca: function () { if (!this.despierto) { this.despierto = true; this.ult = Date.now(); } },
    set: function (o) { this.comp.setState(o); },
    dur: function (mt) { return D.dur[(mt || this.comp.state.mt) - 1]; },
    /* ---- audio real: un solo elemento para todo el sitio ---- */
    oido: function () {
      if (this.audio) return this.audio; var me = this, a = this.audio = MTC.au(), c = this.comp, esp = 0, muerto = 0;
      function quita() { clearTimeout(esp); clearTimeout(muerto); esp = muerto = 0; if (c.state.carga === 1) me.set({ carga: 0 }); }
      function espera() { if (!esp && !a.paused) esp = setTimeout(function () { esp = 0; if (c.state.suena && !c.state.paso && a.readyState < 3) { me.set({ carga: 1 }); clearTimeout(muerto); muerto = setTimeout(function () { muerto = 0; if (c.state.carga === 1) falla(); }, 25000); } }, 350); }
      function falla() { clearTimeout(esp); clearTimeout(muerto); esp = muerto = 0; if (!a.__f) return; if (a.__f === 'paso') { a.__f = ''; if (!c.state.paso && c.state.suena) me.acaba(); return; } a.__f = ''; if (!c.state.suena && !c.state.carga) return; MTC.cuenta('sin-audio', c.state.mt); me.set({ carga: 2, suena: false }); }
      a.addEventListener('loadedmetadata', function () { if (a.__k != null) { var k = a.__k; a.__k = null; if (k > 0) try { a.currentTime = k; } catch (e) { } } });
      a.addEventListener('waiting', espera); a.addEventListener('loadstart', espera); ['playing', 'canplay', 'canplaythrough'].forEach(function (x) { a.addEventListener(x, quita); }); a.addEventListener('error', falla);
      /* pausa que llega de fuera: audífonos, llamada, otra app */
      a.addEventListener('pause', function () { if (a.paused && !a.ended && a.__f && c.state.suena && !c.state.paso) me.set({ suena: false }); });
      a.addEventListener('play', function () { if (!c.state.suena && !c.state.paso && !a.paused && a.__f === MTC.archivo(c.state.mt)) me.set({ suena: true }); });
      a.addEventListener('timeupdate', function () { if (document.hidden) c.r.late(); }); a.addEventListener('ended', function () { if (a.__f === MTC.archivo(c.state.mt)) me.corte(); else if (a.__f === 'paso') { a.__f = ''; if (!c.state.paso && c.state.suena) me.acaba(); } });
      try { fetch(CORTE); } catch (e) { }
      return a;
    },
    lleva: function (t) { var a = this.audio; if (!a) return; if (a.readyState > 0) { a.__k = null; try { a.currentTime = t; } catch (e) { } } else a.__k = t; },
    /* sonido de corte entre episodios (30-12-2026): sale por el mismo elemento de audio, para que también suene con el teléfono bloqueado.
       Con la pantalla a la vista suena durante el paso; si no hay paso, primero el sonido y luego el episodio */
    corte: function () {
      var me = this, a = me.audio, c = me.comp, s = c.state, L = c.mias, suyas = s.soloM && L.length > 1 && L.indexOf(s.mt) >= 0;
      if (s.rep === 2 || (s.rep === 0 && (suyas ? L.indexOf(s.mt) === L.length - 1 : (s.azar ? s.cola : me.orden).indexOf(s.mt) === 29))) { me.acaba(); return; }
      function suena() { a.__f = 'paso'; a.__k = null; a.src = CORTE; a.defaultPlaybackRate = a.playbackRate = 1; var p = a.play(); if (p && p.catch) p.catch(function () { if (a.__f === 'paso') { a.__f = ''; if (!c.state.paso && c.state.suena) me.acaba(); } }); }
      if (quieto.matches || document.hidden || (!MTC.esc && s.pan !== 'player') || !MTC.abierto) { suena(); return; }
      me.acaba(); suena();
    },
    acaba: function () { var s = this.comp.state, L = this.comp.mias, suyas = s.soloM && L.length > 1 && L.indexOf(s.mt) >= 0; if (s.rep === 2) { this.busca(0); this.suenaReal(true); } else if (s.rep === 0 && (suyas ? L.indexOf(s.mt) === L.length - 1 : (s.azar ? s.cola : this.orden).indexOf(s.mt) === 29)) { this.set({ suena: false, t: 0 }); this.suenaReal(false); } else this.avanza(1, true); },
    late: function () {
      var s = this.comp.state, a = Date.now(), d = (a - (this.ult || a)) / 1000, u = this.audio, t; this.ult = a;
      if (!this.despierto || !s.suena || s.paso) return;
      if (this.fin && a > this.fin) { this.fin = 0; this.set({ suena: false, noche: 0 }); this.suenaReal(false); return; }
      if (MTC.suena6()) { if (!u || u.paused || u.ended || u.__k != null || u.readyState < 2 || u.__f !== MTC.archivo(s.mt)) return; t = u.currentTime; }
      else { t = s.t + d * s.vel; if (t >= this.dur() - .05) { this.acaba(); return; } }
      this.set({ t: Math.min(t, this.dur()) });
    },
    suenaReal: function (si) {
      var s = this.comp.state, me = this, a, f; if (!MTC.suena6()) return; a = this.oido(); if (!si) { a.pause(); return; }
      f = MTC.archivo(s.mt); if (a.__f !== f) { a.__f = f; a.__k = null; a.src = f; }
      if (Math.abs((a.__k != null ? a.__k : a.currentTime) - s.t) > .4 || a.ended) this.lleva(s.t);
      a.defaultPlaybackRate = a.playbackRate = s.vel; var p = a.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError' && a.paused) me.set({ suena: false }); });
    },
    alterna: function () { this.toca(); var v = !this.comp.state.suena; this.comp.setState({ suena: v }, this.suenaReal.bind(this, v)); },
    pausaReal: function () { this.suenaReal(this.comp.state.suena); },
    busca: function (t) { this.toca(); t = Math.max(0, Math.min(this.dur() - 1, t)); var me = this; this.comp.setState({ t: t }, function () { if (me.audio && me.audio.__f === MTC.archivo(me.comp.state.mt)) me.lleva(t); }); },
    pon: function (mt, o) { this.toca(); var me = this, n = Object.assign({ mt: mt, t: 0, suena: true, paso: 0, carga: 0 }, o || {}); this.comp.setState(n, function () { me.suenaReal(n.suena); }); },
    vecino: function (d) { var s = this.comp.state, c = s.azar ? s.cola : this.orden, i = c.indexOf(s.mt); return c[(i + d + 30) % 30]; },
    avanza: function (d, solo) {
      this.toca(); var me = this, s = this.comp.state, n = this.vecino(d); if (s.paso) return;
      if (d < 0 && s.t > 4) { this.busca(0); return; }
      if (this.audio) this.audio.pause();
      if (quieto.matches || s.pan !== 'player') { this.pon(n, { suena: s.suena || !!solo }); return; }
      this.set({ paso: d }); setTimeout(function () { me.pon(n, { suena: s.suena || !!solo }); }, 620);
    },
    giro: function () { /* arrastrar el dial: 12 grados son un episodio */
      var me = this, ini = null; if (this._g) return this._g;
      return this._g = {
        baja: function (e) { me.toca(); var r = e.currentTarget.getBoundingClientRect(), s = me.comp.state; ini = { x: e.clientX, k: 390 / r.width, p: s.t / me.dur() }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); if (me.audio) me.audio.pause(); },
        mueve: function (e) { if (!ini) return; var p = ini.p - (e.clientX - ini.x) * ini.k / 69; if (p < 0 || p >= 1) { var n = me.vecino(p < 0 ? -1 : 1); ini.x = e.clientX; ini.p = p < 0 ? .985 : 0; me.comp.setState({ mt: n, t: ini.p * me.dur(n) }); return; } me.comp.setState({ t: p * me.dur() }); },
        sube: function () { if (!ini) return; ini = null; me.pausaReal(); }
      };
    },
    azar: function (v) { this.toca(); this.set({ azar: v, cola: v ? this.baraja(this.comp.state.mt) : this.orden.slice() }); },
    voz: function () { var s = this.comp.state; if (!s.suena) return .15; return (+D.voz[s.mt].charAt(Math.floor(s.t * 8)) || 0) / 9; },
    /* valores comunes a las tres opciones */
    vals: function () {
      var me = this, s = this.comp.state, mt = s.mt, cl = CL[clDe(mt)], g = guion(mt), i = indice(g, s.t), du = this.dur(), sg = this.vecino(1), cs = CL[clDe(sg)], an = this.vecino(-1), ca = CL[clDe(an)];
      var p = i < 0 ? 0 : g.pal[i][1], fr = 0; while (fr < g.fr.length - 1 && g.fr[fr][1] < i) fr++;
      var F0 = g.fr[fr], base = 0, pars = g.ps.map(function (tx, n) {
        var k = tx.split(' ').length, a = base, b = base + k - 1; base += k;
        var hasta = Math.min(b, i);
        return { leido: hasta >= a ? trozo(g, a, Math.max(a, hasta)) + ' ' : '', falta: hasta < b ? trozo(g, Math.max(a, hasta + 1), b) : '', op: n === p ? 1 : n < p ? .66 : .9, ir: function () { me.busca(g.t[a]); } };
      });
      var abre = function (o) { me.toca(); me.set(Object.assign({ desde: s.pan === 'menu' || s.pan === 'ficha' ? s.pan : s.desde }, o)); };
      return {
        mt: mt, id: 'MT' + ('0' + mt).slice(-2), num: ('0' + mt).slice(-2), rotulo: 'MT' + ('0' + mt).slice(-2) + ' · ' + cl.n.toUpperCase(), nombre: D.es[mt - 1], img: D.img[mt - 1], def: D.texto['MT' + ('0' + mt).slice(-2)][mt === 6 ? 2 : 1], preg: D.texto['MT' + ('0' + mt).slice(-2)].slice(-1)[0], alt: 'Imagen de la megatendencia ' + D.es[mt - 1],
        color: cl.c, sobre: cl.on, cluster: cl.n, CLUSTER: cl.n.toUpperCase(), min: Math.round(du / 60) + ' MIN', t: s.t, dur: du, pct: s.t / du, pctw: (s.t / du * 100).toFixed(2) + '%', ya: mmss(s.t), falta: '-' + mmss(du - s.t), total: mmss(du),
        sig: D.es[sg - 1], sigId: 'MT' + ('0' + sg).slice(-2), sigNum: ('0' + sg).slice(-2), sigColor: cs.c, sigSobre: cs.on, sigMin: Math.round(D.dur[sg - 1] / 60) + ' MIN', ant: D.es[an - 1], antColor: ca.c,
        suena: s.suena, pausa: !s.suena, iconoTxt: s.suena ? 'Pausar' : 'Reproducir', azar: s.azar, enOrden: !s.azar, ordenTxt: s.azar ? 'AL AZAR' : 'EN ORDEN', pos: (s.azar ? s.cola : this.orden).indexOf(mt) + 1,
        rep: s.rep, repTxt: ['REPETIR: NO', 'REPETIR TODAS', 'REPETIR ESTA'][s.rep], repUno: s.rep === 2, repOp: s.rep ? 1 : .45, azarOp: s.azar ? 1 : .45, velTxt: MTC.len === 'en' ? s.vel + '×' : (s.vel + '×').replace('.', ','), nocheTxt: s.noche ? s.noche + '′' : '', noche: s.noche, sinNoche: !s.noche, nocheOp: s.noche ? 1 : .55,
        pars: pars, frLeido: i >= F0[0] ? trozo(g, F0[0], Math.min(i, F0[1])) + ' ' : '', frFalta: i < F0[1] ? trozo(g, Math.max(F0[0], i + 1), F0[1]) : '', frN: fr, frAntes: fr > 0 ? trozo(g, g.fr[fr - 1][0], g.fr[fr - 1][1]) : '', frAntes2: fr > 1 ? trozo(g, g.fr[fr - 2][0], g.fr[fr - 2][1]) : '',
        esMenu: s.pan === 'menu', esFicha: s.pan === 'ficha', esPlayer: s.pan === 'player', esLista: s.pan === 'lista', mini: s.pan === 'menu' && !!this.activo,
        mTexto: s.modo === 'texto', mPortada: s.modo === 'portada', mColor: s.modo === 'color', paso: s.paso,
        play: function () { me.activo = true; me.alterna(); }, sigue: function () { me.avanza(1); }, atras: function () { me.avanza(-1); }, mas15: function () { me.busca(s.t + 15); }, menos15: function () { if (s.t < 2) me.avanza(-1); else me.busca(s.t - 15); },
        mueve: function (e) { me.busca(+e.target.value / 1000 * du); }, rango: Math.round(s.t / du * 1000),
        ponOrden: function () { me.azar(false); }, ponAzar: function () { me.azar(true); }, cambiaOrden: function () { me.azar(!s.azar); }, repite: function () { me.toca(); me.set({ rep: (s.rep + 1) % 3 }); },
        veloz: function () { me.toca(); var v = [1, 1.25, 1.5, .8], n = v[(v.indexOf(s.vel) + 1) % 4]; me.set({ vel: n }); if (me.audio) me.audio.defaultPlaybackRate = me.audio.playbackRate = n; }, dormir: function () { me.toca(); var v = [0, 15, 30, 60]; var n = v[(v.indexOf(s.noche) + 1) % 4]; me.fin = n ? Date.now() + n * 60000 : 0; me.set({ noche: n }); },
        vTexto: function () { me.toca(); me.set({ modo: 'texto' }); }, vPortada: function () { me.toca(); me.set({ modo: 'portada' }); }, vColor: function () { me.toca(); me.set({ modo: 'color' }); },
        aLista: function () { abre({ pan: 'lista' }); }, aPlayer: function () { abre({ pan: 'player' }); }, aMenu: function () { abre({ pan: 'menu' }); }, aFicha: function () { abre({ pan: 'ficha' }); }, cierra: function () { me.toca(); me.activo = true; me.set({ pan: s.desde }); },
        abre1: function () { me.activo = true; if (s.suena) abre({ pan: 'player' }); else me.alterna(); },
        escuchaTodas: function () { me.activo = true; abre({ pan: 'player', modo: 'color', mt: s.mt, suena: true }); me.despierto = true; setTimeout(function () { me.pausaReal(); }, 0); },
        escucha: function () { me.activo = true; if (s.suena && me.despierto) { abre({ pan: 'player' }); } else { me.toca(); me.comp.setState({ suena: true, desde: 'ficha' }, function () { me.suenaReal(true); }); } },
        filas: (s.azar ? s.cola : this.orden).map(function (n, x) { var c = CL[clDe(n)]; return { n: n, num: ('0' + n).slice(-2), nombre: D.es[n - 1], min: mmss(D.dur[n - 1]), color: c.c, sobre: c.on, k: kDe(n), es: n === mt, no: n !== mt, largo: D.dur[n - 1], x: x, va: function () { me.activo = true; me.pon(n, { pan: 'player' }); } }; }),
        clus: ['C01', 'C02', 'C03', 'C04', 'C05', 'C06'].map(function (c, n) { return { n: CL[c].n, c: CL[c].c, id: 'C0' + (n + 1) + ' · 5 MT' }; })
      };
    }
  };
  window.MTC = { D: D, CL: CL, clDe: clDe, kDe: kDe, rMT: rMT, rFuerte: rFuerte, rampa: rampa, capsulas: capsulas, capsula: capsula, puntos: puntos, dial: dial, tramado: tramado, luz: luz, lienzo: lienzo, Repro: Repro, guion: guion, mmss: mmss };
})();

(function (S) { MTC.au = S.au; MTC.archivo = S.archivo; MTC.suena6 = S.suena; MTC.cuenta = S.cuenta; MTC.enlace = S.enlace; MTC.fuentes = S.fuentes; MTC.alMenu = S.menu; var a = document.createElement("audio"), si = !!(a.webkitShowPlaybackTargetPicker || (a.remote && a.remote.prompt)); MTC.hayAlt = function () { return si; }; })(window.MTC_SITIO);

/* MTC Player · ronda 2: la misma coreografía de cápsulas en tres materiales (color, pétalo, luz) */
(function () {
  var M = window.MTC, TAU = Math.PI * 2;
  function sen(x) { return Math.sin(x); }
  function onda(x) { return .5 + .5 * Math.sin(x); }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function hex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mezcla(a, b, f) { a = hex(a); b = hex(b); return 'rgb(' + a.map(function (x, i) { return Math.round(x + (b[i] - x) * f); }).join(',') + ')'; }
  function fino(n) { /* el acento es 1 de cada 12 tonos y siempre va entre dos del clúster */
    if (!n) return M.rMT(0); var c = M.CL[M.clDe(n)], k = M.kDe(n), B = c.c, p = c.p, q = [B, p[1], B, p[4], B, p[7], B, p[1], B, c.a[k], B, p[7]];
    return M.rampa('r2' + n, q.concat(q.splice(0, k * 2)));
  }

  /* ---------- coreografía: 6 familias x 5 temperamentos = 30 ---------- */
  var CU = [3, 4, 5, 3, 6], AI = [.92, .74, .84, .6, .66];
  function segs(mt, t, W, H, o) {
    o = o || {}; var fam = o.fam != null ? o.fam : (mt - 1) % 6, k = M.kDe(mt), n = o.n || CU[k], s = t * .3, v = o.v || 0, vert = fam === 1 || fam === 4, w = vert ? H : W, h = vert ? W : H, out = [];
    var esc = fam === 5 ? .78 : 1, a = h / n, r = a / 2 * (o.aire || AI[k]), m = w - 2 * r;
    for (var i = 0; i < n; i++) {
      var y = a * (i + .5), q = i * 1.9 + mt * 1.37, b = Math.min(1, suave(onda(s * (1 + .11 * (i % 3)) + q)) + v * .08), x0, x1, L = [];
      if (fam < 2) { var l = m * (.03 + .97 * b), c0 = w / 2 + sen(s * .7 + q) * (m - l) * .2; x0 = c0 - l / 2; x1 = c0 + l / 2; if (i % 2) { var z = x0; x0 = x1; x1 = z; } L.push([x0, x1]); }
      else if (fam === 2) { x0 = r + m * .55 * onda(s * .8 + i / n * 2.6); L.push([x0, x0 + (w - r - x0) * (.05 + .95 * b)]); }
      else if (fam === 3) { l = m * (.03 + .97 * b); L.push(i % 2 ? [r, r + l] : [w - r, w - r - l]); }
      else if (fam === 4) { var c1 = r * 2 + (w - 4 * r) * (.2 + .6 * onda(s * .9 + q)); L.push([r, Math.max(r, c1 - r)]); L.push([w - r, Math.min(w - r, c1 + r + a * .12)]); }
      else { l = m * (.04 + .96 * b); x0 = r + (m - l) * onda(s * .6 + q * 1.3); L.push(i % 2 ? [x0, x0 + l] : [x0 + l, x0]); }
      L.forEach(function (p, j) {
        var g = { x0: p[0], y0: y, x1: p[1], y1: y, r: r, fase: t * .022 * (i % 2 ? 1 : -1) + i * .21 + j * .33 + mt * .11, l: Math.abs(p[1] - p[0]) / w };
        if (vert) { var u = g.x0; g.x0 = g.y0; g.y0 = u; u = g.x1; g.x1 = g.y1; g.y1 = u; }
        if (fam === 5) { [['x0', 'y0'], ['x1', 'y1']].forEach(function (e) { var X = (g[e[0]] - W / 2) * esc, Y = (g[e[1]] - H / 2) * esc, c = Math.cos(-.62), d = Math.sin(-.62); g[e[0]] = W / 2 + X * c - Y * d; g[e[1]] = H / 2 + X * d + Y * c; }); g.r = r * esc; }
        out.push(g);
      });
    }
    return out;
  }

  /* ---------- 1 · color: cápsula de degradado continuo ---------- */
  function capsula(c, x0, y0, x1, y1, r, fase, vuelta, R) {
    var dx = x1 - x0, dy = y1 - y0, L = Math.sqrt(dx * dx + dy * dy), paso = Math.max(.8, r * .045), n = Math.max(1, Math.ceil(L / paso)), i;
    for (i = 0; i <= n; i++) { c.fillStyle = R.at(fase + vuelta * i / n); c.beginPath(); c.arc(x0 + dx * i / n, y0 + dy * i / n, r, 0, TAU); c.fill(); }
    for (i = 1; i < 18; i++) { c.fillStyle = R.at(fase + vuelta + .15 * suave(i / 17)); c.beginPath(); c.arc(x1, y1, r * (1 - i / 18), 0, TAU); c.fill(); }
  }
  function color(c, w, h, t, mt, o) { o = o || {}; var R = fino(o.todas ? 0 : mt); segs(mt, t, w, h, o).forEach(function (g) { capsula(c, g.x0, g.y0, g.x1, g.y1, g.r, g.fase, .12 + .3 * g.l, R); }); }

  /* ---------- 2 · pétalos ---------- */
  function petalo(c, x, y, an, al) { al /= 2; c.beginPath(); c.moveTo(x, y - al); c.quadraticCurveTo(x + an, y, x, y + al); c.quadraticCurveTo(x - an, y, x, y - al); c.fill(); }
  var EN = [
    function (u, t) { return .25 + .75 * Math.pow(sen(u * Math.PI), 1.4) * (.75 + .25 * sen(t + u * 7)); },
    function (u, t) { return .16 + .84 * Math.pow(Math.abs(sen(u * TAU + t * .35)), 1.3); },
    function (u, t) { return .14 + .86 * suave(onda(u * 9 - t * .9)) * (.4 + .6 * u); },
    function (u, t) { return .15 + .85 * Math.pow(onda(u * 13 + t * .7) * onda(u * 5 - t * .5), .7); },
    function (u, t) { var d = Math.abs(u - .5 - .28 * sen(t * .45)); return .13 + .87 * Math.exp(-d * d * 22); },
    function (u, t) { return .14 + .86 * suave(onda(u * 4.2 + t * .6)) * (.7 + .3 * onda(u * 17 - t)); }
  ];
  var bl = null;
  function resplandor(c, w, h, pinta, f) { /* desenfoque barato: reducir y ampliar */
    pinta(); var el = c.canvas; if (!bl) { bl = document.createElement('canvas'); } var W = Math.max(6, Math.round(w / 15)), H = Math.max(4, Math.round(h / 15)); bl.width = W; bl.height = H;
    var b = bl.getContext('2d'); b.imageSmoothingQuality = 'high'; b.drawImage(el, 0, 0, W, H); c.clearRect(0, 0, w, h); c.imageSmoothingQuality = 'high'; c.globalAlpha = f || .8; c.drawImage(bl, 0, 0, w, h); c.globalAlpha = 1; pinta();
  }
  function petalos(c, w, h, t, mt, o) {
    o = o || {}; var R = fino(o.todas ? 0 : mt), f = EN[(mt - 1) % 6], k = M.kDe(mt), v = o.v || 0, s = t * .8, esc = Math.min(w, h) / 330;
    resplandor(c, w, h, function () {
      c.globalAlpha = o.alfa || .8; var i, n, u, j;
      function fila(y, al, n, x0, x1, d) { var p = (x1 - x0) / n; for (i = 0; i < n; i++) { u = (i + .5) / n; var e = f(u, s + d, mt) * (.86 + v * .2), b = suave(Math.min(u, 1 - u) * 7); c.fillStyle = R.at(u * .42 + d * .13 + t * .02 + mt * .07); petalo(c, x0 + p * (i + .5), y, p * (.34 + .92 * b), al * Math.max(.08, e)); } }
      if (k === 0) fila(h / 2, h * .92, 19, w * .06, w * .94, 0);
      else if (k === 1) { fila(h * .29, h * .5, 23, w * .06, w * .94, 0); fila(h * .73, h * .42, 23, w * .06, w * .94, 2.1); }
      else if (k === 2) { n = 22; var Q = Math.min(w, h) * .5; for (i = 0; i < n; i++) { u = i / n; var a = u * TAU + t * .05, e = f(u < .5 ? u * 2 : 2 - u * 2, s, mt) * (.9 + v * .15), l = Q * (.3 + .66 * e); c.save(); c.translate(w / 2, h / 2); c.rotate(a); c.fillStyle = R.at((u < .5 ? u : 1 - u) * .8 + t * .02 + mt * .07); petalo(c, 0, -Q * .13 - l / 2, 23 * esc, l); c.restore(); } }
      else if (k === 3) { for (j = 0; j < 4; j++) fila(h * (.14 + .24 * j), h * .3, 15, w * .06, w * .94, j * 1.3); }
      else { n = 27; for (i = 0; i < n; i++) { u = i / (n - 1); var A = -1.18 + 2.36 * u, e2 = f(u < .5 ? u * 2 : 2 - u * 2, s, mt) * (.9 + v * .15), r0 = Math.min(h * .98, w * .98), an = A * .74, lim = Math.min(h * .93, w * .49 / Math.max(.2, Math.abs(sen(an)))), l2 = Math.max(12 * esc, (lim - r0 * .2) * (.3 + .7 * e2) * (.45 + .55 * Math.cos(an * 1.35))); c.save(); c.translate(w / 2, h * 1.02); c.rotate(A * .74); c.fillStyle = R.at((u < .5 ? u : 1 - u) * .7 + t * .02 + mt * .07); petalo(c, 0, -r0 * .2 - l2 / 2, 19 * esc, l2); c.restore(); } }
      c.globalAlpha = 1;
    }, o.halo);
  }
  /* onda de avance: usa el volumen real de la voz, ya calculado */
  function perfil(mt, n) { var id = 'p' + mt + '_' + n; if (perfil[id]) return perfil[id]; var a = [], z = M.D.voz[mt]; for (var i = 0; i < n; i++) { if (z) { var p = Math.floor(i / n * z.length), q = Math.floor((i + 1) / n * z.length), s = 0; for (var j = p; j < q; j++) s += +z[j]; a.push(.3 + .7 * Math.pow(s / (q - p) / 9, 1.6)); } else a.push(.34 + .62 * Math.abs(sen(i * 1.7 + mt) * sen(i * .43 + mt * 2.1))); } return perfil[id] = a; }
  function avance(c, w, h, t, mt, pct, o) {
    var n = o.n || 30, a = perfil(mt, n), R = fino(o.todas ? 0 : mt); c.save(); if (!o.quieta) { c.translate(11, 0); w -= 22; } var p = w / n, X = w * pct;
    function capa(si) { for (var i = 0; i < n; i++) { var x = p * (i + .5), b = suave(Math.min(i + .8, n - i - .2) / 5), al = h * .9 * a[i] * (.55 + .45 * b); c.fillStyle = si ? R.at(i / n * .55 + t * .03 + mt * .07) : o.vidrio; c.globalAlpha = si ? .86 : 1; petalo(c, x, h / 2, p * (.3 + .85 * b), al); } c.globalAlpha = 1; }
    capa(false); if (!o.quieta) { c.save(); c.beginPath(); c.rect(-11, 0, X + 11, h); c.clip(); capa(true); c.restore(); c.fillStyle = o.tinta; c.fillRect(X - .5, 0, 1, h); c.beginPath(); c.arc(X, h / 2, 10, 0, TAU); c.fillStyle = o.cuenta; c.fill(); c.lineWidth = 1; c.strokeStyle = o.tinta; c.stroke(); c.beginPath(); c.arc(X, h / 2, 2.6, 0, TAU); c.fillStyle = o.tinta; c.fill(); }
    else { capa(true); }
    c.restore();
  }

  /* ---------- 3 · puntos de luz ---------- */
  function luces(c, w, h, t, mt, o) {
    o = o || {}; var g = o.paso || 11, R = fino(o.todas ? 0 : mt), S = segs(mt, t, w * .86, h * .86, o), nx = Math.floor(w / g), ny = Math.floor(h / g), ox = (w - (nx - 1) * g) / 2, oy = (h - (ny - 1) * g) / 2, v = o.v || 0;
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
      var x = ox + i * g, y = oy + j * g, X = x - w * .07, Y = y - h * .07, b = 0, col = 0;
      for (var k = 0; k < S.length; k++) { var s = S[k], dx = s.x1 - s.x0, dy = s.y1 - s.y0, L = dx * dx + dy * dy, u = L ? Math.max(0, Math.min(1, ((X - s.x0) * dx + (Y - s.y0) * dy) / L)) : 0, ex = X - s.x0 - dx * u, ey = Y - s.y0 - dy * u, d = Math.sqrt(ex * ex + ey * ey), q = suave(1.25 - d / s.r) * (.35 + .65 * u); if (q > b) { b = q; col = s.fase + u * (.12 + .3 * s.l) + .1 * (1 - d / s.r); } }
      if (b < .03) { c.fillStyle = o.apagado || 'rgba(255,255,255,.13)'; c.beginPath(); c.arc(x, y, g * .07, 0, TAU); c.fill(); }
      else { c.globalAlpha = .42 + .58 * b; c.fillStyle = b > .93 ? '#FFFFFF' : R.at(col); c.beginPath(); c.arc(x, y, g * (.09 + (.3 + v * .07) * b), 0, TAU); c.fill(); c.globalAlpha = 1; }
    }
  }

  /* ---------- el icono: un «play» hecho del propio material; al sonar, el mismo dibujo late ---------- */
  function icono(c, w, h, t, mt, o) {
    var m = o.mem, k = m.k = (m.k == null ? (o.suena ? 1 : 0) : m.k + ((o.suena ? 1 : 0) - m.k) * .16), v = m.v = (m.v || 0) + ((o.voz || 0) - (m.v || 0)) * .3, R = fino(o.todas ? 0 : mt), x = w / 2, y = h / 2, e = o.esc || 1, i;
    if (o.tipo === 'capsulas') { var A = [9.6, 6.9, 4, 1], B = [.5, 1, .75, .45]; for (i = 0; i < 4; i++) { var al = (A[i] * (1 - k) + k * (1.2 + 9.5 * B[i] * (.2 + .8 * v) * (.6 + .4 * sen(t * 7 + i * 2)))) * e; capsula(c, x + (i - 1.32) * 6.1 * e, y + al, x + (i - 1.32) * 6.1 * e, y - al, 2.5 * e, t * .06 + i * .13 + mt * .11, .2, R); } }
    else if (o.tipo === 'petalos') { var P = [25, 20, 14.5, 9, 4]; for (i = 0; i < 5; i++) { var l = (P[i] * (1 - k) + k * (5 + 21 * [.45, .8, 1, .7, .4][i] * (.25 + .75 * v) * (.7 + .3 * sen(t * 6 + i * 1.6)))) * e; c.globalAlpha = .92; c.fillStyle = R.at(i * .1 + t * .05 + mt * .07); petalo(c, x + (i - 1.8) * 5.4 * e, y, 4.6 * e, l); } c.globalAlpha = 1; }
    else { var N = [4, 3, 2, 1]; for (i = 0; i < 4; i++) for (var j = 0; j < 4; j++) { var off = (4 - N[i]) / 2, enPlay = j < N[i] ? 1 : 0, yy = y + ((enPlay ? j + off : j) * (1 - k) + j * k - 1.5) * 5.4 * e, sube = (3.5 - j) / 4 < .25 + v * [.6, 1, .75, .5][i] * (.65 + .35 * sen(t * 6 + i * 2)) ? 1 : .22, a = enPlay * (1 - k) + sube * k; if (a < .03) continue; c.globalAlpha = a; c.fillStyle = o.tinta || '#FFFFFF'; c.beginPath(); c.arc(x + (i - 1.25) * 5.4 * e, yy, 1.55 * e, 0, TAU); c.fill(); } c.globalAlpha = 1; }
  }
  /* línea de avance con luna y siguiente en puntos */
  function linea(c, w, h, t, pct, o) {
    var y = h / 2, a = 13, b = w - 17, X = a + (b - 34 - a) * pct, i; c.fillStyle = 'rgba(255,255,255,.4)';
    for (i = X + 20; i < b - 20; i += 6) { c.beginPath(); c.arc(i, y, .9, 0, TAU); c.fill(); }
    var g = c.createLinearGradient(0, 0, X, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(1, o.color); c.strokeStyle = g; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, y); c.lineTo(X, y); c.stroke();
    c.fillStyle = '#0A0A0A'; c.beginPath(); c.arc(X, y, 11, 0, TAU); c.fill(); c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(X, y, 9.5, -Math.PI / 2, Math.PI / 2); c.arc(X, y, 9.5, Math.PI / 2, -Math.PI / 2, false); c.fill(); c.fillStyle = o.color; c.beginPath(); c.arc(X, y, 9.5, Math.PI / 2, Math.PI * 1.5); c.fill();
    c.fillStyle = o.sig; for (i = 0; i < 18; i++) { var q = i / 18 * TAU + t * .15; c.beginPath(); c.arc(b + Math.cos(q) * 14, y + sen(q) * 14, 1.3, 0, TAU); c.fill(); }
  }
  M.r2 = { color: color, capsula: capsula, petalos: petalos, avance: avance, luces: luces, icono: icono, linea: linea, fino: fino, mezcla: mezcla, segs: segs };
})();

/* MTC Player · ronda 3 (Perla): palabras y emojis, botón de la ficha y encuadre de las fotos */
(function () {
  var M = window.MTC, Q = M.r2, TAU = Math.PI * 2;
  var DIC = [["huev",0,"🥚"],["hilo",0,"🧵"],["red",1,"🕸️"],["trama",0,"🕸️"],["malla",0,"🕸️"],["bolsa",1,"👜"],["vida",1,"🌱"],["plastic",0,"🧴"],["telecomunic",0,"📡"],["personas",1,"👥"],["poblacion",0,"👥"],["especie",0,"🦋"],["ecosistem",0,"🌿"],["agricult",0,"🌾"],["tala",1,"🪓"],["clima",0,"🌡️"],["bosque",0,"🌳"],["arrecif",0,"🪸"],["insect",0,"🐝"],["polin",0,"🐝"],["aves",0,"🐦"],["mamifer",0,"🐘"],["anfibi",0,"🐸"],["corales",0,"🪸"],["cicada",0,"🌴"],["extin",0,"🦤"],["conserv",0,"🛡️"],["protegid",0,"🛡️"],["planeta",0,"🌍"],["mundo",0,"🌍"],["mundial",0,"🌍"],["tierra",0,"🌍"],["global",0,"🌍"],["gases",0,"💨"],["factura",0,"🧾"],["ticket",0,"🧾"],["termometr",0,"🌡️"],["costo",0,"💸"],["pagar",0,"💸"],["pagand",0,"💸"],["calent",0,"🔥"],["calient",0,"🔥"],["bombilla",0,"💡"],["petrole",0,"🛢️"],["carbon",0,"🪨"],["sol",1,"☀️"],["viento",0,"🌬️"],["electric",0,"⚡"],["botella",0,"🍾"],["agua",0,"💧"],["oceano",0,"🌊"],["marin",0,"🌊"],["lujo",0,"💎"],["lata",1,"🥫"],["comida",0,"🍽️"],["aliment",0,"🍎"],["comer",0,"🍽️"],["antirrob",0,"🔒"],["teclado",0,"🔢"],["suelo",0,"🌱"],["cultivo",0,"🌾"],["ganad",0,"🐄"],["esponja",0,"🧽"],["mancha",0,"🖤"],["limpi",0,"🧼"],["aire",0,"💨"],["dentadura",0,"🦷"],["dientes",0,"🦷"],["vaso",0,"🥛"],["chupete",0,"🍼"],["niños",0,"👶"],["nacen",0,"👶"],["mayores",0,"👵"],["noche",0,"🌙"],["años",0,"📅"],["banco",0,"🏦"],["parlament",0,"🏛️"],["mujeres",0,"👩"],["hombres",0,"👨"],["poder",0,"👑"],["trabajo",0,"💼"],["trabaja",0,"💼"],["empleo",0,"💼"],["casa",0,"🏠"],["diversidad",0,"🌈"],["cremallera",0,"🤐"],["enferm",0,"🤒"],["salud",0,"🩺"],["ciudad",0,"🏙️"],["urban",0,"🏙️"],["zonas",0,"📍"],["fosforo",0,"🔥"],["garra",0,"🕹️"],["pasaporte",0,"🛂"],["suerte",0,"🎲"],["pais",0,"🗺️"],["migr",0,"🧳"],["conflicto",0,"⚠️"],["calculadora",0,"🧮"],["respuesta",0,"💬"],["responder",0,"💬"],["pregunt",0,"❓"],["aprend",0,"📚"],["credencial",0,"🪪"],["bateria",0,"🪫"],["tecnolog",0,"💻"],["almohada",0,"🛏️"],["interruptor",0,"🔌"],["pantalla",0,"📱"],["redes",0,"🌐"],["conectad",0,"📶"],["descanso",0,"😴"],["carrito",0,"🛒"],["hierro",0,"🔩"],["madera",0,"🪵"],["arena",0,"🏖️"],["compart",0,"🤝"],["material",0,"🧱"],["lasaña",0,"🍝"],["vela",1,"🕯️"],["cumpleaños",0,"🎂"],["celebracion",0,"🎉"],["solos",0,"🧍"],["sola",1,"🧍"],["familia",0,"👪"],["tecla",1,"⌨️"],["teclas",0,"🧮"],["placas",0,"🖥️"],["computo",0,"🖥️"],["maquinas",1,"🤖"],["miel",0,"🍯"],["panal",0,"🐝"],["frasco",0,"🫙"],["manos",0,"🙌"],["datos",0,"📊"],["selector",0,"🎚️"],["adn",0,"🧬"],["editar",0,"✂️"],["edita",0,"✂️"],["medicina",0,"💊"],["dueño",0,"🔑"],["turno",0,"🎟️"],["orbita",0,"🛰️"],["cohete",0,"🚀"],["espacio",0,"🌌"],["satelite",0,"🛰️"],["cielo",0,"🌌"],["supermercado",0,"🛒"],["sillon",0,"🛋️"],["asia",0,"🌏"],["embala",0,"📦"],["muda",1,"🚚"],["economi",0,"📈"],["copas",0,"🥂"],["champaña",0,"🍾"],["brinda",0,"🥂"],["deuda",0,"💳"],["crisis",0,"📉"],["riesgo",0,"⚠️"],["regleta",0,"🔌"],["ingreso",0,"💵"],["riqueza",0,"💰"],["democracia",0,"🗳️"],["eleccion",0,"🗳️"],["hotel",0,"🛎️"],["campana",0,"🛎️"],["plato",0,"🍽️"],["moneda",0,"🪙"],["dolar",0,"💵"],["pobreza",0,"🪙"],["zapatilla",0,"👟"],["comercio",0,"🚢"],["comerciar",0,"🚢"],["alianza",0,"🤝"],["amigos",0,"🤝"],["microfono",0,"🎙️"],["voz",1,"🗣️"],["transfusion",0,"🩸"],["acuerdo",0,"🤝"],["frontera",0,"🚧"],["osito",0,"🧸"],["peluche",0,"🧸"],["camara",0,"📷"],["lente",0,"👁️"],["observa",0,"👁️"],["proteg",0,"🛡️"],["control",0,"🎛️"],["segur",0,"🔐"],["libre",0,"🕊️"],["dron",0,"🛸"],["drones",0,"🛸"],["guerra",0,"🪖"],["ciber",0,"💻"],["desinform",0,"📰"],["oferta",0,"🏷️"],["vitrina",0,"🔍"],["document",0,"📄"],["transparen",0,"🪟"],["confia",0,"🤝"],["institucion",0,"🏛️"],["meta",1,"🎯"],["indice",0,"📉"],["caza",0,"🏹"],["pesca",0,"🎣"]], FON = [["🌡️","🔥","🧾","🌍"],["⚡","💡","☀️","🛢️"],["💧","🚰","🏔️","🌍"],["🥫","🌾","🍽️","🔒"],["🧽","💨","🏭","🧴"],["🥚","🕸️","🌳","🦋"],["🦷","🍼","👵","🎂"],["⚖️","🏛️","👩","🌈"],["🩺","❤️‍🩹","💊","⏳"],["🏙️","🔥","🚇","🏠"],["🧳","🛂","🌍","🎲"],["🧮","❓","📚","💡"],["🪪","🪫","💼","⏰"],["🛏️","📶","📱","😴"],["🛒","🧱","🪵","📦"],["🕯️","🍝","🏠","🧍"],["🤖","🖥️","💬","⚡"],["🍯","🐝","📊","🫙"],["🧬","🎚️","🔬","🌱"],["🚀","🛰️","🎟️","🌌"],["🌏","📦","📈","👑"],["🥂","💳","📉","⚠️"],["🔌","💰","⚖️","👑"],["🪙","🍽️","📉","🌍"],["👟","🚢","🌐","✂️"],["🎙️","🗳️","🏛️","🔇"],["🩸","🤝","🌍","📉"],["🧸","📷","🔐","👁️"],["🛸","🪖","📡","💻"],["🔍","📄","🤝","🏛️"]], BB = [[0.29,0.053,0.707,0.947],[0.21,0.053,0.793,0.943],[0.16,0.053,0.83,0.94],[0.177,0.053,0.8,0.947],[0.187,0.06,0.82,0.943],[0.203,0.0,0.797,0.893],[0.1,0.053,0.9,0.947],[0.053,0.073,0.933,0.927],[0.33,0.057,0.673,0.943],[0.243,0.053,0.753,0.947],[0.323,0.073,0.68,0.947],[0.203,0.077,0.793,0.943],[0.3,0.053,0.7,0.947],[0.09,0.057,0.9,0.943],[0.18,0.053,0.82,0.947],[0.053,0.22,0.943,0.807],[0.097,0.087,0.913,0.943],[0.293,0.053,0.703,0.947],[0.313,0.053,0.687,0.947],[0.277,0.053,0.723,0.947],[0.223,0.053,0.777,0.947],[0.15,0.06,0.863,0.947],[0.0,0.113,1.0,0.887],[0.2,0.133,0.943,0.863],[0.053,0.333,0.943,0.677],[0.253,0.053,0.75,0.947],[0.313,0.0,0.687,1.0],[0.143,0.06,0.86,0.947],[0.1,0.053,0.9,0.947],[0.147,0.053,0.853,0.95]];
  var VACIAS = ' que como para pero sino sus los las del una uno unos unas con por este esta esto estos estas entre desde hasta cada mas muy son sea ser fue han hay sin sobre tan todo toda todos todas otro otra otros donde quien cual cuanto cuanta tras sigue lleva dice hace mucho algo nadie nunca siempre aunque cuando mientras tambien solo aun mismo misma menos cerca frente cuan sean estan esta tiene tienen puede pueden cual porque tres dos cuatro cinco seis veces dentro debajo encima encima hacia aqui ahora luego casi algun alguna algunos queda quedan falta edition budget menos segun mide pregunta pagina megatendencia dicen tenia habia eran sera unas poco mitad ellos ';
  function limpia(w) { return w.toLowerCase().normalize('NFD').replace(/[\u0300-\u0302\u0304-\u036f]/g, '').normalize('NFC').replace(/[^a-zñ0-9%]/g, ''); }
  function emoji(w) { if (M.len === 'en') return M.emojiEn(w); var x = limpia(w); for (var i = 0; i < DIC.length; i++) { var d = DIC[i]; if (d[1] ? x === d[0] : x.indexOf(d[0]) === 0) return d[2]; } return ''; }
  function clave(w) { if (M.len === 'en') return M.claveEn(w); var x = limpia(w); return x.length > 3 && VACIAS.indexOf(' ' + x + ' ') < 0; }
  function lum(h) { var a = [1, 3, 5].map(function (i) { var v = parseInt(h.substr(i, 2), 16) / 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * a[0] + .7152 * a[1] + .0722 * a[2]; }
  function sobre(h) { return (lum(h) + .05) / .053 >= 1.05 / (lum(h) + .05) ? '#0A0A0A' : '#FFFFFF'; }
  /* la frase que suena, con sus palabras clave, sus emojis y lo que ya se dijo */
  function frase(mt, t) {
    var g = M.guion(mt), i = -1, k = 0, a = 0, b = g.t.length; while (a < b) { var m = (a + b) >> 1; if (g.t[m] <= t) a = m + 1; else b = m; } i = a - 1;
    while (k < g.fr.length - 1 && g.fr[k][1] < i) k++;
    var f = g.fr[k], fo = FON[mt - 1], C = M.CL[M.clDe(mt)], P = [C.c, '#FFFFFF', C.p[1], C.p[2], C.a[M.kDe(mt)], C.p[7]], out = [], ne = 0;
    for (var j = f[0]; j <= f[1]; j++) { var w = g.pal[j][0], e = emoji(w), c = clave(w); if (e === '🏦' && mt === 8) e = '🪑'; if (e) ne++; out.push({ w: w.replace(/[;:«»¿?¡!“”]|[.,](?!\d)/g, ''), cruda: w, e: e, clave: c, dicho: j <= i, ahora: j === i }); }
    var ks = out.filter(function (x) { return x.clave; }); if (!ne && ks.length) ks[ks.length - 1].e = fo[k % 4];
    var u = null; ks.forEach(function (x) { if (x.dicho) u = x; }); u = u || ks[0] || out[0];
    var ue = null; out.forEach(function (x) { if (x.dicho && x.e) ue = x.e; });
    return { n: k, todas: out, claves: ks, ultima: u.w, emoji: ue || fo[k % 4], extra: fo[(k + 1) % 4], extra2: fo[(k + 2) % 4], P: P, idx: ks.indexOf(u) };
  }
  /* foto en grande: cada objeto se escala por su contorno, sin cortarlo */
  function encuadre(mt, W, H, cx, cy) { var b = BB[mt - 1], s = Math.min(W / (b[2] - b[0]), H / (b[3] - b[1]), 900); return { s: Math.round(s), x: Math.round(cx - s * (b[0] + b[2]) / 2), y: Math.round(cy - s * (b[1] + b[3]) / 2) }; }
  function suave(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function claro(mt) { var c = M.CL[M.clDe(mt)]; return M.rampa('claro' + mt, [c.c, c.p[2], c.c, c.p[7], c.p[2], c.c]); }
  /* el botón negro no se mueve ni cambia de tamaño: la animación sale de él y vuelve */
  function boton(c, w, h, t, mt, o) {
    var r = 20, x = r + 14, y = h / 2, T = 7, u = (t + .6) % T, ab = suave(u / .9) * (1 - suave((u - 3.6) / .9));
    if (o.tipo === 'pildora') {
      if (o.suena) ab = 0; if (ab > .004) { var L = o.largo * ab; Q.capsula(c, x, y, x + L, y, r * (.9 + .1 * ab), t * .05, .5, claro(mt)); }
      if (o.suena) { var p = r + 2 + 4 * o.voz; Q.capsula(c, x - 3, y, x + 3, y, p, t * .08, .3, Q.fino(mt)); }
    } else if (o.tipo === 'brote') {
      var ex = o.suena ? .3 + .7 * o.voz : ab, R = Q.fino(mt), an = [-.62, 0, .62, -1.05, 1.05][(mt + 4) % 5], cs = Math.cos(an), sn = Math.sin(an); if (ex > .02) for (var i = 0; i < 4; i++) {
        var d = -12.6 + i * 8.4, me = Math.sqrt(400 - d * d), l = (6 + 7 * (.5 + .5 * Math.sin(t * 1.7 + i * 1.9))) * ex, k = (6 + 7 * (.5 + .5 * Math.cos(t * 1.4 + i * 2.3))) * ex, px = o.cx - sn * d, py = y + cs * d;
        Q.capsula(c, px - cs * (me + k - 4), py - sn * (me + k - 4), px + cs * (me + l - 4), py + sn * (me + l - 4), 3.4, i * .17 + t * .05, .4, R); }
    }
  }
  function ventana(c, w, h, t, mt, o) { /* las cápsulas de la megatendencia, vivas dentro del botón */
    c.save(); c.beginPath(); c.arc(w / 2, h / 2, w / 2, 0, TAU); c.clip(); c.globalAlpha = o.alfa; c.translate(w * .02, h * .02); Q.color(c, w * .96, h * .96, t * 1.6, mt, { v: o.voz }); c.restore(); var g = c.createRadialGradient(w / 2, h / 2, 6, w / 2, h / 2, 15); g.addColorStop(0, 'rgba(14,15,20,.96)'); g.addColorStop(1, 'rgba(14,15,20,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  }
  /* renglones de texto que suben; el desenfoque se dibuja por capas porque Safari no admite filter en canvas */
  function renglon(c, x, y, L, g, b, col, a) {
    if (a < .01 || L < .5) return; var n = b < .3 ? 1 : 9, i, p; c.strokeStyle = col; c.lineCap = 'round';
    if (n === 1) { c.globalAlpha = a; c.lineWidth = g; c.beginPath(); c.moveTo(x + g / 2, y); c.lineTo(x + Math.max(g / 2 + .01, L - g / 2), y); c.stroke(); c.globalAlpha = 1; return; }
    p = 1 - Math.pow(1 - Math.min(.97, a * g / (g + b * .75)), 1 / n);
    for (i = n; i > 0; i--) { var k = i / n, w = Math.max(.6, g * .5 + 2.5 * b * k * k); c.globalAlpha = p; c.lineWidth = w; c.beginPath(); c.moveTo(x + g / 2, y); c.lineTo(x + Math.max(g / 2 + .01, L - g / 2), y); c.stroke(); }
    c.globalAlpha = 1;
  }
  function largo(mt, i) { var s = Math.sin((i + 1) * 12.9898 + mt * 78.233) * 43758.5453, r = s - Math.floor(s); return ((i % 6) + 6) % 6 === 4 ? .34 + .2 * r : .72 + .28 * r; }
  function rayas(c, w, h, t, mt, o) {
    var cl = M.CL[M.clDe(mt)], m = o.m, W = w - 2 * m, n = 6, sep = (h - 2 * m) / (n - 1), g = o.g, T = o.T / (o.suena ? 1.35 : 1), u = t / T, q = Math.floor(u), f = u - q;
    var pas = o.tipo === 'lee' ? suave((f - .72) / .28) : o.tipo === 'nace' ? f : suave((f - .35) / .65), i;
    for (i = -1; i <= n; i++) {
      var id = q + i, y = m + (i - pas) * sep, v = (y - m) / (h - 2 * m), L = W * largo(mt, id), e = Math.abs(v - .5) * 2, a = 1 - suave((e - .72) / .5), k = ((id % 3) + 3) % 3;
      var g1 = c.createLinearGradient(m, 0, m + W, 0); g1.addColorStop(0, o.negro ? '#0A0A0A' : cl.c); g1.addColorStop(1, o.negro ? '#0A0A0A' : [cl.p[1], cl.p[7], cl.c][k]);
      if (o.tipo === 'lee') {
        var r = 2 + pas, d = i - 2, llena = d < 0 ? 1 : d === 0 ? suave(f / .72) : 0, lejos = Math.max(0, (2 - (i - pas)) / 2.4);
        renglon(c, m, y, L, g, 0, '#D5D5DA', a * (d < 0 ? 0 : d === 0 ? 1 - llena * .4 : 1));
        if (llena > 0) renglon(c, m, y, L * llena, g, d < 0 ? 4.2 * Math.min(1, lejos) : 0, g1, a);
      } else if (o.tipo === 'nace') { var b = v > .42 ? 7 * suave((v - .42) / .6) : 5 * suave((.3 - v) / .4); renglon(c, m, y, L, g, b, g1, 1 - suave((e - .86) / .4)); }
      else { var bm = o.b == null ? 4.6 : o.b; renglon(c, m, y, L, g, bm * suave((e - (bm < 2 ? .62 : .3)) / (bm < 2 ? .5 : .75)), g1, a); }
    }
  }
  M.r3 = { frase: frase, encuadre: encuadre, boton: boton, rayas: rayas, claro: claro, ventana: ventana, sobre: sobre, emoji: emoji, FON: FON };
})();

/* MTC Player · bodegones animados. Las 30 animaciones son las del sitio: anim.js (27) y las de MT01, MT03 y MT07, que allí viven en index.html.
   [data-malla="n"] es un cuadro de 640 × 640 que coincide con la foto fija de la megatendencia n. */
MTC.malla = MTC.bode = (function () {
'use strict';
const anNS = 'http://www.w3.org/2000/svg', anR = (a, b) => a + Math.random() * (b - a);
const anWT=[[1160,746,972],[1170,746,972],[1189,742,975],[1207,741,976],[1226,744,974],[1245,741,977],[1263,743,973],[1282,739,975],[1300,739,975],[1320,739,975]];
function anWW(y){for(let i=1;i<anWT.length;i++)if(y<=anWT[i][0]){const a=anWT[i-1],b=anWT[i],k=(y-a[0])/(b[0]-a[0]);return[a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]}const z=anWT[anWT.length-1];return[z[1],z[2]]}
const anW0=1174.5,anW1=1229.7;
function anWaterMk(x){const S='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(S,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
  x.pt=[];for(let i=0;i<16;i++){const c=mk('circle',{r:(1.4+Math.random()*2.6).toFixed(1),fill:'#'+(i%3?'4A3B2C':'6B5A44'),opacity:'0'},x.g);
    x.pt.push({c,ph:Math.random()*6.28,sp:.15+Math.random()*.35,ax:.2+Math.random()*.75,ay:.15+Math.random()*.7,dy:Math.random()})}
  x.sl=mk('path',{fill:'none',stroke:'#'+'5C503F','stroke-opacity':'.55','stroke-width':'2.2'},x.g);x.sh=mk('path',{fill:'none',stroke:'#'+'FFFFFF','stroke-opacity':'.7','stroke-width':'1.4'},x.g)}
function anWater(x,t){const k=Math.min(1,Math.max(0,(t-.8)/4.5)),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,L=anW0+(anW1-anW0)*e;
  x.oc.setAttribute('height',Math.max(0,L-1160).toFixed(1));
  const [l,r]=anWW(L),w=Math.sin(t*2.3)*.8;
  x.sl.setAttribute('d',`M${(l+2).toFixed(1)} ${(L+w).toFixed(1)} Q${((l+r)/2).toFixed(1)} ${(L+1.5-w).toFixed(1)} ${(r-2).toFixed(1)} ${(L+w).toFixed(1)}`);
  x.sh.setAttribute('d',`M${(l+6).toFixed(1)} ${(L-2+w).toFixed(1)} L${(r-6).toFixed(1)} ${(L-2+w).toFixed(1)}`);
  x.sl.setAttribute('opacity',Math.min(1,e*6).toFixed(2));x.sh.setAttribute('opacity',Math.min(1,e*6).toFixed(2));
  const top=L+10,bot=1310;
  for(const p of x.pt){const a=p.ph+t*p.sp,[pl,pr]=anWW(top+(bot-top)*.5),cx=(pl+pr)/2,hw=(pr-pl)/2-10;
    const X=cx+Math.cos(a)*hw*p.ax,Y=top+(bot-top)*(.5+.45*Math.sin(a*1.3+p.dy*6)*p.ay);
    p.c.setAttribute('cx',X.toFixed(1));p.c.setAttribute('cy',Y.toFixed(1));p.c.setAttribute('opacity',(.55+.3*Math.sin(t*1.7+p.ph)).toFixed(2))}}
const anCL=[[456.1,722.5,199.8,32.6],[447.2,757.3,225.7,14.8],[447.2,801.7,230.9,34],[453.1,855.7,222,34],[456.1,903.1,229.4,14.8],[460.5,937.1,235.3,42.9],[465,974.1,229.4,14.8],[467.9,1021.5,230.9,34],[470.9,1054.8,162.8,31.1]];
const anCS=-.075,anCX=368,anC35=991.5,anCD=74.59,anCB=1079.2;
function anClimMk(x){const S='http://www.w3.org/2000/svg',mk=(t,a,p)=>{const e=document.createElementNS(S,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
  x.pp=anCL.map(()=>mk('polygon',{points:''},x.cp));
  x.col=mk('rect',{x:(anCX-1.9).toFixed(1),width:'3.8',rx:'1.9',fill:`url(#cg${x.u})`},x.g);
  x.cg=mk('rect',{x:(anCX-5).toFixed(1),width:'10',rx:'5',fill:'#'+'FF3B2F',opacity:'0',filter:`url(#cb${x.u})`},x.g)}
function anClimSet(x,T,rv){const top=anC35-(T-35)*anCD,h=Math.max(0,anCB-top);
  x.col.setAttribute('y',top.toFixed(1));x.col.setAttribute('height',h.toFixed(1));
  x.cg.setAttribute('y',(top-3).toFixed(1));x.cg.setAttribute('height',Math.min(40,h).toFixed(1));x.cg.setAttribute('opacity',(T>37?Math.min(.6,(T-37)*.5):0).toFixed(2));
  anCL.forEach((l,i)=>{const [xl,yc,w,hh]=l,r=Math.max(0,Math.min(1,rv[i])),xa=xl-6+r*(w+12),xb=xl+w+8,y=k=>yc+anCS*(k-xl);
    x.pp[i].setAttribute('points',r>=1?'':`${xa.toFixed(1)},${(y(xa)-hh/2-4).toFixed(1)} ${xb.toFixed(1)},${(y(xb)-hh/2-4).toFixed(1)} ${xb.toFixed(1)},${(y(xb)+hh/2+4).toFixed(1)} ${xa.toFixed(1)},${(y(xa)+hh/2+4).toFixed(1)}`)})}
function anClim(x,t){const k=Math.min(1,Math.max(0,(t-.5)/3.2)),e=1-Math.pow(1-k,3);let T=34.6+(38.19-34.6)*e;
  if(k>=1)T+=Math.sin(t*9)*.025+Math.sin(t*2.3)*.015;
  const rv=anCL.map((l,i)=>(t-(.9+i*.36))/(l[3]<20?.16:.3));anClimSet(x,T,rv)}
const anSrc=[[565,552,869,608],[593,690,869,932],[607,966,869,1022],[262,622,538,966],[407,732,565,801],[282,932,524,987]];
function anBub(x,now){if(now-x.lb>anR(35,110)&&x.bs.length<70){x.lb=now;const s=anSrc[Math.floor(Math.random()*anSrc.length)],r=Math.random()<.15?anR(7,12):anR(2,7),e=document.createElementNS(anNS,'circle');
    e.setAttribute('r',r.toFixed(1));e.setAttribute('fill',x.b.dataset.g);e.setAttribute('stroke','#'+'8AA3B1');e.setAttribute('stroke-opacity','.55');e.setAttribute('stroke-width','1.4');x.b.appendChild(e);
    x.bs.push({e,x:anR(s[0],s[2]),y:anR(s[1],s[3]),r,v:anR(65,120)*(.7+r/12),ph:anR(0,6),a:anR(2,6),t:now})}
  for(const b of x.bs){const dt=(now-b.t)/1000,y=b.y-b.v*dt,xx=b.x+Math.sin(dt*6+b.ph)*b.a;
    if(y<=528+b.r){b.dead=1;b.e.remove()}else{b.e.setAttribute('cx',xx.toFixed(1));b.e.setAttribute('cy',y.toFixed(1))}}
  x.bs=x.bs.filter(b=>!b.dead)}

var u0 = 0, IM = (f) => '<image href="img/' + f + '.jpg" x="0" y="0" width="1152" height="2048" preserveAspectRatio="none"/>';
var EX = {
  1: { html: function (u) { return '<svg viewBox="0 0 1152 2048" preserveAspectRatio="none">' + IM('x01n') + '<defs><clipPath id="cp' + u + '" class="an-cp"></clipPath><linearGradient id="cg' + u + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B3140C"/><stop offset=".45" stop-color="#F0352A"/><stop offset="1" stop-color="#9E1009"/></linearGradient><filter id="cb' + u + '" x="-2" y="-1" width="5" height="3"><feGaussianBlur stdDeviation="3"/></filter></defs><image href="img/x01np.jpg" x="0" y="0" width="1152" height="2048" preserveAspectRatio="none" clip-path="url(#cp' + u + ')"/><g class="an-c1"></g></svg>'; },
    mk: function (o, u) { var x = { u: u, g: o.querySelector('.an-c1'), cp: o.querySelector('.an-cp') }; anClimMk(x); return x; }, f: anClim, st: 9 },
  3: { html: function (u) { return '<svg viewBox="0 0 1152 2048" preserveAspectRatio="none">' + IM('x03') + '<defs><clipPath id="wc' + u + '"><rect class="an-wc" x="700" y="1160" width="320" height="15"/></clipPath><clipPath id="wp' + u + '"><rect x="735" y="1160" width="250" height="160"/></clipPath></defs><image href="img/x03e.jpg" x="0" y="0" width="1152" height="2048" preserveAspectRatio="none" clip-path="url(#wc' + u + ')"/><g class="an-w" clip-path="url(#wp' + u + ')"></g></svg>'; },
    mk: function (o) { var x = { g: o.querySelector('.an-w'), oc: o.querySelector('.an-wc') }; anWaterMk(x); return x; }, f: anWater, st: 6 },
  7: { html: function (u) { return '<svg viewBox="0 0 1152 2048" preserveAspectRatio="none">' + IM('x07') + '<defs><radialGradient id="bg' + u + '" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity=".25"/><stop offset="1" stop-color="#9FB4C0" stop-opacity=".35"/></radialGradient></defs><g class="an-b" data-g="url(#bg' + u + ')"></g></svg>'; },
    mk: function (o) { return { b: o.querySelector('.an-b'), bs: [], lb: 0 }; }, f: function (x, t) { anBub(x, 1e4 + t * 1000); }, st: 0 } };
/* segundos que dura cada una (los del sitio) */
var DUR = { 1: 4.5, 2: 8.6, 3: 6, 4: 16, 5: 9, 6: 11, 8: 5.2, 9: 5.6, 10: 12, 11: 9, 12: 6, 13: 9.5, 14: 6, 15: 6, 16: 6, 17: 3, 18: 6.2, 19: 5, 20: 9, 21: 8, 22: 6.5, 23: 2, 24: 5, 25: 4, 26: 8.8, 27: 5.3, 28: 5.5, 29: 4, 30: 7 };
/* estas ya se repiten solas; las demás vuelven a empezar con un fundido */
var SOLA = { 4: 1, 7: 1, 10: 1, 11: 1, 12: 1, 13: 1, 14: 1, 15: 1, 20: 1, 21: 1, 23: 1, 28: 1 };
/* escala y posición de la animación (1152 × 2048) dentro del cuadro de la foto */
var REG = /*REG*/{1:[0.593,-2.13,-143.64],2:[0.5025,5.69,-54.04],3:[0.4985,29.16,-88.18],4:[0.57,-25.6,-114.49],5:[0.5785,-12.8,-124.44],6:[0.4155,92.44,0.0],7:[0.6945,-80.36,-233.24],8:[0.59,-24.18,-151.47],9:[0.544,17.07,-83.2],10:[0.495,35.56,-20.62],11:[0.4655,52.62,11.38],12:[0.5515,1.42,-84.62],13:[0.4675,50.49,11.38],14:[0.556,-12.8,-74.67],15:[0.4705,45.51,5.69],16:[0.5645,-21.33,-248.89],17:[0.625,-39.82,-192.71],18:[0.4785,42.67,-3.56],19:[0.479,44.09,-25.6],20:[0.4925,36.27,-20.62],21:[0.5,32.0,-27.73],22:[0.5225,6.4,-55.47],23:[0.5555,0.0,-132.98],24:[0.554,-2.13,-152.18],25:[0.5555,-2.84,-257.42],26:[0.509,27.73,-29.87],27:[0.506,28.44,-27.02],28:[0.495,34.13,-20.62],29:[0.525,17.78,-57.6],30:[0.5545,-0.71,-91.02]}/*FIN*/, FUNDE = 1.1, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
function id(n) { return 'MT' + ('0' + n).slice(-2); }
function ciclo(n) { return SOLA[n] ? Infinity : Math.max(11, DUR[n] + 6); }
function crea(n) {
  var o = document.createElement('div'), r = REG[n] || [.55, 0, 0], u = 'e' + (++u0), E = EX[n]; o.setAttribute('aria-hidden', 'true');
  o.style.cssText = 'position:absolute;left:' + r[1] + 'px;top:' + r[2] + 'px;width:' + 1152 * r[0] + 'px;height:' + 2048 * r[0] + 'px'; o.innerHTML = MP_RUTA(E ? E.html(u) : MTX.html(id(n))); o.firstChild.style.cssText = 'display:block;width:100%;height:100%;overflow:visible';
  var x = E ? E.mk(o, u) : MTX.mk(id(n), o); if (!E) MTX.rs(id(n), x);
  return { o: o, f: function (t) { if (E) E.f(x, t); else MTX.f(id(n), x, t); }, st: E ? E.st : MTX.st(id(n)) };
}
var listas = {};
function carga(n) { if (listas[n]) return listas[n]; var h = EX[n] ? EX[n].html('q') : MTX.html(id(n)), s = {}; h.replace(/href="(img\/[^"]+)"/g, function (_, f) { s[f] = 1; }); return listas[n] = Promise.all(Object.keys(s).map(function (f) { return new Promise(function (ok, no) { var i = new Image(); i.onload = ok; i.onerror = function () { no(f); }; i.src = MP_IMG[f] || f; }); })); }
var C = null, anda = false;
function pon() {
  var h = document.querySelectorAll('[data-malla]'), u = h[h.length - 1]; if (!u) return; var n = +u.getAttribute('data-malla'); if (!n) return;
  if (!C || C.n !== n) {
    var sale = document.querySelector('[data-sale]'); if (sale && C) sale.replaceChildren(C.caja); var c = { n: n, caja: document.createElement('div'), t0: 0 }; c.caja.style.cssText = 'position:absolute;inset:0'; C = c;
    var f = document.createElement('img'); f.src = MTC_DATOS.img[n - 1]; f.alt = ''; f.style.cssText = 'position:absolute;inset:0;width:100%;height:100%'; c.caja.appendChild(f); if (n === 27) { var v = document.createElement('div'); v.style.cssText = 'position:absolute;z-index:2;left:0;right:0;top:91%;height:70%;background:linear-gradient(rgba(255,255,255,0),#FFF 11%)'; c.caja.appendChild(v); }
    carga(n).then(function () { if (C !== c) return; c.a = crea(n); c.a.f(quieto ? c.a.st || DUR[n] || 0 : 0); c.a.o.style.opacity = 0; c.a.o.style.transition = 'opacity .35s'; c.caja.appendChild(c.a.o); c.a.o.getBoundingClientRect(); c.a.o.style.opacity = 1; setTimeout(function () { f.remove(); if (c.a) c.a.o.style.transition = 'none'; }, 420); c.t0 = 0; }, function () { /* sin capas se queda la foto fija */ });
    carga(n % 30 + 1).catch(function () { });
  }
  if (C.caja.parentNode !== u) { u.replaceChildren(C.caja); }
  if (!anda && !quieto) { anda = true; requestAnimationFrame(paso); }
}
function paso(ms) {
  requestAnimationFrame(paso); var c = C; if (!c || !c.a || !c.caja.isConnected) return; if (!c.t0) c.t0 = ms; var t = (ms - c.t0) / 1000 - .5, L = ciclo(c.n); if (MTC.bode.fija != null) t = MTC.bode.fija;
  if (t > L - FUNDE && !c.b) { c.b = crea(c.n); c.b.f(0); c.caja.insertBefore(c.b.o, c.a.o); }
  if (t >= L) { c.a.o.remove(); c.a = c.b; c.b = null; c.a.o.style.opacity = 1; c.t0 = ms - 500; t = 0; }
  c.a.f(Math.max(0, t)); if (c.b) c.a.o.style.opacity = Math.max(0, Math.min(1, (L - t) / FUNDE));
}
return { pon: pon, crea: crea, carga: carga, DUR: DUR, REG: REG, fija: null };
})();

/* Pantalla de indicadores con iconos · Megatrends Cards · fondo blanco */
(function () {
'use strict';
var K = .867, BL = '#FFFFFF', NE = '#0A0A0A', G2 = '#5C5C61', G3 = '#E2E2E5', LI = '#E6E6E8';
/* h: dato principal en la versión B */
var MT = {
 6: { n: 'Biodiversidad', c: 'C01', h: 0, f: 'IPBES 2019 · ONU, ODS 2026 · Kunming-Montreal 2022', x: [
  { s: '%', w: 'Hoy', v: '1 de 8', ic: 'ave', n: 8, a: 1, l: 'especies está amenazada: cerca de un millón' },
  { s: '▼', w: 'Baja', v: '0,745', k: .8, q: 80, ic: 'ave', n: 100, a: 74.5, l: 'Índice de la Lista Roja. En 1993 era 0,80' },
  { s: '▲', w: 'Tiene que subir', v: '30 %', ic: 'hoja', n: 100, a: 30, l: 'de tierra y mar conservados: la meta a 2030' }],
  z: 'Cada especie que desaparece es un hilo menos en una red que también nos sostiene.', q: '¿Cuánta vida podemos perder antes de que el sistema falle?' },
 9: { n: 'Salud pública', c: 'C02', h: 0, f: 'Organización Mundial de la Salud, datos de 2023', x: [
  { s: '%', w: 'Hoy', v: '73,3', k: 50, q: 50, ic: 'corazon', n: 100, a: 73.3, l: 'años de vida, en promedio. En 1950, menos de 50' },
  { s: '▼', w: 'Baja', v: '62,8', k: 73.3, q: 73.3, ic: 'corazon', n: 100, a: 62.8, l: 'años, si se cuentan solo los que se viven con salud' },
  { s: '%', w: 'Hoy', v: '74 %', ic: 'persona', n: 100, a: 74, l: 'de las muertes, por enfermedades no transmisibles' }],
  z: 'Ganamos años de vida, pero no todos son años sanos.', q: '¿Viviremos más años, o más años enfermos?' },
 16: { n: 'Soledad y nuevos hogares', c: 'C03', h: 2, f: 'Genus, 2024 · OMS, 2025 · Socius, 2021', x: [
  { s: '▲', w: 'Sube', v: '53 de 75', ic: 'casa', n: 75, a: 53, l: 'países con más hogares de una sola persona' },
  { s: '▼', w: 'Baja', v: '113 de 128', ic: 'casa', n: 128, a: 113, l: 'países con hogares cada vez más pequeños' },
  { s: '%', w: 'Hoy', v: '1 de 6', ic: 'persona', n: 6, a: 1, l: 'personas en el mundo se siente sola' }],
  z: 'El problema empieza cuando no hay nadie con quien contar.', q: '¿Con quién contamos cuando vivimos solos?' },
 2: { n: 'Transición energética', c: 'C04', h: 2, f: 'Ember, electricidad del mundo en 2025', x: [
  { s: '▲', w: 'Sube', v: '33,8 %', ic: 'rayo', n: 100, a: 33.8, l: 'de la electricidad sale de renovables' },
  { s: '▼', w: 'Baja', v: '33 %', ic: 'llama', n: 100, a: 33, l: 'sale del carbón, ya detrás de las renovables' },
  { s: '%', w: 'Hoy', v: '57 %', ic: 'llama', n: 100, a: 57, l: 'de la electricidad todavía sale de combustibles fósiles' }],
  z: 'La transición avanza, aunque todavía no desplaza lo suficiente.', q: '¿Qué tan rápido podemos dejar atrás el carbón, el petróleo y el gas?' },
 24: { n: 'Pobreza y nuevos horizontes', c: 'C05', h: 0, f: 'Banco Mundial, datos de 2024 y proyección a 2030', x: [
  { s: '▼', w: 'Baja', v: '4 → 1', q: 4, ic: 'persona', n: 10, a: 1, l: 'de cada 10 personas en pobreza extrema, de 1990 a hoy' },
  { s: '%', w: 'Hoy', v: '824', ic: 'persona', n: 100, a: 10.1, l: 'millones de personas: el 10,1 % de la humanidad' },
  { s: '%', w: 'Depende', v: '2030', ic: 'moneda', n: 0, l: 'más o menos pobreza extrema, según cuánto crezcan los países' }],
  z: 'Lo que funcionó hasta aquí ya no alcanza.', q: '¿Bastará lo que nos trajo hasta aquí?' },
 26: { n: 'Poder político', c: 'C06', h: 0, f: 'V-Dem, informe de democracia 2026, datos de 2025', x: [
  { s: '%', w: 'Hoy', v: '74 %', ic: 'persona', n: 100, a: 74, l: 'de la población mundial vive en autocracias' },
  { s: '▼', w: 'Baja', v: '1978', ic: 'urna', n: 0, l: 'a ese nivel volvió la democracia liberal' },
  { s: '▲', w: 'Sube', v: '18', ic: 'urna', n: 179, a: 18, l: 'de 179 países avanzan hacia la democracia' }],
  z: 'La democracia rara vez cae de golpe: se vacía por dentro.', q: '¿Cuánta democracia puede perderse sin dejar de celebrar elecciones?' }
};
var CL = { C01: ['Planeta Tierra', '#00C46A'], C02: ['Demografía', '#FF1F8E'], C03: ['Sociedad', '#FFB800'], C04: ['Tecnología', '#1F6BFF'], C05: ['Economía', '#00B8D4'], C06: ['Política', '#FF5A00'] };
function cl01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
function sal(t) { t = cl01(t); return 1 - Math.pow(1 - t, 4); }
function io(t) { t = cl01(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
function L(a, b, t) { return a + (b - a) * t; }
function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
function mez(a, b, t) { a = rgb(a); b = rgb(b); return '#' + a.map(function (v, i) { v = Math.sqrt(v * v * (1 - t) + b[i] * b[i] * t); return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
function fuente(x, px, peso, tr, fam) { if (!x.__mp) { x.__mp = 1; var f0 = x.fillText, m0 = x.measureText; x.fillText = function (s) { arguments[0] = MP_T(s); return f0.apply(x, arguments); }; x.measureText = function (s) { return m0.call(x, MP_T(s)); }; } x.font = (peso || 400) + ' ' + px + 'px ' + (fam || 'Geist') + ', sans-serif'; try { x.letterSpacing = (tr || 0) * px + 'px'; } catch (e) { } }
function parte(x, s, w) { var r = [], l = ''; s.split(' ').forEach(function (p) { var n = l ? l + ' ' + p : p; if (x.measureText(n).width > w && l) { r.push(l); l = p; } else l = n; }); r.push(l); if (r.length > 1 && r[r.length - 1].indexOf(' ') < 0) { var a = r[r.length - 2].split(' '); if (a.length > 2) { r[r.length - 1] = a.pop() + ' ' + r[r.length - 1]; r[r.length - 2] = a.join(' '); } } return r; }
function texto(x, s, X, Y, w, lh) { var r = parte(x, s, w); r.forEach(function (t, i) { x.fillText(t, X, Y + i * lh); }); return r.length; }
function forma(x, s, cx, cy, w) {
  var h = w * K, a = w / 2, b = h / 2;
  if (s === '▲') { x.moveTo(cx - a, cy + b); x.lineTo(cx, cy - b); x.lineTo(cx + a, cy + b); x.closePath(); }
  else if (s === '▼') { x.moveTo(cx - a, cy - b); x.lineTo(cx + a, cy - b); x.lineTo(cx, cy + b); x.closePath(); }
  else { x.rect(cx - a * .92, cy - b * .72, w * .92, h * .25); x.rect(cx - a * .92, cy + b * .22, w * .92, h * .25); }
}
/* símbolo sólido, alineado por la izquierda */
function sig(x, s, X, cy, w) { if (s === '%') { var A = x.textAlign; x.textAlign = 'left'; fuente(x, w * 1.2, 500, 0); x.fillText('%', X - w * .06, cy + w * .43); x.textAlign = A; return w * 1.12; } x.beginPath(); forma(x, s, X + w / 2, cy, w); x.fill(); return w; }
var IC = {
  hoja: function (x) { x.moveTo(.07, .95); x.bezierCurveTo(-.06, .42, .22, .05, .95, .05); x.bezierCurveTo(.97, .74, .62, 1.03, .16, .87); x.closePath(); },
  corazon: function (x) { x.moveTo(.5, .95); x.bezierCurveTo(-.22, .5, .02, .06, .28, .06); x.bezierCurveTo(.4, .06, .47, .14, .5, .22); x.bezierCurveTo(.53, .14, .6, .06, .72, .06); x.bezierCurveTo(.98, .06, 1.22, .5, .5, .95); x.closePath(); },
  persona: function (x) { x.moveTo(.71, .24); x.arc(.5, .24, .21, 0, 6.284); x.closePath(); x.moveTo(.1, .98); x.lineTo(.1, .88); x.bezierCurveTo(.1, .63, .28, .53, .5, .53); x.bezierCurveTo(.72, .53, .9, .63, .9, .88); x.lineTo(.9, .98); x.closePath(); },
  rayo: function (x) { x.moveTo(.6, .01); x.lineTo(.14, .57); x.lineTo(.45, .57); x.lineTo(.36, .99); x.lineTo(.86, .4); x.lineTo(.54, .4); x.closePath(); },
  casa: function (x) { x.moveTo(.5, .04); x.lineTo(.99, .48); x.lineTo(.86, .48); x.lineTo(.86, .96); x.lineTo(.6, .96); x.lineTo(.6, .64); x.lineTo(.4, .64); x.lineTo(.4, .96); x.lineTo(.14, .96); x.lineTo(.14, .48); x.lineTo(.01, .48); x.closePath(); },
  bandera: function (x) { x.rect(.1, .03, .1, .95); x.moveTo(.2, .07); x.lineTo(.95, .07); x.lineTo(.77, .34); x.lineTo(.95, .61); x.lineTo(.2, .61); x.closePath(); },
  ave: function (x) { x.moveTo(1, .27); x.lineTo(.83, .2); x.bezierCurveTo(.76, .03, .53, .04, .49, .26); x.bezierCurveTo(.44, .42, .3, .46, 0, .5); x.lineTo(.16, .64); x.bezierCurveTo(.26, .86, .62, .9, .76, .66); x.bezierCurveTo(.83, .54, .86, .44, .84, .35); x.closePath(); x.rect(.44, .78, .06, .2); x.rect(.58, .78, .06, .2); },
  llama: function (x) { x.moveTo(.52, .01); x.bezierCurveTo(.56, .27, .9, .4, .88, .68); x.bezierCurveTo(.86, .9, .69, .99, .5, .99); x.bezierCurveTo(.3, .99, .12, .88, .12, .65); x.bezierCurveTo(.12, .5, .22, .4, .27, .27); x.bezierCurveTo(.33, .4, .38, .45, .43, .44); x.bezierCurveTo(.5, .32, .44, .15, .52, .01); x.closePath(); },
  moneda: function (x) { x.moveTo(.98, .5); x.arc(.5, .5, .48, 0, 6.2832); x.closePath(); x.moveTo(.88, .5); x.arc(.5, .5, .38, 6.2832, 0, true); x.closePath(); x.moveTo(.8, .5); x.arc(.5, .5, .3, 0, 6.2832); x.closePath(); x.moveTo(.45, .34); x.lineTo(.45, .66); x.lineTo(.55, .66); x.lineTo(.55, .34); x.closePath(); },
  urna: function (x) { x.rect(.3, .02, .4, .36); x.rect(.02, .44, .96, .11); x.rect(.08, .6, .84, .38); }
};
function icono(x, k, cx, cy, w) { x.save(); x.translate(cx - w / 2, cy - w / 2); x.scale(w, w); IC[k](x); x.restore(); }
/* detalle en blanco cuando el icono es grande */
function vena(x, k, cx, cy, w) { var DE = window.MTC_DATO.h.DE; if (w < (DE && DE[k] ? 17 : 26)) return; x.save(); x.translate(cx - w / 2, cy - w / 2); x.scale(w, w); x.strokeStyle = BL; x.lineCap = 'round'; x.lineWidth = .045; x.beginPath(); if (DE && DE[k]) DE[k](x); else if (k === 'hoja') { x.moveTo(.13, .9); x.quadraticCurveTo(.34, .56, .66, .34); } else if (k === 'ave') { x.fillStyle = BL; x.moveTo(.715, .2); x.arc(.68, .2, .035, 0, 6.3); x.fill(); x.beginPath(); x.moveTo(.3, .56); x.bezierCurveTo(.42, .74, .58, .72, .64, .52); } else if (k === 'llama') { x.fillStyle = BL; x.moveTo(.51, .56); x.bezierCurveTo(.56, .68, .68, .72, .66, .83); x.bezierCurveTo(.64, .95, .38, .95, .36, .83); x.bezierCurveTo(.35, .73, .48, .68, .51, .56); x.fill(); x.beginPath(); } else if (k === 'urna') { x.lineWidth = .06; x.moveTo(.41, .2); x.lineTo(.48, .27); x.lineTo(.6, .13); } x.stroke(); x.restore(); }
/* rejilla pegada arriba a la izquierda, con aire entre iconos */
function rej(n, X, Y, W, H, cols, lleno) { if (!n) { var g = Math.min(W, H); return [[X + g / 2, Y + g / 2, g]]; } var f = Math.ceil(n / cols), p = Math.min(W / cols, H / f), o = [], w = p * (lleno || .74), px = cols > 1 ? Math.min((W - w) / (cols - 1), p * 1.5) : p, py = f > 1 ? Math.min((H - w) / (f - 1), p * 1.12) : p; if (!lleno) { px = Math.min(px, py * 1.5); } for (var i = 0; i < n; i++) o.push([X + w / 2 + px * (i % cols), Y + w / 2 + py * Math.floor(i / cols), w]); return o; }
function colsG(n) { return n <= 3 ? n : n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : n <= 14 ? 7 : n === 75 || n === 100 || n === 65 ? 10 : n === 128 ? 16 : 20; }
function colsP(n) { return n <= 1 ? n : n === 2 ? 2 : n <= 4 ? 2 : n <= 9 ? 3 : n <= 14 ? 4 : n === 75 ? 9 : n === 65 ? 9 : n === 128 ? 12 : n === 179 ? 14 : 10; }
/* columnas de la fila ancha (dato principal) */
function colsA(n) { return n <= 6 ? n : n <= 14 ? Math.ceil(n / 2) : 20; }

function escena(V, mt, H) {
  var M = MT[mt], S = { V: V, mt: mt, H: H, M: M, c: CL[M.c][1], cl: CL[M.c][0], y0: V === 'C' ? 94 : 100, pie: H - 88, g: [] }, Z = S.pie - S.y0, ord = window.MTC_DATO.orden ? window.MTC_DATO.orden(mt) : [0, 1, 2]; if (V === 'B') { ord = [M.h].concat(ord.filter(function (i) { return i !== M.h; })); }
  S.E = V === 'A' ? { t: [.2, 3.6, 7, 10.4], sale: 3, une: 14, fin: 15.3 } : V === 'B' ? { t: [.2, 4.2, 6.2, 8.4], sale: 2.9, une: 8.4, fin: 10 } : { t: [.3, 2.7, 5.1, 7.5], sale: 99, une: 7.5, fin: 9.2 };
  S.hz = Math.min(236, Z - 246); S.ps = V === 'A' ? (Z - 100) / 3 : 0;
  ord.forEach(function (i, j) {
    var d = M.x[i], o = { d: d }, n = d.n, hz = S.hz;
    o.G = n <= 10 && n > 0 ? rej(n, 24, S.y0 + 34, n === 6 ? 300 : 342, hz, colsG(n), .84) : n ? rej(n, 24, S.y0 + 34, 342, hz, colsG(n), .78) : rej(0, 24, S.y0 + 44, 168, Math.min(168, hz - 20));
    if (V === 'A') { var y = S.y0 + S.ps * j; o.F = rej(n, 24, y + 1, 78, Math.min(78, S.ps - 26), colsP(n), n > 10 ? .76 : .84); o.b = { X: 130, y: y, w: 236 }; }
    else if (V === 'B') { if (!j) { S.hh = Math.max(64, Math.min(150, Z - 376)); o.F = n > 0 && n <= 14 ? rej(n, 24, S.y0, 342, S.hh, colsA(n), .84) : !n ? rej(0, 24, S.y0, S.hh, S.hh) : rej(n, 24, S.y0, 342, S.hh, 20, .78); o.b = { X: 24, y: S.y0 + S.hh + 22, w: 342 }; } else { var X = j === 1 ? 24 : 207; o.b = { X: X, y: S.y0 + S.hh + 175, w: 159 }; o.F = [[X + 146, o.b.y + 35, 22]]; o.uno = 1; } }
    else { var cx = j % 2 ? 211 : 24, rh = Z / 2, cy = S.y0 + Math.floor(j / 2) * rh; o.F = rej(n, cx, cy + 34, n && n <= 10 ? 120 : 92, rh - 169, n === 8 ? 4 : n === 10 ? 5 : n <= 6 && n ? 3 : n === 128 ? 14 : colsP(n), n > 10 ? .76 : .84); o.b = { X: cx, y: cy, w: 155 }; }
    S.g.push(o);
  });
  return S;
}
function cuenta(d, t) { if (d.k == null) return d.v; var fin = parseFloat(d.v.replace(',', '.')), dec = (d.v.split(',')[1] || '').length; return t >= 1 ? d.v : L(d.k, fin, io(t)).toFixed(dec).replace('.', ','); }
/* bloque de texto: rótulo, cifra y explicación; siempre las mismas distancias */
function bloque(x, d, X, y, w, a, T, tc) {
  if (a <= 0) return; x.globalAlpha = a; x.fillStyle = NE; var sw = sig(x, d.s, X, y + T.r * .37, T.r * .82); fuente(x, T.r, 500, -.01); x.fillText(d.w, X + sw + T.r * .5, y + T.r * .74);
  fuente(x, 100, 500, -.05); var aw = x.measureText(d.v).width / 100, z = Math.min(T.n, (T.nw || w) / aw), yn = y + T.r * .74 + T.g1 + T.n * .71; x.save(); x.translate(X - z * .05, yn); x.scale(z / 100, z / 100); x.fillText(cuenta(d, tc), 0, 0); x.restore();
  x.fillStyle = G2; fuente(x, T.l, 400, -.012); texto(x, d.l, X, yn + T.g2 + T.l * .72, w, T.lh); x.globalAlpha = 1;
}
var TG = { r: 18, n: 92, l: 20, lh: 27, g1: 22, g2: 20 }, TA = { r: 13, n: 40, l: 15, lh: 20, g1: 13, g2: 12 }, TH = { r: 13, n: 60, l: 16, lh: 21, g1: 13, g2: 13 }, TC = { r: 13, n: 34, l: 14, lh: 18, g1: 13, g2: 12 };
function grupo(x, S, o, t, pos, esc) {
  /* pos(i, r) → [x, y, w]; el color marca lo que cuenta el dato */
  var d = o.d, ca = [[], [], []], n = pos.n, ll = cl01((t - .7) / 1), pr = d.q, lim = pr == null ? d.a * ll : L(pr, d.a, io(ll));
  for (var i = 0; i < n; i++) { var p = pos(i); if (p[2] < .4) continue; ca[!d.n || o.uno && esc || i < Math.floor(lim + .5) ? 0 : pr != null && i < Math.max(pr, d.a) ? 1 : 2].push(p); }
  ca.forEach(function (l, k) { x.fillStyle = [S.c, mez(S.c, BL, .62), G3][k]; x.beginPath(); l.forEach(function (p) { icono(x, d.ic, p[0], p[1], p[2]); }); x.fill(); l.forEach(function (p) { vena(x, d.ic, p[0], p[1], p[2]); }); });
}
function logo(x, H, sy) {
  x.strokeStyle = x.fillStyle = NE; x.lineWidth = 1; x.beginPath(); if (x.roundRect) x.roundRect(24.500, H - 54.500, 23, 30, 4); else x.rect(24.500, H - 54.500, 23, 30); x.stroke();
  x.textAlign = 'center'; fuente(x, 9, 400, .04, 'RF'); x.fillText('MT', 36.300, H - 41.500); x.textAlign = 'left'; x.fillText('C', 29.200, H - 30.500);
  if (sy === '%') { x.textAlign = 'center'; fuente(x, 8, 400, 0, 'RF'); x.fillText('%', 40.600, H - 30.800); x.textAlign = 'left'; } else { x.beginPath(); forma(x, sy, 40.600, H - 33.700, 6.600); x.fill(); }
  fuente(x, 11, 400, .04, 'RF'); x.fillText('MEGATRENDS CARDS', 59, H - 35.500); x.fillStyle = G2; fuente(x, 12, 400, -.005); x.textAlign = 'right'; x.fillText('megatrends.cards', 366, H - 35.500); x.textAlign = 'left';
}
function iguala(x, X, cy, w, e) { var h = w * K; x.fillRect(X - 400 * (1 - e), cy - h * .36, w, h * .25); x.fillRect(X + 400 * (1 - e), cy + h * .11, w, h * .25); }
function pregunta(x, s, X, y, w, px, lh, max) { fuente(x, px, 500, -.03); while (parte(x, s, w).length > max && px > 15) { px -= 1; lh -= 1.2; fuente(x, px, 500, -.03); } return texto(x, s, X, y + px * .74, w, lh); }

function pinta(x, S, t) {
  var M = S.M, V = S.V, E = S.E, H = S.H, j, ju = 0; for (j = 0; j < 4; j++) if (t >= E.t[j]) ju = j; var sy = ju > 2 ? '=' : S.g[ju].d.s;
  x.textBaseline = 'alphabetic'; x.textAlign = 'left'; x.globalAlpha = 1; x.fillStyle = BL; x.fillRect(0, 0, 390, H);
  x.fillStyle = NE; fuente(x, 20, 500, -.025); x.fillText(M.n, 24, 43); x.fillStyle = G2; fuente(x, 13, 400, -.005); x.fillText(S.cl, 24, 63); fuente(x, 13, 400, 0, 'GeistPixel'); x.textAlign = 'right'; x.fillText('MT' + ('0' + S.mt).slice(-2), 366, 42); x.textAlign = 'left';
  (V === 'A' ? lista : V === 'B' ? principal : cuadro)(x, S, t, ju);
  var ff = cl01((t - E.fin + .5) / .5); if (ff > 0) { x.globalAlpha = ff; x.fillStyle = G2; fuente(x, 10, 400, 0); x.fillText(M.f, 24, H - 70); x.globalAlpha = 1; }
  logo(x, H, sy);
}
/* pantalla grande de un dato: iconos arriba, texto abajo */
function grande(x, S, o, t, sale, hacia) {
  var n = o.G.length, a = cl01((t - .35) / .4) * (1 - cl01((t - sale) / .25)), f = function (i) { var g = o.G[i], e = sal((t - i / n * .5) / .65), h = hacia(i), m = io((t - sale - i / n * .12) / .75), w = g[2] * e; return [L(g[0], h[0], m), L(g[1] + (1 - e) * 24, h[1], m), L(w, h[2], m)]; }; f.n = n; grupo(x, S, o, t, f);
  bloque(x, o.d, 24, S.y0 + 34 + S.hz + 28, 342, a, TG, (t - .7) / 1);
}
/* A · lista: cada dato a pantalla completa y al final la lista */
function lista(x, S, t) {
  var E = S.E, M = S.M, U = io((t - E.une) / 1), j, y = S.y0 + 7, au = 1 - cl01((t - E.une) / .3);
  if (au > 0) for (j = 0; j < 4; j++) { x.globalAlpha = au; x.fillStyle = t >= E.t[j] ? NE : '#C9C9CD'; sig(x, j < 3 ? S.g[j].d.s : '=', 24 + j * 30, y, 13); } x.globalAlpha = 1;
  S.g.forEach(function (o, j) {
    var tt = t - E.t[j]; if (tt <= 0) return; if (t < E.une) grande(x, S, o, tt, E.sale, function () { return [30 + j * 30, y, 0]; });
    else { var f = function (i) { var p = o.F[i], e = sal((t - E.une - j * .12 - i / o.F.length * .3) / .7); return [L(30 + j * 30, p[0], e), L(y, p[1], e), p[2] * e]; }; f.n = o.F.length; grupo(x, S, o, 99, f); bloque(x, o.d, o.b.X, o.b.y, o.b.w, cl01((t - E.une - .35 - j * .12) / .4), TA, 9); }
  });
  var tt = t - E.t[3]; if (tt > 0 && t < E.une) { var a = cl01((tt - .5) / .4) * (1 - cl01((t - E.une + .3) / .3)); x.fillStyle = S.c; x.globalAlpha = 1 - cl01((t - E.une + .3) / .3); iguala(x, 24, S.y0 + 84, 64, sal(tt / .8)); x.globalAlpha = a; x.fillStyle = NE; var n = pregunta(x, M.q, 24, S.y0 + 142, 342, 36, 41, 5); x.fillStyle = G2; fuente(x, 18, 400, -.015); texto(x, M.z, 24, S.y0 + 142 + n * 41 + 34, 330, 25); x.globalAlpha = 1; }
  var c = cl01((t - E.une - .75) / .4); if (c > 0) { var yc = S.y0 + S.ps * 3; x.globalAlpha = c; x.fillStyle = LI; x.fillRect(24, yc - 4, 342, 1); x.fillStyle = S.c; iguala(x, 24, yc + 34, 34, 1); x.fillStyle = NE; pregunta(x, M.q, 130, yc + 20, 236, 20, 25, 3); x.globalAlpha = 1; }
}
/* B · principal: un dato manda, dos acompañan y la pregunta cierra */
function principal(x, S, t) {
  var E = S.E, M = S.M, o = S.g[0], t0 = t - E.t[0], m = io((t0 - E.sale) / .9); if (t0 > 0) { var n = o.G.length, f = function (i) { var g = o.G[i], h = o.F[i], e = sal((t0 - i / n * .5) / .65), k = io((t0 - E.sale - i / n * .12) / .85); return [L(g[0], h[0], k), L(g[1] + (1 - e) * 24, h[1], k), L(g[2] * e, h[2], k)]; }; f.n = n; grupo(x, S, o, t0, f); bloque(x, o.d, 24, S.y0 + 34 + S.hz + 28, 342, cl01((t0 - .35) / .4) * (1 - cl01((t0 - E.sale) / .25)), TG, (t0 - .7) / 1); bloque(x, o.d, 24, o.b.y, 342, cl01((t0 - E.sale - .6) / .4), TH, 9); }
  var yl = S.y0 + S.hh + 156; if (t > E.t[1] - .1) { x.fillStyle = LI; x.fillRect(24, yl, 342 * io((t - E.t[1] + .1) / .6), 1); }
  [1, 2].forEach(function (j) { var q = S.g[j], tt = t - E.t[j]; if (tt <= 0) return; var e = sal(tt / .6), f = function () { return [q.F[0][0], q.F[0][1], q.F[0][2] * e]; }; f.n = 1; grupo(x, S, q, 99, f, 1); bloque(x, q.d, q.b.X, q.b.y, q.b.w, cl01(tt / .4), { r: 13, n: 34, l: 14, lh: 18, g1: 13, g2: 12, nw: 130 }, (tt - .2) / 1); });
  var c = t - E.t[3]; if (c > 0) { var yc = yl + 148; x.fillStyle = LI; x.fillRect(24, yc - 4, 342 * io(c / .6), 1); x.fillStyle = S.c; iguala(x, 24, yc + 27, 28, sal(c / .7)); x.globalAlpha = cl01((c - .4) / .4); x.fillStyle = NE; pregunta(x, M.q, 70, yc + 17, 296, 20, 25, 2); x.globalAlpha = 1; }
}
/* C · cuadro: cuatro casillas, una por símbolo, como el logotipo */
function cuadro(x, S, t) {
  var E = S.E, M = S.M, rh = (S.pie - S.y0) / 2, e0 = io(t / .8); x.fillStyle = LI; x.fillRect(195, S.y0 + rh - 14 - (rh - 14) * e0, 1, (rh * 2 - 22) * e0 > 0 ? (rh - 14) * e0 + (rh - 14) * e0 : 0); x.fillRect(195 - 171 * e0, S.y0 + rh - 14, 342 * e0, 1);
  S.g.forEach(function (o, j) { var tt = t - E.t[j]; if (tt <= 0) return; var n = o.F.length, f = function (i) { var p = o.F[i], e = sal((tt - i / n * .55) / .6); return [p[0], p[1] + (1 - e) * 14, p[2] * e]; }; f.n = n; grupo(x, S, o, tt, f); bloque(x, o.d, o.b.X, o.b.y, o.b.w, 0, TC, 1); var a = cl01(tt / .35); x.globalAlpha = a; x.fillStyle = NE; var sw = sig(x, o.d.s, o.b.X, o.b.y + 5, 12); fuente(x, 13, 500, -.01); x.fillText(o.d.w, o.b.X + sw + 7, o.b.y + 9.600);
    a = cl01((tt - .3) / .4); if (a > 0) { x.globalAlpha = a; fuente(x, 100, 500, -.05); var aw = x.measureText(o.d.v).width / 100, z = Math.min(38, 153 / aw), yn = o.b.y + rh - 92; x.save(); x.translate(o.b.X - z * .05, yn); x.scale(z / 100, z / 100); x.fillText(cuenta(o.d, (tt - .7) / 1), 0, 0); x.restore(); x.fillStyle = G2; fuente(x, 14, 400, -.012); texto(x, o.d.l, o.b.X, yn + 22, o.b.w, 18); } x.globalAlpha = 1; });
  var c = t - E.t[3]; if (c > 0) { var X = 211, y = S.y0 + rh; x.fillStyle = S.c; iguala(x, X, y + 6, 30, sal(c / .7)); x.globalAlpha = cl01((c - .4) / .4); x.fillStyle = NE; pregunta(x, M.q, X, y + 34, 157, 20, 25, 7); x.globalAlpha = 1; }
}
Object.keys(MT).forEach(function (k) { MT[k].x.forEach(function (d) { d.v = d.v.replace(' %', '\u00a0%'); d.l = d.l.replace(/(\d) %/g, '$1\u00a0%'); }); });
window.MTC_DATO = { h: { K: K, NE: NE, G2: G2, G3: G3, LI: LI, BL: BL, sal: sal, io: io, L: L, cl01: cl01, mez: mez, fuente: fuente, parte: parte, texto: texto, sig: sig, icono: icono, vena: vena, rej: rej, colsG: colsG, colsP: colsP, colsA: colsA, bloque: bloque, grupo: grupo, iguala: iguala, pregunta: pregunta, IC: IC }, MT: MT, CL: CL, escena: escena, pinta: pinta };
})();

/* Vista «Datos» dentro del MTC Player. Todo depende del segundo del episodio (t): se puede pausar, adelantar o retroceder. */
(function () {
'use strict';
var D = window.MTC_DATO, h = D.h, io = h.io, sal = h.sal, L = h.L, c1 = h.cl01, NE = h.NE, G2 = h.G2, G3 = h.G3, LI = h.LI, GA = '#8A8A8F';
/* x: segundo en que la voz dice cada dato (mismo orden que MT[n].x) · q: segundo de la pregunta */
var TI = { 6: { x: [113.5, 98.6, 131.2], q: 188.5 }, 9: { x: [118.2, 131, 140.4], q: 209.4 }, 16: { x: [108.3, 37.5, 51.8], q: 209.7 }, 2: { x: [111.8, 119.4, 138.4], q: 209.9 }, 24: { x: [47.8, 105.7, 150.2], q: 177 }, 26: { x: [55.5, 98, 120.5], q: 182.3 } };
function orden(n) { return [0, 1, 2].sort(function (a, b) { return TI[n].x[a] - TI[n].x[b]; }); }
var MED = { A: { y: 64, r: 112 }, B: { y: 64, hh: 104, cre: 24, s: 20, b: 166, ic: 34 }, E: { y: 64, hh: 48, cre: 0, s: 13, ic: 28 }, C: { y: 64, r: 110 }, D: { y: 64, hh: 108, r: 152, q: 362 } };
var Tg = { r: 17, n: 88, l: 19, lh: 26, g1: 20, g2: 18 }, Tl = { r: 13, n: 36, l: 14, lh: 18, g1: 11, g2: 10 }, Tc = { r: 13, n: 32, l: 14, lh: 18, g1: 10, g2: 10 }, Tb = { r: 13, n: 58, l: 16, lh: 21, g1: 13, g2: 13 }, Tz = { r: 13, n: 32, l: 14, lh: 18, g1: 11, g2: 11, nw: 128 }, Ep = { r: 13, n: 46, l: 15, lh: 19, g1: 9, g2: 10 }, Es = { r: 13, n: 28, l: 14, lh: 17, g1: 9, g2: 9 };
function mm(s) { return Math.floor(s / 60) + ':' + ('0' + Math.floor(s % 60)).slice(-2); }
function linea(x, X, y, w, a) { x.globalAlpha = 1; x.fillStyle = LI; x.fillRect(X, y, w * a, 1); }
function iconos(x, S, d, tt, n, f, extra) { f.n = n; h.grupo(x, S, Object.assign({ d: d }, extra || {}), tt, f); }
/* portada de la vista: icono y nombre mientras la voz describe la imagen */
function inicio(x, S, t, a, voz) {
  if (a <= 0) return; var e = sal(t / .8), M = S.M, P = par(M), E = S.E, w = E ? 74 : 112; x.globalAlpha = a * c1(t / .3 + .2);
  P.forEach(function (k, i) { var z = w * (.9 + .1 * sal((t - i * .15) / .8)) * (1 + .035 * voz), cx = 20 + w / 2 + i * (w + (E ? 20 : 26)), cy = E ? 112 : 146; x.fillStyle = i ? NE : S.c; x.beginPath(); h.icono(x, k, cx, cy, z); x.fill(); h.vena(x, k, cx, cy, z); });
  x.fillStyle = NE; h.fuente(x, E ? 30 : 40, 500, -.04); var Y = E ? 190 : 262, lh = E ? 32 : 42, n = h.texto(x, M.n, E ? 19 : 18, Y, E ? S.w - 40 : 316, lh); x.fillStyle = G2; h.fuente(x, E ? 15 : 17, 400, -.012); x.fillText(S.cl, 20, Y + n * lh - 10); x.globalAlpha = 1;
}
/* los dos iconos de la megatendencia: primero el del dato principal */
function par(M) { var r = [M.x[M.h].ic]; M.x.forEach(function (d) { if (r.indexOf(d.ic) < 0) r.push(d.ic); }); return r; }
function preg(x, S, tt, X, y, w, px, lh, max, Xt, a) { if (tt <= 0) return; x.globalAlpha = a == null ? 1 : a; x.fillStyle = S.c; h.iguala(x, X, y + 10, 30, sal(tt / .7)); x.globalAlpha = c1((tt - .35) / .4) * (a == null ? 1 : a); x.fillStyle = NE; h.pregunta(x, S.M.q, Xt, Xt === X ? y + 42 : y, w, px, lh, max); x.globalAlpha = 1; }

/* A · Uno a uno: el dato que se oye llena la pantalla y luego baja a su lugar en la lista */
function vA(x, S, t) {
  var o = S.o, T = S.T, W = S.W, up = 36 * (1 - io((t - S.cie + .4) / .8)), y0 = MED.A.y + up, r = MED.A.r, DU = 11, gr = -1;
  o.forEach(function (i, j) { var fin = Math.min(T.x[i] + DU, j < 2 ? T.x[o[j + 1]] : 1e9); if (t >= T.x[i] && t < fin) gr = j; });
  var pq = t >= T.q && t < Math.min(T.q + 8, S.cie - 1), full = gr >= 0 || pq, ini = gr >= 0 ? T.x[o[gr]] : pq ? T.q : 0, velo = 1;
  /* la lista se aparta mientras hay algo a pantalla completa */
  if (full) velo = 1 - c1((t - ini) / .3); else { var ult = -9; o.forEach(function (i, j) { var f = Math.min(T.x[i] + DU, j < 2 ? T.x[o[j + 1]] : 1e9); if (f <= t) ult = Math.max(ult, f); }); var fq = Math.min(T.q + 8, S.cie - 1); if (fq <= t) ult = Math.max(ult, fq); velo = c1((t - ult) / .4); }
  velo *= c1((t - S.j1) / .4);
  if (velo > 0) {
    o.forEach(function (i, j) {
      var d = S.M.x[i], y = y0 + r * j, F = h.rej(d.n, 20, y + 1, 72, 72, h.colsP(d.n), d.n > 10 ? .76 : .84), ya = t >= T.x[i] && gr !== j;
      if (ya) { x.save(); x.globalAlpha = velo; if (velo < 1 && !full) { F = F.map(function (p) { return [p[0], p[1], p[2] * sal(velo)]; }); } if (!full) iconos(x, S, d, 99, F.length, function (k) { return F[k]; }); else if (velo > .02) iconos(x, S, d, 99, F.length, function (k) { return [F[k][0], F[k][1], F[k][2] * velo]; }); x.restore(); h.bloque(x, d, 116, y, W - 96, velo, Tl, 9); }
      else { x.globalAlpha = velo; x.fillStyle = G3; h.sig(x, d.s, 20, y + 20, 32); x.fillStyle = NE; h.fuente(x, 20, 500, -.02); x.fillText(d.w, 116, y + 27); x.fillStyle = G2; h.fuente(x, 12, 400, .04, 'GeistPixel'); x.textAlign = 'right'; x.fillText(mm(T.x[i]), 20 + W, y + 25); x.textAlign = 'left'; x.globalAlpha = 1; }
    });
    var yq = y0 + r * 3, vq = velo * (1 - c1((t - S.cie + .5) / .4)); x.globalAlpha = velo; x.fillStyle = LI; x.fillRect(20, yq - 4, W, 1); x.globalAlpha = vq;
    if (t >= T.q && !pq) { x.globalAlpha = vq; x.fillStyle = S.c; h.iguala(x, 20, yq + 26, 32, 1); x.fillStyle = NE; h.pregunta(x, S.M.q, 116, yq + 14, W - 96, 18, 22, 3); }
    else { x.fillStyle = G3; h.iguala(x, 20, yq + 28, 32, 1); x.fillStyle = NE; h.fuente(x, 20, 500, -.02); x.fillText('La pregunta', 116, yq + 35); x.fillStyle = G2; h.fuente(x, 12, 400, .04, 'GeistPixel'); x.textAlign = 'right'; x.fillText(mm(T.q), 20 + W, yq + 33); x.textAlign = 'left'; } x.globalAlpha = 1;
  }
  if (gr >= 0) { var i = o[gr], d = S.M.x[i], tt = t - T.x[i], fin = Math.min(DU, gr < 2 ? T.x[o[gr + 1]] - T.x[i] : 99), hz = 236, yb = 92, yf = y0 + r * gr, n = d.n, G = n <= 10 && n > 0 ? h.rej(n, 20, yb, n === 6 ? 292 : W, hz, h.colsG(n), .84) : n ? h.rej(n, 20, yb, W, hz, h.colsG(n), .78) : h.rej(0, 20, yb + 10, 168, 168), F = h.rej(d.n, 20, yf + 1, 72, 72, h.colsP(n), n > 10 ? .76 : .84), s = fin - .75;
    iconos(x, S, d, tt, G.length, function (k) { var g = G[k], p = F[k], e = sal((tt - k / G.length * .5) / .65), m = io((tt - s) / .75); return [L(g[0], p[0], m), L(g[1] + (1 - e) * 24, p[1], m), L(g[2] * e, p[2], m)]; });
    h.bloque(x, d, 20, yb + hz + 34, W, c1((tt - .35) / .4) * (1 - c1((tt - s) / .25)), Tg, (tt - .7) / 1); }
  if (pq) { var tq = t - T.q, fi = Math.min(8, S.cie - 1 - T.q), a = 1 - c1((tq - fi + .3) / .3); preg(x, S, tq, 20, 150, W, 34, 39, 6, 20, a); }
  S.zonas = velo > .5 ? o.map(function (i, j) { return { y: y0 + r * j - 6, al: r - 4, X: 0, w: 336, t: T.x[i], n: S.M.x[i].w + ': ' + S.M.x[i].v + ' ' + S.M.x[i].l }; }).concat([{ y: y0 + r * 3, al: 76, X: 0, w: 336, t: T.q, n: 'La pregunta' }]) : [];
}
/* pregunta de la versión A a pantalla completa: el signo queda encima */

/* B · Siempre a la vista: manda el dato que se oye; los otros dos esperan debajo */
/* E · la misma vista B, compacta, para el celular acostado: la pregunta ocupa el lugar de los dos datos de espera */
function vB(x, S, t, E) {
  var o = S.o, T = S.T, W = S.W, M = S.M, a0 = t - S.j1, K = E ? MED.E : MED.B, Tp = E ? Ep : Tb, Ts = E ? Object.assign({ nw: S.w / 2 - 63 }, Es) : Tz, Kb = E ? D.cabeE(S.n, S.w).b : K.b, y = K.y, hh = K.hh + K.cre * (1 - io((t - S.cie + .6) / .8)), W2 = S.w - 40;
  if (a0 <= 0) return;
  var pasos = [[S.j1 - 9, [o[0], o[1], o[2]]], [T.x[o[1]], [o[1], o[0], o[2]]], [T.x[o[2]], [o[2], o[0], o[1]]]], ot = o.filter(function (i) { return i !== M.h; }); pasos.push([S.cie - .6, [M.h, ot[0], ot[1]]]);
  var k = 0; pasos.forEach(function (p, i) { if (t >= p[0]) k = i; }); var hoy = pasos[k][1], an = pasos[Math.max(0, k - 1)][1], m = k ? io((t - pasos[k][0]) / .8) : 1, mt = k ? c1((t - pasos[k][0] - .4) / .35) : 1, ms = k ? 1 - c1((t - pasos[k][0]) / .25) : 0;
  var cw = (W2 - 22) / 2, yS = y + hh + Kb, Xs = [0, 20, 20 + cw + 22], fq = 1 - c1((t - S.cie + .5) / .4), ve = E && t >= T.q ? 1 - c1((t - T.q) / .3) * fq : 1;
  o.forEach(function (i) {
    var d = M.x[i], n = d.n, F = n && n <= 14 ? h.rej(n, 20, y, W, hh, h.colsA(n), .84) : n ? h.rej(n, 20, y, W, hh, 20, .78) : h.rej(0, 20, y, hh, hh), p1 = hoy.indexOf(i), p0 = an.indexOf(i), en = function (p) { return p ? [Xs[p] + cw - 13, yS + K.ic] : null; }, N = F.length; if (p1 && ve <= 0) return;
    var f = function (q) { var e = sal((a0 - q / N * .5 - (p1 ? .35 + p1 * .15 : 0)) / .65) * (p1 ? ve : 1), P = function (p) { var s = en(p); return s ? [s[0], s[1], q ? 0 : 22] : F[q]; }, A = P(p0), B = P(p1); return [L(A[0], B[0], m), L(A[1], B[1], m) + (1 - e) * 18, L(A[2], B[2], m) * e]; };
    iconos(x, S, d, p1 ? 99 : k ? t - pasos[k][0] : a0, N, f, p1 ? { uno: 1 } : null); if (p1 && N > 0) { /* un solo icono, siempre en color */ var z = f(0); if (z[2] > 8 && m > .5) { x.fillStyle = S.c; x.beginPath(); h.icono(x, d.ic, z[0], z[1], z[2]); x.fill(); h.vena(x, d.ic, z[0], z[1], z[2]); } }
    (p0 === p1 ? [[p1, 1]] : [[p1, mt], [p0, ms]]).forEach(function (z) { var p = z[0], a = z[1] * c1((a0 - .4 - p * .15) / .4) * (p ? ve : 1); if (a <= 0) return; if (p) h.bloque(x, d, Xs[p], yS, cw, a, Ts, 9); else h.bloque(x, d, 20, y + hh + K.s, W2 - 10, a, Tp, k ? (t - pasos[k][0] - .3) / 1 : (a0 - .6) / 1); });
  });
  linea(x, 20, yS - (E ? 11 : 15), W2, io((a0 - .3) / .6)); var yq = yS + 118; if (!E) linea(x, 20, yq, W2, io((a0 - .5) / .6));
  if (t >= T.q && fq > 0) { if (E) preg(x, S, t - T.q - .25, 20, yS + 8, W2 - 50, 19, 23, 3, 70, fq); else preg(x, S, t - T.q, 20, yq + 20, W2 - 50, 20, 25, 3, 70, fq); }
  S.zonas = ve < .5 ? [] : [1, 2].map(function (p) { var i = hoy[p]; return { y: yS - 8, al: E ? 92 : 112, X: p === 1 ? 0 : Xs[2] - 11, w: S.w / 2, t: T.x[i], n: M.x[i].w + ': ' + M.x[i].v + ' ' + M.x[i].l }; });
}

/* D · panel más ancho que alto (iPad vertical): el dato que se oye a la izquierda; los otros dos, uno sobre otro, a la derecha */
var Us = { r: 15, n: 38, l: 16, lh: 21, g1: 12, g2: 12, nw: 150 }, Up = { r: 15, n: 66, l: 18, lh: 23, g1: 14, g2: 14 };
function vD(x, S, t) {
  var o = S.o, T = S.T, W = S.W, M = S.M, a0 = t - S.j1, y = MED.D.y, hh = MED.D.hh, W2 = S.w - 40;
  if (a0 <= 0) return;
  var pasos = [[S.j1 - 9, [o[0], o[1], o[2]]], [T.x[o[1]], [o[1], o[0], o[2]]], [T.x[o[2]], [o[2], o[0], o[1]]]], ot = o.filter(function (i) { return i !== M.h; }); pasos.push([S.cie - .6, [M.h, ot[0], ot[1]]]);
  var k = 0; pasos.forEach(function (p, i) { if (t >= p[0]) k = i; }); var hoy = pasos[k][1], an = pasos[Math.max(0, k - 1)][1], m = k ? io((t - pasos[k][0]) / .8) : 1, mt = k ? c1((t - pasos[k][0] - .4) / .35) : 1, ms = k ? 1 - c1((t - pasos[k][0]) / .25) : 0;
  var cw = (W2 - 40) / 2, Xs = [0, 60 + cw, 60 + cw], Ys = [0, y, y + MED.D.r]; W = cw - 10;
  o.forEach(function (i) {
    var d = M.x[i], n = d.n, F = n && n <= 14 ? h.rej(n, 20, y, W, hh, h.colsA(n), .84) : n ? h.rej(n, 20, y, W, hh, 20, .78) : h.rej(0, 20, y, hh, hh), p1 = hoy.indexOf(i), p0 = an.indexOf(i), en = function (p) { return p ? [Xs[p] + cw - 15, Ys[p] + 38] : null; }, N = F.length;
    var f = function (q) { var e = sal((a0 - q / N * .5 - (p1 ? .35 + p1 * .15 : 0)) / .65), P = function (p) { var s = en(p); return s ? [s[0], s[1], q ? 0 : 26] : F[q]; }, A = P(p0), B = P(p1); return [L(A[0], B[0], m), L(A[1], B[1], m) + (1 - e) * 18, L(A[2], B[2], m) * e]; };
    iconos(x, S, d, p1 ? 99 : k ? t - pasos[k][0] : a0, N, f, p1 ? { uno: 1 } : null); if (p1 && N > 0) { /* un solo icono, siempre en color */ var z = f(0); if (z[2] > 8 && m > .5) { x.fillStyle = S.c; x.beginPath(); h.icono(x, d.ic, z[0], z[1], z[2]); x.fill(); h.vena(x, d.ic, z[0], z[1], z[2]); } }
    (p0 === p1 ? [[p1, 1]] : [[p1, mt], [p0, ms]]).forEach(function (z) { var p = z[0], a = z[1] * c1((a0 - .4 - p * .15) / .4); if (a <= 0) return; if (p) h.bloque(x, d, Xs[p], Ys[p], cw, a, Us, 9); else h.bloque(x, d, 20, y + hh + 18, cw - 10, a, Up, k ? (t - pasos[k][0] - .3) / 1 : (a0 - .6) / 1); });
  });
  linea(x, Xs[1], Ys[2] - 17, cw, io((a0 - .3) / .6)); var fq = 1 - c1((t - S.cie + .5) / .4), yq = MED.D.q; if (t >= T.q && fq > 0) linea(x, 20, yq, W2, io((t - T.q) / .6) * fq);
  if (t >= T.q && fq > 0) preg(x, S, t - T.q, 20, yq + 17, W2 - 50, 20, 25, 2, 70, fq);
  S.zonas = [1, 2].map(function (p) { var i = hoy[p]; return { y: Ys[p] - 8, al: MED.D.r - 4, X: Xs[p] - 11, w: S.w / 2, t: T.x[i], n: M.x[i].w + ': ' + M.x[i].v + ' ' + M.x[i].l }; });
}

/* C · Lista y voz: arriba los tres datos, que se encienden al oírse; abajo, lo que dice la voz */
function vC(x, S, t) {
  var o = S.o, T = S.T, W = S.W, M = S.M, a0 = t - S.j1, y0 = MED.C.y, r = MED.C.r; if (a0 <= 0) return;
  o.forEach(function (i, j) {
    var d = M.x[i], y = y0 + r * j, F = h.rej(d.n, 20, y + 1, 70, 70, h.colsP(d.n), d.n > 10 ? .76 : .84), tt = t - T.x[i], on = c1(tt / .5), a = c1((a0 - .2 - j * .15) / .4), N = F.length;
    if (tt > 0) iconos(x, S, d, tt + .4, N, function (k) { var p = F[k], b = tt < 1.2 ? 1 + .22 * Math.sin(Math.PI * c1((tt - k / N * .5) / .6)) : 1; return [p[0], p[1], p[2] * b]; });
    else { x.fillStyle = G3; x.beginPath(); F.forEach(function (p, k) { var e = sal((a0 - j * .15 - k / N * .4) / .6); if (e > .03) h.icono(x, d.ic, p[0], p[1], p[2] * e); }); x.fill(); }
    if (on < 1) { x.save(); h.bloque2(x, d, 114, y, W - 94, a * (1 - on), Tc); x.restore(); } if (on > 0) h.bloque(x, d, 114, y, W - 94, a * on, Tc, (tt - .1) / 1);
  });
  linea(x, 20, y0 + r * 3 + 2, W, io((a0 - .3) / .6));
  var fq = 1 - c1((t - S.cie + .5) / .4), tq = t - T.q; if (tq > 0 && fq > 0) { x.globalAlpha = fq; preg(x, S, tq, 20, y0 + r * 3 + 26, W, 27, 32, 5, 20, fq); }
  S.zonas = o.map(function (i, j) { return { y: y0 + r * j - 8, al: r - 4, X: 0, w: 336, t: T.x[i], n: M.x[i].w + ': ' + M.x[i].v + ' ' + M.x[i].l }; });
}
/* mismo bloque, apagado: aún no se ha oído */
h.bloque2 = function (x, d, X, y, w, a, T) { if (a <= 0) return; x.globalAlpha = a; x.fillStyle = GA; var sw = h.sig(x, d.s, X, y + T.r * .37, T.r * .82); h.fuente(x, T.r, 500, -.01); x.fillText(d.w, X + sw + T.r * .5, y + T.r * .74); h.fuente(x, 100, 500, -.05); var aw = x.measureText(d.v).width / 100, z = Math.min(T.n, w / aw), yn = y + T.r * .74 + T.g1 + T.n * .71; x.save(); x.translate(X - z * .05, yn); x.scale(z / 100, z / 100); x.fillText(d.v, 0, 0); x.restore(); h.fuente(x, T.l, 400, -.012); h.texto(x, d.l, X, yn + T.g2 + T.l * .72, w, T.lh); x.globalAlpha = 1; };

/* vista E: con w de ancho, dónde empiezan los dos datos de espera y cuánto alto pide, según los renglones de las etiquetas de esta carta */
var rE, mE = {}; D.cabeE = function (n, w) {
  var k = n + '|' + Math.round(w), q = mE[k]; if (q || !D.hay(n)) return q || { b: 120, al: 250 }; rE = rE || document.createElement('canvas').getContext('2d');
  function ren(T, a) { return Math.max.apply(null, D.MT[n].x.map(function (d) { h.fuente(rE, T.l, 400, -.012); return h.parte(rE, d.l, a).length; })); }
  var a = ren(Ep, w - 50), c = ren(Es, (w - 62) / 2), b = MED.E.s + 96 + (a - 1) * Ep.lh; return mE[k] = { b: b, al: 6 + MED.E.hh + b + 63 + Math.max(1, c - 1) * Es.lh };
};
D.par = par; D.TI = TI; D.orden = orden; D.hay = function (n) { return !!TI[n]; };
/* donde empieza el bloque de cierre (logotipo, nota y fuentes) en cada versión */
D.yCierre = { A: 64 + 112 * 3 + 22, B: 64 + 104 + 166 + 118 + 16, C: 64 + 110 * 3 + 24 };
D.vista = function (x, V, n, w, t, g, voz) {
  var M = D.MT[n]; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.globalAlpha = 1; if (!M || !TI[n]) return { zonas: [] };
  var S = { n: n, E: V === 'E', M: M, T: TI[n], o: orden(n), c: D.CL[M.c][1], cl: D.CL[M.c][0], w: w, W: w - 76, j0: g.jin[0], j1: g.jin[1], cie: g.cie[0], zonas: [] };
  inicio(x, S, t, 1 - c1((t - S.j0 + .3) / .4), voz || 0); if (t > S.j1) (V === 'A' ? vA : V === 'D' ? vD : V === 'B' || V === 'E' ? vB : vC)(x, S, t, V === 'E'); x.globalAlpha = 1; return S;
};
/* imagen para compartir: 1080 × 1920 */
D.tarjeta = function (V, n) { var c = document.createElement('canvas'); c.width = 1080; c.height = 1920; var y = c.getContext('2d'); y.scale(1080 / 390, 1080 / 390); D.pinta(y, D.escena(V === 'B' ? 'B' : 'A', n, 390 * 16 / 9), 99); return c; };
D.momentos = function (n, g) { var o = orden(n), T = TI[n]; return [['Inicio', .2], ['Jingle', g.jin[0] - 1.2], ['Datos', g.jin[1] - .2]].concat(o.map(function (i, j) { return ['Dato ' + (j + 1), T.x[i] - 1]; }), [['Pregunta', T.q - 1], ['Cierre', g.cie[0] - 1.2]]); };
})();

/* iconos de las 24 megatendencias restantes: silueta llena (todo gira en el mismo sentido; los huecos, al revés) */
(function () {
'use strict';
var IC = MTC_DATO.h.IC, DE = MTC_DATO.h.DE = {}, P2 = 6.2832;
function re(x, a, b, w, h) { x.moveTo(a, b); x.lineTo(a + w, b); x.lineTo(a + w, b + h); x.lineTo(a, b + h); x.closePath(); }
function ho(x, a, b, w, h) { x.moveTo(a, b); x.lineTo(a, b + h); x.lineTo(a + w, b + h); x.lineTo(a + w, b); x.closePath(); }
function ci(x, a, b, r) { x.moveTo(a + r, b); x.arc(a, b, r, 0, P2); x.closePath(); }
function ch(x, a, b, r) { x.moveTo(a + r, b); x.arc(a, b, r, P2, 0, true); x.closePath(); }
function rr(x, a, b, w, h, r) { x.moveTo(a + r, b); x.lineTo(a + w - r, b); x.arc(a + w - r, b + r, r, -P2 / 4, 0); x.lineTo(a + w, b + h - r); x.arc(a + w - r, b + h - r, r, 0, P2 / 4); x.lineTo(a + r, b + h); x.arc(a + r, b + h - r, r, P2 / 4, P2 / 2); x.lineTo(a, b + r); x.arc(a + r, b + r, r, P2 / 2, P2 * .75); x.closePath(); }
function po(x, p) { var s = 0, i, n = p.length; for (i = 0; i < n; i++) { var q = p[(i + 1) % n]; s += p[i][0] * q[1] - q[0] * p[i][1]; } if (s < 0) p = p.slice().reverse(); x.moveTo(p[0][0], p[0][1]); for (i = 1; i < n; i++) x.lineTo(p[i][0], p[i][1]); x.closePath(); }
function li(x, a, b, c, d, w) { var l = Math.hypot(c - a, d - b), u = -(d - b) / l * w / 2, v = (c - a) / l * w / 2; po(x, [[a + u, b + v], [c + u, d + v], [c - u, d - v], [a - u, b - v]]); }
function el(x, a, b, p, q, g) { x.moveTo(a + p * Math.cos(g || 0), b + p * Math.sin(g || 0)); x.ellipse(a, b, p, q, g || 0, 0, P2); x.closePath(); }
function s(x, p) { x.moveTo(p[0], p[1]); for (var i = 2; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); }
Object.assign(IC, {
  termometro: function (x) { rr(x, .33, .01, .3, .75, .15); ci(x, .48, .76, .23); ho(x, .445, .14, .07, .4); re(x, .7, .12, .18, .06); re(x, .7, .27, .12, .06); re(x, .7, .42, .18, .06); },
  globo: function (x) { ci(x, .5, .5, .48); },
  gota: function (x) { x.moveTo(.5, .01); x.bezierCurveTo(.58, .22, .87, .42, .87, .65); x.bezierCurveTo(.87, .86, .7, .99, .5, .99); x.bezierCurveTo(.3, .99, .13, .86, .13, .65); x.bezierCurveTo(.13, .42, .42, .22, .5, .01); x.closePath(); },
  espiga: function (x) { re(x, .465, .3, .07, .69); el(x, .5, .13, .085, .13); [.32, .51, .7].forEach(function (y) { el(x, .32, y, .075, .15, -.7); el(x, .68, y, .075, .15, .7); }); },
  nube: function (x) { ci(x, .27, .6, .23); ci(x, .52, .42, .28); ci(x, .76, .6, .22); re(x, .27, .6, .49, .23); },
  botella: function (x) { rr(x, .28, .32, .44, .67, .1); po(x, [[.4, .16], [.6, .16], [.72, .42], [.28, .42]]); rr(x, .37, .01, .26, .11, .03); },
  mayor: function (x) { ci(x, .36, .16, .155); rr(x, .14, .37, .42, .62, .17); rr(x, .76, .44, .08, .55, .03); rr(x, .58, .44, .26, .08, .03); },
  chupete: function (x) { ci(x, .5, .75, .23); ch(x, .5, .75, .13); rr(x, .08, .4, .84, .18, .09); ci(x, .5, .17, .16); po(x, [[.4, .2], [.6, .2], [.64, .44], [.36, .44]]); },
  mujer: function (x) { ci(x, .5, .14, .135); po(x, [[.38, .31], [.62, .31], [.88, .74], [.12, .74]]); re(x, .33, .72, .13, .27); re(x, .54, .72, .13, .27); },
  aros: function (x) { ci(x, .32, .55, .31); ch(x, .32, .55, .21); ci(x, .68, .55, .31); ch(x, .68, .55, .21); },
  edificio: function (x) { re(x, .06, .34, .4, .65); re(x, .52, .03, .42, .96); [.44, .62, .8].forEach(function (y) { ho(x, .14, y, .09, .09); ho(x, .29, y, .09, .09); }); [.13, .31, .49, .67].forEach(function (y) { ho(x, .6, y, .09, .09); ho(x, .77, y, .09, .09); }); },
  maleta: function (x) { rr(x, .05, .27, .9, .67, .1); rr(x, .32, .07, .36, .26, .06); ho(x, .4, .15, .2, .12); },
  libro: function (x) { po(x, [[.5, .2], [.98, .08], [.98, .8], [.5, .94], [.02, .8], [.02, .08]]); },
  birrete: function (x) { po(x, [[.5, .1], [1, .35], [.5, .6], [0, .35]]); po(x, [[.2, .52], [.5, .67], [.8, .52], [.8, .76], [.5, .9], [.2, .76]]); re(x, .9, .38, .055, .36); },
  maletin: function (x) { rr(x, .02, .3, .96, .62, .09); rr(x, .31, .12, .38, .26, .06); ho(x, .39, .2, .22, .1); },
  telefono: function (x) { rr(x, .22, .01, .56, .98, .1); ho(x, .295, .11, .41, .69); },
  carrito: function (x) { po(x, [[.2, .2], [.98, .2], [.87, .6], [.31, .6]]); re(x, 0, .05, .16, .08); li(x, .13, .06, .35, .76, .08); re(x, .32, .69, .55, .075); ci(x, .42, .9, .09); ci(x, .77, .9, .09); },
  caja: function (x) { po(x, [[.5, .02], [.93, .25], [.93, .75], [.5, .98], [.07, .75], [.07, .25]]); },
  chip: function (x) { rr(x, .18, .18, .64, .64, .06); ho(x, .36, .36, .28, .28); [.3, .47, .64].forEach(function (p) { re(x, p, .02, .06, .17); re(x, p, .81, .06, .17); re(x, .02, p, .17, .06); re(x, .81, p, .17, .06); }); },
  tecla: function (x) { rr(x, .04, .04, .92, .92, .17); },
  disco: function (x) { el(x, .5, .17, .42, .155); re(x, .08, .17, .84, .66); el(x, .5, .83, .42, .155); },
  adn: function (x) { var n = 18, f = function (i, k) { return [.5 + k * .32 * Math.cos(i / n * Math.PI * 1.9), .02 + .96 * i / n]; }, i; [1, -1].forEach(function (k) { for (i = 0; i < n; i++) { var a = f(i - .12, k), b = f(i + 1.12, k); li(x, a[0], Math.max(0, a[1]), b[0], Math.min(1, b[1]), .1); } }); [1, 3, 8, 11, 16].forEach(function (j) { var a = f(j, 1), b = f(j, -1); re(x, Math.min(a[0], b[0]), a[1] - .025, Math.abs(a[0] - b[0]), .05); }); },
  matraz: function (x) { rr(x, .3, .01, .4, .09, .03); po(x, [[.38, .06], [.62, .06], [.62, .38], [.95, .88], [.88, .99], [.12, .99], [.05, .88], [.38, .38]]); },
  cohete: function (x) { x.moveTo(.5, 0); x.bezierCurveTo(.76, .16, .78, .46, .7, .76); x.lineTo(.3, .76); x.bezierCurveTo(.22, .46, .24, .16, .5, 0); x.closePath(); po(x, [[.3, .48], [.3, .78], [.06, .9], [.1, .64]]); po(x, [[.7, .48], [.7, .78], [.94, .9], [.9, .64]]); po(x, [[.4, .81], [.6, .81], [.5, 1]]); },
  satelite: function (x) { rr(x, .37, .28, .26, .4, .04); re(x, 0, .36, .3, .24); re(x, .7, .36, .3, .24); re(x, .28, .455, .44, .05); re(x, .475, .66, .05, .12); x.moveTo(.3, .78); x.lineTo(.7, .78); x.bezierCurveTo(.66, .98, .34, .98, .3, .78); x.closePath(); },
  barco: function (x) { po(x, [[0, .6], [1, .6], [.84, .94], [.14, .94]]); [.1, .37, .64].forEach(function (a) { re(x, a, .37, .24, .19); }); [.235, .505].forEach(function (a) { re(x, a, .14, .24, .19); }); },
  wifi: function (x) { ci(x, .5, .84, .095); [.24, .46, .68].forEach(function (r) { var a = -P2 * .375, b = -P2 * .125; x.moveTo(.5 + r * Math.cos(b), .84 + r * Math.sin(b)); x.arc(.5, .84, r, b, a, true); x.lineTo(.5 + (r + .12) * Math.cos(a), .84 + (r + .12) * Math.sin(a)); x.arc(.5, .84, r + .12, a, b); x.closePath(); }); },
  ojo: function (x) { x.moveTo(0, .5); x.bezierCurveTo(.26, .08, .74, .08, 1, .5); x.bezierCurveTo(.74, .92, .26, .92, 0, .5); x.closePath(); ch(x, .5, .5, .23); ci(x, .5, .5, .13); },
  dron: function (x) { [[.19, .22], [.81, .22], [.19, .78], [.81, .78]].forEach(function (p) { ci(x, p[0], p[1], .19); ch(x, p[0], p[1], .115); }); li(x, .19, .22, .81, .78, .075); li(x, .81, .22, .19, .78, .075); rr(x, .35, .33, .3, .34, .09); },
  banco: function (x) { po(x, [[.5, .01], [.98, .31], [.02, .31]]); [.1, .33, .56, .79].forEach(function (a) { re(x, a, .39, .11, .4); }); re(x, .03, .86, .94, .13); },
  saco: function (x) { x.moveTo(.34, .02); x.lineTo(.66, .02); x.lineTo(.6, .22); x.lineTo(.4, .22); x.closePath(); rr(x, .34, .24, .32, .06, .03); x.moveTo(.38, .32); x.lineTo(.62, .32); x.bezierCurveTo(.84, .46, .96, .66, .93, .84); x.bezierCurveTo(.91, .95, .84, .99, .74, .99); x.lineTo(.26, .99); x.bezierCurveTo(.16, .99, .09, .95, .07, .84); x.bezierCurveTo(.04, .66, .16, .46, .38, .32); x.closePath(); }
});
/* líneas blancas de detalle, solo cuando el icono es grande */
Object.assign(DE, {
  globo: function (x) { s(x, [.02, .5, .98, .5]); s(x, [.5, .02, .5, .98]); x.moveTo(.73, .5); x.ellipse(.5, .5, .23, .48, 0, 0, P2); x.moveTo(.1, .28); x.quadraticCurveTo(.5, .4, .9, .28); x.moveTo(.1, .72); x.quadraticCurveTo(.5, .6, .9, .72); },
  gota: function (x) { x.moveTo(.28, .64); x.quadraticCurveTo(.3, .82, .48, .85); }, botella: function (x) { s(x, [.28, .52, .72, .52]); s(x, [.28, .78, .72, .78]); },
  maleta: function (x) { s(x, [.27, .27, .27, .94]); s(x, [.73, .27, .73, .94]); }, libro: function (x) { s(x, [.5, .2, .5, .94]); s(x, [.14, .31, .38, .37]); s(x, [.14, .5, .38, .56]); s(x, [.86, .31, .62, .37]); s(x, [.86, .5, .62, .56]); },
  maletin: function (x) { s(x, [.02, .6, .42, .6]); s(x, [.58, .6, .98, .6]); s(x, [.5, .53, .5, .67]); }, caja: function (x) { s(x, [.07, .25, .5, .49, .93, .25]); s(x, [.5, .49, .5, .98]); }, carrito: function (x) { s(x, [.46, .2, .5, .6]); s(x, [.72, .2, .69, .6]); },
  tecla: function (x) { x.moveTo(.27, .16); x.lineTo(.73, .16); x.quadraticCurveTo(.8, .16, .8, .23); x.lineTo(.8, .65); x.quadraticCurveTo(.8, .72, .73, .72); x.lineTo(.27, .72); x.quadraticCurveTo(.2, .72, .2, .65); x.lineTo(.2, .23); x.quadraticCurveTo(.2, .16, .27, .16); },
  disco: function (x) { [.17, .4, .63].forEach(function (y) { x.moveTo(.08, y); x.bezierCurveTo(.1, y + .2, .9, y + .2, .92, y); }); }, matraz: function (x) { s(x, [.24, .66, .76, .66]); }, cohete: function (x) { x.moveTo(.59, .36); x.arc(.5, .36, .09, 0, P2); },
  satelite: function (x) { s(x, [.15, .36, .15, .6]); s(x, [.85, .36, .85, .6]); }, saco: function (x) { x.moveTo(.6, .55); x.bezierCurveTo(.56, .47, .4, .48, .4, .57); x.bezierCurveTo(.4, .68, .61, .63, .61, .75); x.bezierCurveTo(.61, .85, .43, .85, .39, .76); s(x, [.5, .44, .5, .89]); }, nube: null
});
})();

/* indicadores de las 24 megatendencias restantes. Cifras tomadas de los guiones aprobados. t: segundo en que la voz lo dice */
(function () {
var D = MTC_DATO, N = {
 1: { f: 'NASA GISTEMP · Organización Meteorológica Mundial', h: 0, x: [
  { t: 129.6, s: '▲', w: 'Sube', v: '+1,19 °C', ic: 'termometro', n: 0, l: 'más que la media de 1951 a 1980, en 2025' },
  { t: 140.8, s: '%', w: 'Hoy', v: '11 años', ic: 'globo', n: 11, a: 11, l: 'seguidos, de 2015 a 2025, los más cálidos registrados' },
  { t: 149.4, s: '▲', w: 'Se superó', v: '1,5 °C', ic: 'termometro', n: 0, l: 'sobre la era preindustrial en 2024, según varias series' }] },
 3: { f: 'OMS y UNICEF, datos de 2024', h: 0, x: [
  { t: 54.2, s: '%', w: 'Hoy', v: '3 de 4', ic: 'persona', n: 4, a: 3, l: 'personas tienen en casa agua potable segura' },
  { t: 107.4, s: '▲', w: 'Sube', v: '74 %', k: 68, q: 68, ic: 'gota', n: 100, a: 74, l: 'de la población, seis puntos más que en 2015' },
  { t: 117.3, s: '%', w: 'Hoy', v: '2.100', ic: 'persona', n: 0, l: 'millones de personas siguen sin ella' }] },
 4: { f: 'Naciones Unidas, 2024 · FAO, datos de 2025', h: 1, x: [
  { t: 61.4, s: '▲', w: 'Va a subir', v: '10.000', ic: 'espiga', n: 0, l: 'millones de personas por alimentar en las próximas décadas' },
  { t: 97.5, s: '▼', w: 'Baja', v: '7,8 %', ic: 'persona', n: 100, a: 7.8, l: 'de la humanidad pasó hambre: tercer año seguido de baja' },
  { t: 113.4, s: '%', w: 'Hoy', v: '309', ic: 'espiga', n: 0, l: 'millones con hambre en África, más que en Asia (292)' }] },
 5: { f: 'OMM, 2026 · OCDE · NOAA, Mauna Loa', h: 1, x: [
  { t: 36.6, s: '%', w: 'Hoy', v: '53 %', ic: 'nube', n: 0, l: 'más dióxido de carbono en el aire que antes de la industria' },
  { t: 44.1, s: '▲', w: 'Sube', v: '2 → 460', ic: 'botella', n: 0, l: 'millones de toneladas de plástico al año, de 1950 a 2019' },
  { t: 104, s: '▲', w: 'Sube', v: '427', ic: 'nube', n: 0, l: 'partes por millón de CO₂ en 2025, unas 26 más que en 2015' }] },
 7: { f: 'Naciones Unidas · Banco Mundial, datos de 2025', h: 1, x: [
  { t: 33.9, s: '▼', w: 'Baja', v: '2019', ic: 'chupete', n: 0, l: 'desde ese año hay menos niños de menos de 5 que personas de 65 años o más' },
  { t: 80.7, s: '%', w: 'Hoy', v: '1 de 10', ic: 'mayor', n: 10, a: 1, l: 'personas en el mundo tiene 65 años o más' },
  { t: 85.6, s: '▲', w: 'Sube', v: '10,4 %', ic: 'mayor', n: 100, a: 10.4, l: 'de la población mundial tenía 65 años o más en 2025' }] },
 8: { f: 'UIP 2026 · Pew Research 2025 · ILGA World 2026', h: 0, x: [
  { t: 69, s: '▲', w: 'Sube', v: '27,5 %', k: 11.3, q: 11.3, ic: 'mujer', n: 100, a: 27.5, l: 'de los escaños son de mujeres. En 1995, el 11,3 %' },
  { t: 158.8, s: '▲', w: 'Sube', v: '0 → 39', ic: 'aros', n: 0, l: 'jurisdicciones con matrimonio igualitario, de 2000 a 2025' },
  { t: 173.5, s: '%', w: 'Hoy', v: '65', ic: 'aros', n: 0, l: 'Estados de la ONU aún penalizan las relaciones homosexuales' }] },
 10: { f: 'Naciones Unidas · Banco Mundial, datos de 2025', h: 1, x: [
  { t: 76.9, s: '%', w: 'Hoy', v: '81 %', ic: 'persona', n: 100, a: 81, l: 'vive en ciudades o pueblos, con el método común de la ONU' },
  { t: 84.6, s: '▲', w: 'Sube', v: '58 %', ic: 'edificio', n: 100, a: 58, l: 'vive en zonas urbanas, según cada país. En 2015, tres puntos menos' },
  { t: 95.6, s: '▲', w: 'Va a subir', v: '7 países', ic: 'edificio', n: 7, a: 7, l: 'sumarán más de la mitad del aumento urbano hasta 2050' }] },
 11: { f: 'Naciones Unidas 2024 · ACNUR 2026', h: 0, x: [
  { t: 46.4, s: '▲', w: 'Sube', v: '304', ic: 'maleta', n: 0, l: 'millones de personas viven fuera del país donde nacieron' },
  { t: 53, s: '%', w: 'Hoy', v: '3,7 %', ic: 'persona', n: 100, a: 3.7, l: 'de la humanidad vive fuera de su país' },
  { t: 111.9, s: '%', w: 'Hoy', v: '118', ic: 'maleta', n: 0, l: 'millones viven desplazados por guerras, violencia y persecución' }] },
 12: { f: 'UNESCO · Banco Mundial, datos de 2025', h: 2, x: [
  { t: 35.8, s: '▲', w: 'Sube', v: '5 → 8', q: 5, ic: 'libro', n: 8, a: 8, l: 'años de escuela: menos de 5 en 1970, más de 8 en 2015' },
  { t: 49.7, s: '%', w: 'Antes de la pandemia', v: 'Más del 50 %', ic: 'libro', n: 0, l: 'no leía bien a los 10 años en países de ingreso bajo y medio' },
  { t: 88.6, s: '▲', w: 'Sube', v: '44 %', k: 37, q: 37, ic: 'birrete', n: 100, a: 44, l: 'de matrícula en educación superior, siete puntos más en diez años' }] },
 13: { f: 'OCDE, 2020 · OIT, 2025', h: 1, x: [
  { t: 52.1, s: '▼', w: 'Baja', v: 'Medios', ic: 'maletin', n: 0, l: 'los empleos de salario medio pierden peso en economías avanzadas' },
  { t: 92, s: '%', w: 'Hoy', v: '58 %', ic: 'persona', n: 100, a: 58, l: 'de las personas de 15 años o más tiene empleo, casi como en 2015' },
  { t: 121.2, s: '%', w: 'Hoy', v: '1 de 4', ic: 'maletin', n: 4, a: 1, l: 'trabajadores hace tareas expuestas a la IA generativa' }] },
 14: { f: 'Unión Internacional de Telecomunicaciones, 2026', h: 2, x: [
  { t: 42.7, s: '▲', w: 'Sube', v: '6.300', ic: 'telefono', n: 0, l: 'millones de personas en internet. En 2005 eran mil' },
  { t: 72.8, s: '%', w: 'Hoy', v: '32 %', ic: 'persona', n: 100, a: 32, l: 'usa internet en países de ingreso bajo; en los de ingreso alto, el 93 %' },
  { t: 105.5, s: '▲', w: 'Sube', v: '76 %', ic: 'telefono', n: 100, a: 76, l: 'de la población usa internet. En 2016, menos de la mitad' }] },
 15: { f: 'Programa de la ONU para el Medio Ambiente, 2022', h: 0, x: [
  { t: 57, s: '▲', w: 'Sube', v: '9 → 14', q: 9, ic: 'carrito', n: 14, a: 14, l: 'toneladas de materiales por persona al año, desde 2000' },
  { t: 138.7, s: '▲', w: 'Sube', v: '× 3', q: 1, ic: 'caja', n: 3, a: 3, l: 'la extracción mundial de materiales desde 1970' },
  { t: 147, s: '%', w: 'Hoy', v: '23,3', ic: 'caja', n: 0, l: 'toneladas por persona en países de ingreso alto; 3,1 en los de ingreso bajo' }] },
 17: { f: 'Epoch AI', h: 0, x: [
  { t: 57.2, s: '▲', w: 'Sube', v: '× 5', q: 1, ic: 'chip', n: 5, a: 5, l: 'cada año, el cómputo para entrenar los modelos más avanzados' },
  { t: 106, s: '%', w: 'Hoy', v: '500', ic: 'chip', n: 0, l: 'cuatrillones de operaciones para entrenar un modelo de 2025' },
  { t: 146, s: '%', w: 'Hoy', v: '1 tecla', ic: 'tecla', n: 0, l: 'basta para que una máquina escriba, traduzca o programe' }] },
 18: { f: 'Unión Internacional de Telecomunicaciones · AIE, 2025', h: 0, x: [
  { t: 98, s: '▲', w: 'Sube', v: '20', k: 11, q: 11, ic: 'disco', n: 100, a: 20, l: 'suscripciones de banda ancha fija por cada 100 personas. En 2015, 11' },
  { t: 111, s: '%', w: 'Hoy', v: '1,5 %', ic: 'rayo', n: 100, a: 1.5, l: 'de la electricidad mundial la consumen los centros de datos' },
  { t: 119, s: '▲', w: 'Va a subir', v: 'Casi × 2', q: 1, ic: 'rayo', n: 2, a: 2, l: 'el consumo de los centros de datos de aquí a 2030' }] },
 19: { f: 'NHGRI, 2022 · UNESCO y Banco Mundial, 2023', h: 0, x: [
  { t: 53.2, s: '▼', w: 'Baja', v: '525', ic: 'adn', n: 0, l: 'dólares por leer un genoma en 2022. En 2007, 9,4 millones' },
  { t: 108, s: '%', w: 'Hoy', v: '2,6 %', ic: 'matraz', n: 100, a: 2.6, l: 'del PIB mundial va a investigación y desarrollo' },
  { t: 117.2, s: '▲', w: 'Avanza', v: '1.ª', ic: 'adn', n: 0, l: 'terapia CRISPR aprobada' }] },
 20: { f: 'ONU y Our World in Data · Asociación de la Industria de Satélites', h: 0, x: [
  { t: 56.2, s: '▲', w: 'Sube', v: '4.510', ic: 'cohete', n: 0, l: 'objetos lanzados al espacio en 2025. En 2001 fueron 86' },
  { t: 106.2, s: '%', w: 'Antes', v: '2.903', ic: 'cohete', n: 0, l: 'era el máximo anterior, en 2023' },
  { t: 118.5, s: '▲', w: 'Sube', v: '14.266', ic: 'satelite', n: 0, l: 'satélites activos. A finales de 2015 eran 1.381' }] },
 21: { f: 'Fondo Monetario Internacional, octubre de 2026', h: 1, x: [
  { t: 64.9, s: '▲', w: 'Cambia', v: '1 → varios', ic: 'globo', n: 0, l: 'centros económicos que compiten y se necesitan' },
  { t: 109, s: '▲', w: 'Sube', v: '46 %', k: 41, q: 41, ic: 'moneda', n: 100, a: 46, l: 'del PIB mundial (PPA), de Asia y el Pacífico: cinco puntos más en diez años' },
  { t: 125, s: '%', w: 'Hoy', v: '2 países', ic: 'globo', n: 2, a: 2, l: 'China e India explican la mayor parte' }] },
 22: { f: 'Fondo Monetario Internacional, 2024 · UNCTAD, 2023', h: 1, x: [
  { t: 105.9, s: '%', w: 'Hoy', v: '235 %', k: 258, ic: 'moneda', n: 0, l: 'del PIB mundial: deuda de gobiernos, hogares y empresas no financieras. En 2020, el 258 %' },
  { t: 114, s: '▲', w: 'Sube', v: '93 %', ic: 'banco', n: 100, a: 93, l: 'del PIB mundial es deuda pública, otra vez al alza' },
  { t: 129, s: '%', w: 'Hoy', v: '3.700', ic: 'moneda', n: 0, l: 'millones, en países que gastan más en intereses que en salud o educación' }] },
 23: { f: 'World Inequality Lab, informe de 2026', h: 0, x: [
  { t: 108, s: '%', w: 'Hoy', v: '75 %', ic: 'saco', n: 100, a: 75, l: 'de la riqueza es del 10 % con mayor patrimonio' },
  { t: 114.5, s: '%', w: 'Hoy', v: '2 %', ic: 'saco', n: 100, a: 2, l: 'de la riqueza es de la mitad con menor patrimonio' },
  { t: 120.5, s: '%', w: 'Hoy', v: '53 %', ic: 'persona', n: 100, a: 53, l: 'del ingreso lo recibe el 10 % con mayores ingresos' }] },
 25: { f: 'Banco Mundial, datos de 2024', h: 2, x: [
  { t: 37.4, s: '▲', w: 'Subía', v: '1960–2007', ic: 'barco', n: 0, l: 'el comercio creció más rápido que la economía' },
  { t: 52.8, s: '▼', w: 'Se frena', v: '2008', ic: 'caja', n: 0, l: 'desde la crisis, el comercio perdió impulso' },
  { t: 88.8, s: '▼', w: 'Baja', v: '57 %', k: 58, q: 58, ic: 'barco', n: 100, a: 57, l: 'es el comercio, como parte del PIB mundial. En 2014, el 58 %' }] },
 27: { f: 'OCDE, datos finales de 2025', h: 2, x: [
  { t: 53, s: '▼', w: 'Va a bajar', v: '2026', ic: 'globo', n: 0, l: 'la OCDE prevé otra caída de la ayuda neta' },
  { t: 74.4, s: '%', w: 'La meta', v: '0,7 %', ic: 'globo', n: 0, l: 'del ingreso nacional para ayuda al desarrollo' },
  { t: 98.5, s: '▼', w: 'Baja', v: '−20,5 %', q: 100, ic: 'moneda', n: 100, a: 79.5, l: 'ayuda de los donantes del CAD en 2025' }] },
 28: { f: 'Access Now, datos de 2025 · V-Dem', h: 1, x: [
  { t: 47.8, s: '▼', w: 'Baja', v: 'La libre expresión', ic: 'ojo', n: 0, l: 'es lo que más retrocede dentro de la democracia' },
  { t: 95, s: '▲', w: 'Sube', v: '313', ic: 'wifi', n: 0, l: 'cortes de internet en 2025, el máximo desde que hay registro' },
  { t: 111.3, s: '%', w: 'Hoy', v: '40 %', ic: 'wifi', n: 100, a: 40, l: 'de los cortes tuvo como primer motivo el conflicto' }] },
 29: { f: 'Programa de Datos de Conflictos de Uppsala, 2025', h: 0, x: [
  { t: 53.8, s: '▲', w: 'Sube', v: '65', ic: 'dron', n: 65, a: 65, l: 'conflictos con algún Estado en 2025, el máximo desde 1946' },
  { t: 65, s: '▲', w: 'Sube', v: '2 → 8', q: 2, ic: 'dron', n: 8, a: 8, l: 'conflictos entre Estados, de 2023 a 2025' },
  { t: 105, s: '%', w: 'Hoy', v: '153.600', ic: 'persona', n: 0, l: 'muertes en combate en 2025, cerca del 62 % en la guerra de Ucrania' }] },
 30: { f: 'OCDE, encuesta de confianza de 2025', h: 1, x: [
  { t: 66.6, s: '%', w: 'Hoy', v: '39 %', ic: 'banco', n: 100, a: 39, l: 'cree que participar en una consulta pública influye' },
  { t: 116.5, s: '%', w: 'Hoy', v: '40 %', ic: 'persona', n: 100, a: 40, l: 'confía mucho o bastante en su gobierno, en la OCDE' },
  { t: 124.7, s: '%', w: 'Hoy', v: '43 %', ic: 'persona', n: 100, a: 43, l: 'confía poco o nada en su gobierno' }] }
};
/* la pregunta y los textos los pone mp-10-idioma.js; los segundos, MTC.anclas() */
Object.keys(N).forEach(function (k) { var m = N[k], n = +k, q = MTC_DATOS.x[n].q;
  m.n = MTC_DATOS.es[n - 1]; m.c = MTC.clDe(n); m.z = ''; m.q = q; m.x.forEach(function (d) { d.v = d.v.replace(/ (%|°C)/g, '\u00a0$1'); d.l = d.l.replace(/(\d) %/g, '$1\u00a0%'); }); D.MT[n] = m; D.TI[n] = { x: m.x.map(function (d) { return d.t; }), q: 0 }; });
})();

/* fondo de la pantalla 3 (Texto) */
(function () {
var T = { /* arriba, medio, abajo, dos luces y el bloque de la palabra */
  C01: ['#00663C', '#04402B', '#03160F', '#5E8F00', '#007C78', '#00C46A', '#0A0A0A'],
  C02: ['#8F0F52', '#570A3C', '#1C0415', '#B01A2E', '#5A1C8C', '#FF1F8E', '#0A0A0A'],
  C03: ['#8A5600', '#573000', '#1C0F02', '#A33A00', '#6B6200', '#FFB800', '#0A0A0A'],
  C04: ['#1743A8', '#0E2768', '#050C22', '#0A6EA0', '#4A2AA8', '#1F6BFF', '#FFFFFF'],
  C05: ['#00687C', '#04404F', '#02161C', '#0A7A55', '#1D4BA0', '#00B8D4', '#0A0A0A'],
  C06: ['#983200', '#5C1B06', '#1E0903', '#A81434', '#8A5A00', '#FF5A00', '#0A0A0A'] };
function de(n) { return T[MTC.clDe(n)]; }
window.MTC_LUZ = function (n) { var q = de(n); return { vivo: q[5], on: q[6] }; };
/* un solo color por clúster, plano: sin degradado ni luces (David, 30-12 10:56) */
var P = { C01: '#004B33', C02: '#6B0A41', C03: '#633D00', C04: '#12337C', C05: '#004C5B', C06: '#762803' };
MTC_LUZ.plano = function (n) { return P[MTC.clDe(n)]; };
MTC_LUZ.pinta = function (c, w, h, t, n) { c.fillStyle = MTC_LUZ.plano(n); c.fillRect(0, 0, w, h); };
})();

/* MTC Player · idioma de la página: los datos de cada idioma vienen en su propio archivo (mp-es.js, mp-en.js) */
(function () {
  var M = MTC, D = M.D, N = MTC_DATO, E = D.ui ? D : null, PA = E ? E.pat.map(function (x) { return [new RegExp(x[0]), x[1]]; }) : [];
  M.len = D.len;
  window.MP_T = function (s) {
    if (!E || typeof s !== 'string') return s; var t = s.trim(); if (!t) return s; if (E.ui[t] != null) return s.replace(t, E.ui[t]);
    for (var i = 0; i < PA.length; i++) if (PA[i][0].test(t)) return t.replace(PA[i][0], function () { var g = arguments; return PA[i][1].replace(/\$(\d)/g, function (_, k) { return g[k] == null ? '' : MP_T(g[k]); }).replace(/^h /, '').replace(/^(\d+)h/, '$1 h'); }); return s;
  };
  for (var n = 1; n <= 30; n++) { var a = N.MT[n], b = D.x[n]; a.n = b.n; a.f = b.f; a.z = b.z; a.q = b.q; a.x.forEach(function (d, i) { Object.assign(d, b.x[i]); }); }
  /* el segundo de cada dato sale de la palabra en que la voz lo dice */
  M.anclas = function () { for (var n = 1; n <= 30; n++) { var t = D.tt[n], ps = D.guion[n], u = ps.length - 3, w = 0; for (var i = 0; i < u; i++) w += ps[i].split(' ').length; w += ps[u].split(/([.»]) /).slice(0, 2).join('').split(' ').length; var x = D.x[n].a.map(function (k) { return t[k]; }); N.TI[n].x.splice(0, 3, x[0], x[1], x[2]); N.TI[n].q = t[w]; } };
  if (E) {
    var DI = E.dic.split('|').map(function (s) { var x = s.match(/^([^\u2000-\u{1FFFF}*#]+)(\*?)(.+?)(#?)$/u); return x[4] ? null : [x[1], x[2] === '*', x[3]]; }).filter(Boolean);
    M.emojiEn = function (w) { var x = w.toLowerCase().replace(/’/g, "'").replace(/[^a-z'-]/g, ''); for (var i = 0; i < DI.length; i++) if (DI[i][1] ? x === DI[i][0] : x.indexOf(DI[i][0]) === 0) return DI[i][2]; return ''; };
    M.claveEn = function (w) { var x = w.toLowerCase().replace(/’/g, "'").replace(/[^a-z0-9%$'.-]/g, '').replace(/[.]$/, ''); return x.length > 3 && E.vac.indexOf(' ' + x + ' ') < 0; };
  }
  M.anclas();
})();

MTC.opcionB = (function () {
class Component extends MPR.C {
  constructor(p) {
    super(p); const q = this.props;
    this.r = new MTC.Repro(this, { pan: q.pantalla ?? 'menu', modo: q.modo ?? 'texto', suena: q.suena ?? false, azar: q.azar ?? false, mt: Number(q.mt ?? 6) });
    Object.assign(this.state, { min: q.grande ?? false, comp: q.compartir ?? false, parte: false, aviso: '', aviso2: false, busca: false, rej: false, h: 0.12, hp: false });
    this.r.activo = this.state.suena; this.toque = Date.now(); this.alt = 1;
    this.rIndice = (el) => { if (el && el !== this.li) { const x = el.querySelector('[data-es="si"]'); if (x) { const y = x.offsetTop - el.clientHeight * .5; el.scrollTop = this.mias.length || y < 70 ? 0 : y; } } this.li = el; };
    this.mias = []; try { const g = JSON.parse(localStorage.getItem('mtc-mias')); if (Array.isArray(g)) this.mias = g; } catch (e) { }
    const V0 = this.r.vecino; this.r.vecino = function (d) { const c = this.comp, m = c.mias, i = m.indexOf(c.state.mt); return c.state.soloM && i >= 0 && m.length > 1 ? m[(i + d + m.length) % m.length] : V0.call(this, d); };
    this.dice = (t, ver) => { clearTimeout(this.td); this.setState({ avT: t, avV: !!ver, avN: Date.now() }); this.td = setTimeout(() => this.setState({ avT: '' }), 3600); };
    this.oi = {}; try { const g = JSON.parse(localStorage.getItem('mtc-oido')); if (g && typeof g === 'object') for (let n = 1; n <= 30; n++) if (g[n] > 0) this.oi[n] = Math.min(1, +g[n]); } catch (e) { } /* lo oído, por dispositivo */
    this.guardaOi = (ya) => { const n = Date.now(); if (!ya && n - (this.gOi || 0) < 4000) return; this.gOi = n; try { localStorage.setItem('mtc-oido', JSON.stringify(this.oi)); } catch (e) { } };
    this.apunta = () => { const s = this.state, x = s.t / MTC.D.dur[s.mt - 1]; if (s.suena) { if (this.cu !== s.mt) { this.cu = s.mt; this.cm2 = 0; if (x < .5) MTC.cuenta('inicio', s.mt); } if (!this.cm2 && x >= .5) { this.cm2 = 1; MTC.cuenta('mitad', s.mt); } } if (this.oi[s.mt] !== 1 && s.t > 2) { const q = x > .95 ? 1 : +x.toFixed(3), v = this.oi[s.mt]; if (q !== v) { this.oi[s.mt] = q; if (q === 1) MTC.cuenta('final', s.mt); this.guardaOi(q === 1); } } };
    /* el audio tarda: la luz corre por la línea y por el aviso (mtc-iconos, 1-1-2027); el texto de siempre queda debajo, invisible, para lectores de pantalla */
    this.rLinea = (el) => { if (!el) return; const l = document.createElement('div'); l.className = 'mc-linea'; el.append(l); };
    this.rAviso = (el) => { if (this.pzA) { this.pzA(); this.pzA = null; } if (el) this.pzA = MTC.aviso(el); };
    this.rTexto = (el) => { if (el !== this.caja) this.ult = null; this.caja = el; };
    this.dedoA = (e) => { this.r.toca(); this.toque = Date.now(); this.d0 = e.target.tagName === 'INPUT' ? null : [e.clientX, e.clientY]; };
    this.dedoB = (e) => { const d = this.d0; this.d0 = null; if (!d) return; const x = e.clientX - d[0], y = e.clientY - d[1]; if (Math.abs(x) < 56 || Math.abs(x) < 2 * Math.abs(y)) return; const L = ['portada', 'color', 'texto', 'palabras'], i = L.indexOf(this.state.modo) + (x < 0 ? 1 : -1); if (L[i]) { this.desliza = Date.now(); this.modo(L[i]); } };
    this.rA = this.r.avanza; this.r.avanza = (d, solo) => { const s = this.state, r = this.r; r.toca(); if (s.paso) { this.pasaYa(); return; } if (d < 0 && s.t > 4) { r.busca(0); return; }
      const n = r.vecino(d), va = s.suena || !!solo; if (r.audio) r.audio.pause(); clearTimeout(this.tp);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden || !MTC.abierto || (!MTC.esc && s.pan !== 'player')) { r.pon(n, { suena: va, carga: 0 }); return; }
      this.pt0 = performance.now(); this.pd = solo ? 3200 : 1500; this.setState({ paso: d, pasoN: n, pasoS: va, comp: false, limpia: false, carga: 0 }); this.tp = setTimeout(() => this.pasaYa(), this.pd); };
    this.pasaYa = (va) => { clearTimeout(this.tp); const s = this.state; if (!s.paso) return; this.r.pon(s.pasoN, { suena: va == null ? s.pasoS : va }); };
    document.addEventListener('visibilitychange', () => { if (document.hidden) { this.pasaYa(); this.guardaOi(true); } });
    this.reintenta = () => { this.toco(); if (this.r.audio) this.r.audio.__f = ''; this.setState({ carga: 1, suena: true }, () => this.r.suenaReal(true)); };
    const L0 = this.r.late; this.r.late = function () { const s = this.comp.state; if (s.carga === 2 || s.paso) { this.ult = Date.now(); return; } L0.call(this); };
    this.sistema = () => { this.toco(); const a = this.r.audio; try { if (a && a.webkitShowPlaybackTargetPicker) { a.webkitShowPlaybackTargetPicker(); return; } if (a && a.remote && a.remote.prompt) { a.remote.prompt().catch(() => { this.setState({ alt: false }); this.dice('No hay altavoces ni televisores cerca'); }); return; } } catch (e) { } this.setState({ alt: false }); this.dice('No hay altavoces ni televisores cerca'); };
    this.oyeAlt = () => { const a = this.r.audio; if (!a || a.__alt) return; a.__alt = 1; const f = () => this.setState({ inal: !!a.webkitCurrentPlaybackTargetIsWireless || !!(a.remote && a.remote.state === 'connected') }); a.addEventListener('webkitcurrentplaybacktargetiswirelesschanged', f); if (a.remote && a.remote.addEventListener) { a.remote.addEventListener('connect', f); a.remote.addEventListener('disconnect', f); } };
    this.toco = () => { this.r.toca(); this.toque = Date.now(); };
  }
  componentDidMount() {
    this.r.monta(); this.sigueTexto(); MTC.malla && MTC.malla.pon();
    this.reloj = setInterval(() => {
      const s = this.state; if (!this.r.despierto) return;
      if (s.pan === 'ficha' && !s.hp) this.setState({ h: (s.h + .25 / 6) % 5 });
      if (s.pan === 'player' && s.suena && !s.min && !s.comp && false && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.setState({ min: true });
    }, 250);
  }
  componentWillUnmount() { this.r.desmonta(); clearInterval(this.reloj); clearTimeout(this.tf); clearTimeout(this.ta); }
  componentDidUpdate() { this.oyeAlt && this.oyeAlt(); this.apunta && this.apunta(); this.bajaDatos(); this.sigueTexto(); MTC.malla && MTC.malla.pon(); }
  sigueTexto() {
    const el = this.caja; if (!el) { this.ult = null; return; }
    const g = MTC.guion(this.state.mt); let i = 0; while (i < g.t.length - 1 && g.t[i + 1] <= this.state.t) i++;
    const p = g.pal[i][1], T = this.state.t, ult = g.ps.length - 1, enJ = g.jin && T >= g.jin[0] && p === 0, enC = g.cie && T >= g.cie[0] && p === ult - 1, hijo = el.children[enJ ? 2 : enC ? ult + 2 : p + 1 + (p > 0 ? 1 : 0) + (p === ult ? 1 : 0)]; if (!hijo) return;
    let a = i, b = i; while (a > 0 && g.pal[a - 1][1] === p) a--; while (b < g.pal.length - 1 && g.pal[b + 1][1] === p) b++;
    const y = Math.round((hijo.offsetTop + hijo.offsetHeight * (enJ || enC ? .3 : (i - a) / (b - a + 1)) - el.clientHeight * .42) / 37) * 37;
    if (this.ult !== y) { const salto = this.ult == null; this.ult = y; el.scrollTo({ top: Math.max(0, y), behavior: salto || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  }
  acumula(F, g) {
    const s = this.state, G = MTC.guion(s.mt), tope = g ? 7 : 6, out = F.claves.slice(0, tope).map((x, i) => Object.assign({ k: F.n * 5 + i }, x));
    for (let n = F.n - 1; n >= 0 && out.length < tope; n--) { const q = MTC.r3.frase(s.mt, G.t[G.fr[n][1]] + .001); q.claves.slice().reverse().forEach((x, i) => { if (out.length < tope) out.unshift(Object.assign({ k: n * 5 + q.claves.length - 1 - i, v: 1 }, x, { dicho: true, ahora: false })); }); }
    return out;
  }
  /* Al terminar el jingle, la portada baja sola a los datos; cada episodio vuelve a abrir con su portada (31-12-2026).
     Quien elige una pantalla manda: si vuelve a la portada, no se le baja otra vez; si está en texto, palabras o datos, no se toca. */
  bajaDatos() {
    const s = this.state; if (!MTC.abierto || MTC.esc || s.pan !== 'player' || s.paso || s.ent) return;
    const g = MTC.guion(s.mt); if (!g.jin || !MTC_DATO.hay(s.mt)) return;
    if (this.bMt !== s.mt) { this.bMt = s.mt; this.bYa = false; }
    if (this.bSola && s.modo === 'color' && s.t < g.jin[1] - .5) { this.bSola = false; this.bYa = false; this.setState({ modo: 'portada' }); return; }
    if (s.modo !== 'portada' || this.bYa || !s.suena || s.t < g.jin[1] || Date.now() - (this.bAbre || 0) < 1600) return;
    this.bYa = true; this.bSola = true;
    this.setState({ modo: 'color' }, () => { const c = document.querySelector('#mp-marco canvas.lz'); if (c && c.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) c.animate([{ transform: 'translateY(72px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.2,.7,.2,1)' }); });
  }
  modo(m) { this.bSola = false; if (m === 'portada' && this.state.t >= (MTC.guion(this.state.mt).jin || [0, 0])[1]) this.bYa = true; this.toco(); this.setState({ modo: m, rAb: false }); }
  avisa(x) { this.toco(); clearTimeout(this.ta); this.setState({ aviso: x }); this.ta = setTimeout(() => this.setState({ aviso: '' }), 3500); }
  renderVals() {
    const M = MTC, Q = M.r2, W = M.r3, v = this.r.vals(), toca0 = v.play, s = this.state, me = this, nP = s.paso ? s.pasoN : s.mt, pasa = !!s.paso && !M.esc, act = !!this.r.activo, st = () => me.state, alt = this.alt, g = true, m = pasa ? 'portada' : M.esc && s.modo === 'portada' ? 'color' : s.modo;
    const L = (k, f) => M.lienzo(this, k, f), vz = () => (me.vz = (me.vz || 0) + (me.r.voz() - (me.vz || 0)) * .15), pct = () => me.state.t / me.r.dur();
    const X = (M.ancho || 390) - 390, cl = M.CL[M.clDe(s.mt)], F = W.frase(s.mt, M.esc ? Math.min(s.t, M.guion(s.mt).col - .1) : s.t), par = F.n % 2 ? 'b' : 'a';
    if (this.pa && this.pa !== s.pan && s.pan === 'player' && this.pa !== 'lista') { this.fondoDe = this.pa; this.toque = Date.now(); clearTimeout(this.tf); this.tf = setTimeout(() => { this.fondoDe = null; this.forceUpdate(); }, 620); }
    this.pa = s.pan;
    if (this.eA !== F.emoji) { this.eA = F.emoji; this.eN = (this.eN || 0) + 1; }
    const osc = [cl.c, cl.p[1], cl.p[7]][F.n % 3], palFondo = alt === 1 ? '#F2F2F2' : alt === 2 ? osc : '#0A0A0A';
    const fondo = m === 'texto' ? cl.c : m === 'portada' ? '#FFFFFF' : m === 'color' ? '#FFFFFF' : palFondo;
    const tinta = m === 'texto' ? '#FFFFFF' : W.sobre(fondo), bl = tinta === '#FFFFFF', viva = m === 'palabras' && alt === 2;
    const e = m === 'portada' ? (() => { const b = g ? W.encuadre(s.mt, 372 + X, 560, 195 + X / 2, 352) : W.encuadre(s.mt, 296 + X, 322, 166 + X / 2, 224); return b; })() : null;
    if (e && s.mt === 6) { e.y = g ? 0 : 56; if (!g) e.s = 352, e.x = -8 + X / 2; }
    const fsP = (w) => Math.min(29, 232 / (w.length * .54)), txt = MTC.D.texto['MT' + v.num], hi = Math.floor(s.h), hs = s.mt === 6 ? [2, 4, 5, 7, 11] : [1, 0, 2, 1, 0];
    const cpal = F.ultima.charAt(0).toUpperCase() + F.ultima.slice(1), conE = []; for (let t = 1; t < 26 && conE.length < 2; t += 3) { const x = W.frase(s.mt, t).todas.find((q) => q.e && q.clave && q.w.length < 11 && !conE.some((z) => z.e === q.e)); if (x) conE.push(x); }
    const abre = () => { me.r.activo = true; me.toco(); me.setState({ pan: 'player', modo: act ? m : 'portada', suena: true, min: false, comp: false, limpia: false, desde: s.pan }, () => me.r.pausaReal()); };
    const entra = () => { if (s.suena) { me.r.alterna(); return; } me.r.activo = true; me.toco(); me.tocoV = false; me.setState({ pan: 'player', modo: 'portada', suena: true, comp: false, limpia: false, ent: true, sinA: true, desde: 'ficha' }, () => { me.r.pausaReal(); requestAnimationFrame(() => requestAnimationFrame(() => me.setState({ ent: false }))); setTimeout(() => me.setState({ sinA: false }), 60); }); };
    const hayD = MTC_DATO.hay(s.mt), GU = Object.assign({ finQ: (q) => { const g = M.guion(s.mt), f = g.fr.findIndex((z) => g.t[z[0]] >= q - .5); return g.fr[f + 1] ? g.t[g.fr[f + 1][0]] : q + 4; } }, M.guion(s.mt)), sel = GU.jin && s.t >= GU.jin[0] && s.t < GU.jin[1] ? 1 : GU.cie && s.t >= GU.cie[0] && s.t < GU.cie[1] ? 2 : 0; if (sel) me.selA = true;
    const pf = (() => { const b = s.t >= GU.col ? W.encuadre(s.mt, 300 + X, 350, 195 + X / 2, 250) : W.encuadre(s.mt, 326 + X, 456, 195 + X / 2, 300); if (!s.ent && s.mt === 23) { const k = (390 + X) / b.s, cy = s.t >= GU.col ? 250 : 300; b.y = Math.round(cy - (cy - b.y) * k); b.s = 390 + X; b.x = 0; }; if (s.ent) return { s: 370, x: (X + 20) / 2, y: -12 };  return b; })();
    const rail = {}; ['texto', 'portada', 'color', 'palabras'].forEach((k) => { const on = (pasa ? s.modo : m) === k; rail['m_' + k] = on; rail['v_' + k] = () => me.modo(k); rail['rb_' + k] = on ? tinta : 'transparent'; rail['rc_' + k] = on ? (bl ? '#0A0A0A' : '#FFFFFF') : tinta; rail['ro_' + k] = on ? 1 : .72; rail['rs_' + k] = on ? 1 : (bl ? .6 : .44); rail['rs2_' + k] = on ? 1 : .6; rail['rh_' + k] = on ? '44px' : innerWidth < 600 || innerHeight < 480 ? '32px' : Math.max(32, Math.ceil(44 / (M.eM || 1))) + 'px'; rail['rd_' + k] = on ? '20px' : '5px'; rail['rl_' + k] = on ? tinta : 'transparent'; rail['rr_' + k] = on ? '0 0 0 2px ' + fondo + ', 0 0 0 4px ' + tinta : '0 0 0 1px ' + (bl ? 'rgba(255,255,255,.35)' : 'rgba(10,10,10,.14)'); });
    if (m === 'texto') { rail.rr_texto = '0 0 0 2px rgba(0,0,0,.5), 0 0 0 4px #FFFFFF'; }
    const link = M.enlace(s.mt).replace(/^https:\/\//, '').replace(/\/$/, ''), desde = s.parte ? ' · desde ' + v.ya : '';
    return Object.assign(v, rail, {
      imP: 'translate(' + pf.x + 'px,' + pf.y + 'px) scale(' + (pf.s / 640).toFixed(4) + ')', clsP: s.desde === 'ficha' ? '' : 'amplia', gSi: me.mias.includes(s.mt), gFill: me.mias.includes(s.mt) ? 'currentColor' : 'none', gKey: s.mt + '-' + me.mias.includes(s.mt), gAria: me.mias.includes(s.mt) ? 'Quitar de tus megatendencias' : 'Añadir a tus megatendencias',
      gCambia: () => { me.toco(); const ya = me.mias.includes(s.mt); me.mias = ya ? me.mias.filter((n) => n !== s.mt) : me.mias.concat(s.mt).sort((a, b) => a - b); try { localStorage.setItem('mtc-mias', JSON.stringify(me.mias)); } catch (e) { } me.dice(ya ? v.nombre + ' ya no está en tus megatendencias' : v.nombre + ' está en tus megatendencias', !ya); },
      alt2: !!s.alt, noAlt: () => { me.toco(); me.setState({ alt: false }); }, inal: !!s.inal, noInal: !s.inal, altE: M.esc && !M.P.ac ? M.ipad ? 'Este iPad' : 'Este computador' : 'Este teléfono', altS: s.inal ? 'Suena en otro dispositivo' : M.esc && !M.P.ac ? M.ipad ? 'Suena en este iPad' : 'Suena en este computador' : 'Suena en este teléfono', al1: s.inal ? '#F2F2F2' : '#0A0A0A', al1c: s.inal ? '#0A0A0A' : '#FFFFFF', al2: s.inal ? '#0A0A0A' : '#F2F2F2', al2c: s.inal ? '#FFFFFF' : '#0A0A0A', altT2: s.inal ? 'Altavoz o televisor' : 'Otro altavoz o televisor', altU2: s.inal ? 'Conectado. Toca para cambiar' : 'Bluetooth, AirPlay o TV',
      aqui: () => { if (s.inal) me.sistema(); else { me.toco(); me.setState({ alt: false }); } }, sistema: () => me.sistema(), altavoz: () => { me.toco(); me.setState({ alt: true, comp: false }); }, altavoz0: () => { me.toco(); const a = me.r.audio; try { if (a && a.webkitShowPlaybackTargetPicker) { a.webkitShowPlaybackTargetPicker(); return; } if (a && a.remote && a.remote.prompt) { a.remote.prompt().catch(() => me.dice('No hay altavoces ni televisores cerca')); return; } } catch (e) { } },
      avS: !!s.avT, avT: s.avT, avV: !!s.avV, avK: s.avN, avB: bl ? '#FFFFFF' : '#0A0A0A', avC: bl ? '#0A0A0A' : '#FFFFFF', avVer: () => { me.toco(); me.setState({ avT: '', pan: 'lista', comp: false }); }, dedoA: this.dedoA, dedoB: this.dedoB,
      vO: s.limpia || s.ent ? 0 : 1, vT: me.tocoV ? 'opacity .45s ease' : 'opacity 1.4s ease .9s', cO: s.ent ? 0 : 1, cP: s.ent ? 'none' : 'auto', limpia: () => { if (Date.now() - (me.desliza || 0) < 400) return; me.tocoV = true; me.setState({ limpia: !s.limpia }); }, limAria: s.limpia ? 'Volver a mostrar el texto' : 'Ver la foto sin texto',
      pista2: bl ? 'rgba(255,255,255,.24)' : 'rgba(10,10,10,.13)', pilB: bl ? 'rgba(255,255,255,.18)' : 'rgba(231,231,231,.82)', rCer: !s.rAb, rAb: !!s.rAb, rAbre: () => { me.toco(); me.setState({ rAb: true }); }, rB: bl ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.82)',
      escucha: () => { me.setState({ fu: false }); entra(); }, conM: true, sinM: false, nMt: s.mt, esPaso: pasa, nPaso: s.pasoN, pasoN: M.D.es[nP - 1], pasoNum: ('0' + nP).slice(-2), clVa: s.paso < 0 ? 'vaD' : 'vaI', clVi: s.paso < 0 ? 'viI' : 'viD', pasaYa: () => { if (Date.now() - (me.desliza || 0) < 400) return; me.toco(); me.pasaYa(); },
      pasoT: 'Sigue' + (s.soloM && me.mias.includes(s.mt) && me.mias.length > 1 ? ', de las tuyas' : s.azar ? ', al azar' : ', en orden'), pasoP: (() => { if (!pasa) return 'none'; const b = W.encuadre(s.pasoN, 326 + X, 456, 195 + X / 2, 300); if (s.pasoN === 23) { const k = (390 + X) / b.s; b.y = Math.round(300 - (300 - b.y) * k); b.s = 390 + X; b.x = 0; } return 'translate(' + b.x + 'px,' + b.y + 'px) scale(' + (b.s / 640).toFixed(4) + ')'; })(),
      carg: s.carga === 1, fallo: s.carga === 2, falloP: s.carga === 2 && !M.esc, sinCarga: !s.carga, bNom: M.D.es[nP - 1], cgC: bl ? 'claro' : '', bTo: s.carga === 1 && window.MTCCarga ? 0 : .8, bT: s.carga === 1 ? 'Cargando el audio' : s.carga === 2 ? 'Sin audio' : s.paso ? '0:00 / ' + M.mmss(M.D.dur[nP - 1]) : v.ya + ' / ' + v.total, bAria: s.carga === 2 ? 'Reintentar' : s.carga === 1 ? 'Cargando el audio' : v.iconoTxt,
      icoS: s.carga !== 2 && (s.paso ? !!s.pasoS : v.suena), icoP: s.carga !== 2 && !(s.paso ? !!s.pasoS : v.suena), reintenta: this.reintenta, play: () => { me.toco(); if (s.carga === 2) { me.reintenta(); return; } if (s.paso) { if (s.pasoS) me.pasaYa(false); else me.pasaYa(true); return; } toca0(); },
      enS: sel > 0 && !M.esc, enF: s.t >= GU.col && !M.esc, noF: s.t < GU.col || !!M.esc, momA: sel > 0 || s.t >= GU.col, coO: sel > 0 || s.t >= GU.col ? .1 : 1, mom: Object.assign({}, v.pars[v.pars.length - 1], { jo: 1, rot: sel === 1 ? 'JINGLE' : 'CIERRE', simb: sel ? ['.', '=', '%', '▲', '▼', '?', '×'][Math.floor(Date.now() / 220) % 7] : '▲' }),
      ...(() => {
        const V = 'C', on = m === 'texto', fo = m === 'portada', k = GU.t.reduce((a, x, n) => x <= (M.esc ? Math.min(s.t, GU.col - .1) : s.t) + .04 ? n : a, -1), f = Math.max(0, GU.fr.findIndex((z, n) => k <= z[1] || n === GU.fr.length - 1)), z = GU.fr[f], q = fo ? { vivo: '#0A0A0A', on: '#FFFFFF' } : MTC_LUZ(s.mt), ya = fo ? '#0A0A0A' : '#FFFFFF', aun = fo ? 'rgba(10,10,10,.5)' : 'rgba(255,255,255,.46)', voy = (n) => n === k ? { wr: 'nowrap', c: q.on, b: q.vivo, s: '-4px 0 0 ' + q.vivo + ', 4px 0 0 ' + q.vivo } : { wr: 'nowrap', c: n < k ? ya : aun, b: 'transparent', s: 'none' }, pal = (a, b) => { const o = []; for (let n = a; n <= b; n++) o.push(Object.assign({ w: GU.pal[n][0] }, voy(n))); return o; };
        me.xpal = fo ? pal : null; me.xya = ya; me.xaun = aun;
        return { xA: on && V === 'A', xB: on && V === 'B', xC: on && V === 'C', xK: s.mt + '-' + f, fJin: fo && sel > 0 && s.t < GU.col, xFr: M.esc ? !s.paso : (!pasa && !(fo && s.carga === 2) && !sel && s.t < GU.col), xW: (on || fo) && V !== 'B' && z ? pal(z[0], z[1]) : [], xM: on && !M.esc && V !== 'B' && (sel > 0 || s.t >= GU.col) };
      })(),
      cvTxt: L('txt', (c, w, hh, t) => { MTC_LUZ.pinta(c, w, hh, t, st().mt, 'C', matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : vz()); }),
      flujo: (() => { const z = Math.floor(Date.now() / 220) % 7, sy = ['.', '=', '%', '▲', '▼', '?', '×'], u = v.pars.length - 1, o = [], jj = (q, k, rot) => ({ esJ: true, rot, jo: sel === k ? 1 : 0, simb: sel === k ? sy[z] : '▲' }); v.pars.forEach((p, i) => { if (i === u) o.push(jj(GU.cie, 2, 'CIERRE')); if (me.xpal && i !== u) { let a = 0; for (let n = 0; n < i; n++) a += GU.ps[n].split(' ').length; const b = a + GU.ps[i].split(' ').length - 1, kk = GU.t.reduce((q, x, n) => x <= s.t + .04 ? n : q, -1); p = Object.assign({ ws: kk >= a && kk <= b ? me.xpal(a, b) : [{ w: GU.ps[i], c: kk > b ? me.xya : me.xaun, b: 'transparent', s: 'none', wr: 'normal' }] }, p); } o.push(Object.assign({}, p, i === u ? { esC: true } : { esT: true })); if (i === 0) o.push(jj(GU.jin, 1, 'JINGLE')); }); return o; })(), selloC: bl ? 'rgba(255,255,255,.62)' : 'rgba(10,10,10,.6)', selloB: m === 'portada' ? 'radial-gradient(closest-side, rgba(255,255,255,.92) 40%, rgba(255,255,255,0) 100%)' : 'none', simb: ['.', '=', '%', '▲', '▼', '?', '×'][Math.floor(Date.now() / 220) % 7],
      tO: s.limpia || s.ent || s.carga === 2 ? 0 : 1, tT: me.tocoV ? 'opacity .4s ease' : 'opacity 1.4s ease .9s', tO2: sel ? 0 : 1, verFu: s.t >= GU.col && !s.limpia && (m === 'portada' || m === 'texto'), hayAlt: M.hayAlt(), sale: () => M.cierra(), aMenuG: () => M.alMenu(), lT1: M.esc ? '18px' : '62px', lT2: M.esc ? (M.P.ac ? '2px' : M.P.ancha ? '18px' : '98px') : '142px', lT3: M.esc ? (M.P.ac ? '56px' : M.P.ancha ? '86px' : '158px') : '202px', lL2: M.esc && M.P.ancha ? 'calc(50% + 16px)' : '20px', aFuentes: () => { me.toco(); if (s.suena) me.r.alterna(); M.fuentes(s.mt); }, tR: s.fu ? '#5B6070' : '#0A0A0A', tRb: s.fu ? 'transparent' : '#0A0A0A', tE: s.fu ? '#0A0A0A' : '#5B6070', tEb: s.fu ? '#0A0A0A' : 'transparent', fu: !!s.fu, noFu: !s.fu, min: g, comp: s.comp, toco: this.toco, verMenu: v.esMenu || this.fondoDe === 'menu', verFicha: v.esFicha || this.fondoDe === 'ficha', dock: false, aviso2: s.aviso2, busca: s.busca, noBusca: !s.busca, rej: s.rej, abreB: () => { me.toco(); me.setState({ busca: true }); }, cierraB: () => { me.toco(); me.setState({ busca: false }); }, clus2: v.clus.map((c, i) => Object.assign({ cod: 'C0' + (i + 1) }, c)), rtA: v.pausa ? 'rot 9s ease infinite' : 'none', actv: act, dkS: act ? v.ya + ' / ' + v.total : '30 EPISODIOS · 2 H', pcA: act ? v.pctw : '0%',
      cW: act ? '88px' : 'calc(50% - 6px)', cD: act ? 'column' : 'row', cG: act ? '5px' : '12px', cF: act ? '12px' : '16px', cT: act ? 'Instalar' : 'Instalar la app', instala: () => { me.toco(); clearTimeout(me.ti); me.setState({ aviso2: true }); me.ti = setTimeout(() => me.setState({ aviso2: false }), 2600); },
      abreDock: abre, abreAria: act ? 'Abrir el reproductor' : 'Escuchar las 30 megatendencias', abreF: act ? abre : entra, abreFAria: act ? 'Abrir el reproductor' : 'Escucha esta megatendencia',
      mengua: () => { me.setState({ min: true }); }, crece: () => { me.toco(); me.setState({ min: false }); },
      comparte: () => { me.toco(); me.setState({ comp: true, aviso: '', tar: m === 'color' && hayD, parte: false }); }, noComparte: () => { me.toco(); me.setState({ comp: false }); },
      hayTar: hayD, siTar: !!s.tar && hayD, noTar: !(s.tar && hayD), cpI: s.tar && hayD ? 'M11 4v10M7 10.500l4 4 4-4M4.500 18h13' : 'M9 13l4-4M7.500 10.500l-2 2a3.200 3.200 0 004.500 4.500l2-2M14.500 11.500l2-2A3.200 3.200 0 0012 5l-2 2', cp1: s.tar && hayD ? 'Guardar' : 'Copiar', cTar: () => me.setState({ tar: true, parte: false, aviso: '' }), todo: !s.parte && !(s.tar && hayD), parte: s.parte, cTodo: () => me.setState({ parte: false, tar: false, aviso: '' }), cParte: () => me.setState({ parte: true, tar: false, aviso: '' }),
      ...(() => { const q = s.tar && hayD ? 0 : s.parte ? 2 : 1, a = (i) => q === i ? ['#0A0A0A', '#FFFFFF'] : ['transparent', '#0A0A0A']; return { sg0: a(0)[0], sg0c: a(0)[1], sg1: a(1)[0], sg1c: a(1)[1], sg2: a(2)[0], sg2c: a(2)[1] }; })(),
      cvTar: L('tar', (c, w, hh) => { const k = ('B') + st().mt; if (me.tk !== k) { me.tk = k; me.ti2 = MTC_DATO.tarjeta('B', st().mt); } c.imageSmoothingQuality = 'high'; c.drawImage(me.ti2, 0, 0, w, hh); }),
      ...(() => { const c = (x) => () => { me.toco(); M.comparte(x, s.tar && hayD ? 'tar' : 'epi', s.parte ? Math.floor(me.state.t) : 0); }; return { c_copiar: c('copiar'), c_whats: c('whats'), c_hist: c('hist'), c_mens: c('mens'), c_mas: c('mas') }; })(), aviso: s.aviso || link + desde,
      cpF: v.nombre.length > 18 ? '20px' : '26px', cpS: s.parte ? 'DESDE ' + v.ya : 'EPISODIO ' + v.num + ' · ' + v.total, cpQ: (F.todas.map((x) => x.cruda).join(' ')).replace(/^./, (x) => x.toUpperCase()), cpT: v.ya, desdeT: 'Desde ' + v.ya, NOMBRE: v.nombre.toUpperCase(),
      enlaces: ['Inicio', 'Megatendencias', 'Cruces', 'Países'].map((n) => ({ n, va: v.aFicha })), escAria: (v.suena ? 'Pausar ' : 'Escuchar ') + v.nombre, es06: s.mt === 6, resu: s.mt === 6 && !s.fu,
      hTexto: s.mt === 6 && hi === 3 && M.len !== 'en' ? txt[7].split('. ')[0].replace(' (ONU, informe ODS 2026)', '').split(', que mide')[0] + ' sigue bajando: menos de 0,75 sobre 1 en 2025, frente a 0,80 en 1993.' : txt[hs[hi]].split('. ')[0].replace(/([^.?»])$/, '$1.'), hBarras: [0, 1, 2, 3, 4].map((i) => ({ w: (i < hi ? 100 : i > hi ? 0 : (s.h - hi) * 100) + '%' })), hPausa: () => { me.toco(); me.setState({ hp: !s.hp }); }, hAria: s.hp ? 'Seguir pasando los textos' : 'Pausar los textos',
      etT: v.suena ? v.ya + ' / ' + v.total : 'ESCUCHA', etC: '#0E0F14', pil: v.pausa, pl1: conE[0] ? conE[0].e + ' ' + conE[0].w.toLowerCase() : F.emoji, pl2: conE[1] ? conE[1].e + ' ' + conE[1].w.toLowerCase() : F.extra, plB: cl.c, plC: cl.on, plB2: cl.p[1], plC2: W.sobre(cl.p[1]),
      cvRay: L('ray', (c, w, h, t) => W.rayas(c, w, h, t, st().mt, Object.assign({ suena: st().suena }, { tipo: 'sube', m: 3, g: 1.15, T: 2.3, b: .9 }))),
      cvBotF: L('botf', (c, w, h, t) => W.boton(c, w, h, t, st().mt, { tipo: 'pildora', largo: 252, suena: st().suena, voz: me.r.voz() })),
      cvBrote: L('brote', (c, w, h, t) => W.boton(c, w, h, t, st().mt, { tipo: 'brote', cx: w / 2, suena: st().suena, voz: me.r.voz() })),
      cvVent: L('vent', (c, w, h, t) => { const u = (t + .6) % 7; W.ventana(c, w, h, t, st().mt, { voz: 0, alfa: st().suena ? .95 : Math.min(1, Math.max(0, u / .8)) * (1 - Math.min(1, Math.max(0, (u - 3.8) / .8))) * .95 }); }),
      cvDock: L('dock', (c, w, h, t) => { const l = (w - 40) * (.5 + .5 * Math.sin(t * .8)) * (.7 + .3 * me.r.voz()), x = w / 2; Q.capsula(c, x - l / 2, h / 2, x + l / 2, h / 2, 17, t * .05, .3, Q.fino(me.r.activo ? st().mt : 0)); }),
      cvLuz: L('luz', (c, w, h, t) => {
        const hx = (z) => z[0] === '#' ? z : '#' + z.match(/\d+/g).slice(0, 3).map((q) => (+q).toString(16).padStart(2, '0')).join(''), on = me.r.activo, cl = M.CL[M.clDe(st().mt)], T = ['C01', 'C04', 'C02', 'C03', 'C06', 'C05'].map((k) => M.CL[k].c), v = me.r.suenaReal && st().suena ? vz() : 0, u = t * .16, n = Math.floor(u), f = u - n, k = f * f * (3 - 2 * f);
        const pal = on ? [cl.c, cl.p[1], cl.p[7]] : [0, 1, 2].map((i) => hx(Q.mezcla(T[(n + i) % 6], T[(n + i + 1) % 6], k)));
        [[1, .1, .6], [.66, -.12, .42], [1.06, .66, .4]].forEach((b, i) => { const x = w * (b[0] + .05 * Math.sin(t * .5 + i * 2)), y = h * (b[1] + .1 * Math.cos(t * .42 + i * 1.7)), r = w * b[2] * (1 + .14 * v), g = c.createRadialGradient(x, y, 0, x, y, r), p = pal[i]; g.addColorStop(0, p); g.addColorStop(.38, p + 'B0'); g.addColorStop(.72, p + '38'); g.addColorStop(1, p + '00'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
        const g2 = c.createLinearGradient(0, h * .34, 0, h); g2.addColorStop(0, '#E7E7E700'); g2.addColorStop(.55, '#E7E7E7B8'); g2.addColorStop(1, '#E7E7E7E0'); c.fillStyle = g2; c.fillRect(0, 0, w, h); }),
      cvCap: L('cap', (c, w, h, t) => { const r = h / 2 - .5, on = me.r.activo, m = w - h, l = on && st().suena ? m * (.25 + .75 * me.r.voz()) : m * (.42 + .3 * Math.sin(t * .8)); me.lc = (me.lc == null ? l : me.lc + (l - me.lc) * .16); Q.capsula(c, h / 2, h / 2, h / 2 + me.lc, h / 2, r, t * .05, .34, Q.fino(on ? st().mt : 0)); }),
      cvLin: L('lin', (c, w, h, t) => { const r = h / 2, on = me.r.activo, f = on ? Math.max(.02, pct()) : 1; if (on) { c.fillStyle = '#CFCFCF'; c.beginPath(); c.roundRect ? c.roundRect(0, 0, w, h, r) : c.rect(0, 0, w, h); c.fill(); } Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .06, .8, Q.fino(on ? st().mt : 0)); }),
      mqA: v.nombre.length > 17 && act ? 'pasea 11s ease-in-out infinite' : 'none', mqM: v.nombre.length > 17 && act ? 'linear-gradient(90deg, #000 86%, transparent)' : 'none', mqW: Math.round(((M.ancho || 390) - 48) / 2 - 32) + 'px',
      cvDatos: L('datos', (c, w, hh, tt) => { const z = st(), n = performance.now(), d = Math.min(.1, (n - (me.dn || n)) / 1000); me.dn = n; const ob = z.t + (z.suena ? Math.min(.4, (Date.now() - (me.r.ult || Date.now())) / 1000 * z.vel) : 0); if (me.dm !== z.mt || me.tv == null || Math.abs(ob - me.tv) > .6 || !z.suena) me.tv = ob; else me.tv += d * z.vel + (ob - me.tv) * .08; me.dm = z.mt; const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches; const S = MTC_DATO.vista(c, M.esc && M.P.ancha ? 'D' : M.esc && M.P.ac ? 'E' : 'B', z.mt, w, quieto ? Math.floor(me.tv) + .99 : me.tv, M.guion(z.mt), z.suena && !quieto ? vz() : 0), k = S.zonas.map((q) => q.t + ':' + Math.round(q.y / 8) + q.X).join(); if (k !== me.zk) { me.zk = k; me.zo = S.zonas; clearTimeout(me.zt); me.zt = setTimeout(() => me.forceUpdate(), 0); } }),
      ...(() => { const V = 'B', on = m === 'color' && hayD, cie = GU.cie && s.t >= GU.cie[0], T = hayD ? MTC_DATO.TI[s.mt] : null; return { dSin: m === 'color' && !hayD, dJin: on && sel === 1, dCie: on && cie && !M.esc, dCieY: MTC_DATO.yCierre[V] + 'px', dVoz: on && !M.esc && s.carga !== 2 && sel !== 1 && !cie && !(s.t >= T.q && s.t < GU.finQ(T.q)), dVozY: MTC_DATO.yCierre.C + 'px', dZonas: on ? (me.zo || []).map((z) => ({ n: 'Ir a ' + z.n, X: z.X + 'px', y: z.y + 'px', w: z.w + 'px', al: z.al + 'px', ir: () => { if (Date.now() - (me.desliza || 0) < 400) return; me.toco(); me.r.busca(Math.max(0, z.t - .3)); } })) : [], dAria: hayD ? MTC_DATO.MT[s.mt].x.map((d) => d.w + ': ' + d.v + ' ' + d.l).join('. ') + '. ' + MTC_DATO.MT[s.mt].q : v.nombre, compTar: () => { me.toco(); me.setState({ comp: true, aviso: '', tar: true, parte: false }); } }; })(),
      cvColor: L('color', (c, w, h, t) => { const mt = st().mt; if (me.cm !== mt || t - (me.cu || 0) > 1.2) { me.cm = mt; me.c0 = t; } me.cu = t; me.gM = M.concepto(c, w, 664, t === 7 ? 6.5 : t - me.c0 + 1.4, mt, { v: vz() }); const g = c.createLinearGradient(0, 0, 0, 74); const q = 1 - .85 * me.gM; g.addColorStop(0, 'rgba(242,242,242,' + .9 * q + ')'); g.addColorStop(.55, 'rgba(242,242,242,' + .55 * q + ')'); g.addColorStop(1, 'rgba(242,242,242,0)'); c.fillStyle = g; c.fillRect(0, 0, w, 74); }),
      cvRail: L('rail', (c, w, h, t) => Q.color(c, w, h, t, st().mt, {})), cvComp: L('comp', (c, w, hh) => { const n = st().mt; if (me.fn !== n) { me.fn = n; me.fo = new Image(); me.fo.src = M.D.img[n - 1]; } const f = me.fo; if (!f.naturalWidth) return; const k = Math.max(w / f.naturalWidth, hh / f.naturalHeight); c.fillStyle = '#F2F2F2'; c.fillRect(0, 0, w, hh); c.globalCompositeOperation = 'multiply'; c.drawImage(f, (w - f.naturalWidth * k) / 2, (hh - f.naturalHeight * k) / 2, f.naturalWidth * k, f.naturalHeight * k); c.globalCompositeOperation = 'source-over'; }),
      cvPil: L('pil', (c, w, h, t) => { const r = h / 2, f = pct(); c.globalAlpha = bl ? .55 : .5; Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .03, .14 + .6 * f, W.claro(st().mt)); c.globalAlpha = 1; }),
      cvBarra: L('barra', (c, w, h, t) => { const z = st(), r = h / 2; if (z.carga) return; if (z.paso) { const f = Math.min(1, (performance.now() - me.pt0) / me.pd); Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .03, .14 + .6 * f, Q.fino(z.pasoN)); return; } const f = pct(); Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .03, .14 + .6 * f, Q.fino(st().mt)); }),
      cvBarraE: L('barraE', (c, w, h, t) => { const z = st(), r = h / 2; if (z.carga) return; if (z.paso) { const f = Math.min(1, (performance.now() - me.pt0) / me.pd); Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .03, .14 + .6 * f, Q.fino(z.pasoN)); return; } const f = pct(); Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .03, .14 + .6 * f, Q.fino(st().mt)); }),
      cvBarra2: L('barra2', (c, w, h, t) => { const r = h / 2, f = pct(); Q.capsula(c, r, r, r + (w - h) * f, r, r, t * .03, .14 + .6 * f, Q.fino(st().mt)); }),
      dockT: act ? v.nombre : 'Escuchar', dockS: act ? v.ya + ' / ' + v.total : '30 MEGATENDENCIAS · 2 H', rTexto: this.rTexto, rLinea: this.rLinea, rAviso: this.rAviso,
      fondo, tinta, inv: bl ? '#0A0A0A' : '#FFFFFF', pista: bl ? 'rgba(255,255,255,.2)' : m === 'portada' ? '#EDEDED' : viva ? 'rgba(255,255,255,.55)' : '#FFFFFF', raya: bl ? 'rgba(255,255,255,.24)' : 'rgba(10,10,10,.16)', colorO: Q.mezcla(cl.c, '#000000', .42),
      railT: g ? '14px' : '152px', railF: g && (m === 'portada' || m === 'color') ? 'rgba(255,255,255,.88)' : 'transparent', railB: bl ? 'rgba(255,255,255,.16)' : viva ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.86)', railS: bl ? 'none' : '0 0 0 1px rgba(10,10,10,.07), 0 8px 22px -10px rgba(10,10,10,.24)',
      panX: g ? 'translateY(110%)' : 'none', panO: g ? 0 : 1, panV: g ? 'hidden' : 'visible', miniX: g ? 'none' : 'translateY(90px)', miniO: g ? 1 : 0, miniV: g ? 'visible' : 'hidden',
      miniB: bl ? 'rgba(255,255,255,.16)' : 'rgba(255,255,255,.92)', miniC: tinta, miniS: bl ? 'none' : '0 0 0 1px rgba(10,10,10,.07), 0 12px 30px -12px rgba(10,10,10,.3)', miniP: bl ? 'rgba(255,255,255,.22)' : '#EDEDED', aro: (157 * s.t / v.dur).toFixed(1) + ' 200',
      txT: g ? '14px' : '58px', txH: g ? '676px' : '398px', txF: g ? '36px' : '25px',
      imX: e ? 'translate(' + e.x + 'px,' + e.y + 'px) scale(' + (e.s / 640).toFixed(4) + ')' : 'none', veT: g ? '528px' : '318px', frT: g ? (alt === 3 ? '572px' : '590px') : '366px', frF: g ? '27px' : '23px',
      palT: (M.esc ? M.P.palT : 64) + 'px', palH: (M.esc ? M.P.palH : 576) + 'px', txTop: (M.esc ? M.P.txT : 152) + 'px', palF: '60px',
      pilas: M.cabe(me.acumula(F, g).slice(sel ? -5 : 0).map((x) => sel ? Object.assign({}, x, { ahora: false }) : x).reduce((a, x, i) => { const c = F.P[x.k % 6], d = x.dicho, an = x.v ? 'none' : 'pop' + par + ' .4s cubic-bezier(.2,1.4,.4,1) both ' + (i % 6) * .05 + 's'; a.push({ w: x.w, cls: 'pp', pad: '21px', fs: fsP(x.w) + 'px', bg: x.ahora ? '#0A0A0A' : d ? c : 'transparent', tx: x.ahora ? '#FFFFFF' : d ? W.sobre(c) : '#5B5B5B', bs: d || x.ahora ? 'none' : 'inset 0 0 0 1.5px rgba(10,10,10,.24)', an }); if (x.e) a.push({ w: x.e, cls: 'pp em', pad: '0px', fs: '36px', bg: d ? '#FFFFFF' : 'transparent', tx: '#0A0A0A', bs: d ? 'none' : 'inset 0 0 0 1.5px rgba(10,10,10,.24)', an }); return a; }, []), 302 + X, M.esc ? M.P.filas : sel ? 5 : 6),
      emo: F.emoji, emo2: [F.extra, F.extra2, ...W.FON[s.mt - 1]].find((x) => x !== F.emoji), cEmL: g ? '0px' : '44px', cEmT: g ? '170px' : '104px', cEmF: g ? '270px' : '172px', cAn: 'pop' + (this.eN % 2 ? 'a' : 'b') + ' .5s cubic-bezier(.2,1.5,.4,1) both', cE2T: g ? '52px' : '72px', cE2F: g ? '62px' : '44px', cAn2: 'pop' + par + ' .5s cubic-bezier(.2,1.5,.4,1) both .1s', cPaT: g ? '590px' : '362px', cPal: cpal, cPaF: Math.min(g ? 84 : 58, ((g ? 322 : 316) + X) / (cpal.length * .52)) + 'px',
      mGap: g ? '9px 9px' : '6px 7px', mF: g ? '37px' : '25px', mezcla: F.todas.reduce((a, x, i) => { const k = x.clave, d = x.dicho, c = F.P[(F.claves.indexOf(x) + F.n) % 6], c2 = F.P[(F.claves.indexOf(x) + F.n + 2) % 6]; a.push({ w: x.w, cls: '', pad: k ? (g ? '4px 18px 6px' : '3px 13px 4px') : '0', bg: k && d ? 'linear-gradient(90deg,' + c + ',' + (c === '#FFFFFF' ? '#E4E4E4' : c2) + ')' : 'transparent', tx: k && d ? '#0A0A0A' : d ? '#FFFFFF' : 'rgba(255,255,255,.62)', bs: k && !d ? 'inset 0 0 0 1.5px rgba(255,255,255,.42)' : 'none' }); if (x.e) a.push({ w: x.e, cls: 'em', pad: '0', bg: 'transparent', tx: '#FFFFFF', bs: 'none' }); return a; }, []),
      sigAria: 'Pasar a ' + v.sig, ordenAria: v.azar ? 'Al azar. Cambiar a en orden' : 'En orden. Cambiar a al azar', repOpA: v.rep ? 1 : .66, anchoSig: v.paso ? '120px' : '22px',
      nocheL: v.noche ? v.noche + ' MIN' : '', nocheR: v.noche ? v.noche + ' min' : 'Apagar', oO: v.enOrden ? 1 : .56, oZ: v.azar ? 1 : .56, tamT: v.nombre.length > 23 ? '24px' : v.nombre.length > 18 ? '29px' : '40px',
      ...(() => {
        const V = M.listaV || 'A', CC = ['C01', 'C02', 'C03', 'C04', 'C05', 'C06'], ord = v.filas, k0 = ord.findIndex((f) => f.es), G1 = '#6A6A6E', mm = (x) => Math.floor(x / 60) + ':' + ('0' + Math.floor(x % 60)).slice(-2);
        const E = ord.map((f, i) => {
          const d = M.D.dur[f.n - 1], x = f.es ? s.t / d : (me.oi[f.n] || 0), nx = i === (k0 + 1) % 30, ya = me.oi[f.n] === 1, est = f.es ? 'suena' : x >= .95 ? 'oido' : x > .02 ? 'medias' : nx ? 'sigue' : 'falta', c = M.CL[M.clDe(f.n)].c;
          return { n: f.n, num: f.num, nombre: f.nombre, est, x, si: f.es ? 'si' : 'no', es: f.es, ya, nx, dq: d * (1 - x), oido: est === 'oido' && !nx, no: est !== 'oido' || nx, color: c, cn: est === 'oido' ? G1 : '#0A0A0A', w: f.es ? 500 : 400, pct: (x * 100).toFixed(1) + '%',
            der: nx ? 'SIGUE' : est === 'suena' || est === 'medias' ? '−' + mm(d * (1 - x)) : f.min, cd: est === 'suena' || nx || est === 'medias' ? '#0A0A0A' : G1,
            aria: f.nombre + '. ' + { suena: s.suena ? 'Sonando' : 'En pausa', oido: 'Escuchado', medias: 'Continúa', sigue: 'Sigue', falta: 'Sin escuchar' }[est] + (nx && est !== 'sigue' ? '. Sigue' : ''), bs: est === 'oido' ? '#0A0A0A' : est === 'suena' ? '#0A0A0A' : est === 'medias' ? '#8E8E92' : '#D2D2D4', bh: f.es ? '12px' : '4px',
            on: M.CL[M.clDe(f.n)].on, fin: est === 'oido', enc: est !== 'oido', aro: est === 'oido' ? c : 'conic-gradient(' + c + ' ' + (x * 100).toFixed(1) + '%, #CFCFD2 0)', am: est === 'oido' ? 'none' : 'radial-gradient(closest-side, transparent 70%, #000 75%)',
            va: () => { if (f.es) { me.r.activo = true; me.setState({ pan: 'player' }); return; } f.va(); if (est === 'medias') me.r.busca(x * d); } };
        });
        const oy = E.filter((e) => e.ya).length, q = E.reduce((a, e) => a + (e.ya ? 0 : e.dq), 0) / 60, giro = E.slice(k0 + 1).concat(E.slice(0, k0)), H0 = Math.floor(q / 60), sg = giro.filter((e) => e.nx || (e.est !== 'oido' && e.est !== 'medias')), md = giro.filter((e) => e.est === 'medias' && !e.nx), od = E.filter((e) => e.oido);
        const ct = giro.slice().reverse().find((e) => e.est === 'medias') || E[k0], suyo = ct === E[k0];
        E.forEach((e) => { if (e === ct && !suyo) { e.der = 'CONTINÚA'; e.oido = false; e.no = true; } else if (e.est === 'oido' && !e.nx) e.der = ''; e.solo = e.es || e.nx || e.est === 'medias' ? e.der : ''; });
        const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mz = (a, b) => { const x = rgb(a), y = rgb(b); return 'rgb(' + x.map((v, i) => Math.round(Math.sqrt((v * v + y[i] * y[i]) / 2))).join(',') + ')'; }, GP = '#D9D9DB';
        E.forEach((e, i) => { const a = E[i - 1], z = E[i + 1], ll = (q) => q && q.fin, c1 = ll(a) ? mz(a.color, e.color) : e.color, c2 = ll(z) ? mz(e.color, z.color) : e.color, k = (e.x * 100).toFixed(1) + '%';
          e.hilo = e.fin ? 'linear-gradient(' + c1 + ', ' + e.color + ' 35%, ' + e.color + ' 65%, ' + c2 + ')' : e.x > .02 || e.es ? 'linear-gradient(' + c1 + ', ' + e.color + ' ' + k + ', ' + GP + ' ' + k + ')' : GP; e.r0 = i ? '0' : '2px'; e.r1 = i < 29 ? '0' : '2px'; e.pt = 'calc(' + k + ' - 6px)'; });
        const su0 = E.reduce((a, e) => a + (e.fin ? 1 : e.x), 0), cs = E.filter((e) => e.fin || e.x > .02), pa = su0 / 30 * 360, dg = cs.length ? 'conic-gradient(' + cs.map((e, i) => e.color + ' ' + (cs.length > 1 ? pa * i / (cs.length - 1) : 0).toFixed(1) + 'deg').join(', ') + ', ' + cs[cs.length - 1].color + ' ' + pa.toFixed(1) + 'deg, ' + GP + ' 0)' : GP;
        E.forEach((e) => { e.mia = me.mias.includes(e.n); const va = e.va; e.va = () => { me.setState({ soloM: false }); va(); }; e.vaM = () => { va(); me.setState({ soloM: true }); }; }); const mE = me.mias.map((n) => { const e = E.find((x) => x.n === n); return Object.assign({}, e, { va: e.vaM }); });
        return { mE, mHay: mE.length > 0, mSegT: mE.length > 1 ? 'Escuchar las ' + mE.length : 'Escuchar', mSeg: () => { const e = mE.find((x) => !x.ya) || mE[0]; me.setState({ soloM: true }); if (e.es) { me.setState({ pan: 'player' }); if (!s.suena) me.r.alterna(); } else e.va(); }, ct, ctVa: suyo ? () => me.r.alterna() : ct.va, ctPausa: suyo && s.suena, ctPlay: !(suyo && s.suena), ctT: suyo ? (s.suena ? 'Suena' : 'Continúa') : 'Continúa', ctQ: '−' + mm(ct.dq), oyN: String(oy), oyT: oy === 1 ? 'escuchada' : 'escuchadas', faT: (30 - oy) + ' por escuchar', qT: 'Quedan ' + (H0 ? H0 + ' h ' : '') + Math.round(q % 60) + ' min', dg, lvA: V === 'A', lvB: V === 'B', lvC: V === 'C', rIndice: me.rIndice, lsub: oy + ' DE 30 ESCUCHADOS · QUEDAN ' + (H0 ? H0 + ' H ' : '') + Math.round(q % 60) + ' MIN', ordT: v.enOrden ? 'En orden' : 'Al azar',
          E, su: E[k0], suCl: M.CL[M.clDe(s.mt)].n.toUpperCase(), sg, md, od, hayM: md.length > 0, hayO: od.length > 0, nS: String(sg.length), nM: String(md.length), nO: String(od.length),
          grupos: CC.map((c) => { const f = E.filter((e) => M.clDe(e.n) === c).sort((a, b) => a.n - b.n); return { n: M.CL[c].n, f, k: f.filter((e) => e.ya).length + '/' + f.length }; }) };
      })(),
      filasR: v.filas.map((f) => Object.assign(f, { alto: f.es ? '64px' : '46px', tam: f.es ? '23px' : '17px', w: Math.round((f.largo - 150) / 222 * 20 + 10) + 'px' }))
    });
  }
}
return Component; })();
/* MTC Player · iPad y computador: el bodegón siempre a la vista. Más ancho que alto: foto a la izquierda y panel a la derecha. Más alto que ancho: foto arriba y panel abajo.
   El panel (Datos, Texto, Palabras o Las 30) es la misma pantalla del teléfono, recortada y a la escala que cabe. Mismo estado que en el teléfono.
   MTC.plan() decide las zonas ANTES de dibujar: así nada queda del tamaño anterior al girar el iPad o cambiar la ventana. */
MTC.ipad = /iPad/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
MTC.plan = function () {
  var M = MTC, s = M.app ? M.app.state : {}, W = innerWidth, H = window.altoVis ? altoVis() : innerHeight, R = Math.round, lim = function (a, x, b) { return Math.max(a, Math.min(b, x)); };
  var lado = W > H * 1.02 || W >= 760 && H < 900, P = M.P = { W: W, H: H, lado: lado, hoja: !!(s.comp || s.alt), lista: s.pan === 'lista' };
  /* donde caben la foto y el panel a la vez; si no, la pantalla del teléfono */
  /* celular acostado: lado a lado, compacto */
  P.ac = lado && W >= 560 && H >= 300 && H <= 500 && matchMedia('(pointer:coarse)').matches; document.getElementById('mtc-mp').classList.toggle('mp-acos', P.ac);
  P.esc = M.esc = P.ac || (lado ? W >= 760 && H >= 480 : W >= 600 && H >= 900); if (!P.esc) return P;
  var modo = P.modo = P.lista ? 'lista' : s.modo === 'portada' ? 'color' : s.modo, gr = W >= 900 && H >= 900, bh, fin = M.app && s.t >= M.guion(s.mt).col && !s.paso, x0 = P.x0 = P.ac ? 16 : W < 700 ? 24 : 32;
  P.toda = P.hoja && !lado; P.oscuro = modo === 'texto' && !(P.hoja && lado);
  if (P.ac) {
    /* el panel de color es una ficha con aire alrededor: así los laterales del iPhone, que Safari pinta de un solo color, siguen blancos */
    var aw = R(lim(308, W * .445, 384)), ca = P.ca = !P.hoja && modo !== 'color' ? 8 : 0; bh = 58;
    P.foto = { x: 0, y: 0, w: W - aw, h: H - bh }; P.panel = { x: W - aw, y: 48, w: aw - ca, h: H - bh - 48 - ca }; P.tabs = { x: W - aw + 4, y: ca / 2, w: aw - 56, h: 44 };
  } else if (lado) {
    var pw = R(lim(360, W * .4, 680)); if (W >= 1050) pw = Math.max(420, pw); bh = H < 600 ? 76 : 88;
    P.foto = { x: 0, y: 0, w: W - pw, h: H - bh }; P.panel = { x: W - pw, y: 64, w: pw, h: H - bh - 64 }; P.tabs = { x: W - pw + 8, y: 0, w: pw - 70, h: 64 };
  } else {
    bh = 92; var fh = R((H - bh) * .545); P.foto = { x: 0, y: 0, w: W, h: fh }; P.tabs = { x: x0 - 12, y: fh + 2, w: W - 2 * x0, h: 54 }; P.panel = { x: 0, y: fh + 56, w: W, h: H - bh - fh - 56 };
  }
  P.bar = { x: 0, y: H - bh, w: W, h: bh };
  /* subtítulo: dos renglones, o la nota y los botones al terminar */
  P.gr = gr && P.foto.w >= 700; P.fz = P.gr ? 34 : P.foto.w < 520 ? 23 : P.foto.w < 690 ? 26 : 28; P.lh = P.gr ? 46 : P.foto.w < 520 ? 32 : P.foto.w < 690 ? 36 : 38; P.sub = (P.foto.w < 620 ? 3 : 2) * P.lh + (lado ? 34 : 28);
  if (P.ac) { P.gr = false; var ch = H < 360 || P.foto.w < 430; P.fz = ch ? 17 : 19; P.lh = ch ? 23 : 26; P.sub = (P.foto.w < 430 ? 3 : 2) * P.lh + 12; if (fin) P.sub = P.foto.w < 440 ? 116 : 102; }
  else if (fin) P.sub = Math.max(P.sub, P.foto.w < 480 ? 196 : P.foto.w < 720 ? 158 : 128);
  /* escala del panel: la letra pequeña nunca por debajo de la del teléfono cuando el alto lo permite */
  var p = P.p = P.panel, e; P.ancha = !lado; P.arr = 46;
  if (P.ac) {
    if (P.hoja) { P.arr = 0; e = Math.min(p.h / (s.alt ? 272 : 232), p.w / 390, 1.1); }
    else if (P.lista) { P.arr = 0; e = lim(.84, p.w / 400, 1); }
    else if (modo === 'color') { P.arr = 58; e = 1; while (e > .72 && (p.w / e < 320 || MTC_DATO.cabeE(s.paso ? s.pasoN : s.mt, p.w / e).al * e > p.h)) e -= .01; }
    else e = modo === 'texto' ? p.w < 320 ? .7 : .78 : .72;
  } else if (P.toda) { P.p = { x: 0, y: 0, w: W, h: H }; P.arr = 0; e = Math.min(H / 560, W / 390, gr ? 1.35 : 1.15); }
  else if (P.hoja) { P.p = { x: p.x, y: 0, w: p.w, h: p.y + p.h }; P.arr = 0; e = Math.min(P.p.h / 500, p.w / 390, 1.4); }
  else if (P.lista) { P.arr = 0; e = lim(1, p.w / (lado ? 440 : 760), 1.15); }
  else if (modo === 'color') { P.arr = 58; e = Math.min(p.h / (lado ? 514 : 372), lado ? p.w / 392 : p.w / 620, 1.5); }
  else if (modo === 'texto') { e = lado ? lim(.95, p.h / 616, 1.5) : lim(1, p.h / 300, 1.45); e = Math.min(e, p.w / 380); }
  else e = Math.min(lim(.95, p.h / (lado ? 616 : 340), 1.4), p.w / (lado ? 370 : 560));
  P.e = e; var alto = P.p.h / e; P.w = R((P.p.w - (lado || P.toda ? 0 : 2 * (x0 - 20 * e))) / e); P.alto = P.lista || P.hoja ? alto : 755;
  P.txT = P.arr + R(lado ? lim(24, alto - 330, 106) : lim(14, (alto - 200) / 2, 40)); P.palT = P.arr + 8; P.palH = R(lim(120, alto - 28, 576)); if (P.ac) P.txT = P.arr + R(Math.max(10, (alto - (p.w < 320 ? 290 : H < 360 ? 190 : 230)) / 2)); P.filas = Math.max(2, Math.min(6, Math.floor((P.palH + 8) / 68)));
  M.ancho = P.w;
  /* antes de dibujar, para que la lista mida bien dónde está la carta que suena */
  document.getElementById('mtc-mp').classList.toggle('mp-ancho', P.ancha && P.lista); document.getElementById('mp-marco').style.setProperty('--mh', P.alto.toFixed(1) + 'px'); return P;
};
MTC.escena = (function () {
  var M = MTC, app, caja = document.getElementById('mp-esc'), marco = document.getElementById('mp-marco'), hueco = document.getElementById('mp-hueco'), host = document.getElementById('mtc-mp'), base, G = null, kSub = '', kFoto = '', kTam = '', lin, tg;
  var PATH = { play: '<svg width="19" height="19" viewBox="0 0 22 22" fill="currentColor"><path d="M6 4.100v13.800a1.300 1.300 0 002 1.100l10.600-6.900a1.300 1.300 0 000-2.200L8 3a1.300 1.300 0 00-2 1.100z"/></svg>', pausa: '<svg width="19" height="19" viewBox="0 0 22 22" fill="currentColor"><rect x="5.200" y="3" width="4" height="16" rx="2"/><rect x="12.800" y="3" width="4" height="16" rx="2"/></svg>', otra: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M16.500 10a6.500 6.500 0 11-2-4.700M16.800 2.200v3.600h-3.600"/></svg>', sig: '<svg width="17" height="16" viewBox="0 0 17 16" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="M2 2l9 6-9 6z" fill="currentColor"/><path d="M14.500 2v12"/></svg>', alta: '<svg width="21" height="18" viewBox="0 0 21 18" fill="none" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3H2.500A1.500 1.500 0 001 4.500v7A1.500 1.500 0 002.500 13H7M4 16.500h3"/><rect x="10.200" y="1" width="9.800" height="16" rx="2"/><circle cx="15.100" cy="11.200" r="2.500"/><path d="M15.100 4.800h.010" stroke-width="2.200"/></svg>', comp: '<svg width="16" height="19" viewBox="0 0 17 20" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M8.500 12V1.800M5.300 5l3.200-3.200L11.700 5M4.500 8.500h-1a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-1"/></svg>' };
  M.aviso = function (el) { if (!window.MTCCarga) return function () { }; var p = MTCCarga.pon(el, 'texto', { texto: MP_T('Cargando el audio') }); p.el.removeAttribute('role'); p.el.setAttribute('aria-hidden', 'true'); return p.quita; };
  function px(el, z) { el.style.left = z.x + 'px'; el.style.top = z.y + 'px'; el.style.width = z.w + 'px'; el.style.height = z.h + 'px'; }
  function hazlo(k) { return function (e) { var v = app.renderVals(); v[k] && v[k](e); }; }
  function el(tag, cls, dentro, papa) { var x = document.createElement(tag); if (cls) x.className = cls; if (dentro) x.innerHTML = dentro; (papa || caja).append(x); return x; }
  function b(papa, nombre, dentro, fn, cls) { var x = el('button', cls, dentro, papa); if (nombre) x.setAttribute('aria-label', MP_T(nombre)); x.onclick = fn; return x; }
  function arma() {
    if (!base) { base = document.createElement('div'); base.id = 'mp-base'; host.insertBefore(base, host.firstChild); } base.replaceChildren();
    G = { foto: el('div', 'mp-e-foto', '', base), fT: el('div', 'mp-e-ft', '', base), sub: el('div', 'mp-e-sub'), marca: el('div', 'mp-e-marca', 'MEGATRENDS CARDS'), tabs: el('div', 'mp-e-tabs'), ra: el('div', 'mp-e-ra'), bar: el('div', 'mp-e-bar'), t: {} };
    [['color', 'Datos'], ['texto', 'Texto'], ['palabras', 'Palabras'], ['lista', 'Las 30']].forEach(function (x) { G.t[x[0]] = b(G.tabs, '', MP_T(x[1]), function () { app.toco(); if (x[0] === 'lista') app.setState({ pan: 'lista', alt: false, comp: false }); else app.setState({ pan: 'player', modo: x[0], alt: false, comp: false }); }); });
    G.sale = b(caja, 'Cerrar el reproductor', '<svg width="18" height="10" viewBox="0 0 18 11" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"><path d="M1.500 1.500L9 9l7.500-7.500"/></svg>', function () { if (M.P.ac && M.P.hoja) app.setState({ comp: false, alt: false }); else M.cierra(); }, 'mp-e-x');
    var li = el('div', 'mp-e-lin', '<canvas></canvas>', G.bar); G.rg = el('input', '', '', G.bar); G.rg.type = 'range'; G.rg.max = 1000; G.rg.setAttribute('aria-label', MP_T('Avance del episodio')); G.rg.oninput = hazlo('mueve');
    var f = el('div', 'mp-e-fila', '', G.bar); G.fila = f; G.play = b(f, 'Reproducir', '', hazlo('play'), 'mp-e-play'); var ti = el('div', 'mp-e-tit', '<b></b><span role="status"></span>', f); G.n = ti.firstChild; G.h = ti.lastChild;
    b(f, 'Retroceder 15 segundos', '−15', hazlo('menos15')); b(f, 'Avanzar 15 segundos', '+15', hazlo('mas15')); b(f, 'Siguiente', PATH.sig, function () { app.r.avanza(1); }); el('span', '', '', f).style.width = '28px';
    G.alta = b(f, 'Escuchar en otro dispositivo', PATH.alta, hazlo('altavoz')); G.alta.hidden = !M.hayAlt(); G.cor = b(f, 'Tus megatendencias', '', hazlo('gCambia')); b(f, 'Compartir', PATH.comp, hazlo('comparte'));
    lin = li.firstChild;
  }
  function pal(mt, t) { var g = M.guion(mt), k = -1; while (k < g.t.length - 1 && g.t[k + 1] <= t + .04) k++; var f = 0; while (f < g.fr.length - 1 && g.fr[f][1] < k) f++; return { g: g, k: k, f: f, z: g.fr[f] }; }
  function fondo(s, P) { return P.lista ? '#F2F2F2' : P.hoja && P.lado || s.pan !== 'player' ? '#FFFFFF' : P.modo === 'texto' ? MTC_LUZ.plano(s.paso ? s.pasoN : s.mt) : P.modo === 'palabras' ? '#F2F2F2' : '#FFFFFF'; }
  /* la foto entera, lo más grande que cabe. Desigualdad va de borde a borde, porque sus cables salen de la imagen;
     si el alto no alcanza, va centrada y sus dos lados se funden, como en su ficha */
  function cuadro(mt, P) {
    var f = P.foto, y0 = P.ac ? 42 : 64, y1 = f.h - P.sub - (P.ac ? 8 : 14), lat = P.ac ? 16 : f.w < 620 ? 28 : 56, q, fu = false;
    if (mt === 23) { y0 = P.ac ? 8 : 20; var k = (y1 - y0) / .774; fu = k < f.w * .96; if (!fu) k = f.w; q = { s: k, x: (f.w - k) / 2, y: (y0 + y1 - k) / 2 }; } else q = M.r3.encuadre(mt, f.w - 2 * lat, y1 - y0, f.w / 2, (y0 + y1) / 2);
    return { t: 'translate(' + Math.round(q.x) + 'px,' + Math.round(q.y) + 'px) scale(' + (q.s / 640).toFixed(4) + ')', m: fu ? 'linear-gradient(90deg,transparent 0,#000 18%,#000 82%,transparent 100%)' : mt === 6 && f.w < 620 ? 'linear-gradient(180deg,transparent 0,#000 ' + Math.round(640 * 50 / q.s) + 'px)' : '' };
  }
  function coloca(el, mt, P) { var q = cuadro(mt, P); el.style.transform = q.t; el.style.webkitMaskImage = el.style.maskImage = q.m; }
  function pinta(a) {
    app = a; if (!M.abierto) return; var P = M.P || M.plan(), si = P.esc; document.body.classList.toggle('mp-esc', si); caja.hidden = !si; host.classList.toggle('mp-toda', si && !!P.toda);
    if (!si) { if (base) { base.hidden = true; } if (G) { G.foto.replaceChildren(); kFoto = ''; kTam = ''; } host.classList.remove('mp-ancho'); hueco.style.cssText = ''; marco.style.position = ''; marco.style.opacity = ''; marco.style.removeProperty('--mh'); return; }
    if (!G) arma(); base.hidden = false; var s = app.state, v = app.vv || app.renderVals(), mt = s.paso ? s.pasoN : s.mt;
    /* al girar o cambiar la ventana, todo a su sitio sin animar */
    if (kTam !== P.W + 'x' + P.H) { kTam = P.W + 'x' + P.H; host.classList.add('mp-gira'); clearTimeout(tg); tg = setTimeout(function () { host.classList.remove('mp-gira'); }, 160); }
    px(G.foto, P.foto); var k = s.mt + '|' + (s.paso ? s.pasoN : '');
    if (k !== kFoto) { /* al terminar el paso, la que entró se queda donde está */
      kFoto = k; G.foto.replaceChildren(); if (s.paso) { var o = el('div', 'mp-e-mar ' + (s.paso < 0 ? 'mp-vaD' : 'mp-vaI'), '<div class="mp-e-640" data-sale="1"></div>', G.foto); coloca(o.firstChild, s.mt, P); }
      var i = el('div', 'mp-e-mar' + (s.paso ? s.paso < 0 ? ' mp-viI' : ' mp-viD' : ''), '<div class="mp-e-640" role="img"></div>', G.foto); i.firstChild.setAttribute('data-malla', mt); i.firstChild.setAttribute('aria-label', M.D.es[mt - 1]); M.malla.pon();
    }
    coloca(G.foto.lastChild.firstChild, mt, P);
    /* panel; mientras pasa a otra carta se apaga, para no mostrar cifras de la anterior */
    var fo = fondo(s, P), p = P.p; hueco.style.cssText = 'left:' + p.x + 'px;top:' + p.y + 'px;width:' + p.w + 'px;height:' + p.h + 'px;right:auto;bottom:auto;background:' + (P.toda ? 'none;z-index:5' : fo);
    marco.style.width = P.w + 'px'; marco.style.transform = 'translate(' + Math.round((p.w - P.w * P.e) / 2) + 'px,' + Math.round(-P.arr * P.e) + 'px) scale(' + P.e.toFixed(4) + ')'; marco.style.opacity = s.paso && s.pan === 'player' ? 0 : '';
    host.classList.toggle('mp-ficha', !!(P.ac && P.ca)); px(G.fT, P.ac ? { x: P.panel.x, y: P.ca, w: P.panel.w, h: P.panel.y - P.ca + 1 } : P.lado ? { x: P.panel.x, y: 0, w: P.panel.w, h: 65 } : { x: 0, y: P.foto.h, w: P.W, h: 57 }); G.fT.style.background = fo;
    var tap = P.hoja && P.lado && !P.ac, cl = P.oscuro ? '#FFF' : '#0A0A0A'; px(G.tabs, P.tabs); G.tabs.style.color = cl; G.tabs.style.display = tap ? 'none' : ''; G.sale.hidden = tap; G.sale.style.color = P.lado ? cl : '#0A0A0A';
    G.ra.style.cssText = fo !== '#FFFFFF' ? 'display:none' : P.lado ? 'top:0;width:1px;height:' + P.foto.h + 'px;left:' + P.foto.w + 'px' : 'left:' + P.x0 + 'px;right:' + P.x0 + 'px;height:1px;top:' + P.foto.h + 'px';
    for (var q in G.t) G.t[q].setAttribute('aria-pressed', q === P.modo && !(P.ac && P.hoja)); G.marca.style.left = P.x0 + 'px';
    /* subtítulos */
    var g = M.guion(s.mt), jin = g.jin && s.t >= g.jin[0] && s.t < g.jin[1], cie = g.cie && s.t >= g.cie[0] && s.t < g.cie[1], fin = s.t >= g.col, W = pal(s.mt, s.t), ks, ht;
    if (s.paso) { ks = 'p' + mt; ht = '<small>' + MP_T(v.pasoT) + '</small><i>' + v.pasoNum + '</i>' + M.D.es[mt - 1]; }
    else if (s.carga === 2) { ks = 'e'; ht = '<div class="mp-e-err" role="alert" style="position:relative;display:inline-flex">' + MP_T('No pudimos cargar el audio') + '<button>' + MP_T('Reintentar') + '</button></div>'; }
    else if (jin || cie) { ks = 'j'; ht = '<span style="font:9px RF,sans-serif;letter-spacing:.05em">MEGATRENDS CARDS</span> <span style="font:9px GeistPixel;letter-spacing:.08em;opacity:.6">' + MP_T(jin ? 'JINGLE' : 'CIERRE') + '</span>'; }
    else if (fin) { ks = 'f' + s.mt; ht = '<div class="mp-e-nota">' + g.ps[g.ps.length - 1] + '</div><div class="mp-e-acc"><button>' + MP_T('Ver las fuentes') + '</button><button>' + MP_T('Compartir') + '</button></div>'; }
    else if (s.pan === 'player' && s.modo === 'texto') { ks = 'v'; ht = ''; }
    else { ks = 'w' + s.mt + '-' + W.k; ht = ''; for (var n = W.z[0]; n <= W.z[1]; n++) ht += '<b style="' + (n === W.k ? 'background:#0A0A0A;color:#FFF;box-shadow:-5px 0 0 #0A0A0A,5px 0 0 #0A0A0A' : n < W.k ? '' : 'color:rgba(10,10,10,.5)') + '">' + g.pal[n][0] + '</b> '; }
    if (ks !== kSub) { kSub = ks; G.sub.innerHTML = ht; var bs = G.sub.querySelectorAll('button'); if (s.carga === 2) { if (bs[0]) bs[0].onclick = function () { app.reintenta(); }; } else if (fin && bs.length) { bs[0].onclick = hazlo('aFuentes'); bs[1].onclick = hazlo('comparte'); } }
    G.sub.style.left = P.x0 + 'px'; G.sub.style.width = Math.min(P.gr ? 920 : 760, P.foto.w - 2 * P.x0) + 'px'; G.sub.style.top = P.foto.h - P.sub + 'px'; G.sub.style.fontSize = P.fz + 'px'; G.sub.style.lineHeight = P.lh + 'px';
    /* barra */
    px(G.bar, P.bar); G.fila.style.left = P.x0 + 'px'; G.fila.style.top = P.ac ? '4px' : P.bar.h < 88 ? '13px' : '19px'; G.n.textContent = v.bNom; G.h.textContent = MP_T(v.bT);
    if (!!G.cg !== (s.carga === 1)) { if (G.cg) { G.cg(); G.cg = null; G.h.style.opacity = ''; } else { var ln = el('div', 'mc-linea', '', lin.parentNode), av = el('span', 'mp-e-av', '', G.h.parentNode), qa = M.aviso(av); ln.style.cssText = av.style.position = 'absolute'; ln.style.inset = '0'; ln.setAttribute('aria-hidden', 'true'); av.setAttribute('aria-hidden', 'true'); av.style.cssText = 'position:absolute;left:0;top:23px;height:20px;margin:0;opacity:1'; if (window.MTCCarga) G.h.style.opacity = 0; G.cg = function () { qa(); ln.remove(); av.remove(); }; } } G.rg.value = v.rango; var ic = s.carga === 2 ? 'otra' : v.icoS ? 'pausa' : 'play', kp = ic + (s.carga === 1); if (G.kp !== kp) { G.kp = kp; G.play.innerHTML = PATH[ic]; G.play.setAttribute('aria-label', MP_T(v.bAria)); }
    if (G.kc !== v.gKey) { G.kc = v.gKey; G.cor.setAttribute('aria-label', MP_T(v.gAria)); G.cor.setAttribute('aria-pressed', v.gSi); G.cor.innerHTML = '<svg width="19" height="18" viewBox="0 0 19 18" fill="' + (v.gSi ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="1.600" stroke-linejoin="round"><path d="M9.500 16.300C3.600 12.300 1.300 9.400 1.300 6.100 1.300 3.500 3.200 1.500 5.600 1.500c1.600 0 3 .9 3.900 2.300.900-1.400 2.300-2.300 3.900-2.300 2.400 0 4.300 2 4.300 4.600 0 3.300-2.300 6.200-8.200 10.200z"/></svg>'; }
    if (!lin.__mtc) v.cvBarraE(lin); /* lienzo propio: si usa el de la barra del celular, al girar a vertical la línea queda gris */
  }
  addEventListener('keydown', function (e) { if (!M.esc || !app || !M.abierto || /INPUT|TEXTAREA/.test(e.target.tagName) && e.key !== ' ' || e.metaKey || e.ctrlKey) return; var v = app.renderVals(), k = e.key; if (k === ' ' && e.target.tagName !== 'BUTTON') { v.play(); e.preventDefault(); } else if (k === 'ArrowLeft') v.menos15(); else if (k === 'ArrowRight') v.mas15(); else if (k === 'n' || k === 'N') app.r.avanza(1); });
  pinta.nueva = function () { G = null; kSub = kFoto = ''; caja.replaceChildren(); };
  return pinta;
})();

/* MTC Player · monta la pantalla desde su plantilla y la conecta con el sitio. El sitio llama a MTC.escucha, MTC.linea y MTC.entra */
(function () {
  var EV = { onclick: 'onClick', onchange: 'onChange', onpointerdown: 'onPointerDown', onpointerup: 'onPointerUp' }, memo = new Map(), h = MPR.h, $ = function (i) { return document.getElementById('mp-' + i); };
  function lee(s, p) { return p.split('.').reduce(function (a, k) { return a == null ? a : a[k]; }, s); }
  function pone(t, s) { return t.replace(/\{\{\s*([^}]+?)\s*\}\}/g, function (_, p) { var x = lee(s, p); return x == null ? '' : x; }); }
  function valor(v, s) { var m = v.match(/^\{\{\s*([^}]+?)\s*\}\}$/); return m ? (m[1] === 'true' ? true : m[1] === 'false' ? false : lee(s, m[1])) : v.indexOf('{{') < 0 ? v : pone(v, s); }
  function css(t) {
    var o = memo.get(t); if (o) return o; o = {};
    t.split(/;(?![^(]*\))/).forEach(function (x) { if (!x.trim()) return; var i = x.indexOf(':'), k = x.slice(0, i).trim(), v = x.slice(i + 1).trim(); if (k === 'animation' && v !== 'none') v = 'mp-' + v; o[k.indexOf('--') === 0 ? k : k.replace(/^-webkit-/, 'Webkit-').replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })] = v; });
    if (memo.size > 3000) memo.clear(); memo.set(t, o); return o;
  }
  function nodo(n, s, k) {
    if (n.nodeType === 3) return MP_T(n.data.indexOf('{{') < 0 ? n.data : pone(n.data, s)); if (n.nodeType !== 1) return null;
    function hijos(z) { return Array.prototype.map.call(n.childNodes, function (c, i) { return nodo(c, z, i); }); }
    if (n.hasAttribute('data-sc-if')) return valor(n.getAttribute('value'), s) ? h.apply(null, [MPR.FR, {}].concat(hijos(s))) : null;
    if (n.hasAttribute('data-sc-for')) return h.apply(null, [MPR.FR, {}].concat((valor(n.getAttribute('list'), s) || []).map(function (it) { var z = Object.assign({}, s); z[n.getAttribute('as')] = it; return h.apply(null, [MPR.FR, {}].concat(hijos(z))); })));
    var p = {}; Array.prototype.forEach.call(n.attributes, function (a) { var v = valor(a.value, s), m = a.name; if (m === 'style') p.style = css(v); else if (m === 'class') p.className = String(v).split(/\s+/).filter(Boolean).map(function (c) { return 'mp-' + c; }).join(' '); else p[EV[m] || m] = m === 'aria-label' || m === 'alt' ? MP_T(v) : v; });
    var tag = n.namespaceURI.indexOf('svg') > 0 ? n.nodeName : n.nodeName.toLowerCase(); return h.apply(null, [tag, p].concat(n.childNodes.length ? hijos(s) : []));
  }
  /* pone en fila las palabras y suelta las más viejas cuando no caben */
  var regla = document.createElement('canvas').getContext('2d');
  MTC.cabe = function (L, ancho, filas) {
    var an = L.map(function (q) { regla.font = '400 ' + q.fs + ' Geist'; return Math.max(60, regla.measureText(q.w).width * .97 + 2 * parseFloat(q.pad)); });
    for (;;) { var n = 1, x = 0; an.forEach(function (w) { if (x && x + 8 + w > ancho) { n++; x = w; } else x += (x ? 8 : 0) + w; }); if (n <= filas || L.length < 2) return L; do { L.shift(); an.shift(); } while (L.length && L[0].cls === 'pp em'); }
  };
  var raiz = $('plantilla').content.firstElementChild, marco = $('marco'), host = document.getElementById('mtc-mp'), app, S = window.MTC_SITIO;
  class App extends MTC.opcionB { componentDidUpdate() { super.componentDidUpdate(); pinta(); } render() { if (!MTC.abierto) return null; MTC.plan(); this.vv = this.renderVals(); return nodo(raiz, this.vv, 0); } }
  MTC.abierto = false;
  /* carátula, título y botones de la pantalla de bloqueo y de la lista de altavoces: una sola mediaSession en todo el sitio.
     mp/bloqueo/ solo se usa aquí; el player y la tarjeta para compartir siguen con MTC.D.img (30-12-2026) */
  var ms = '', msP = 0, SS = navigator.mediaSession;
  function caratula() {
    if (!SS || !app.r.activo) return; var s = app.state, n = s.mt, ya = Date.now();
    if (ms !== n && window.MediaMetadata) { ms = n; try { SS.metadata = new MediaMetadata({ title: MTC.D.es[n - 1], artist: 'Megatrends Cards', album: 'MT' + ('0' + n).slice(-2), artwork: [{ src: new URL('mp/bloqueo/mt' + ('0' + n).slice(-2) + '.png', document.baseURI).href, sizes: '512x512', type: 'image/png' }] }); } catch (e) { } }
    try { SS.playbackState = s.suena || s.paso ? 'playing' : 'paused'; } catch (e) { }
    if (SS.setPositionState && ya - msP > 1000) { msP = ya; try { SS.setPositionState({ duration: app.r.dur(), playbackRate: s.vel, position: Math.max(0, Math.min(app.r.dur(), s.t)) }); } catch (e) { } }
  }
  function mandos() {
    if (!SS) return; var r = app.r; function pon(k, f) { try { SS.setActionHandler(k, f); } catch (e) { } }
    pon('play', function () { r.toca(); app.setState({ suena: true, carga: 0 }, function () { r.suenaReal(true); }); }); pon('pause', function () { app.setState({ suena: false }, function () { r.suenaReal(false); }); });
    pon('nexttrack', function () { r.avanza(1); }); pon('previoustrack', function () { r.avanza(-1); }); pon('seekto', function (e) { if (e.seekTime != null) { msP = 0; r.busca(e.seekTime); } });
  }
  /* ---- compartir ---- */
  function hoja(b) { $('foto').src = URL.createObjectURL(b); $('hoja').hidden = false; $('cie').focus(); }
  function imagen(n) { return new Promise(function (ok) { MTC_DATO.tarjeta('B', n).toBlob(ok, 'image/png'); }); }
  function cierraHoja() { $('hoja').hidden = true; URL.revokeObjectURL($('foto').src); }
  $('cie').onclick = cierraHoja;
  MTC.comparte = function (a, que, seg) {
    var n = app.state.mt, L = MTC.enlace(n, que === 'tar' ? null : seg || 0), tx = MTC.D.es[n - 1] + ' · Megatrends Cards', nada = function () { }, C = { copiar: que === 'tar' ? 'img' : 'link', whats: 'wa' }; if (window.mtcN) mtcN('compartir', C[a] || 'share');
    function manda(b, sin) { var f = b && new File([b], 'MT' + ('0' + n).slice(-2) + '.png', { type: 'image/png' }), o = f && navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], text: tx + ' ' + L } : null; if (o) return navigator.share(o).catch(function (e) { if (!e || e.name !== 'AbortError') sin(b); }); sin(b); }
    if (a === 'copiar') { if (que === 'tar') { imagen(n).then(hoja); return; } var P = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(L) : Promise.reject(); P.then(function () { app.avisa('ENLACE COPIADO'); }, function () { app.avisa(L); }); return; }
    if (a === 'whats') { if (que === 'tar') { imagen(n).then(function (b) { manda(b, hoja); }); return; } var w = window.open('https://wa.me/?text=' + encodeURIComponent(tx + ' ' + L), '_blank'); if (!w) location.href = 'https://wa.me/?text=' + encodeURIComponent(tx + ' ' + L); return; }
    if (a === 'hist') { imagen(n).then(function (b) { manda(b, hoja); }); return; }
    if (a === 'mens') { location.href = 'sms:?&body=' + encodeURIComponent(tx + ' ' + L); return; }
    if (que === 'tar') imagen(n).then(function (b) { manda(b, hoja); }); else if (navigator.share) navigator.share({ title: tx, url: L }).catch(nada); else MTC.comparte('copiar', que, seg);
  };
  /* ---- abrir y cerrar ---- */
  var foco = null, tAbre = 0;
  function muestra(desde) { if (MTC.abierto) return; MTC.abierto = true; foco = document.activeElement; host.hidden = false; host.classList.add('mp-abre'); clearTimeout(tAbre); tAbre = setTimeout(function () { host.classList.remove('mp-abre'); }, 650); S.abre(); mide(); MTC.malla.pon(); }
  MTC.cierra = function () { if (!MTC.abierto) return; if (app.state.paso) app.pasaYa(); app.guardaOi(true); if (!$('hoja').hidden) cierraHoja(); MTC.abierto = false; app.setState({ comp: false, alt: false, limpia: false, ent: false, avT: '' }); host.hidden = true; document.body.classList.remove('mp-esc'); S.cierra(); if (foco && foco.isConnected) foco.focus({ preventScroll: true }); };
  function seg0(n) { var x = app.oi[n] || 0; return x > .02 && x < .95 ? x * MTC.D.dur[n - 1] : 0; }
  function cual() { var n = 0, i; for (i = 1; i <= 30; i++) if (app.oi[i] > .02 && app.oi[i] < .95) n = i; if (n) return n; for (i = 1; i <= 30; i++) if (app.oi[i] !== 1) return i; return 1; }
  /* desde: 'ficha' o 'menu'; seg: segundo exacto, o nada para seguir donde iba */
  MTC.entra = function (n, desde, seg, suena) {
    var r = app.r, s = app.state, otra = !r.activo || s.mt !== n; if (s.paso) app.pasaYa(false); app.toco(); app.tocoV = false; app.bYa = false; app.bSola = false; app.bAbre = Date.now(); r.activo = true; mandos();
    var o = { pan: 'player', modo: 'portada', suena: suena !== false, comp: false, alt: false, limpia: false, rAb: false, desde: desde, carga: 0, soloM: otra ? false : s.soloM }; if (otra) { o.mt = n; o.t = seg != null ? seg : seg0(n); } else if (seg != null) o.t = seg;
    if (desde === 'ficha') { o.ent = true; o.sinA = true; }
    muestra(desde); app.setState(o, function () { r.suenaReal(o.suena); if (desde === 'ficha') { requestAnimationFrame(function () { requestAnimationFrame(function () { app.setState({ ent: false }); }); }); setTimeout(function () { app.setState({ sinA: false }); }, 60); } host.focus({ preventScroll: true }); });
  };
  MTC.activo = function (n) { return app.r.activo && (n == null || app.state.mt === n); };
  /* botón redondo: pausa si es la que suena; si no, abre y suena */
  MTC.escucha = function (n, desde) { if (MTC.activo(n) && app.state.suena) { app.r.alterna(); return; } MTC.entra(n, desde); };
  /* línea de tiempo: vuelve al player sin cambiar nada */
  MTC.linea = function (n, desde) { if (MTC.activo(n)) { app.toco(); app.setState({ pan: 'player', desde: desde, comp: false, alt: false }); muestra(desde); return; } MTC.entra(n, desde); };
  /* pausa: abre sin sonar (enlace a la lista de las 30) */
  MTC.menu = function (pausa) { if (app.r.activo) { if (pausa) MTC.pausa(); MTC.linea(app.state.mt, 'menu'); } else MTC.entra(cual(), 'menu', null, !pausa); };
  /* botón de la tarjeta del menú: suena sin abrir el player */
  MTC.menuPausa = function () { var r = app.r, n; if (r.activo) { if (app.state.carga === 2) app.reintenta(); else r.alterna(); return; } n = cual(); app.toco(); r.activo = true; mandos(); app.setState({ mt: n, t: seg0(n), suena: true, carga: 0, soloM: false }, function () { r.suenaReal(true); }); };
  MTC.pausa = function () { if (app.state.suena) app.r.alterna(); };
  function estado() { var s = app.state; return { mt: s.mt, activo: !!app.r.activo, suena: !!s.suena || !!s.paso, carga: s.carga, ya: MTC.mmss(s.t), total: MTC.mmss(app.r.dur()), nombre: MTC.D.es[s.mt - 1] }; }
  var tono = ''; function pinta() {
    caratula(); if (MTC.abierto) { MTC.escena(app); var f = app.vv && app.vv.fondo, l = app.state.pan === 'lista'; f = l ? '#F2F2F2' : app.state.pan === 'player' && app.state.modo === 'texto' ? MTC_LUZ.plano(app.state.mt) : f || '#FFFFFF'; var pf = f; if (MTC.esc) f = '#FFFFFF'; if (f !== tono) { tono = f; S.tono(f); if ((innerWidth < 600 || innerHeight >= 480) && !MTC.esc) host.style.background = f; else host.style.background = MTC.esc ? pf : ''; } if (MTC.esc && host.__pf !== pf) { host.__pf = pf; host.style.background = pf; } } else tono = '';
    S.pinta(estado());
  }
  function mide() {
    if (!MTC.abierto) return; var era = MTC.esc, si = MTC.plan().esc; if (era !== si) { tono = ''; host.__pf = ''; } if (era || si) setTimeout(function () { var l = app.li; if (l && l.isConnected && l.clientHeight) { app.li = null; app.rIndice(l); } }, 80); if (si) { app.forceUpdate(); return; } document.body.classList.remove('mp-esc');
    var H = host.clientHeight || innerHeight, V = innerWidth, movil = V < 600 || H >= 480, e = movil ? Math.min(H / 755, V / 390) : Math.min(1, (H - 24) / 755), w = movil ? Math.min(V < 600 ? 520 : V / e, V / e) : 390, aire = Math.max(0, Math.floor((H - 755 * e) / 2));
    MTC.ancho = Math.round(w); MTC.eM = e; marco.style.width = w + 'px'; marco.style.transform = 'scale(' + e + ')'; marco.style.borderRadius = movil ? 0 : '28px'; marco.style.marginTop = (movil ? aire : 12) + 'px'; app.forceUpdate();
  }
  document.addEventListener('keydown', function (e) {
    if (!MTC.abierto) return; if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!$('hoja').hidden) cierraHoja(); else if (app.state.comp || app.state.alt) app.setState({ comp: false, alt: false }); else if (app.state.pan === 'lista') app.setState({ pan: 'player' }); else MTC.cierra(); return; }
    if (e.key === 'Tab') { var L = Array.prototype.filter.call(($('hoja').hidden ? host : $('hoja')).querySelectorAll('button,input'), function (b) { return b.offsetParent && !b.closest('[hidden]'); }), a = L[0], z = L[L.length - 1]; if (!L.length) return; if (!host.contains(document.activeElement)) { a.focus(); e.preventDefault(); } else if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); } }
  }, true);
  app = MTC.app = new App({}); Object.assign(app.state, { pan: 'ficha', modo: 'portada', mt: 1, t: 0, suena: false }); app.r.activo = false; MPR.monta(app, marco); host.querySelectorAll('[data-t]').forEach(function (x) { if (x.dataset.t === 'alt') x.alt = MP_T(x.alt); else if (x.dataset.t === 'aria') x.setAttribute('aria-label', MP_T(x.getAttribute('aria-label'))); else x.textContent = MP_T(x.textContent); });
  addEventListener('resize', mide); addEventListener('orientationchange', mide);
})();
