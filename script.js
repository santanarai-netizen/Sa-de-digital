// ===== script.js =====
// Bem-estar digital · uso consciente
// Versão super ampliada com mais conteúdo e interatividade

(function() {
    "use strict";

    // ---- elementos DOM ----
    const contrastBtn = document.getElementById('contrastBtn');
    const fontBtn = document.getElementById('fontBtn');
    const quizFeedback = document.getElementById('quizFeedback');
    const submitBtn = document.getElementById('submitQuiz');
    const options = document.querySelectorAll('input[name="quiz"]');

    // ---- alternância de alto contraste ----
    contrastBtn.addEventListener('click', function() {
        document.body.classList.toggle('high-contrast');
        const isHighContrast = document.body.classList.contains('high-contrast');
        contrastBtn.innerHTML = isHighContrast ?
            '<i class="fas fa-circle"></i> Contraste off' :
            '<i class="fas fa-circle"></i> Contraste';
    });

    // ---- aumento de fonte (toggle) ----
    fontBtn.addEventListener('click', function() {
        document.body.classList.toggle('font-large');
        const isLarge = document.body.classList.contains('font-large');
        fontBtn.innerHTML = isLarge ?
            '<i class="fas fa-font"></i> Fonte normal' :
            '<i class="fas fa-font"></i> Fonte +';
    });

    // ---- dados do quiz (agora com mais perguntas) ----
    const questions = [{
        question: "Qual é a recomendação geral para pausas durante o uso de telas?",
        options: ["10 min a cada 2h", "5 min a cada 30 min", "15 min a cada 1h", "20 min a cada 3h"],
        correct: 1
    }, {
        question: "Quanto tempo o cérebro leva para retomar o foco após uma interrupção?",
        options: ["5 minutos", "15 minutos", "23 minutos", "30 minutos"],
        correct: 2
    }, {
        question: "O uso de telas antes de dormir pode reduzir a produção de qual hormônio?",
        options: ["Serotonina", "Melatonina", "Dopamina", "Adrenalina"],
        correct: 1
    }, {
        question: "Quantas vezes, em média, uma pessoa toca o celular por dia?",
        options: ["500 vezes", "1.000 vezes", "2.600 vezes", "5.000 vezes"],
        correct: 2
    }];

    let currentQuestionIndex = 0;
    let totalCorrect = 0;
    let answeredQuestions = 0;

    // ---- carregar pergunta ----
    function loadQuestion(index) {
        const q = questions[index];
        if (!q) {
            // Fim do quiz
            const percentual = Math.round((totalCorrect / questions.length) * 100);
            let mensagem = '';
            if (percentual === 100) mensagem = '🌟 Perfeito! Você é um especialista em bem-estar digital!';
            else if (percentual >= 75) mensagem = '👏 Muito bom! Você tem ótimos conhecimentos!';
            else if (percentual >= 50) mensagem = '📚 Bom! Continue aprendendo sobre o tema.';
            else mensagem = '🌱 Que tal revisar o conteúdo e tentar novamente?';
            
            document.getElementById('questionText').textContent = '🎉 Quiz concluído!';
            document.querySelector('.options').style.display = 'none';
            submitBtn.style.display = 'none';
            quizFeedback.innerHTML = `Você acertou ${totalCorrect} de ${questions.length} perguntas (${percentual}%). ${mensagem}`;
            quizFeedback.style.background = '#c8f0d6';
            return;
        }

        document.getElementById('questionText').textContent = q.question;
        const labels = document.querySelectorAll('.options label');
        labels.forEach((label, i) => {
            const radio = label.querySelector('input[type="radio"]');
            if (radio) {
                radio.value = i;
                // Remove texto antigo e adiciona nova opção
                const textNode = label.childNodes[1];
                if (textNode) label.removeChild(textNode);
                label.appendChild(document.createTextNode(' ' + q.options[i]));
                radio.checked = false;
            }
        });
        document.querySelector('.options').style.display = 'flex';
        submitBtn.style.display = 'inline-block';
        quizFeedback.innerHTML = `📝 Pergunta ${index + 1} de ${questions.length}. Escolha uma opção e responda.`;
        quizFeedback.style.background = '#e3f0e9';
    }

    // Carregar primeira pergunta
    loadQuestion(currentQuestionIndex);

    // ---- submit do quiz ----
    submitBtn.addEventListener('click', function() {
        const q = questions[currentQuestionIndex];
        if (!q) return;

        let selectedValue = null;
        options.forEach((opt) => {
            if (opt.checked) {
                selectedValue = opt.value;
            }
        });

        if (selectedValue === null) {
            quizFeedback.innerHTML = '⚠️ Por favor, selecione uma alternativa.';
            quizFeedback.style.background = '#fce4e4';
            return;
        }

        const isCorrect = (parseInt(selectedValue) === q.correct);
        const correctText = q.options[q.correct];

        if (isCorrect) {
            totalCorrect++;
            quizFeedback.innerHTML = `✅ Correto! A resposta é "${correctText}". 🎉`;
            quizFeedback.style.background = '#c8f0d6';
        } else {
            quizFeedback.innerHTML = `❌ Não foi dessa vez. A resposta correta é "${correctText}".`;
            quizFeedback.style.background = '#fce4e4';
        }

        answeredQuestions++;
        
        // Desmarca para próxima tentativa
        options.forEach(opt => opt.checked = false);

        // Avança para a próxima pergunta após 2 segundos
        setTimeout(() => {
            currentQuestionIndex++;
            loadQuestion(currentQuestionIndex);
        }, 2000);
    });

    // ---- Contador de estatísticas interativo ----
    // Animação dos números quando a página carrega
    function animateNumbers() {
        const numeros = document.querySelectorAll('.numero');
        numeros.forEach(numero => {
            const texto = numero.textContent;
            const valor = parseFloat(texto.replace(/[^0-9.]/g, ''));
            if (!isNaN(valor)) {
                let atual = 0;
                const incremento = valor / 30;
                const timer = setInterval(() => {
                    atual += incremento;
                    if (atual >= valor) {
                        numero.textContent = texto;
                        clearInterval(timer);
                    } else {
                        if (Number.isInteger(valor)) {
                            numero.textContent = Math.round(atual);
                        } else {
                            numero.textContent = atual.toFixed(1);
                        }
                    }
                }, 30);
            }
        });
    }

    // Executar animação quando a página carregar
    window.addEventListener('load', animateNumbers);

    // ---- acessibilidade: navegação por teclado ----
    document.querySelectorAll('button, input, .card, .banner-item, .dica-item').forEach(el => {
        el.setAttribute('tabindex', '0');
    });

    // ---- efeito de scroll suave para os links do rodapé ----
    document.querySelectorAll('.footer-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            if (href === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ---- mensagem no console ----
    console.log('🌿 Bem-estar digital · versão super ampliada com mais conteúdo!');
    console.log(`📊 Quiz com ${questions.length} perguntas disponíveis.`);

})();
