/**
 * PYTHON COURSE DAY 4 - Interactive Features
 * Proyecto Final
 */

// ===================================
// STATE MANAGEMENT
// ===================================
const state = {
    progress: 0,
    projects: {
        1: false,
        2: false
    }
};

function loadProgress() {
    const saved = localStorage.getItem('pythonDay4Progress');
    if (saved) {
        const savedState = JSON.parse(saved);
        state.projects = savedState.projects || state.projects;
        updateProgress();
    }
}

function saveProgress() {
    localStorage.setItem('pythonDay4Progress', JSON.stringify(state));
}

// ===================================
// PROGRESS TRACKING
// ===================================
function updateProgress() {
    const totalProjects = Object.keys(state.projects).length;
    const completed = Object.values(state.projects).filter(p => p).length;
    const percentage = Math.round((completed / totalProjects) * 100);

    state.progress = percentage;

    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const footerProgress = document.getElementById('footerProgress');

    if (progressFill) progressFill.style.width = percentage + '%';
    if (progressText) progressText.textContent = percentage + '% completado';
    if (footerProgress) footerProgress.textContent = percentage + '%';

    saveProgress();

    if (percentage === 100) {
        showCelebration();
    }
}

function markProjectComplete(projectNum) {
    state.projects[projectNum] = true;
    updateProgress();

    // Show confirmation
    const confirmation = document.createElement('div');
    confirmation.className = 'info-box info-success';
    confirmation.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        z-index: 10000;
        max-width: 400px;
        animation: fadeIn 0.3s ease-out;
    `;
    confirmation.innerHTML = `
        <div class="info-icon">✅</div>
        <div class="info-content">
            <strong>¡Proyecto ${projectNum} Completado!</strong>
            <p>Has marcado este proyecto como completado. ¡Excelente trabajo!</p>
        </div>
    `;

    document.body.appendChild(confirmation);

    setTimeout(() => {
        confirmation.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => confirmation.remove(), 300);
    }, 3000);
}

function showCelebration() {
    const celebration = document.createElement('div');
    celebration.className = 'celebration-overlay';
    celebration.innerHTML = `
        <div class="celebration-content">
            <div class="celebration-icon">🎉</div>
            <h2>¡CURSO COMPLETADO!</h2>
            <p style="font-size: 1.2rem; margin: 1rem 0;">Has terminado todos los proyectos del curso.</p>
            <p>¡Felicitaciones! Ahora eres un programador de Python.</p>
            <button class="btn btn-primary btn-large" onclick="this.parentElement.parentElement.remove()">
                <span>🏆</span> ¡Genial!
            </button>
        </div>
    `;

    celebration.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;

    const content = celebration.querySelector('.celebration-content');
    content.style.cssText = `
        background: var(--bg-secondary);
        padding: 3rem;
        border-radius: var(--radius-xl);
        text-align: center;
        box-shadow: var(--shadow-lg);
        animation: slideUp 0.5s ease-out;
    `;

    content.querySelector('.celebration-icon').style.cssText = `
        font-size: 5rem;
        margin-bottom: 1rem;
    `;

    document.body.appendChild(celebration);
}

// ===================================
// NAVIGATION & SCROLL
// ===================================
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const navbar = document.getElementById('navbar');
    const progressTracker = document.getElementById('progressTracker');

    if (currentScroll > 600) {
        navbar?.classList.add('visible');
        progressTracker?.classList.add('visible');
    } else {
        navbar?.classList.remove('visible');
        progressTracker?.classList.remove('visible');
    }

    lastScroll = currentScroll;
});

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
});

// ===================================
// CODE COPY
// ===================================
function copyCode(button) {
    const codeBlock = button.closest('.code-block');
    const code = codeBlock.querySelector('code').textContent;

    navigator.clipboard.writeText(code).then(() => {
        const originalText = button.textContent;
        button.textContent = '✅ Copiado!';
        button.style.background = 'var(--success-color)';
        button.style.color = 'white';
        button.style.borderColor = 'var(--success-color)';

        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
            button.style.color = '';
            button.style.borderColor = '';
        }, 2000);
    }).catch(err => {
        console.error('Error copying code:', err);
        alert('No se pudo copiar el código');
    });
}

// ===================================
// MODAL
// ===================================
function createModal({ title, content }) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close" onclick="closeModal()">✕</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    const style = document.createElement('style');
    style.textContent = `
        .modal-overlay {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.9);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease-out;
            padding: var(--spacing-md);
        }
        
        .modal-content {
            background: var(--bg-secondary);
            border-radius: var(--radius-lg);
            max-width: 800px;
            width: 100%;
            max-height: 90vh;
            overflow-y: auto;
            box-shadow: var(--shadow-lg);
            animation: slideUp 0.4s ease-out;
        }
        
        .modal-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--spacing-lg);
            border-bottom: 1px solid var(--bg-tertiary);
        }
        
        .modal-header h3 {
            font-size: 1.5rem;
            color: var(--primary-light);
        }
        
        .modal-close {
            background: transparent;
            border: none;
            font-size: 1.5rem;
            color: var(--text-muted);
            cursor: pointer;
            padding: 0.5rem;
            transition: color 0.3s ease;
        }
        
        .modal-close:hover {
            color: var(--error-color);
        }
        
        .modal-body {
            padding: var(--spacing-lg);
        }
        
        .modal-actions {
            display: flex;
            gap: var(--spacing-sm);
            justify-content: flex-end;
            margin-top: var(--spacing-lg);
        }
    `;

    if (!document.querySelector('#modal-styles')) {
        style.id = 'modal-styles';
        document.head.appendChild(style);
    }

    return modal;
}

function closeModal() {
    const modalContainer = document.getElementById('modalContainer');
    if (modalContainer) {
        modalContainer.innerHTML = '';
    }
}

// ===================================
// UTILITIES
// ===================================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ===================================
// INITIALIZATION
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🐍 Python Course Day 4 - Proyecto Final Loaded');

    loadProgress();
    updateProgress();

    setTimeout(() => {
        if (state.progress === 0) {
            console.log('¡Último día! Completa los proyectos finales 🚀');
        }
    }, 1000);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
