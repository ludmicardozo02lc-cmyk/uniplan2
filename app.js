// Cargar datos iniciales de LocalStorage
let subjects = JSON.parse(localStorage.getItem('uniplan_data')) || [];

const examForm = document.getElementById('exam-form');
const subjectsList = document.getElementById('subjects-list');
const totalSubjectsEl = document.getElementById('total-subjects');
const nextExamTitleEl = document.getElementById('next-exam-title');
const countdownEl = document.getElementById('countdown');
const themeToggle = document.getElementById('theme-toggle');

// Guardar en LocalStorage
function saveToLocalStorage() {
    localStorage.setItem('uniplan_data', JSON.stringify(subjects));
    render();
}

// Calcular días restantes
function getDaysRemaining(dateString) {
    const today = new Date();
    const examDate = new Date(dateString);
    const diffTime = examDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Renderizar la interfaz
function render() {
    subjectsList.innerHTML = '';
    totalSubjectsEl.textContent = subjects.length;

    // Ordenar por fecha más cercana
    subjects.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (subjects.length > 0) {
        const nextExam = subjects[0];
        nextExamTitleEl.textContent = nextExam.name;
        const days = getDaysRemaining(nextExam.date);
        countdownEl.textContent = days >= 0 ? `${days} días restantes` : "¡Ya pasó!";
    } else {
        nextExamTitleEl.textContent = "Ninguno";
        countdownEl.textContent = "-- días restantes";
    }

    subjects.forEach((sub, index) => {
        const div = document.createElement('div');
        div.className = 'subject-item';
        div.innerHTML = `
            <div>
                <strong>${sub.name}</strong> - ${sub.date}
            </div>
            <button onclick="deleteSubject(${index})" style="background: #ef4444;"><i class="fas fa-trash"></i></button>
        `;
        subjectsList.appendChild(div);
    });
}

// Agregar Materia
examForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('subject-name').value;
    const date = document.getElementById('exam-date').value;

    subjects.push({ name, date });
    saveToLocalStorage();
    examForm.reset();
});

// Eliminar Materia
window.deleteSubject = function(index) {
    subjects.splice(index, 1);
    saveToLocalStorage();
}

// Modo Oscuro
themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.body.removeAttribute('data-theme');
    } else {
        document.body.setAttribute('data-theme', 'dark');
    }
});

// Ejecutar al iniciar
render();