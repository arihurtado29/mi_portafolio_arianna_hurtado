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

        // Información general del proyecto presentada en la ficha técnica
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
            'El pronóstico de series temporales en sectores críticos como salud pública, finanzas, educación exige equilibrar la precisión numérica con la transparencia en la toma de decisiones. Mientras los modelos estadísticos tradicionales ofrecen alta interpretabilidad pero rigidez ante patrones no lineales , las redes profundas logran gran precisión bajo opacidad algorítmica ("caja negra"). Este proyecto compara directamente ambos paradigmas junto con Inteligencia Artificial Generativa bajo un mismo marco experimental.',
        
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


    // PROYECTO 2: PREDICCIÓN DE LA PROGRESIÓN DE LA DIABETES
    'prediccion-diabetes': {
        numero: '02 - MACHINE LEARNING',
        titulo: 'Predicción de la Progresión de la Diabetes mediante Regresión Lineal',
        subtitulo:
            'Construcción y evaluación de modelos de regresión lineal sobre un conjunto de datos de 442 registros, comparando un modelo univariable basado en la edad con un modelo multivariable que incorpora cinco características seleccionadas mediante Eliminación Recursiva de Características (RFE).',
        imagenPortada: '/images/grafica_diabetes.png',
        github: 'https://github.com/arihurtado29/prediccion-progresion-diabetes',

        // Informacón general del proyecto presentada en la ficha técnica
        ficha: [
            {icono: 'bi-bullseye', etiqueta: 'Enfoque', valor: 'Regresión lineal y RFE'},
            {icono: 'bi-database', etiqueta: 'Conjunto de datos', valor: '442 registros (10 variables)'},
            {icono: 'bi-sliders', etiqueta: 'Variables seleccionadas', valor: 'BMI, BP, S1, S2 y S5'},
            {icono: 'bi-bar-chart-fill', etiqueta: 'Métricas', valor: 'MSE y R² (Train / Test)'},
        ],

        // Tecnologías, herramientas utilizadas
        tecnologias: [
            'Python',
            'Pandas',
            'Matplotlib',
            'Scikit-learn',
            'Regresión Lineal',
            'RFE',
            'Jupyter Notebook',
        ],

        // Descripción del problema y del propósito del estudio
        contexto:
            'En este proyecto trabajé con el conjunto de datos Diabetes de Scikit-learn, que contiene 442 registros y 10 variables biomédicas estandarizadas, además de una variable objetivo que representa la progresión de la enfermedad un año después de las mediciones iniciales. El objetivo fue desarrollar modelos de regresión lineal para analizar la relación entre las características biomédicas y la progresión de la enfermedad, comparando una predicción basada únicamente en la edad con otra que incorpora características seleccionadas mediante RFE.',
        
        // Etapas principales del procedimiento seguido durante el estudio
        metodologia: [
            {
                titulo: 'Exploración y preparación del conjunto de datos',
                descripcion:
                    'Cargué los 442 registros del conjunto de datos Diabetes de Scikit-learn en un DataFrame de Pandas, revisé su estructura, comprobé la ausencia de valores nulos y exploré las variables biomédicas y la variable objetivo.',
            },
            {
                titulo: 'Modelo base univariable y evaluación inicial',
                descripcion:
                    'Dividí los datos en 80% entrenamiento (353 registros) y 20% prueba (89 registros) para construir una primera regresión lineal utilizando únicamente la edad. Posteriormente, visualicé la recta de ajuste y evalué el modelo mediante el Error Cuadrático Medio (MSE) y el coeficiente de determinación (R²).',
            },
            {
                titulo: 'Selección de características (RFE) y modelo multivariable',
                descripcion:
                    'Apliqué Eliminación Recursiva de Características (RFE) para seleccionar cinco variables del conjunto de datos: BMI, BP, S1, S2 y S5. Con las características seleccionadas construí un segundo modelo de regresión lineal y comparé su desempeño con el modelo base.',
            },
        ],

        // Resultados comparativos organizados por dominio y conjunto de datos
        tablaResultados: {
            titulo: 'Comparativa de rendimiento entre el modelo base y el modelo con RFE',
            columnas: [
                'Modelo',
                'Variables incluidas',
                'MSE Entrenamiento',
                'MSE Prueba',
                'R² Entrenamiento',
                'R² Prueba',
            ],
            filas: [
                [
                    'Regresión Lineal Base',
                    'Age (1 variable)',
                    '5,841.75',
                    '5,254.23',
                    '0.0386 (3.86%)',
                    '0.0082 (0.82%)',
                ],
                [
                    'Regresión Lineal + RFE',
                    'BMI, BP, S1, S2, S5 (5 variables)',
                    '2,984.62',
                    '2,976.49',
                    '0.5088 (50.88%)',
                    '0.4382 (43.82%)',
                ],
            ],
            nota: 'Nota: La selección de características mediante RFE se realizó antes de dividir los datos en entrenamiento y prueba. Por ello, los resultados del segundo modelo deben interpretarse considerando que la selección utilizó información del conjunto completo.',
        },

        // Recursos gráficos del proyecto y sus respectivas descripciones
        imagenes: [
            {
                titulo: 'Relación entre Edad y Progresión de la Diabetes',
                src: '/images/regresion-diabetes.png',
                pie: 'Figura 1. Distribución de los conjuntos de entrenamiento (80%) y prueba (20%), junto con la recta de regresión lineal simple que representa la relación entre la edad y la progresión de la enfermedad.',
            },
            {
                titulo: 'Comparación de resultados después de la selección de características',
                src: '/images/comparativa-rfe-diabetes.png',
                pie: 'Figura 2. Comparación del Error Cuadrático Medio (MSE) y del coeficiente de determinación (R²) de los modelos evaluados antes y después de aplicar la selección de características mediante RFE.',
            },
        ],

        // Principales conclusiones y aprendizajes obtenidos del estudio
         hallazgos: [
            'El modelo de regresión lineal que utilizó únicamente la edad obtuvo un R² de prueba de 0.0082, lo que indica una capacidad explicativa muy baja en esta evaluación.',
        'Mediante Eliminación Recursiva de Características (RFE), se seleccionaron cinco variables: BMI, BP, S1, S2 y S5.',
        'El modelo multivariable con las características seleccionadas obtuvo un MSE de prueba de 2,976.49 y un R² de 0.4382, frente a un MSE de 5,254.23 y un R² de 0.0082 del modelo base.',
        'La comparación permitió observar diferencias en el desempeño de ambos modelos y reforzar mis conocimientos sobre regresión lineal, selección de características y evaluación de modelos de aprendizaje automático.',
        ],
    },


    // PROYECTO 3: ANÁLISIS DE SENTIMIENTOS SOBRE EL IMPACTO DEL COVID-19
    'impacto-covid19': {
        numero: '03 - ANÁLISIS EXPLORATORIO',
        titulo: 'Análisis de Sentimientos sobre el Impacto del COVID-19',
        subtitulo:
            'Análisis exploratorio de 200 respuestas de una encuesta sobre el impacto emocional de la pandemia, los niveles de preocupación personal y la percepción de las medidas sanitarias mediante tablas de frecuencia y escalas de Likert.',
        imagenPortada: '/images/grafica_covid-19.png',
        github: 'https://github.com/arihurtado29/analisis-sentimientos-covid19',

        // Informacón general del proyecto presentada en la ficha técnica
        ficha: [
            {icono: 'bi-bullseye', etiqueta: 'Enfoque', valor: 'Análisis exploratorio (EDA)'},
            {icono: 'bi-people', etiqueta: 'Muestra analizada', valor: '200 respuestas (98.5% licenciatura)'},
            {icono: 'bi-ui-radios', etiqueta: 'Escala aplicada', valor: 'Likert (1 a 5) y opción múltiple'},
            {icono: 'bi-bar-chart-fill', etiqueta: 'Técnicas', valor: 'Frecuencias, porcentajes y medias'},
        ],

        // Tecnologías, herramientas y modelos utilizados en el desarrollo del poryecto
        tecnologias: [
            'Python',
            'Pandas',
            'Matplotlib',
            'Escalas de Likert',
            'Análisis Exploratorio (EDA)',
            'Jupyter Notebook',
        ],

        // Descripción del problema abordado  y del propósito del análisis
        contexto:
            'Comprender cómo se manifestó el impacto de la pandemia por COVID-19 en las experiencias emocionales y percepciones de un grupo de participantes requiere organizar las respuestas de la encuesta en indicadores cuantitativos. En este proyecto trabajé con una muestra de 200 respuestas, compuesta principalmente por estudiantes universitarios de nivel licenciatura. La encuesta incluyó preguntas sobre molestias emocionales, preocupación personal, autocuidado y confianza en las autoridades sanitarias. El objetivo fue organizar, analizar y visualizar las respuestas para identificar patrones y tendencias dentro de la muestra estudiada.',
        
        // Etapas principales del procedimiento seguido durante el estudio
        metodologia: [
            {
                titulo: 'Limpieza y organización de las respuestas',
                descripcion:
                    'Importé las 200 respuestas desde Excel utilizando Pandas. Revisé los datos de los participantes y organicé las respuestas en las que se podían seleccionar varios sentimientos, para poder contar cuántas veces se mencionó cada uno.',
            },
            {
                titulo: 'Organización de las respuestas de escala Likert',
                descripcion:
                    'Convertí las respuestas de las preguntas de escala Likert a valores del 1 al 5, según el nivel de acuerdo o preocupación. Esto me permitió calcular los promedios de cada pregunta y comparar las respuestas obtenidas.',
            },
            {
                titulo: 'Creación de gráficas',
                descripcion:
                    'Elaboré gráficas de barras con Matplotlib para mostrar los porcentajes y las respuestas de cada pregunta. De esta manera pude comparar los resultados e identificar cuáles fueron las respuestas más frecuentes.',
            },
        ],

        // Resultados comparativos organizados por dominio y conjunto de datos
        tablaResultados: {
            titulo: 'Resumen de los resultados de la encuesta y promedios de la escala Likert (1 a 5)',
            columnas: [
                'Dimensión evaluada',
                'Respuesta más frecuente',
                'Porcentaje clave',
                'Promedio Likert',
                'Resultado observado',
            ],
            filas: [
                ['Molestias emocionales (múltiple)', 'Ansiedad y cambios de sueño', '12.09% y 11.77%', 'No aplica', 'Cansancio mental y físico'],
                ['Nivel de preocupación personal', 'Moderado / Bastante', '44.5% (Bastante + Mucho)', '3.26 / 5.0', 'Preocupación por la pandemia'],
                ['Desempeño de las autoridades de salud', 'Totalmente en desacuerdo', '39.5% desacuerdo vs. 39.5% acuerdo', '2.97 / 5.0', 'Opiniones divididas'],
                ['Confianza en la autoridad sanitaria', 'Parcialmente de acuerdo', '38.0% acuerdo vs. 37.5% desacuerdo', '2.96 / 5.0', 'Opiniones divididas'],
                ['Percepción de medidas estrictas', 'Totalmente en desacuerdo', '46.0% en desacuerdo', '2.60 / 5.0', 'Desacuerdo con que fueran excesivas'],
                ['Vivir sin tomar demasiadas medidas', 'Totalmente en desacuerdo', '47.0% en desacuerdo', '2.60 / 5.0', 'Preferencia por mantener cuidados'],
                ['Dejar el contagio en manos del destino', 'Totalmente en desacuerdo', '62.0% en desacuerdo total/parcial', '2.04 / 5.0', 'Rechazo a dejar el contagio al azar'],
            ],
            nota:
                'Nota: Para calcular los promedios de las preguntas con escala Likert (1 = Totalmente en desacuerdo / Para nada y 5 = Completamente de acuerdo / Mucho), no se tomaron en cuenta las respuestas "No lo sé".',
        },

        // Recursos gráficos del proyecto y sus respectivas descripciones
        imagenes: [
            {
                titulo: 'Nivel de preocupación personal',
                src: '/images/covid_preocupacion.png',
                pie: 'Figura 1. Resultados de la pregunta "¿Te preocupas demasiado por las cosas?". La respuesta más frecuente fue "Moderado" (29.5%). Al agrupar "Bastante" (26%) y "Mucho" (18.5%), se obtiene un 44.5% de participantes con niveles altos de preocupación, frente al 26% que indicó niveles bajos.',
            },
            {
                titulo: 'Desempeño de las autoridades de salud pública',
                src: '/images/covid_autoridades.png',
                pie: 'Figura 2. Opiniones sobre el desempeño de las autoridades de salud pública. El 39.5% manifestó desacuerdo con su gestión, mientras que otro 39.5% expresó aprobación. El 19% mantuvo una postura neutral, lo que muestra opiniones divididas entre los participantes.',
            },
            {
                titulo: 'Percepción sobre el rigor de las medidas sanitarias',
                src: '/images/covid_medidas_estrictas.png',
                pie: 'Figura 3. Opiniones sobre si las medidas sanitarias contra el COVID-19 fueron demasiado estrictas. El 46% manifestó estar en desacuerdo con esta afirmación, mientras que el 25% estuvo de acuerdo y el 23.5% mantuvo una postura neutral.',
            },
        ],

        // Principales conclusiones y aprendizajes obtenidos del estudio
        hallazgos: [
            'La ansiedad (12.09%), los cambios en la rutina de sueño (11.77%), el cansancio (9.61%) y la dificultad para concentrarse (9.29%) estuvieron entre las molestias más mencionadas por los participantes.',
            'En la pregunta sobre preocupación personal, la respuesta más frecuente fue "Moderado" (29.5%). Sin embargo, al sumar "Bastante" y "Mucho", se obtuvo un 44.5% de participantes con niveles altos de preocupación.',
            'Las opiniones sobre el desempeño de las autoridades de salud pública estuvieron divididas: el 39.5% expresó desacuerdo y otro 39.5% manifestó aprobación.',
            'El 46% de los participantes estuvo en desacuerdo con que las medidas sanitarias fueran demasiado estrictas, mientras que el 25% estuvo de acuerdo y el 23.5% mantuvo una postura neutral.',
        ],
    },
};