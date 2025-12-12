# Math HTML Interpreter 🧮

Este proyecto es un intérprete de expresiones matemáticas único que permite definir y resolver operaciones aritméticas estructuradas como árboles HTML/XML. Es ideal para visualizar la jerarquía de las operaciones matemáticas **y documentar la lógica detrás de cada paso utilizando comentarios**, lo que facilita la comprensión de cálculos complejos.

## 📋 Descripción

El sistema lee un archivo HTML (`math_input.html` por defecto), parsea la estructura de etiquetas (DOM), y evalúa recursivamente las operaciones matemáticas definidas. Soporta anidamiento complejo de operaciones.

### Características Principales
- **Estructura Jerárquica:** Las operaciones se definen como nodos padres e hijos.
- **Recursividad:** Cualquier operando puede ser a su vez otra operación completa.
- **Manejo de Signos:** Soporte nativo para números negativos mediante atributos.

## 🚀 Cómo Usarlo

### Prerrequisitos
Necesitas tener instalado [Node.js](https://nodejs.org/).

### 1. Instalación
Instala las dependencias necesarias:

```bash
npm install
```

### 2. Definir una Operación
Edita el archivo `math_input.html` para definir tu expresión matemática.

**Ejemplo:**
Para calcular `5 + (-1) + ((3 + 2) * -1 * 2)`:

```xml
<Add>
    <!-- Este es un comentario: Suma de valores -->
    <addend>5</addend>
    <addend isNegative="true">1</addend>
    <addend>
        <!-- Este es un comentario: Multiplicación de valores -->
        <multiply>
            <factor>
                <add>
                    <addend>3</addend>
                    <addend>2</addend>
                </add>
            </factor>
            <factor isNegative="true">1</factor>
            <factor>2</factor>
        </multiply>
    </addend>
</Add>
```

### 3. Ejecutar
Ejecuta el script principal para ver el resultado en la consola:

```bash
npx tsx index.ts
```

_Nota: Si tienes configurado el script `start` en `package.json`, puedes usar `npm start`._

## 📚 Sintaxis Soportada

| Operación | Etiqueta | Descripción | Hijos Esperados |
|-----------|----------|-------------|-----------------|
| **Suma** | `<Add>` / `<add>` | Suma todos sus hijos. | `<addend>` |
| **Resta** | `<subtract>` | Resta sustraendo de minuendo. | `<minuend>`, `<subtrahend>` |
| **Multiplicación** | `<multiply>` | Multiplica todos sus hijos. | `<factor>` |
| **División** | `<divide>` | Divide dividendo por divisor. | `<dividend>`, `<divisor>` |

### Atributos Especiales
- **`isNegative="true"`**: Se puede aplicar a cualquier nodo para invertir su signo (multiplicar por -1).

### Comentarios
Puedes añadir comentarios HTML estándar (`<!-- comentario -->`) en cualquier parte del archivo `math_input.html` para documentar tus operaciones. Estos serán ignorados por el intérprete y no afectarán el cálculo.


## 💡 Posibles Mejoras

Basado en el estado actual del proyecto, aquí hay algunas ideas para extenderlo:

1.  **Interfaz de Línea de Comandos (CLI):** Modificar el script para aceptar la ruta del archivo como argumento (ej: `npx tsx index.ts mis_calculos.html`).
2.  **Más Operaciones Matemáticas:** Implementar `<power>` (potencia), `<root>` (raíz cuadrada/n-ésima), y `<modulo>`.
3.  **Variables y Contexto:** Permitir definir nodos `<variable name="x">` y reutilizarlos en otras partes de la ecuación.
4.  **Validación de Tipos:** Agregar validación para asegurar que etiquetas como `<divide>` tengan exactamente los hijos requeridos y no estén vacías.
5.  **Exportación de Resultados:** Guardar el resultado en un archivo de salida (JSON, TXT) en lugar de solo imprimirlo en consola.
6.  **Visualizador Web:** Crear una pequeña interfaz web que permita escribir el XML a la izquierda y ver el árbol/resultado renderizado a la derecha en tiempo real.
