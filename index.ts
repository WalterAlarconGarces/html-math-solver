import * as fs from 'fs';
import { JSDOM } from 'jsdom';

/**
 * Evalúa recursivamente los nodos HTML para realizar operaciones matemáticas.
 */
function evaluateNode(element: Element): number {
    let result = 0;
    const tagName = element.tagName.toLowerCase();

    switch (tagName) {
        case 'add':
            // Suma: <Add> <addend>...</addend> </Add> [cite: 3]
            const addends = element.children;
            for (let i = 0; i < addends.length; i++) {
                result += evaluateNode(addends[i]);
            }
            break;

        case 'multiply':
            // Multiplicación: <multiply> <factor>...</factor> </multiply> [cite: 9]
            result = 1;
            const factors = element.children;
            for (let i = 0; i < factors.length; i++) {
                result *= evaluateNode(factors[i]);
            }
            break;

        case 'subtract':
            // Resta: <subtract> <minuend>...</minuend> <subtrahend>...</subtrahend> </subtract> [cite: 15]
            const minuendEl = element.querySelector('minuend');
            const subtrahendEl = element.querySelector('subtrahend');

            const valMinuend = minuendEl ? evaluateNode(minuendEl) : 0;
            const valSubtrahend = subtrahendEl ? evaluateNode(subtrahendEl) : 0;

            result = valMinuend - valSubtrahend;
            break;

        case 'divide':
            // División: <divide> <dividend>...</dividend> <divisor>...</divisor> </divide> [cite: 20]
            const dividendEl = element.querySelector('dividend');
            const divisorEl = element.querySelector('divisor');

            const valDividend = dividendEl ? evaluateNode(dividendEl) : 0;
            const valDivisor = divisorEl ? evaluateNode(divisorEl) : 1;

            if (valDivisor === 0) throw new Error("No se puede dividir por cero");
            result = valDividend / valDivisor;
            break;

        // Elementos que contienen valores o sub-operaciones [cite: 26-32]
        case 'addend':
        case 'factor':
        case 'minuend':
        case 'subtrahend':
        case 'dividend':
        case 'divisor':
            if (element.children.length > 0) {
                // Si tiene hijos, es una operación anidada (ej: <addend><multiply>...</multiply></addend>)
                result = evaluateNode(element.children[0]);
            } else {
                // Si es texto, es un número
                result = parseFloat(element.textContent || "0");
            }
            break;

        default:
            // Si hay otras etiquetas envolventes no operativas, procesar sus hijos
            if (element.children.length > 0) {
                for (let i = 0; i < element.children.length; i++) {
                    // Retornamos el resultado del primer hijo válido que encontremos
                    return evaluateNode(element.children[i]);
                }
            }
            break;
    }

    // Aplicar signo negativo si el atributo isNegative es true [cite: 5, 11, 17]
    const isNegative = element.getAttribute('isNegative');
    if (isNegative === 'true') {
        result = result * -1;
    }

    return result;
}

function processMathFile(filePath: string) {
    try {
        const htmlContent = fs.readFileSync(filePath, 'utf-8');
        const dom = new JSDOM(htmlContent);
        const document = dom.window.document; // [cite: 1]

        // Procesar cada operación matemática raíz encontrada en el body
        const rootElements = document.body.children;

        for (let i = 0; i < rootElements.length; i++) {
            const element = rootElements[i];

            // Evaluar el árbol completo de la operación
            const result = evaluateNode(element);

            // Imprimir el resultado final exactamente como se solicita
            // Returns the result in a console.log(result)
            console.log("El resultado es: " + result);
        }

    } catch (error) {
        console.error("Error ejecutando el intérprete:", error);
    }
}

// Configuración
const fileName = 'math_input.html'; // Nombre del archivo dummy creado anteriormente
processMathFile(fileName);