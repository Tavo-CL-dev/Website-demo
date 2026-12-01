const root = document.querySelector("#page-root");
const navLinks = [...document.querySelectorAll(".nav-link")];
const breadcrumb = document.querySelector("#breadcrumb-current");
const modal = document.querySelector("#study-modal");
const toast = document.querySelector("#toast");
let toastTimer;

const studies = [
  { code: "EST-026", name: "Hábitos de compra online", client: "Retail Group", platform: "Tesi-Gandia", status: "Activo", completes: 684, target: 1200, icon: "H", tone: "" },
  { code: "EST-024", name: "Experiencia bancaria", client: "Finanzas Uno", platform: "Qualtrics", status: "Activo", completes: 412, target: 800, icon: "E", tone: "blue" },
  { code: "EST-023", name: "Consumo sustentable", client: "Natura Chile", platform: "Tesi-Gandia", status: "Pausado", completes: 298, target: 500, icon: "C", tone: "green" },
  { code: "EST-021", name: "Uso de servicios de streaming", client: "Media Lab", platform: "SurveyMonkey", status: "Activo", completes: 930, target: 1000, icon: "U", tone: "orange" },
  { code: "EST-019", name: "Hábitos de alimentación", client: "Alimentos Sur", platform: "Tesi-Gandia", status: "Cerrado", completes: 600, target: 600, icon: "H", tone: "blue" },
];

const panelists = [
  { initials: "VF", name: "Valentina Fuentes", email: "valentina.fuentes@correo.cl", region: "Metropolitana", age: 28, profile: 92, status: "Activa", tone: "avatar-purple" },
  { initials: "MR", name: "Matías Rojas", email: "matias.rojas@correo.cl", region: "Valparaíso", age: 34, profile: 76, status: "Activa", tone: "avatar-blue" },
  { initials: "CS", name: "Catalina Soto", email: "catalina.soto@correo.cl", region: "Biobío", age: 41, profile: 100, status: "Activa", tone: "avatar-green" },
  { initials: "AG", name: "Andrés González", email: "andres.gonzalez@correo.cl", region: "Metropolitana", age: 25, profile: 58, status: "En revisión", tone: "avatar-orange" },
  { initials: "PM", name: "Paula Morales", email: "paula.morales@correo.cl", region: "Coquimbo", age: 52, profile: 84, status: "Activa", tone: "avatar-pink" },
];

function heading(kicker, title, description, actions = "") {
  return `<div class="page-heading"><div><span class="eyebrow">${kicker}</span><h1>${title}</h1><p>${description}</p></div><div class="heading-actions">${actions}</div></div>`;
}

function statCard(label, value, trend, foot, icon, tone, trendClass = "") {
  return `<article class="stat-card"><div class="stat-top"><span>${label}</span><span class="stat-icon ${tone}">${icon}</span></div><div class="stat-number"><strong>${value}</strong><span class="trend ${trendClass}">${trend}</span></div><div class="stat-foot">${foot}</div></article>`;
}

function dashboard() {
  const bars = [
    [35, 27], [42, 34], [39, 31], [52, 39], [48, 41], [63, 46], [56, 49],
    [71, 58], [66, 52], [82, 64], [73, 61], [89, 72],
  ];
  return `${heading("MARTES, 1 DE DICIEMBRE", "Buenos días, Camila 👋", "Aquí tienes el pulso de tu panel y los estudios en curso.", `<select class="period-select" aria-label="Período"><option>Últimos 30 días</option><option>Últimos 7 días</option><option>Este año</option></select><button class="button button-primary" data-action="new-study"><span class="plus">+</span> Nuevo estudio</button>`)}
    <div class="stats-grid">
      ${statCard("Panelistas activos", "12.486", "+12,8%", "vs. mes anterior", "♧", "purple")}
      ${statCard("Estudios en campo", "8", "+2", "3 requieren atención", "▤", "blue")}
      ${statCard("Completas validadas", "3.842", "+8,4%", "en los últimos 30 días", "✓", "green")}
      ${statCard("Tasa de respuesta", "18,6%", "+2,1%", "promedio del panel", "↗", "orange")}
    </div>
    <div class="dashboard-grid">
      <section class="card chart-card">
        <div class="card-heading"><div><h2>Actividad del panel</h2><p>Completas validadas durante el período</p></div><button class="text-link" data-page="studies">Ver reportes ↗</button></div>
        <div class="chart-summary"><strong>3.842</strong><span>↑ 8,4%</span><small>vs. período anterior</small></div>
        <div class="chart" role="img" aria-label="Gráfico de actividad semanal creciente">${bars.map((bar, i) => `<div class="chart-column" data-label="${["3 nov", "5 nov", "7 nov", "9 nov", "11 nov", "13 nov", "15 nov", "17 nov", "19 nov", "21 nov", "23 nov", "25 nov"][i]}"><i class="chart-bar" style="height:${bar[0]}%"></i><i class="chart-bar dark" style="height:${bar[1]}%"></i></div>`).join("")}</div>
        <div class="chart-legend"><span class="legend-item"><i class="legend-dot"></i>Invitaciones enviadas</span><span class="legend-item"><i class="legend-dot dark"></i>Encuestas completas</span></div>
      </section>
      <section class="card study-list-card">
        <div class="card-heading"><div><h2>Estudios activos</h2><p>Avance de campo en tiempo real</p></div><button class="text-link" data-page="studies">Ver todos →</button></div>
        <div class="study-list">
          ${studies.filter(s => s.status === "Activo").slice(0, 4).map(s => `<div class="study-row"><div class="study-name"><span class="study-initial ${s.tone}">${s.icon}</span><span class="study-name-text"><strong>${s.name}</strong><small>${s.code} · ${s.client}</small></span></div><div class="study-progress"><div class="progress-track"><div class="progress-fill ${s.completes / s.target > .8 ? "green" : ""}" style="width:${Math.round(s.completes / s.target * 100)}%"></div></div><div class="progress-meta"><span>${s.completes} / ${s.target}</span><span>${Math.round(s.completes / s.target * 100)}%</span></div></div></div>`).join("")}
        </div>
      </section>
    </div>
    <div class="bottom-grid">
      <section class="card quota-card">
        <div class="card-heading"><div><h2>Cuotas por segmento</h2><p>EST-026 · Hábitos de compra online</p></div><button class="text-link" data-page="studies">Ver estudio →</button></div>
        <div class="quota-table-wrap"><table class="quota-table"><thead><tr><th>Segmento</th><th>Completas / meta</th><th>Avance</th><th>Estado</th></tr></thead><tbody>
          <tr><td><span class="segment-label"><i class="segment-dot"></i>Mujer · 18–34 años</span></td><td>248 / 300</td><td><div class="quota-cell"><span class="progress-track"><span class="progress-fill" style="width:83%;display:block"></span></span>83%</div></td><td><span class="status-pill status-active">Abierta</span></td></tr>
          <tr><td><span class="segment-label"><i class="segment-dot blue"></i>Hombre · 18–34 años</span></td><td>300 / 300</td><td><div class="quota-cell"><span class="progress-track"><span class="progress-fill green" style="width:100%;display:block"></span></span>100%</div></td><td><span class="status-pill status-closed">Completa</span></td></tr>
          <tr><td><span class="segment-label"><i class="segment-dot orange"></i>Mujer · 35–54 años</span></td><td>136 / 250</td><td><div class="quota-cell"><span class="progress-track"><span class="progress-fill amber" style="width:54%;display:block"></span></span>54%</div></td><td><span class="status-pill status-active">Prioritaria</span></td></tr>
          <tr><td><span class="segment-label"><i class="segment-dot"></i>Hombre · 35–54 años</span></td><td>92 / 200</td><td><div class="quota-cell"><span class="progress-track"><span class="progress-fill" style="width:46%;display:block"></span></span>46%</div></td><td><span class="status-pill status-active">Abierta</span></td></tr>
        </tbody></table></div>
      </section>
      <section class="card activity-card">
        <div class="card-heading"><div><h2>Actividad reciente</h2><p>Últimos movimientos del panel</p></div><button class="text-link" data-page="invitations">Ver actividad →</button></div>
        <div class="activity-list">
          <div class="activity-item"><span class="activity-mark green">✓</span><div class="activity-copy"><strong>268 completas validadas</strong> en Hábitos de compra online<small>Hace 12 minutos · Integración Tesi-Gandia</small></div></div>
          <div class="activity-item"><span class="activity-mark">➤</span><div class="activity-copy"><strong>Nueva tanda enviada</strong> a 1.250 panelistas elegibles<small>Hace 48 minutos · EST-026</small></div></div>
          <div class="activity-item"><span class="activity-mark orange">✳</span><div class="activity-copy"><strong>Sorteo mensual preparado</strong> 842 participaciones en lista<small>Hoy, 09:14 · Sorteo de noviembre</small></div></div>
        </div>
      </section>
    </div>`;
}

function studiesPage() {
  const rows = studies.map(s => {
    const pct = s.target ? Math.round(s.completes / s.target * 100) : 0;
    const statusClass = s.status === "Activo" ? "status-active" : s.status === "Pausado" ? "status-paused" : "status-closed";
    const sample = s.target ? `${s.completes} / ${s.target}` : "Por configurar";
    return `<tr><td><span class="study-name"><span class="study-initial ${s.tone}">${s.icon}</span><span class="study-name-text"><strong>${s.name}</strong><small>${s.code}</small></span></span></td><td>${s.client}</td><td>${s.platform || (s.status === "Borrador" ? "Por configurar" : "Qualtrics")}</td><td><div class="inline-meter"><span class="progress-track"><span class="progress-fill ${pct >= 90 ? "green" : ""}" style="width:${pct}%;display:block"></span></span>${sample}</div></td><td><span class="status-pill ${statusClass}">${s.status}</span></td><td><button class="table-actions" data-action="study-detail">Ver detalle</button></td></tr>`;
  }).join("");
  return `${heading("GESTIÓN DE CAMPO", "Estudios", "Configura muestras, cuotas y tandas de invitación desde un mismo lugar.", `<button class="button button-secondary" data-action="export">↓ Exportar</button><button class="button button-primary" data-action="new-study"><span class="plus">+</span> Nuevo estudio</button>`)}
    <div class="overview-cards"><div class="mini-stat"><span>En campo</span><strong>8</strong></div><div class="mini-stat"><span>Completas validadas</span><strong>3.842</strong></div><div class="mini-stat"><span>Cuotas abiertas</span><strong>24 <small style="font-size:9px;color:#9297a7">de 31</small></strong></div></div>
    <div class="notice-card"><span class="notice-symbol">✦</span><span><strong>Reclutamiento progresivo activo.</strong> Las invitaciones se priorizan en segmentos con cuotas abiertas y se pausan al alcanzar su meta.</span></div>
    <section class="card data-card"><div class="table-wrap"><table class="data-table searchable-table"><thead><tr><th>Estudio</th><th>Cliente</th><th>Plataforma</th><th>Completas</th><th>Estado</th><th></th></tr></thead><tbody>${rows}</tbody></table></div><div class="table-note">Mostrando ${studies.length} de ${8 + studies.filter(s => s.status === "Borrador").length} estudios · Datos de ejemplo para visualización</div></section>`;
}

function panelistsPage() {
  const rows = panelists.map(p => `<tr><td><span class="person-cell"><span class="avatar ${p.tone}">${p.initials}</span><span class="person-details"><strong>${p.name}</strong><small>${p.email}</small></span></span></td><td>${p.age}</td><td>${p.region}</td><td><div class="inline-meter"><span class="progress-track"><span class="progress-fill ${p.profile >= 90 ? "green" : ""}" style="width:${p.profile}%;display:block"></span></span>${p.profile}%</div></td><td><span class="status-pill ${p.status === "Activa" ? "status-active" : "status-paused"}">${p.status}</span></td><td><button class="table-actions" data-action="panelist-detail">Ver perfil</button></td></tr>`).join("");
  return `${heading("COMUNIDAD", "Panelistas", "Administra una comunidad voluntaria con perfiles progresivos y consentimiento trazable.", `<button class="button button-secondary" data-action="export">↓ Exportar lista</button><button class="button button-primary" data-action="invite">＋ Invitar panelistas</button>`)}
    <div class="overview-cards"><div class="mini-stat"><span>Panelistas registrados</span><strong>12.486</strong></div><div class="mini-stat"><span>Perfiles completos</span><strong>8.914</strong></div><div class="mini-stat"><span>Altas este mes</span><strong>+1.204</strong></div></div>
    <section class="card data-card"><div class="table-wrap"><table class="data-table searchable-table"><thead><tr><th>Panelista</th><th>Edad</th><th>Región</th><th>Perfil</th><th>Cuenta</th><th></th></tr></thead><tbody>${rows}</tbody></table></div><div class="table-note">Mostrando 5 de 12.486 panelistas · Datos personales ficticios para demostración</div></section>`;
}

function invitationsPage() {
  return `${heading("RECLUTAMIENTO", "Invitaciones", "Monitorea las tandas, respuestas y límites de frecuencia del panel.", `<button class="button button-secondary" data-action="frequency">Reglas de frecuencia</button><button class="button button-primary" data-action="new-study"><span class="plus">+</span> Programar tanda</button>`)}
    <div class="overview-cards"><div class="mini-stat"><span>Enviadas este mes</span><strong>20.640</strong></div><div class="mini-stat"><span>Tasa de apertura</span><strong>42,8%</strong></div><div class="mini-stat"><span>Frecuencia promedio</span><strong>1,6 <small style="font-size:9px;color:#9297a7">por panelista</small></strong></div></div>
    <section class="card data-card"><div class="card-heading"><div><h2>Tandas recientes</h2><p>El reclutamiento se dirige solo a segmentos con cuotas abiertas</p></div><select class="filter-select"><option>Todos los estudios</option><option>EST-026</option><option>EST-024</option></select></div>
      <div class="table-wrap"><table class="data-table searchable-table"><thead><tr><th>Estudio / tanda</th><th>Enviadas</th><th>Abiertas</th><th>Completas</th><th>Enviada</th><th>Estado</th></tr></thead><tbody>
        <tr><td><strong>EST-026</strong> · Tanda 04</td><td>1.250</td><td>538 <small>(43%)</small></td><td>268</td><td>Hoy, 10:32</td><td><span class="status-pill status-active">En seguimiento</span></td></tr>
        <tr><td><strong>EST-024</strong> · Tanda 03</td><td>860</td><td>361 <small>(42%)</small></td><td>174</td><td>Ayer, 15:20</td><td><span class="status-pill status-active">En seguimiento</span></td></tr>
        <tr><td><strong>EST-023</strong> · Tanda 02</td><td>620</td><td>278 <small>(45%)</small></td><td>112</td><td>28 nov, 11:08</td><td><span class="status-pill status-paused">Pausada</span></td></tr>
        <tr><td><strong>EST-021</strong> · Tanda 06</td><td>430</td><td>209 <small>(49%)</small></td><td>186</td><td>27 nov, 09:44</td><td><span class="status-pill status-closed">Finalizada</span></td></tr>
      </tbody></table></div><div class="table-note">Cada invitación usa un enlace individual seudónimo. Los datos de contacto no se comparten con el proveedor de encuestas.</div></section>`;
}

function drawsPage() {
  return `${heading("INCENTIVOS TRANSPARENTES", "Sorteos y participaciones", "Cada participación nace de una completa validada y queda registrada de forma auditable.", `<button class="button button-primary" data-action="new-draw"><span class="plus">+</span> Crear sorteo</button>`)}
    <div class="overview-cards"><div class="mini-stat"><span>Participaciones generadas</span><strong>4.218</strong></div><div class="mini-stat"><span>Sorteos por cerrar</span><strong>2</strong></div><div class="mini-stat"><span>Premios por entregar</span><strong>1</strong></div></div>
    <div class="notice-card"><span class="notice-symbol">◇</span><span><strong>Sin puntos ni saldos.</strong> Las participaciones se crean únicamente por acciones verificadas: completar una encuesta, actividad mensual o referir a alguien que complete su primera encuesta.</span></div>
    <section class="card data-card"><div class="table-wrap"><table class="data-table searchable-table"><thead><tr><th>Sorteo</th><th>Modalidad</th><th>Participaciones</th><th>Fecha de sorteo</th><th>Estado</th><th></th></tr></thead><tbody>
      <tr><td><strong>Sorteo de noviembre</strong><small style="display:block;margin-top:3px;color:#9da1af">Participación mensual</small></td><td>Permanencia activa</td><td>842</td><td>5 dic 2026</td><td><span class="status-pill status-active">Acumulando</span></td><td><button class="table-actions" data-action="draw-detail">Ver lista</button></td></tr>
      <tr><td><strong>Compra inteligente</strong><small style="display:block;margin-top:3px;color:#9da1af">EST-026 · Retail Group</small></td><td>Por encuesta</td><td>684</td><td>15 dic 2026</td><td><span class="status-pill status-active">Acumulando</span></td><td><button class="table-actions" data-action="draw-detail">Ver lista</button></td></tr>
      <tr><td><strong>Invita y participa</strong><small style="display:block;margin-top:3px;color:#9da1af">Campaña de referidos</small></td><td>Referidos · 1 nivel</td><td>126</td><td>10 dic 2026</td><td><span class="status-pill status-paused">Por cerrar</span></td><td><button class="table-actions" data-action="draw-detail">Ver lista</button></td></tr>
    </tbody></table></div><div class="table-note">La lista de participantes se congela antes del sorteo y sus resultados quedan en el historial.</div></section>`;
}

function memberPage() {
  return `${heading("VISTA DE PANELISTA", "Tu espacio personal", "Así podría verse el portal móvil de autoservicio para quienes forman parte de la comunidad.", `<button class="button button-secondary" data-action="member-help">Ver como panelista ↗</button>`)}
    <div class="member-preview">
      <section class="member-welcome"><span class="eyebrow">MI PANEL</span><h2>¡Hola, Valentina! 👋</h2><p>Hay una nueva oportunidad para compartir tu opinión.</p><div class="member-summary"><div><small>Participaciones en sorteos</small><strong>8</strong></div><div><small>Encuestas completadas</small><strong>12</strong></div></div></section>
      <section class="member-side-card"><h3>Completa tu perfil</h3><div class="profile-completion"><span class="completion-ring"></span><span><strong>¡Vas muy bien!</strong><small>Agrega algunos datos para recibir<br>invitaciones más relevantes.</small></span></div><button class="text-link" style="margin-top:14px">Completar perfil →</button></section>
      <section class="member-section"><div class="member-section-head"><h3>Encuestas disponibles</h3><span class="status-pill status-active">1 nueva</span></div>
        <div class="survey-card"><span class="survey-icon">✳</span><span class="survey-info"><strong>Hábitos de compra online</strong><small>Retail Group · 8 minutos · Participa en un sorteo</small></span><span class="reward-label">1 participación</span><button class="button button-primary" data-action="member-survey">Responder →</button></div>
      </section>
      <section class="member-section"><div class="member-section-head"><h3>Mis últimas participaciones</h3><button class="text-link">Ver historial →</button></div>
        <div class="survey-card"><span class="survey-icon">✓</span><span class="survey-info"><strong>Experiencia bancaria</strong><small>Completada y validada · 28 nov 2026</small></span><span class="status-pill status-active">En sorteo</span></div>
        <div class="survey-card"><span class="survey-icon">✓</span><span class="survey-info"><strong>Consumo sustentable</strong><small>Completada y validada · 19 nov 2026</small></span><span class="status-pill status-active">En sorteo</span></div>
      </section>
      <p class="privacy-note">Tu participación es voluntaria. Puedes actualizar tus datos, ajustar comunicaciones o solicitar la desvinculación desde tu perfil.</p>
    </div>`;
}

function clientsPage() {
  return `${heading("VISTA DE CLIENTE", "Seguimiento de estudios", "Una vista externa con avance y resultados autorizados, sin acceso a datos personales.", `<button class="button button-secondary" data-action="client-help">Portal de cliente ↗</button>`)}
    <div class="client-preview">
      <div class="client-banner"><span class="eyebrow">PORTAL DE CLIENTES · RETAIL GROUP</span><h2>Hola, equipo Retail Group</h2><p>Consulta el avance de tus estudios y sus principales indicadores.</p><span class="privacy-chip">▣ &nbsp;Información agregada · Sin datos identificatorios</span></div>
      <div class="client-stats"><div class="mini-stat"><span>Estudio</span><strong style="font-size:14px">Hábitos de compra online</strong></div><div class="mini-stat"><span>Completas validadas</span><strong>684 <small style="font-size:10px;color:#9297a7">/ 1.200</small></strong></div><div class="mini-stat"><span>Avance de campo</span><strong>57%</strong></div></div>
      <section class="card"><div class="card-heading"><div><h2>Avance de muestra</h2><p>Actualizado hoy, 11:30</p></div><span class="status-pill status-active">En campo</span></div><div class="client-chart" role="img" aria-label="Gráfico de avance de muestra"><span style="height:25%"></span><span style="height:33%"></span><span style="height:31%"></span><span style="height:45%"></span><span style="height:51%"></span><span style="height:57%"></span><span style="height:64%"></span><span style="height:70%"></span><span style="height:79%"></span><span style="height:88%"></span></div><div class="table-wrap"><table class="data-table"><thead><tr><th>Segmento</th><th>Completas</th><th>Meta</th><th>Avance</th><th>Estado</th></tr></thead><tbody><tr><td>Mujer · 18–34 años</td><td>248</td><td>300</td><td>83%</td><td><span class="status-pill status-active">Abierta</span></td></tr><tr><td>Hombre · 18–34 años</td><td>300</td><td>300</td><td>100%</td><td><span class="status-pill status-closed">Completa</span></td></tr><tr><td>Mujer · 35–54 años</td><td>136</td><td>250</td><td>54%</td><td><span class="status-pill status-active">Abierta</span></td></tr></tbody></table></div></section>
      <p class="privacy-note">Los datos se muestran de forma agregada. No se exponen nombres, correos ni respuestas individuales de los panelistas.</p>
    </div>`;
}

function settingsPage() {
  return `${heading("PREFERENCIAS", "Configuración", "Administra las reglas generales que mantienen el panel confiable y respetuoso.", `<button class="button button-primary" data-action="save-settings">Guardar cambios</button>`)}
    <div class="setting-grid">
      <section class="setting-card"><h3>Frecuencia de invitaciones</h3><p>Define límites para evitar la fatiga y repartir oportunidades entre panelistas.</p><div class="setting-row"><span>Máximo de invitaciones por mes</span><strong>4</strong></div><div class="setting-row"><span>Días mínimos entre invitaciones</span><strong>7 días</strong></div><div class="setting-row"><span>Priorizar menor frecuencia histórica</span><button class="switch on" aria-label="Activado"></button></div></section>
      <section class="setting-card"><h3>Perfilamiento progresivo</h3><p>Los módulos son opcionales y se solicitan según las necesidades de investigación.</p><div class="setting-row"><span>Perfil básico complementario</span><button class="switch on" aria-label="Activado"></button></div><div class="setting-row"><span>Recordatorio de datos desactualizados</span><button class="switch on" aria-label="Activado"></button></div></section>
      <section class="setting-card"><h3>Privacidad y consentimientos</h3><p>El consentimiento registra su versión, fecha, hora y medio de aceptación.</p><div class="setting-row"><span>Versión vigente del consentimiento</span><strong>1.2 · 15 oct 2026</strong></div><div class="setting-row"><span>Revisión jurídica de textos</span><span class="status-pill status-paused">Pendiente</span></div></section>
      <section class="setting-card"><h3>Integraciones de encuestas</h3><p>Conecta proveedores externos; los cuestionarios se mantienen alojados fuera del panel.</p><div class="setting-row"><span>Tesi-Gandia</span><span class="status-pill status-active">Conectado</span></div><div class="setting-row"><span>Qualtrics</span><span class="status-pill status-active">Conectado</span></div><div class="setting-row"><span>SurveyMonkey</span><span class="status-pill status-closed">No configurado</span></div></section>
    </div>
    <div class="notice-card" style="margin-top:14px"><span class="notice-symbol">ⓘ</span><span>Esta sección es una representación visual. Los valores, integraciones y textos legales son ilustrativos y requieren validación antes de implementarse.</span></div>`;
}

const pages = {
  dashboard: { title: "Resumen", render: dashboard },
  studies: { title: "Estudios", render: studiesPage },
  panelists: { title: "Panelistas", render: panelistsPage },
  invitations: { title: "Invitaciones", render: invitationsPage },
  draws: { title: "Sorteos e incentivos", render: drawsPage },
  member: { title: "Portal panelista", render: memberPage },
  clients: { title: "Portal de clientes", render: clientsPage },
  settings: { title: "Configuración", render: settingsPage },
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function navigate(page) {
  const selected = pages[page] ? page : "dashboard";
  root.innerHTML = pages[selected].render();
  breadcrumb.textContent = pages[selected].title;
  navLinks.forEach(link => link.classList.toggle("active", link.dataset.page === selected));
  document.querySelector(".sidebar").classList.remove("mobile-open");
  window.location.hash = selected === "dashboard" ? "dashboard" : selected;
}

function openModal() {
  modal.hidden = false;
  modal.querySelector('input[name="name"]').focus();
}

function closeModal() {
  modal.hidden = true;
}

document.addEventListener("click", event => {
  const nav = event.target.closest("[data-page]");
  if (nav) {
    event.preventDefault();
    navigate(nav.dataset.page);
    return;
  }
  const action = event.target.closest("[data-action]")?.dataset.action;
  if (action === "new-study") openModal();
  else if (action === "export") showToast("La exportación estará disponible en una versión conectada al panel.");
  else if (action === "invite") showToast("La convocatoria se configurará cuando se conecte el servicio de correo.");
  else if (action === "new-draw") showToast("La configuración del sorteo se habilitará en una versión funcional.");
  else if (action === "save-settings") showToast("Los ajustes son solo una vista de demostración.");
  else if (action === "study-detail") showToast("La vista de detalle del estudio es parte de la siguiente etapa.");
  else if (action === "panelist-detail") showToast("Los perfiles y datos de esta vista son ficticios.");
  else if (action === "draw-detail") showToast("Las participaciones de ejemplo no corresponden a registros reales.");
  else if (action === "frequency") showToast("Límites ilustrativos: 4 invitaciones al mes y 7 días entre contactos.");
  else if (action === "member-help" || action === "client-help") showToast("Esta vista representa el portal; aún no hay cuentas ni acceso real.");
  else if (action === "member-survey") showToast("El cuestionario se abriría en una plataforma externa.");
  else if (event.target.closest(".modal-close, .modal-cancel") || event.target === modal) closeModal();
  else if (event.target.closest(".banner-close")) event.target.closest(".demo-banner").remove();
  else if (event.target.closest(".notification-button")) showToast("No hay notificaciones nuevas.");
  else if (event.target.closest(".mobile-menu")) document.querySelector(".sidebar").classList.toggle("mobile-open");
  else if (event.target.closest(".switch")) {
    const button = event.target.closest(".switch");
    button.classList.toggle("on");
    button.setAttribute("aria-label", button.classList.contains("on") ? "Activado" : "Desactivado");
  }
});

document.querySelector("#study-form").addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const name = formData.get("name").toString().trim();
  const client = formData.get("client").toString().trim();
  const platform = formData.get("platform").toString();
  const draftCount = studies.filter(study => study.status === "Borrador").length;
  studies.unshift({
    code: `EST-${String(27 + draftCount).padStart(3, "0")}`,
    name,
    client,
    platform,
    status: "Borrador",
    completes: 0,
    target: 0,
    icon: name.charAt(0).toUpperCase(),
    tone: "orange",
  });
  closeModal();
  event.currentTarget.reset();
  navigate("studies");
  showToast(`“${name}” se agregó como borrador temporal de demostración.`);
});

document.querySelector("#global-search").addEventListener("input", event => {
  const query = event.target.value.trim().toLocaleLowerCase("es");
  const rows = [...root.querySelectorAll(".searchable-table tbody tr")];
  if (!rows.length) return;
  let visible = 0;
  rows.forEach(row => {
    const matches = row.textContent.toLocaleLowerCase("es").includes(query);
    row.hidden = !matches;
    if (matches) visible++;
  });
  let empty = root.querySelector(".empty-result");
  if (!visible) {
    if (!empty) {
      empty = document.createElement("div");
      empty.className = "empty-result";
      empty.textContent = "No encontramos resultados para esta búsqueda.";
      root.querySelector(".searchable-table").after(empty);
    }
  } else if (empty) empty.remove();
});

document.querySelector("#study-modal").addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

window.addEventListener("hashchange", () => {
  const requested = window.location.hash.slice(1);
  if (pages[requested]) {
    root.innerHTML = pages[requested].render();
    breadcrumb.textContent = pages[requested].title;
    navLinks.forEach(link => link.classList.toggle("active", link.dataset.page === requested));
  }
});

navigate(pages[window.location.hash.slice(1)] ? window.location.hash.slice(1) : "dashboard");
