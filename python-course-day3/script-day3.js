/**
 * PYTHON COURSE DAY 3 - Interactive Features
 * Funciones y Modularización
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

function loadProgress() {
    const saved = localStorage.getItem('pythonDay3Progress');
    if (saved) {
        const savedState = JSON.parse(saved);
        state.objectives = savedState.objectives || state.objectives;
        state.solutions = savedState.solutions || state.solutions;

        Object.keys(state.objectives).forEach(id => {
            const checkbox = document.getElementById(id);
            if (checkbox) {
                checkbox.checked = state.objectives[id];
            }
        });

        updateProgress();
    }
}

function saveProgress() {
    localStorage.setItem('pythonDay3Progress', JSON.stringify(state));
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

    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');
    const footerProgress = document.getElementById('footerProgress');

    if (progressFill) progressFill.style.width = percentage + '%';
    if (progressText) progressText.textContent = percentage + '% completado';
    if (footerProgress) footerProgress.textContent = percentage + '%';

    checkboxes.forEach(cb => {
        state.objectives[cb.id] = cb.checked;
    });
    saveProgress();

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
            <h2>¡Excelente Trabajo!</h2>
            <p>Has dominado las funciones en Python. ¡Eres increíble!</p>
            <button class="btn btn-primary" onclick="this.parentElement.parentElement.remove()">
                <span>🚀</span> Al Proyecto Final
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
        title: "Ejemplo 1: Funciones Básicas",
        code: `# 1. Función simple sin parámetros
def saludar():
    """Imprime un saludo"""
    print("¡Hola! Bienvenido a Python")
    print("Las funciones son geniales")

saludar()

# 2. Función con un parámetro
def saludar_persona(nombre):
    """Saluda a una persona específica"""
    print(f"¡Hola, {nombre}!")
    print(f"Qué gusto verte, {nombre}")

saludar_persona("Ana")
saludar_persona("Carlos")

# 3. Función con múltiples parámetros
def presentar(nombre, edad, ciudad):
    """Presenta a una persona con todos sus datos"""
    print(f"Me llamo {nombre}")
    print(f"Tengo {edad} años")
    print(f"Vivo en {ciudad}")

presentar("María", 25, "Madrid")

# 4. Función que retorna un valor
def sumar(a, b):
    """Suma dos números y retorna el resultado"""
    resultado = a + b
    return resultado

total = sumar(5, 3)
print(f"La suma es: {total}")

# Usar directamente
doble = sumar(10, 15) * 2
print(f"El doble de la suma es: {doble}")

# 5. Función con cálculo y retorno
def calcular_area_rectangulo(base, altura):
    """Calcula el área de un rectángulo"""
    area = base * altura
    return area

area1 = calcular_area_rectangulo(5, 3)
area2 = calcular_area_rectangulo(10, 7)
print(f"Área 1: {area1}")
print(f"Área 2: {area2}")
print(f"Total: {area1 + area2}")`
    },
    2: {
        title: "Ejemplo 2: Parámetros Avanzados",
        code: `# 1. Parámetros con valores por defecto
def saludar(nombre="amigo", despedida="Adiós"):
    """Saluda con valores por defecto"""
    print(f"Hola, {nombre}")
    print(f"{despedida}!")

saludar()                    # Usa valores por defecto
saludar("Ana")              # Cambia nombre
saludar("Carlos", "Hasta luego")  # Cambia ambos

# 2. Función que retorna múltiples valores
def operaciones(a, b):
    """Realiza varias operaciones y retorna todas"""
    suma = a + b
    resta = a - b
    multiplicacion = a * b
    division = a / b if b != 0 else 0
    return suma, resta, multiplicacion, division

# Capturar todos los valores
s, r, m, d = operaciones(10, 2)
print(f"Suma: {s}")
print(f"Resta: {r}")
print(f"Multiplicación: {m}")
print(f"División: {d}")

# O como tupla
resultados = operaciones(20, 4)
print(f"Resultados: {resultados}")

# 3. Scope de variables
x = 100  # Variable global

def mostrar_scope():
    """Demuestra el scope de variables"""
    y = 50  # Variable local
    print(f"Dentro de la función:")
    print(f"  x (global): {x}")
    print(f"  y (local): {y}")

mostrar_scope()
print(f"Fuera de la función:")
print(f"  x (global): {x}")
# print(y)  # Esto daría error

# 4. Modificar variable global
contador = 0

def incrementar():
    """Incrementa el contador global"""
    global contador
    contador += 1
    print(f"Contador: {contador}")

incrementar()  # 1
incrementar()  # 2
incrementar()  # 3

# 5. Función con validación
def dividir_seguro(a, b):
    """División segura que maneja división por cero"""
    if b == 0:
        return "Error: no se puede dividir por cero"
    return a / b

print(dividir_seguro(10, 2))  # 5.0
print(dividir_seguro(10, 0))  # Error`
    },
    3: {
        title: "Ejemplo 3: Módulos en Acción",
        code: `# 1. Módulo math - Operaciones matemáticas
import math

print("=== Módulo math ===")
print(f"Pi: {math.pi}")
print(f"E: {math.e}")
print(f"Raíz cuadrada de 16: {math.sqrt(16)}")
print(f"Potencia 2^8: {math.pow(2, 8)}")
print(f"Factorial de 5: {math.factorial(5)}")
print(f"Redondeo arriba de 4.2: {math.ceil(4.2)}")
print(f"Redondeo abajo de 4.8: {math.floor(4.8)}")

# 2. Módulo random - Números y elecciones aleatorias
import random

print("\\n=== Módulo random ===")
print(f"Número aleatorio entre 1 y 100: {random.randint(1, 100)}")
print(f"Número decimal aleatorio 0-1: {random.random()}")
print(f"Decimal entre 5.5 y 10.5: {random.uniform(5.5, 10.5)}")

# Listas aleatorias
colores = ["rojo", "azul", "verde", "amarillo"]
print(f"Color aleatorio: {random.choice(colores)}")

numeros = [1, 2, 3, 4, 5]
random.shuffle(numeros)
print(f"Lista mezclada: {numeros}")

# 3. Importar funciones específicas
from math import sqrt, pi
from random import randint

print("\\n=== Import específicos ===")
print(f"Raíz de 25: {sqrt(25)}")
print(f"Pi: {pi}")
print(f"Dado (1-6): {randint(1, 6)}")

# 4. Usar módulos en funciones
def calcular_area_circulo(radio):
    """Calcula área usando módulo math"""
    import math
    return math.pi * radio ** 2

print("\\n=== Función con módulo ===")
area = calcular_area_circulo(5)
print(f"Área del círculo: {area:.2f}")

# 5. Programa completo: Juego de dados
def lanzar_dados(cantidad=2):
    """Lanza dados y retorna la suma"""
    import random
    total = 0
    print(f"\\nLanzando {cantidad} dados...")
    for i in range(cantidad):
        dado = random.randint(1, 6)
        print(f"  Dado {i+1}: {dado}")
        total += dado
    return total

print("\\n=== Juego de Dados ===")
resultado = lanzar_dados(3)
print(f"Total: {resultado}")`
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
    1: `# Ejercicio 1: Calculadora de Funciones

def sumar(a, b):
    """Suma dos números"""
    return a + b

def restar(a, b):
    """Resta dos números"""
    return a - b

def multiplicar(a, b):
    """Multiplica dos números"""
    return a * b

def dividir(a, b):
    """Divide dos números"""
    if b == 0:
        return "Error: División por cero"
    return a / b

# Probar las funciones
print("Suma de 10 + 5:", sumar(10, 5))
print("Resta de 10 - 5:", restar(10, 5))
print("Multiplicación de 10 * 5:", multiplicar(10, 5))
print("División de 10 / 5:", dividir(10, 5))
print("División de 10 / 0:", dividir(10, 0))`,

    2: `# Ejercicio 2: Es Primo

def es_primo(n):
    """
    Verifica si un número es primo.
    Retorna True si es primo, False si no lo es.
    """
    # Casos especiales
    if n < 2:
        return False
    
    # Verificar divisibilidad
    for i in range(2, n):
        if n % i == 0:
            return False
    
    return True

# Probar la función
numeros = [2, 3, 4, 5, 10, 13, 17, 20, 23]
for num in numeros:
    if es_primo(num):
        print(f"{num} es primo ✓")
    else:
        print(f"{num} NO es primo ✗")`,

    3: `# Ejercicio 3: Factorial

def factorial(n):
    """
    Calcula el factorial de un número.
    n! = n × (n-1) × (n-2) × ... × 1
    """
    if n == 0 or n == 1:
        return 1
    
    resultado = 1
    for i in range(1, n + 1):
        resultado *= i
    
    return resultado

# Probar la función
numeros = [0, 1, 5, 7, 10]
for num in numeros:
    fact = factorial(num)
    print(f"{num}! = {fact}")

# Ejemplo: 5! = 5 × 4 × 3 × 2 × 1 = 120`,

    4: `# Ejercicio 4: Palíndromo

def es_palindromo(palabra):
    """
    Verifica si una palabra es palíndromo.
    Un palíndromo se lee igual al derecho y al revés.
    """
    # Convertir a minúsculas y quitar espacios
    palabra = palabra.lower().replace(" ", "")
    
    # Comparar con la palabra invertida
    return palabra == palabra[::-1]

# Probar la función
palabras = [
    "anilina",
    "reconocer",
    "python",
    "oso",
    "radar",
    "hola",
    "Anita lava la tina"
]

for palabra in palabras:
    if es_palindromo(palabra):
        print(f"'{palabra}' ES palíndromo ✓")
    else:
        print(f"'{palabra}' NO es palíndromo ✗")`,

    5: `# Ejercicio 5: Lista de Primos

def es_primo(n):
    """Verifica si un número es primo"""
    if n < 2:
        return False
    for i in range(2, n):
        if n % i == 0:
            return False
    return True

def primeros_n_primos(n):
    """
    Retorna una lista con los primeros n números primos.
    """
    primos = []
    numero = 2  # Primer número primo
    
    while len(primos) < n:
        if es_primo(numero):
            primos.append(numero)
        numero += 1
    
    return primos

# Probar la función
cantidad = 10
lista_primos = primeros_n_primos(cantidad)
print(f"Los primeros {cantidad} números primos son:")
print(lista_primos)

# Calcular algunos
print(f"\\nPrimeros 5 primos: {primeros_n_primos(5)}")
print(f"Primeros 15 primos: {primeros_n_primos(15)}")`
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
                    <strong>Recuerda:</strong> Aprende más intentando resolver el ejercicio por ti mismo primero.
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
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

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
    console.log('🐍 Python Course Day 3 - Funciones y Modularización Loaded');

    loadProgress();

    const checkboxes = document.querySelectorAll('.objective-check input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateProgress);
    });

    updateProgress();

    setTimeout(() => {
        if (state.progress === 0) {
            console.log('¡Bienvenido al Día 3: Funciones! 🔧');
        }
    }, 1000);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
