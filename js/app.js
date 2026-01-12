let agendas = JSON.parse(localStorage.getItem('agendas')) || [];
let quill = new Quill('#editor', { theme: 'snow' });

function openForm() {
  document.getElementById('agendaForm').style.display = 'block';
}
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}

function closeForm() {
  document.getElementById('agendaForm').style.display = 'none';
}

function saveAgenda() {
  const agenda = {
    id: Date.now(),
    title: title.value,
    date: date.value,
    time: time.value,
    location: location.value,
    reminder: reminder.value,
    description: quill.root.innerHTML,
    status: 'belum'
  };

  agendas.push(agenda);
  localStorage.setItem('agendas', JSON.stringify(agendas));
  scheduleNotification(agenda);
  render();
  closeForm();
}

function render(list = agendas) {
  agendaList.innerHTML = '';
  list.forEach(a => {
    const li = document.createElement('li');
    li.innerHTML = `
      <b>${a.title}</b><br>
      ${a.date} ${a.time}<br>
      <button onclick="toggleStatus(${a.id})">✔</button>
      <button onclick="deleteAgenda(${a.id})">🗑</button>
    `;
    agendaList.appendChild(li);
  });
}

function deleteAgenda(id) {
  if (confirm('Hapus agenda?')) {
    agendas = agendas.filter(a => a.id !== id);
    localStorage.setItem('agendas', JSON.stringify(agendas));
    render();
  }
}

function toggleStatus(id) {
  agendas = agendas.map(a => {
    if (a.id === id) a.status = a.status === 'belum' ? 'selesai' : 'belum';
    return a;
  });
  localStorage.setItem('agendas', JSON.stringify(agendas));
  render();
}

function searchAgenda() {
  const q = search.value.toLowerCase();
  render(agendas.filter(a => a.title.toLowerCase().includes(q)));
}

function filterAgenda(type) {
  if (type === 'today') {
    const t = new Date().toISOString().slice(0,10);
    render(agendas.filter(a => a.date === t));
  } else if (type === 'done') {
    render(agendas.filter(a => a.status === 'selesai'));
  } else {
    render();
  }
}

function scheduleNotification(a) {
  if (!('Notification' in window)) return;
  Notification.requestPermission();

  const target = new Date(`${a.date}T${a.time}`);
  target.setMinutes(target.getMinutes() - a.reminder);

  const delay = target - new Date();
  if (delay > 0) {
    setTimeout(() => {
      new Notification('Pengingat Agenda', {
        body: a.title
      });
    }, delay);
  }
}

setInterval(() => {
  clock.innerText = new Date().toLocaleTimeString();
}, 1000);

render();
