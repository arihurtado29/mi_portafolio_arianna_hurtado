/**
 * Base de datos local con la información detallada de cada proyecto del portafolio.
 * Cada proyecto se almaena como un objeto cuya clave funciona como identificador único.
 * Este identificador permite localizar la información correspondiente y mostrarla en la vista de detalle del proyecto.
*/

export const proyectosData = {
    // PROYECTO 1: COMPARATIVA DE MODELOS PARA SERIES TEMPORALES
    'series-temporales': {
        numero: '01 - MODELOS PREDICTIVOS',
        titulo: 'Comparativa de Modelos para el Pronóstico de Series Temporales',
        subtitulo:
            'Evaluación comparativa interdominio de 6 modelos pertenecientes a tres familias tecnológicas sobre 9 conjuntos de datos públicos, integrando métricas estándar de error y análisis de explicabilidad (XAI).',
        imagenPortada: '/images/DeepLearning_Comparativa_Bitcoin.png',
        github: 'https://github.com/arihurtado29/comparativa-modelos-series-temporales',

        // Informacón general del proyecto presentada en la ficha técnica
        ficha: [
            {icono: 'bi-bullseye', etiqueta: 'Enfoque', valor: 'Evaluación interdominio'},
            {icono: 'bi-layers', etiqueta: 'Modelos evaluados', valor: '6 arquitecturas (3 familias)'},
            {icono: 'bi-database', etiqueta: 'Conjuntos de datos', valor: '9 series (3 ámbitos)'},
            {icono: 'bi-bar-chart-fill', etiqueta: 'Métricas', valor: 'MAE, RMSE, MAPE, sMAPE'},
        ],

        // Tecnologías, herramientas y modelos utilizados en el desarrollo del poryecto
        tecnologias: [
            'Python',
            'Pandas',
            'NumPy',
            'Scikit-learn',
            'ARIMA',
            'Prophet',
            'TensorFlow / LSTM',
            'Transformer',
            'Gemini 2.5 Flash',
            'XAI',
        ],

        // Descripción del problema abordado  y del propósito del análisis
        contexto:
            'El pronóstico de series temporales en sectores críticos como salud pública, finanzas, educación exige equilibrar la precisión númerica con la transparencia en la toma de decisiones. Mientras los modelos estadísticos tradicionales ofrecen alta interpretabilidad pero rigidez ante patrones no lineales , las redes profundas logran gran precisión bajo opacidad algorítmica ("caja negra). Este proyecto compara directamente ambas paradigmas junto con Inteligencia Artificial Generativa bajo un mismo marco experimental.',
        
        // Etapas principales del procedimiento seguido durante el estudio
        metodologia: [
            {
                titulo: 'Preprocesamiento y partición cronológica',
                descripcion:
                    'Normalización de fechas, ordenamiento cronológico, tratamiento de valores faltantes mediante forward fill y escalado MinMax (0 a 1) con ventanas deslizantes de 50 observaciones para las redes neuronales, respetando particiones temporales estrictas (80% entrenamiento / 20% prueba).',
            },
            {
                titulo: 'Tres familias tecnológicas evaluadas',
                descripcion:
                    'Modelos clásicos (Media Móvil Simple, ARIMA y Prophet), aprendizaje profundo (redes recurrentes LSTM de dos capas y arquitectura Transformer con autoatención) e IA Generativa (Gemini 2.5 Flash mediante prompting estructurado en esquema zero-shot).',
            },
            {
                titulo: 'Estrategia de Explicabilidad (XAI)',
                descripcion:
                    'Interpretabilidad intrínseca mediante coeficientes y descomposición aditiva en modelos clásicos; estimación de importancia de rezagos mediante los pesos de la última capa densa en Deep Learning; y justificaciones cualitativas auditables en lenguaje natural con IA Generativa.',
            },
        ],

        // Resultados comparativos organizados por dominio y conjunto de datos
        tablaResultados: {
            titulo: 'Resumen del rendimiento predictivo (sMAPE%) y mejor modelo por dataset',
            columnas: ['Dominio', 'Dataset', 'Variable', 'Mejor Modelo', 'sMAPE (%)', 'Explicabilidad'],
            filas: [
                ['Salud Pública', 'Life Expectancy (México)', 'Años de vida', 'ARIMA (1,1,1)', '0.14%', 'Ecuaciones y coeficientes'],
                ['Salud Pública', 'Air Quality India', 'Contaminación PM2.5', 'LSTM', '12.60%', 'Peso de los datos pasados'],
                ['Salud Pública', 'Fertility Statistics', 'Tasa en adolescentes', 'ARIMA', '0.21%', 'Ecuaciones y coeficientes'],
                ['Finanzas', 'S&P 500', 'Precio de cierre diario', 'Prophet / LSTM', '1.00% / 8.30%', 'Descomposición y pesos'],
                ['Finanzas', 'Bitcoin Historical Data', 'Precio en USD', 'LSTM', '1.75%', 'Peso de los datos pasados'],
                ['Finanzas', 'CBOE VIX', 'Índice de volatilidad', 'LSTM', '4.29%', 'Peso de los datos pasados'],
                ['Educación', 'World Bank Education', 'Inscripción primaria', 'ARIMA', '0.29%', 'Ecuaciones y coeficientes'],
                ['Educación', 'Times University Rankings', 'Puntuación global', 'LSTM', '0.42%', 'Peso de los datos pasados'],
                ['Educación', 'UNESCO Completion Rate', 'Finalización secundaria', 'ARIMA', '0.024%', 'Ecuaciones y coeficientes'],
            ],
            nota: 'Nota: Gemini 2.5 Flash obtuvo errores bajos en pronósticos puntuales de un solo paso (0.14% en Bitcoin y 0.20% en S&P 500), pero al operar en esquema 1-step ahead no acumuló incertidumbre multipaso como el resto de modelos.',
        },

        // Recursos gráficos del proyecto y sus respectivas descripciones
        imagenes: [
            {
                titulo: 'LSTM vs Transformer — Bitcoin',
                src: '/images/grafica-bitcoin.png',
                pie: 'Figura 1. Comparativa de Deep Learning (LSTM vs. Transformer) sobre la serie histórica de Bitcoin, evidenciando la mayor capacidad de adaptación de LSTM ante cambios bruscos.',
            },
            {
                titulo: 'Pronóstico con Gemini 2.5 Flash',
                src: '/images/grafica-iag-bitcoin.png',
                pie: 'Figura 2. Validación de pronóstico puntual (zero-shot) con Gemini 2.5 Flash tras observar una ventana histórica de 50 días, alcanzando una desviación de $100.00 USD.',
            },
            {
                titulo: 'Precisión en Bitcoin',
                src: '/images/grafica-comparativa-bitcoin.png',
                pie: 'Figura 3. Comparativa final de precisión en Bitcoin según Error Absoluto Medio (MAE en USD) y Error Porcentual Absoluto Simétrico (sMAPE%).',
            },
        ],

        // Principales conclusiones y aprendizajes obtenidos del estudio
         hallazgos: [
            'Ningún modelo domina de forma transversal: la elección óptima depende de la estabilidad de la serie y los requerimientos de transparencia.',
            'En series cortas con tendencia lineal (salud y educación), ARIMA logra la máxima precisión (sMAPE < 0.3%) con bajo costo computacional.',
            'Ante alta volatilidad y dinámicas no lineales (Bitcoin, VIX, calidad del aire), las redes LSTM superan a los métodos estadísticos.',
            'La IA Generativa aporta un canal complementario de interpretación al acompañar las estimaciones numéricas con razonamientos contextuales en lenguaje natural.',
        ],
    },
};