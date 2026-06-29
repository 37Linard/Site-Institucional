const AGENDA_KEY = 'imp_consultas';

const ESPECIALIDADES = [
  { id: 'cardio', nome: 'Cardiologia', medicos: ['Dr. Carlos Eduardo', 'Dra. Silvia Ramos'] },
  { id: 'neuro', nome: 'Neurologia', medicos: ['Dra. Ana Paula Melo'] },
  { id: 'orto', nome: 'Ortopedia', medicos: ['Dr. Ricardo Fonseca', 'Dr. Paulo Mendes'] },
  { id: 'ped', nome: 'Pediatria', medicos: ['Dra. Fernanda Lima'] },
  { id: 'gine', nome: 'Ginecologia', medicos: ['Dra. Camila Torres', 'Dra. Helena Costa'] },
  { id: 'oftal', nome: 'Oftalmologia', medicos: ['Dr. Marcos Freitas'] },
  { id: 'endo', nome: 'Endocrinologia', medicos: ['Dra. Renata Borges'] },
  { id: 'dermato', nome: 'Dermatologia', medicos: ['Dra. Juliana Moura', 'Dr. André Pinto'] },
];

const HORARIOS_BASE = ['07:00','07:30','08:00','08:30','09:00','09:30','10:00','10:30','11:00','11:30','13:00','13:30','14:00','14:30','15:00','15:30','16:00','16:30','17:00','17:30'];

function getAllConsultas() {
  return JSON.parse(localStorage.getItem(AGENDA_KEY) || '[]');
}

function getConsultasByUser(cpf) {
  return getAllConsultas().filter(c => c.cpf === cpf).sort((a, b) => new Date(b.criadoEm) - new Date(a.criadoEm));
}

function getHorariosDisponiveis(data, medicoNome) {
  const ocupados = getAllConsultas()
    .filter(c => c.data === data && c.medico === medicoNome && c.status !== 'cancelada')
    .map(c => c.horario);
  return HORARIOS_BASE.filter(h => !ocupados.includes(h));
}

function agendarConsulta({ cpf, paciente, especialidade, medico, data, horario, tipo }) {
  const consultas = getAllConsultas();
  const conflito = consultas.find(c => c.cpf === cpf && c.data === data && c.horario === horario && c.status !== 'cancelada');
  if (conflito) return { ok: false, msg: 'Você já tem uma consulta nesse horário.' };

  const id = 'IMP' + Date.now();
  consultas.push({ id, cpf, paciente, especialidade, medico, data, horario, tipo, status: 'confirmada', criadoEm: new Date().toISOString() });
  localStorage.setItem(AGENDA_KEY, JSON.stringify(consultas));
  return { ok: true, id };
}

function cancelarConsulta(id, cpf) {
  const consultas = getAllConsultas();
  const idx = consultas.findIndex(c => c.id === id && c.cpf === cpf);
  if (idx === -1) return { ok: false, msg: 'Consulta não encontrada.' };
  consultas[idx].status = 'cancelada';
  localStorage.setItem(AGENDA_KEY, JSON.stringify(consultas));
  return { ok: true };
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const [y, m, d] = dateStr.split('-');
  return `${d}/${m}/${y}`;
}

function statusBadge(status) {
  const map = {
    confirmada: '<span class="badge badge-green">Confirmada</span>',
    cancelada: '<span class="badge badge-red">Cancelada</span>',
    realizada: '<span class="badge badge-gray">Realizada</span>',
  };
  return map[status] || status;
}
