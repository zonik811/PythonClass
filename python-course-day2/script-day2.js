/**
 * PYTHON COURSE DAY 2 - Interactive Features
 * Control de Flujo - If/Elif/Else, For, While, Break/Continue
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
        obj4: false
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
    const saved = localStorage.getItem('pythonDay2Progress');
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
    localStorage.setItem('pythonDay2Progress', JSON.stringify(state));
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
    const celebration = document.createElement('div');
    celebration.className = 'celebration-overlay';
    celebration.innerHTML = `
        <div class="celebration-content">
            <div class="celebration-icon">🎉</div>
            <h2>¡Felicitaciones!</h2>
            <p>Has completado todos los objetivos del Día 2</p>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">
                <span>🚀</span> Continuar al Día 3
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
// CODE EXAMPLES
// ===================================
const examples = {
    1: {
        title: "Ejemplo 1: Condicionales if/elif/else",
        code: `# Programa que clasifica la edad de una persona

edad = int(input("¿Cuántos años tienes? "))

# Condicionales anidados
if edad < 0:
    print("Edad inválida")
elif edad < 13:
    print("Eres un niño 👶")
elif edad < 18:
    print("Eres un adolescente 🧒")
elif edad < 65:
    print("Eres un adulto 👨")
else:
    print("Eres un adulto mayor 👴")

# Ejemplo con operadores lógicos
if edad >= 18 and edad < 65:
    print("Estás en edad laboral")

# Verificar si puede votar
if edad >= 18:
    print("✅ Puedes votar")
else:
    años_faltantes = 18 - edad
    print(f"❌ No puedes votar. Te faltan {años_faltantes} años")`
    },
    2: {
        title: "Ejemplo 2: Bucles For",
        code: `# 1. Iterar sobre una lista
print("=== Mis frutas favoritas ===")
frutas = ["manzana", "banana", "naranja", "uva"]
for fruta in frutas:
    print(f"🍎 {fruta}")

# 2. Usar range()
print("\\n=== Contar del 1 al 5 ===")
for i in range(1, 6):
    print(i)

# 3. Tabla de multiplicar
print("\\n=== Tabla del 5 ===")
for i in range(1, 11):
    resultado = 5 * i
    print(f"5 x {i} = {resultado}")

# 4. Números pares del 0 al 10
print("\\n=== Números pares ===")
for i in range(0, 11, 2):
    print(i, end=" ")  # 0 2 4 6 8 10

# 5. Iterar con enumerate (índice + valor)
print("\\n\\n=== Frutas con índice ===")
for indice, fruta in enumerate(frutas):
    print(f"{indice + 1}. {fruta}")

# 6. Sumar números
suma = 0
for numero in range(1, 101):
    suma += numero
print(f"\\nLa suma de 1 a 100 es: {suma}")`
    },
    3: {
        title: "Ejemplo 3: Bucles While y Control de Flujo",
        code: `# 1. Contador simple con while
print("=== Cuenta regresiva ===")
contador = 5
while contador > 0:
    print(contador)
    contador -= 1
print("¡DESPEGUE! 🚀")

# 2. Validar entrada del usuario
print("\\n=== Validar número positivo ===")
numero = -1
while numero < 0:
    numero = int(input("Ingresa un número positivo: "))
    if numero < 0:
        print("❌ Error: el número debe ser positivo")
print(f"✅ Número válido: {numero}")

# 3. Usar break para salir del bucle
print("\\n=== Buscar número ===")
numeros = [3, 7, 2, 9, 5, 1]
objetivo = 9

for num in numeros:
    print(f"Revisando: {num}")
    if num == objetivo:
        print(f"✅ ¡Encontrado {objetivo}!")
        break
else:
    # Este else se ejecuta solo si NO se usó break
    print(f"❌ {objetivo} no está en la lista")

# 4. Usar continue para saltar iteraciones
print("\\n=== Solo números impares ===")
for i in range(10):
    if i % 2 == 0:  # Si es par
        continue     # Saltar esta iteración
    print(i, end=" ")  # Solo imprime impares

# 5. Menú interactivo
print("\\n\\n=== Menú Simple ===")
while True:
    print("\\n1. Saludar")
    print("2. Despedirse")
    print("3. Salir")
    opcion = input("Elige una opción: ")
    
    if opcion == "1":
        print("¡Hola! 👋")
    elif opcion == "2":
        print("¡Adiós! 👋")
    elif opcion == "3":
        print("Saliendo...")
        break
    else:
        print("❌ Opción inválida")`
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
    1: `# Ejercicio 1: Par o Impar
numero = int(input("Ingresa un número: "))

if numero % 2 == 0:
    print(f"{numero} es PAR")
else:
    print(f"{numero} es IMPAR")`,

    2: `# Ejercicio 2: Tabla de Multiplicar
numero = int(input("Ingresa un número: "))

print(f"\\nTabla de multiplicar del {numero}:")
print("=" * 30)

for i in range(1, 11):
    resultado = numero * i
    print(f"{numero} x {i} = {resultado}")`,

    3: `# Ejercicio 3: Factorial
numero = int(input("Ingresa un número: "))

factorial = 1
for i in range(1, numero + 1):
    factorial *= i

print(f"El factorial de {numero} es: {factorial}")

# Nota: 5! = 5 × 4 × 3 × 2 × 1 = 120`,

    4: `# Ejercicio 4: Número Primo
numero = int(input("Ingresa un número: "))

# Casos especiales
if numero < 2:
    print(f"{numero} NO es primo")
else:
    es_primo = True
    
    # Verificar divisibilidad
    for i in range(2, numero):
        if numero % i == 0:
            es_primo = False
            break
    
    if es_primo:
        print(f"✅ {numero} ES primo")
    else:
        print(f"❌ {numero} NO es primo")`,

    5: `# Ejercicio 5: Menú Interactivo
print("=== CALCULADORA SIMPLE ===")

while True:
    print("\\n--- MENÚ ---")
    print("1. Sumar")
    print("2. Restar")
    print("3. Multiplicar")
    print("4. Dividir")
    print("5. Salir")
    
    opcion = input("\\nElige una opción: ")
    
    if opcion == "5":
        print("¡Hasta luego! 👋")
        break
    
    if opcion in ["1", "2", "3", "4"]:
        num1 = float(input("Primer número: "))
        num2 = float(input("Segundo número: "))
        
        if opcion == "1":
            print(f"Resultado: {num1 + num2}")
        elif opcion == "2":
            print(f"Resultado: {num1 - num2}")
        elif opcion == "3":
            print(f"Resultado: {num1 * num2}")
        elif opcion == "4":
            if num2 != 0:
                print(f"Resultado: {num1 / num2}")
            else:
                print("❌ Error: No se puede dividir por cero")
    else:
        print("❌ Opción inválida. Intenta de nuevo.")`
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
                    <strong>Recuerda:</strong> ¡Aprenderás más si intentas resolverlo tú mismo primero!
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
    console.log('🐍 Python Course Day 2 - Control de Flujo Loaded');

    loadProgress();

    const checkboxes = document.querySelectorAll('.objective-check input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateProgress);
    });

    updateProgress();

    setTimeout(() => {
        if (state.progress === 0) {
            console.log('¡Bienvenido al Día 2: Control de Flujo! 🔀');
        }
    }, 1000);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
