const API_URL = 'http://localhost:3000';

// ===== CONTROLE DE ABAS =====
document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

// ===== STATUS DA API =====
function setApiStatus(online) {
  const badge = document.getElementById('api-status');
  badge.textContent = online ? 'API Online (porta 3000)' : 'API Offline - ligue o backend';
  badge.className = `badge ${online ? 'online' : 'offline'}`;
}

function parseResultado(texto) {
  const limpo = texto.trim();
  if (!limpo) return null;
  const numeros = limpo
    .split(',')
    .map((n) => Number(n.trim()))
    .filter((n) => !Number.isNaN(n));
  return numeros.length ? numeros : null;
}

// ==========================================
// MÓDULO 1: TASKS (GET, POST, PUT, PATCH, DELETE)
// ==========================================
const taskForm = document.getElementById('task-form');
const taskIdInput = document.getElementById('task-id');
const taskDescInput = document.getElementById('task-descricao');
const taskInicioInput = document.getElementById('task-inicio');
const taskFimInput = document.getElementById('task-fim');
const taskStatusInput = document.getElementById('task-status');
const taskResultadoInput = document.getElementById('task-resultado');
const taskExtraFields = document.getElementById('task-extra-fields');
const taskSubmitBtn = document.getElementById('task-submit-btn');
const taskCancelBtn = document.getElementById('task-cancel-btn');
const tasksList = document.getElementById('tasks-list');

async function carregarTasks() {
  try {
    const res = await fetch(`${API_URL}/tasks`);
    if (!res.ok) throw new Error('Erro ao buscar tasks');
    const tasks = await res.json();
    setApiStatus(true);
    renderTasks(tasks);
  } catch (err) {
    setApiStatus(false);
    tasksList.innerHTML = '<div class="card empty">Não foi possível conectar ao backend em localhost:3000.</div>';
  }
}

function renderTasks(tasks) {
  if (!tasks.length) {
    tasksList.innerHTML = '<div class="card empty">Nenhuma tarefa cadastrada ainda.</div>';
    return;
  }

  tasksList.innerHTML = '';
  tasks.forEach((task) => {
    const card = document.createElement('div');
    card.className = 'card item-card';

    const resultadoTxt = Array.isArray(task.resultado) ? `[${task.resultado.join(', ')}]` : 'null';

    card.innerHTML = `
      <div class="item-info">
        <h3>${task.descricao}</h3>
        <div class="item-meta">
          ID: ${task.id} | Intervalo: ${task.inicio} → ${task.fim} |
          Status: <strong>${task.status ?? 'Pendente'}</strong> |
          Resultado: ${resultadoTxt}
        </div>
      </div>
      <div class="item-actions">
        <button class="btn success" data-action="patch">Alternar Status (PATCH)</button>
        <button class="btn warning" data-action="edit">Editar (PUT)</button>
        <button class="btn danger" data-action="delete">Remover (DELETE)</button>
      </div>
    `;

    card.querySelector('[data-action="patch"]').addEventListener('click', () => alternarStatusTask(task));
    card.querySelector('[data-action="edit"]').addEventListener('click', () => preencherEdicaoTask(task));
    card.querySelector('[data-action="delete"]').addEventListener('click', () => removerTask(task.id));

    tasksList.appendChild(card);
  });
}

taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = taskIdInput.value;

  const payloadBase = {
    descricao: taskDescInput.value.trim(),
    inicio: Number(taskInicioInput.value),
    fim: Number(taskFimInput.value),
  };

  if (id) {
    // PUT - atualização completa
    await fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payloadBase,
        status: taskStatusInput.value,
        resultado: parseResultado(taskResultadoInput.value),
      }),
    });
  } else {
    // POST - criação
    await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadBase),
    });
  }

  resetTaskForm();
  await carregarTasks();
});

async function alternarStatusTask(task) {
  const proximoStatus = task.status === 'Concluída' ? 'Pendente' : 'Concluída';
  await fetch(`${API_URL}/tasks/${task.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: proximoStatus }),
  });
  await carregarTasks();
}

function preencherEdicaoTask(task) {
  taskIdInput.value = task.id;
  taskDescInput.value = task.descricao;
  taskInicioInput.value = task.inicio;
  taskFimInput.value = task.fim;
  taskStatusInput.value = task.status || 'Pendente';
  taskResultadoInput.value = Array.isArray(task.resultado) ? task.resultado.join(', ') : '';

  taskExtraFields.classList.remove('hidden');
  taskCancelBtn.classList.remove('hidden');
  taskSubmitBtn.textContent = 'Salvar Alterações (PUT)';
}

function resetTaskForm() {
  taskForm.reset();
  taskIdInput.value = '';
  taskExtraFields.classList.add('hidden');
  taskCancelBtn.classList.add('hidden');
  taskSubmitBtn.textContent = 'Criar Tarefa (POST)';
}

taskCancelBtn.addEventListener('click', resetTaskForm);

async function removerTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, { method: 'DELETE' });
  await carregarTasks();
}

// ==========================================
// MÓDULO 2: SENSORES (GET, POST, PUT, PATCH, DELETE)
// ==========================================
const sensorForm = document.getElementById('sensor-form');
const sensorIdInput = document.getElementById('sensor-id');
const sensorNomeInput = document.getElementById('sensor-nome');
const sensorTipoInput = document.getElementById('sensor-tipo');
const sensorPinoInput = document.getElementById('sensor-pino');
const sensorAtivoInput = document.getElementById('sensor-ativo');
const sensorExtraFields = document.getElementById('sensor-extra-fields');
const sensorSubmitBtn = document.getElementById('sensor-submit-btn');
const sensorCancelBtn = document.getElementById('sensor-cancel-btn');
const sensoresList = document.getElementById('sensores-list');

async function carregarSensores() {
  try {
    const res = await fetch(`${API_URL}/sensores`);
    if (!res.ok) throw new Error('Erro ao buscar sensores');
    const sensores = await res.json();
    setApiStatus(true);
    renderSensores(sensores);
  } catch (err) {
    setApiStatus(false);
    sensoresList.innerHTML = '<div class="card empty">Não foi possível conectar ao backend em localhost:3000.</div>';
  }
}

function renderSensores(sensores) {
  if (!sensores.length) {
    sensoresList.innerHTML = '<div class="card empty">Nenhum sensor cadastrado ainda.</div>';
    return;
  }

  sensoresList.innerHTML = '';
  sensores.forEach((sensor) => {
    const card = document.createElement('div');
    card.className = 'card item-card';

    card.innerHTML = `
      <div class="item-info">
        <h3>${sensor.nome}</h3>
        <div class="item-meta">
          ID: ${sensor.id} | Tipo: ${sensor.tipo} | Pino: ${sensor.pino} |
          Estado: <strong>${sensor.ativo ? 'Ativo' : 'Inativo'}</strong>
        </div>
      </div>
      <div class="item-actions">
        <button class="btn success" data-action="patch">Ligar/Desligar (PATCH)</button>
        <button class="btn warning" data-action="edit">Editar (PUT)</button>
        <button class="btn danger" data-action="delete">Remover (DELETE)</button>
      </div>
    `;

    card.querySelector('[data-action="patch"]').addEventListener('click', () => alternarSensor(sensor));
    card.querySelector('[data-action="edit"]').addEventListener('click', () => preencherEdicaoSensor(sensor));
    card.querySelector('[data-action="delete"]').addEventListener('click', () => removerSensor(sensor.id));

    sensoresList.appendChild(card);
  });
}

sensorForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = sensorIdInput.value;

  const payloadBase = {
    nome: sensorNomeInput.value.trim(),
    tipo: sensorTipoInput.value.trim(),
    pino: Number(sensorPinoInput.value),
  };

  if (id) {
    await fetch(`${API_URL}/sensores/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payloadBase, ativo: sensorAtivoInput.checked }),
    });
  } else {
    await fetch(`${API_URL}/sensores`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payloadBase),
    });
  }

  resetSensorForm();
  await carregarSensores();
});

async function alternarSensor(sensor) {
  await fetch(`${API_URL}/sensores/${sensor.id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ativo: !sensor.ativo }),
  });
  await carregarSensores();
}

function preencherEdicaoSensor(sensor) {
  sensorIdInput.value = sensor.id;
  sensorNomeInput.value = sensor.nome;
  sensorTipoInput.value = sensor.tipo;
  sensorPinoInput.value = sensor.pino;
  sensorAtivoInput.checked = Boolean(sensor.ativo);

  sensorExtraFields.classList.remove('hidden');
  sensorCancelBtn.classList.remove('hidden');
  sensorSubmitBtn.textContent = 'Salvar Alterações (PUT)';
}

function resetSensorForm() {
  sensorForm.reset();
  sensorIdInput.value = '';
  sensorExtraFields.classList.add('hidden');
  sensorCancelBtn.classList.add('hidden');
  sensorSubmitBtn.textContent = 'Criar Sensor (POST)';
}

sensorCancelBtn.addEventListener('click', resetSensorForm);

async function removerSensor(id) {
  await fetch(`${API_URL}/sensores/${id}`, { method: 'DELETE' });
  await carregarSensores();
}

// Carrega as duas listas ao abrir a página
carregarTasks();
carregarSensores();