// بيانات التطبيق
const app = {
    currentSection: 'problems',
    currentSheet: 'all',
    currentLawCategory: 'all'
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    loadProblems();
    loadTheoryQuestions();
    loadLaws();
    setupEventListeners();
});

// تهيئة التطبيق
function initApp() {
    console.log('تطبيق ميكانيكا الموائع يعمل...');
}

// تحميل المسائل
function loadProblems() {
    const container = document.getElementById('problems-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    // تصفية المسائل حسب الشيت
    let filteredProblems = problemsData;
    if (app.currentSheet !== 'all') {
        filteredProblems = problemsData.filter(p => p.sheet === parseInt(app.currentSheet));
    }
    
    // إضافة المسائل للصفحة
    filteredProblems.forEach((problem, index) => {
        const problemElement = createProblemElement(problem, index);
        container.appendChild(problemElement);
    });
}

// إنشاء عنصر المسألة
function createProblemElement(problem, index) {
    const card = document.createElement('div');
    card.className = 'problem-card';
    card.dataset.sheet = problem.sheet;
    
    // نوع المسألة
    const typeText = problem.type === 'theoretical' ? 'سؤال نظري' : 'مسألة عملية';
    
    card.innerHTML = `
        <div class="problem-sheet">شيت ${problem.sheet}</div>
        <div class="problem-header">
            <div class="problem-number">${problem.number}</div>
            <div class="problem-type">${typeText}</div>
        </div>
        
        <div class="problem-statement" id="statement-${problem.id}">
            <h3>Problem Statement:</h3>
            <div class="problem-text">${problem.text}</div>
        </div>
        
        <div class="solution-steps" id="solution-${problem.id}">
            <div class="step">
                <div class="step-number">1</div>
                <div class="step-title">فهم المسألة</div>
                <div class="step-content">
                    <p><strong>المطلوب:</strong> ${problem.requirements}</p>
                    <p><strong>المعطيات:</strong> ${problem.given}</p>
                </div>
            </div>
            
            <div class="step">
                <div class="step-number">2</div>
                <div class="step-title">القانون المستخدم</div>
                <div class="step-content">
                    <div class="law-used">${problem.law}</div>
                </div>
            </div>
            
            <div class="step">
                <div class="step-number">3</div>
                <div class="step-title">خطوات الحل</div>
                <div class="step-content">
                    ${problem.solution.split('\n').map(line => `<p>${line}</p>`).join('')}
                </div>
            </div>
            
            ${problem.finalAnswer ? `
            <div class="step">
                <div class="step-number">4</div>
                <div class="step-title">الناتج النهائي</div>
                <div class="step-content">
                    <p><strong>الإجابة:</strong> ${problem.finalAnswer}</p>
                </div>
            </div>` : ''}
        </div>
        
        <div class="problem-controls">
            <button class="btn btn-primary highlight-btn" data-target="statement-${problem.id}">
                <i class="fas fa-highlighter"></i> تحديد المعطيات
            </button>
            <button class="btn btn-success show-solution" data-target="solution-${problem.id}">
                <i class="fas fa-eye"></i> إظهار الحل
            </button>
        </div>
    `;
    
    return card;
}

// تحميل الأسئلة النظرية
function loadTheoryQuestions() {
    const container = document.getElementById('theory-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    theoryData.forEach((question, index) => {
        const questionElement = createTheoryElement(question, index);
        container.appendChild(questionElement);
    });
}

// إنشاء عنصر السؤال النظري
function createTheoryElement(question, index) {
    const card = document.createElement('div');
    card.className = 'theory-card';
    
    card.innerHTML = `
        <div class="theory-number">${question.number}</div>
        <div class="theory-question">${question.question}</div>
        <div class="theory-answer" id="answer-${index}">
            ${question.answer.split('\n').map(line => `<p>${line}</p>`).join('')}
        </div>
        <button class="btn btn-primary show-answer" data-target="answer-${index}" style="margin-top: 15px;">
            <i class="fas fa-lightbulb"></i> إظهار الإجابة
        </button>
    `;
    
    return card;
}

// تحميل القوانين
function loadLaws() {
    const container = document.getElementById('laws-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    let filteredLaws = lawsData;
    if (app.currentLawCategory !== 'all') {
        filteredLaws = lawsData.filter(law => law.category === app.currentLawCategory);
    }
    
    filteredLaws.forEach((law, index) => {
        const lawElement = createLawElement(law, index);
        container.appendChild(lawElement);
    });
}

// إنشاء عنصر القانون
function createLawElement(law, index) {
    const card = document.createElement('div');
    card.className = 'law-card';
    card.dataset.category = law.category;
    
    // الحصول على الأيقونة المناسبة
    const icon = getLawIcon(law.category);
    
    card.innerHTML = `
        <div class="law-icon">
            <i class="${icon}"></i>
        </div>
        <h3 class="law-name">${law.name}</h3>
        <div class="law-formula">${law.formula}</div>
        <div class="law-explanation">
            ${law.explanation.split('\n').map(line => `<p>${line}</p>`).join('')}
        </div>
    `;
    
    return card;
}

// الحصول على الأيقونة المناسبة للقانون
function getLawIcon(category) {
    const icons = {
        'pressure': 'fas fa-weight-hanging',
        'flow': 'fas fa-tint',
        'energy': 'fas fa-bolt',
        'general': 'fas fa-gavel'
    };
    return icons[category] || 'fas fa-gavel';
}

// إعداد مستمعي الأحداث
function setupEventListeners() {
    // التنقل بين الأقسام
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.id === 'print-all') {
                window.print();
                return;
            }
            
            // إزالة النشاط من جميع الأزرار
            document.querySelectorAll('.nav-btn').forEach(b => {
                b.classList.remove('active');
            });
            
            // إضافة النشاط للزر المختار
            this.classList.add('active');
            
            // إخفاء جميع الأقسام
            document.querySelectorAll('.section').forEach(section => {
                section.classList.remove('active');
            });
            
            // إظهار القسم المختار
            const target = this.dataset.target;
            document.getElementById(target).classList.add('active');
            
            // تحديث القسم الحالي
            app.currentSection = target;
        });
    });
    
    // تصفية المسائل حسب الشيت
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            app.currentSheet = this.dataset.sheet;
            loadProblems();
        });
    });
    
    // تصفية القوانين حسب الفئة
    document.querySelectorAll('.law-category').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.law-category').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            app.currentLawCategory = this.dataset.category;
            loadLaws();
        });
    });
    
    // الهايلايتر
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('highlight-btn')) {
            const targetId = e.target.dataset.target;
            highlightText(targetId);
        }
    });
    
    // إظهار/إخفاء الحلول
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('show-solution')) {
            const targetId = e.target.dataset.target;
            const solution = document.getElementById(targetId);
            
            if (solution.classList.contains('show')) {
                solution.classList.remove('show');
                e.target.innerHTML = '<i class="fas fa-eye"></i> إظهار الحل';
            } else {
                solution.classList.add('show');
                e.target.innerHTML = '<i class="fas fa-eye-slash"></i> إخفاء الحل';
            }
        }
    });
    
    // إظهار/إخفاء إجابات الأسئلة النظرية
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('show-answer')) {
            const targetId = e.target.dataset.target;
            const answer = document.getElementById(targetId);
            
            if (answer.classList.contains('show')) {
                answer.classList.remove('show');
                e.target.innerHTML = '<i class="fas fa-lightbulb"></i> إظهار الإجابة';
            } else {
                answer.classList.add('show');
                e.target.innerHTML = '<i class="fas fa-lightbulb"></i> إخفاء الإجابة';
            }
        }
    });
}

// تمييز النص
function highlightText(elementId) {
    const element = document.getElementById(elementId);
    if (!element) return;
    
    // إزالة الهايلايتر السابق
    const existingHighlighter = element.querySelector('.highlight-animation');
    if (existingHighlighter) {
        existingHighlighter.remove();
    }
    
    // إنشاء هايلايتر جديد
    const highlighter = document.createElement('div');
    highlighter.className = 'highlight-animation';
    
    // تحديد أبعاد العنصر
    const rect = element.getBoundingClientRect();
    highlighter.style.position = 'absolute';
    highlighter.style.top = '0';
    highlighter.style.left = '0';
    highlighter.style.width = '100%';
    highlighter.style.height = '100%';
    
    element.style.position = 'relative';
    element.appendChild(highlighter);
    
    // إزالة الهايلايتر بعد انتهاء التأثير
    setTimeout(() => {
        if (highlighter.parentNode) {
            highlighter.remove();
        }
    }, 2000);
}

// الطباعة
window.addEventListener('beforeprint', function() {
    document.querySelectorAll('.solution-steps, .theory-answer').forEach(el => {
        el.classList.add('show');
    });
});