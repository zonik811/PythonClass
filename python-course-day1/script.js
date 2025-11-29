/**
 * PYTHON COURSE DAY 1 - Interactive Features
 * Handles progress tracking, navigation, code examples, and exercises
 */

// ===================================
// STATE MANAGEMENT
// ===================================
const state = {
    progress: 0,
    objectives: {
        obj1: false,
        obj2: false,
        obj3: false,
        obj4: false,
        obj5: false
    },
    solutions: {
        1: false,
        2: false,
        3: false,
        4: false,
        5: false
    }
};

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('pythonDay1Progress');
    if (saved) {
        const savedState = JSON.parse(saved);
        state.objectives = savedState.objectives || state.objectives;
        state.solutions = savedState.solutions || state.solutions;

        // Restore checkboxes
        Object.keys(state.objectives).forEach(id => {
            const checkbox = document.getElementById(id);
            if (checkbox) {
                checkbox.checked = state.objectives[id];
            }
        });

        updateProgress();
    }
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('pythonDay1Progress', JSON.stringify(state));
}

// ===================================
// PROGRESS TRACKING
// ===================================
function updateProgress() {
    const checkboxes = document.querySelectorAll('.objective-check input[type="checkbox"]');
    const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
    const total = checkboxes.length;
    const percentage = Math.round((checked / total) * 100);

    state.progress = percentage;

    // Update all progress displays
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const footerProgress = document.getElementById('footerProgress');

    if (progressFill) progressFill.style.width = percentage + '%';
    if (progressText) progressText.textContent = percentage + '% completado';
    if (footerProgress) footerProgress.textContent = percentage + '%';

    // Save state
    checkboxes.forEach(cb => {
        state.objectives[cb.id] = cb.checked;
    });
    saveProgress();

    // Show celebration if 100%
    if (percentage === 100) {
        showCelebration();
    }
}

function showCelebration() {
    // Create confetti effect
    const celebration = document.createElement('div');
    celebration.className = 'celebration-overlay';
    celebration.innerHTML = `
        <div class="celebration-content">
            <div class="celebration-icon">🎉</div>
            <h2>¡Felicitaciones!</h2>
            <p>Has completado todos los objetivos del Día 1</p>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">
                <span>🚀</span> Continuar al Día 2
            </button>
        </div>
    `;

    celebration.style.cssText = `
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
    `;

    document.body.appendChild(celebration);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        celebration.remove();
    }, 5000);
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

// Show/hide navbar and progress tracker on scroll
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    const navbar = document.getElementById('navbar');
    const progressTracker = document.getElementById('progressTracker');

    // Show after hero section
    if (currentScroll > 600) {
        navbar?.classList.add('visible');
        progressTracker?.classList.add('visible');
    } else {
        navbar?.classList.remove('visible');
        progressTracker?.classList.remove('visible');
    }

    lastScroll = currentScroll;
});

// Smooth scroll for nav links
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
// CODE EXAMPLES
// ===================================
const examples = {
    1: {
        title: "Ejemplo 1: Variables",
        code: `# Crear variables
nombre = "Ana"
edad = 15
altura = 1.65
es_estudiante = True

# Imprimir variables
print("Nombre:", nombre)
print("Edad:", edad)
print("Altura:", altura, "metros")
print("¿Es estudiante?:", es_estudiante)

# Cambiar valores
edad = 16
print("Edad actualizada:", edad)`
    },
    2: {
        title: "Ejemplo 2: Tipos de Datos",
        code: `# String (texto)
mensaje = "Hola Python"
print(type(mensaje))  # <class 'str'>

# Integer (entero)
numero = 42
print(type(numero))  # <class 'int'>

# Float (decimal)
precio = 19.99
print(type(precio))  # <class 'float'>

# Boolean (booleano)
activo = True
print(type(activo))  # <class 'bool'>

# Conversiones
texto_numero = "123"
numero_real = int(texto_numero)
print(numero_real + 10)  # 133`
    },
    3: {
        title: "Ejemplo 3: Operadores",
        code: `# Operadores aritméticos
a = 10
b = 3

print("Suma:", a + b)        # 13
print("Resta:", a - b)       # 7
print("Multiplicación:", a * b)  # 30
print("División:", a / b)    # 3.333...
print("División entera:", a // b)  # 3
print("Módulo:", a % b)      # 1
print("Potencia:", a ** b)   # 1000

# Operadores de comparación
print("10 > 3:", a > b)      # True
print("10 == 3:", a == b)    # False
print("10 != 3:", a != b)    # True

# Operadores lógicos
x = True
y = False
print("True and False:", x and y)  # False
print("True or False:", x or y)    # True
print("not True:", not x)          # False`
    }
};

function showExample(exampleNum) {
    const example = examples[exampleNum];
    if (!example) return;

    const modal = createModal({
        title: example.title,
        content: `
            <div class="code-block">
                <div class="code-header">
                    <span class="code-lang">Python</span>
                    <button class="btn-copy" onclick="copyCode(this)">📋 Copiar</button>
                </div>
                <pre><code>${escapeHtml(example.code)}</code></pre>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>
            </div>
        `
    });

    document.getElementById('modalContainer').appendChild(modal);
}

// ===================================
// EXERCISE SOLUTIONS
// ===================================
const solutions = {
    1: `# Ejercicio 1: Saludo Personalizado
nombre = input("¿Cómo te llamas? ")
edad = int(input("¿Cuántos años tienes? "))

print("¡Hola,", nombre + "!")
print("Tienes", edad, "años.")
print("El próximo año tendrás", edad + 1, "años.")`,

    2: `# Ejercicio 2: Calculadora Simple
numero1 = float(input("Ingresa el primer número: "))
numero2 = float(input("Ingresa el segundo número: "))

suma = numero1 + numero2
print("La suma es:", suma)`,

    3: `# Ejercicio 3: Conversor de Temperatura
celsius = float(input("Ingresa la temperatura en Celsius: "))

fahrenheit = celsius * 9/5 + 32
print(celsius, "°C equivale a", fahrenheit, "°F")`,

    4: `# Ejercicio 4: Calculadora de Área
pi = 3.14159
radio = float(input("Ingresa el radio del círculo: "))

area = pi * radio ** 2
print("El área del círculo es:", area)`,

    5: `# Ejercicio 5: Calculadora de Propina
cuenta = float(input("Ingresa el monto de la cuenta: $"))
porcentaje = float(input("Ingresa el porcentaje de propina (ej: 15): "))

propina = cuenta * (porcentaje / 100)
total = cuenta + propina

print("Propina:", "$" + str(propina))
print("Total a pagar:", "$" + str(total))`
};

function toggleSolution(exerciseNum) {
    const solution = solutions[exerciseNum];
    if (!solution) return;

    state.solutions[exerciseNum] = !state.solutions[exerciseNum];
    saveProgress();

    const modal = createModal({
        title: `Solución - Ejercicio ${exerciseNum}`,
        content: `
            <div class="code-block">
                <div class="code-header">
                    <span class="code-lang">Python</span>
                    <button class="btn-copy" onclick="copyCode(this)">📋 Copiar</button>
                </div>
                <pre><code>${escapeHtml(solution)}</code></pre>
            </div>
            <div class="info-box info-warning">
                <div class="info-icon">💡</div>
                <div class="info-content">
                    <strong>Recuerda:</strong> Intenta resolver el ejercicio por ti mismo antes de ver la solución. ¡Así aprenderás mejor!
                </div>
            </div>
            <div class="modal-actions">
                <button class="btn btn-secondary" onclick="closeModal()">Cerrar</button>
            </div>
        `
    });

    document.getElementById('modalContainer').appendChild(modal);
}

// ===================================
// TABS
// ===================================
function switchTab(tabName) {
    // Remove active class from all buttons and contents
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Add active class to selected tab
    event.target.classList.add('active');
    document.getElementById('tab-' + tabName).classList.add('active');
}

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

    // Close on overlay click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Add some styles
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
    console.log('🐍 Python Course Day 1 - Loaded');

    // Load saved progress
    loadProgress();

    // Setup event listeners
    const checkboxes = document.querySelectorAll('.objective-check input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateProgress);
    });

    // Update initial progress
    updateProgress();

    // Show welcome message
    setTimeout(() => {
        if (state.progress === 0) {
            console.log('¡Bienvenido al Día 1 del Curso de Python! 🚀');
        }
    }, 1000);
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Escape to close modal
    if (e.key === 'Escape') {
        closeModal();
    }
});
