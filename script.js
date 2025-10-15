 
        // Enhanced Greeting Function with Time and Date
        function updateGreeting() {
            const now = new Date();
            const hour = now.getHours();
            const greetingElement = document.getElementById('greeting');
            const datetimeElement = document.getElementById('datetime');
            
            // Determine greeting based on time of day
            let greeting;
            if (hour < 12) {
                greeting = "Good Morning!";
            } else if (hour < 18) {
                greeting = "Good Afternoon!";
            } else {
                greeting = "Good Evening!";
            }
            
            // Format time (HH:MM:SS)
            const timeString = now.toLocaleTimeString('en-US', {
                hour12: false,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            
            // Format date (Day, Month Date, Year)
            const dateString = now.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Update elements
            greetingElement.textContent = greeting;
            datetimeElement.textContent = `${timeString} • ${dateString}`;
        }

        // Update greeting and time every second
        setInterval(updateGreeting, 1000);

        // Dark Mode Toggle
        const themeToggle = document.getElementById('themeToggle');
        const themeIcon = themeToggle.querySelector('i');
        
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'dark');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'light');
            }
        });

        // Check for saved theme preference
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }

        // Image Carousel
        const carousel = document.getElementById('imageCarousel');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const indicatorsContainer = document.getElementById('carouselIndicators');
        
        let currentSlide = 0;
        const totalSlides = document.querySelectorAll('.carousel-item').length;
        
        // Create indicators
        for (let i = 0; i < totalSlides; i++) {
            const indicator = document.createElement('div');
            indicator.classList.add('indicator');
            if (i === 0) indicator.classList.add('active');
            indicator.addEventListener('click', () => goToSlide(i));
            indicatorsContainer.appendChild(indicator);
        }
        
        function updateCarousel() {
            carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update indicators
            document.querySelectorAll('.indicator').forEach((indicator, index) => {
                if (index === currentSlide) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        }
        
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            updateCarousel();
        }
        
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            updateCarousel();
        }
        
        function goToSlide(index) {
            currentSlide = index;
            updateCarousel();
        }
        
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        
        // Auto-advance carousel
        setInterval(nextSlide, 5000);

        // Quiz Functionality
        const quizContent = document.getElementById('quizContent');
        const quizResult = document.getElementById('quizResult');
        const questionElement = document.getElementById('question');
        const optionsElement = document.getElementById('options');
        const nextQuestionBtn = document.getElementById('nextQuestionBtn');
        const progressBar = document.getElementById('progressBar');
        const scoreElement = document.getElementById('score');
        const resultMessage = document.getElementById('resultMessage');
        const restartQuizBtn = document.getElementById('restartQuiz');
        
        const quizQuestions = [
            {
                question: "What is the capital of France?",
                options: ["London", "Berlin", "Paris", "Madrid"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest mammal in the world?",
                options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                correct: 1
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                correct: 1
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                correct: 2
            }
        ];
        
        let currentQuestion = 0;
        let score = 0;
        let selectedOption = null;
        
        function loadQuestion() {
            const question = quizQuestions[currentQuestion];
            questionElement.textContent = question.question;
            optionsElement.innerHTML = '';
            
            question.options.forEach((option, index) => {
                const optionElement = document.createElement('div');
                optionElement.classList.add('quiz-option');
                optionElement.textContent = option;
                optionElement.addEventListener('click', () => selectOption(index, optionElement));
                optionsElement.appendChild(optionElement);
            });
            
            // Update progress bar
            progressBar.style.width = `${((currentQuestion) / quizQuestions.length) * 100}%`;
            
            // Reset next button
            nextQuestionBtn.disabled = true;
            selectedOption = null;
        }
        
        function selectOption(index, element) {
            // Remove selected class from all options
            document.querySelectorAll('.quiz-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            element.classList.add('selected');
            selectedOption = index;
            nextQuestionBtn.disabled = false;
        }
        
        function nextQuestion() {
            if (selectedOption === quizQuestions[currentQuestion].correct) {
                score++;
            }
            
            currentQuestion++;
            
            if (currentQuestion < quizQuestions.length) {
                loadQuestion();
            } else {
                showResult();
            }
        }
        
        function showResult() {
            quizContent.style.display = 'none';
            quizResult.style.display = 'block';
            scoreElement.textContent = `${score}/${quizQuestions.length}`;
            progressBar.style.width = '100%';
            
            // Set result message based on score
            if (score === quizQuestions.length) {
                resultMessage.textContent = "Perfect! You're a genius!";
            } else if (score >= quizQuestions.length * 0.7) {
                resultMessage.textContent = "Great job! You know your stuff!";
            } else if (score >= quizQuestions.length * 0.5) {
                resultMessage.textContent = "Not bad! Keep learning!";
            } else {
                resultMessage.textContent = "Keep studying and try again!";
            }
        }
        
        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            quizContent.style.display = 'block';
            quizResult.style.display = 'none';
            loadQuestion();
        }
        
        nextQuestionBtn.addEventListener('click', nextQuestion);
        restartQuizBtn.addEventListener('click', restartQuiz);
        
        // Initialize the page
        updateGreeting();
        loadQuestion();
    