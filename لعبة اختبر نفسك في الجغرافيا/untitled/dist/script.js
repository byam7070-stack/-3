// ====== قاعدة بيانات الأسئلة (100 سؤال) ======
const questions = [
    { question: "ما هي عاصمة اليابان؟", options: ["بكين", "طوكيو", "سيول", "بانكوك"], answer: "طوكيو" },
    { question: "ما هو أطول نهر في العالم؟", options: ["نهر الأمازون", "نهر النيل", "نهر المسيسيبي", "نهر اليانغتسي"], answer: "نهر النيل" },
    { question: "ما هي أكبر صحراء حارة في العالم؟", options: ["صحراء غوبي", "الصحراء الكبرى", "صحراء أتاكاما", "الصحراء العربية"], answer: "الصحراء الكبرى" },
    { question: "ما هو أكبر محيط في العالم؟", options: ["المحيط الأطلسي", "المحيط الهندي", "المحيط الهادئ", "المحيط المتجمد الشمالي"], answer: "المحيط الهادئ" },
    { question: "في أي قارة تقع جبال الأنديز؟", options: ["آسيا", "أوروبا", "أمريكا الجنوبية", "أفريقيا"], answer: "أمريكا الجنوبية" },
    { question: "ما هي عاصمة أستراليا؟", options: ["سيدني", "ملبورن", "كانبيرا", "بريزبان"], answer: "كانبيرا" },
    { question: "ما هي أعلى قمة جبلية في العالم؟", options: ["جبل كليمنجارو", "جبل إيفرست", "جبل ماكينلي", "جبل إلبروس"], answer: "جبل إيفرست" },
    { question: "ما هي أكبر بحيرة عذبة في العالم من حيث المساحة؟", options: ["بحيرة سوبيريور", "بحيرة بايكال", "بحيرة فيكتوريا", "بحيرة تنجانيقا"], answer: "بحيرة سوبيريور" },
    { question: "ما هي الدولة التي يقع فيها برج إيفل؟", options: ["إيطاليا", "إسبانيا", "ألمانيا", "فرنسا"], answer: "فرنسا" },
    { question: "ما هي عاصمة كندا؟", options: ["تورونتو", "فانكوفر", "مونتريال", "أوتاوا"], answer: "أوتاوا" },
    { question: "ما هي أكبر جزيرة في العالم؟", options: ["مدغشقر", "بورنيو", "غرينلاند", "نيو غينيا"], answer: "غرينلاند" },
    { question: "ما هو اسم أقدم عاصمة مأهولة في العالم؟", options: ["القدس", "دمشق", "روما", "القاهرة"], answer: "دمشق" },
    { question: "ما هي القارة التي ليس فيها براكين نشطة؟", options: ["آسيا", "أستراليا", "أفريقيا", "أوروبا"], answer: "أستراليا" },
    { question: "ما هو أكبر بلد في العالم من حيث المساحة؟", options: ["الولايات المتحدة", "الصين", "كندا", "روسيا"], answer: "روسيا" },
    { question: "ما هي أعلى شلالات في العالم؟", options: ["شلالات نياجرا", "شلالات أنجل", "شلالات فيكتوريا", "شلالات إجوازو"], answer: "شلالات أنجل" },
    { question: "ما هي الدولة التي يطلق عليها 'أرض الألف بحيرة'؟", options: ["النرويج", "السويد", "فنلندا", "كندا"], answer: "فنلندا" },
    { question: "ما هي أكبر مدينة من حيث عدد السكان في العالم؟", options: ["شنغهاي", "طوكيو", "دلهي", "ساو باولو"], answer: "طوكيو" },
    { question: "ما هي عاصمة البرازيل؟", options: ["ساو باولو", "ريو دي جانيرو", "برازيليا", "ليما"], answer: "برازيليا" },
    { question: "ما هي الدولة التي يطلق عليها 'أرض الشمس المشرقة'؟", options: ["الصين", "اليابان", "كوريا الجنوبية", "فيتنام"], answer: "اليابان" },
    { question: "ما هي الدولة التي يقع فيها تمثال الحرية؟", options: ["الولايات المتحدة", "فرنسا", "المكسيك", "البرازيل"], answer: "الولايات المتحدة" },
    { question: "ما هي عاصمة مصر؟", options: ["الإسكندرية", "الجيزة", "القاهرة", "أسوان"], answer: "القاهرة" },
    { question: "ما هي الدولة التي تقع في قارتين؟", options: ["مصر", "تركيا", "إيطاليا", "اليونان"], answer: "تركيا" },
    { question: "ما هو أطول سلسلة جبلية في العالم؟", options: ["جبال روكي", "جبال الهيمالايا", "جبال الأنديز", "جبال الألب"], answer: "جبال الأنديز" },
    { question: "ما هي أصغر دولة في العالم من حيث المساحة؟", options: ["موناكو", "الفاتيكان", "سان مارينو", "ناورو"], answer: "الفاتيكان" },
    { question: "ما هي المدينة التي تسمى 'مدينة الحب'؟", options: ["روما", "لندن", "باريس", "برلين"], answer: "باريس" },
    { question: "ما هي أكبر دولة من حيث عدد السكان في إفريقيا؟", options: ["مصر", "جنوب أفريقيا", "نيجيريا", "الجزائر"], answer: "نيجيريا" },
    { question: "ما هي أصغر قارة في العالم؟", options: ["أوروبا", "أستراليا", "أنتاركتيكا", "أمريكا الجنوبية"], answer: "أستراليا" },
    { question: "ما هي الدولة التي يقع فيها جبل كليمنجارو؟", options: ["كينيا", "تنزانيا", "أوغندا", "إثيوبيا"], answer: "تنزانيا" },
    { question: "ما هي عاصمة السويد؟", options: ["أوسلو", "هلسنكي", "ستوكهولم", "كوبنهاجن"], answer: "ستوكهولم" },
    { question: "ما هي عاصمة العراق؟", options: ["أربيل", "البصرة", "بغداد", "الموصل"], answer: "بغداد" },
    { question: "ما هي الدولة التي يقع فيها سور الصين العظيم؟", options: ["اليابان", "كوريا الجنوبية", "الصين", "منغوليا"], answer: "الصين" },
    { question: "ما هي أكبر غابة مطيرة في العالم؟", options: ["غابة الكونغو", "غابة الأمازون", "غابة سومطرة", "غابة بورنيو"], answer: "غابة الأمازون" },
    { question: "ما هي عاصمة الهند؟", options: ["مومباي", "بنغالور", "دلهي", "نيودلهي"], answer: "نيودلهي" },
    { question: "ما هو أكبر خليج في العالم؟", options: ["الخليج العربي", "خليج المكسيك", "خليج البنغال", "خليج هدسون"], answer: "خليج البنغال" },
    { question: "ما هي الدولة التي تقع فيها مدينة البتراء الأثرية؟", options: ["العراق", "مصر", "الأردن", "سوريا"], answer: "الأردن" },
    { question: "ما هي أكبر بحيرة مالحة في العالم؟", options: ["البحر الميت", "بحر قزوين", "بحيرة أرال", "بحيرة أوروميه"], answer: "بحر قزوين" },
    { question: "ما هي عاصمة اليونان؟", options: ["روما", "أثينا", "اسطنبول", "برلين"], answer: "أثينا" },
    { question: "ما هي الدولة التي يطلق عليها 'أرض النار والجليد'؟", options: ["النرويج", "فنلندا", "أيسلندا", "السويد"], answer: "أيسلندا" },
    { question: "ما هي عاصمة هولندا؟", options: ["روتردام", "أمستردام", "لاهاي", "أوترخت"], answer: "أمستردام" },
    { question: "ما هي الدولة التي يقع فيها الأهرامات؟", options: ["السودان", "الأردن", "العراق", "مصر"], answer: "مصر" },
    { question: "ما هي عاصمة الصين؟", options: ["شنغهاي", "بكين", "هونغ كونغ", "غوانجو"], answer: "بكين" },
    { question: "ما هي أكبر جزيرة في البحر المتوسط؟", options: ["كريت", "قبرص", "صقلية", "سردينيا"], answer: "صقلية" },
    { question: "ما هي الدولة التي يقع فيها تمثال المسيح الفادي؟", options: ["المكسيك", "البرازيل", "الأرجنتين", "شيلي"], answer: "البرازيل" },
    { question: "ما هي عاصمة إسبانيا؟", options: ["برشلونة", "مدريد", "فالنسيا", "إشبيلية"], answer: "مدريد" },
    { question: "ما هي الدولة التي تشتهر بوجود الكنغر؟", options: ["نيوزيلندا", "أستراليا", "جنوب أفريقيا", "الأرجنتين"], answer: "أستراليا" },
    { question: "ما هي عاصمة إيطاليا؟", options: ["البندقية", "ميلانو", "روما", "نابولي"], answer: "روما" },
    { question: "ما هي الدولة التي تقع فيها بحيرة بايكال؟", options: ["الصين", "منغوليا", "كازاخستان", "روسيا"], answer: "روسيا" },
    { question: "ما هي عاصمة ألمانيا؟", options: ["ميونخ", "فرانكفورت", "هامبورغ", "برلين"], answer: "برلين" },
    { question: "ما هي عاصمة المجر (هنغاريا)؟", options: ["براغ", "بودابست", "فيينا", "وارسو"], answer: "بودابست" },
    { question: "ما هو أكبر بلد لا يطل على البحر في العالم؟", options: ["منغوليا", "كازاخستان", "أفغانستان", "بوليفيا"], answer: "كازاخستان" },
    { question: "ما هي عاصمة كينيا؟", options: ["مومباسا", "نيروبي", "دار السلام", "عنتيبي"], answer: "نيروبي" },
    { question: "ما هي عاصمة باكستان؟", options: ["لاهور", "كراتشي", "إسلام آباد", "روالبندي"], answer: "إسلام آباد" },
    { question: "ما هي عاصمة النرويج؟", options: ["ستوكهولم", "أوسلو", "كوبنهاجن", "هلسنكي"], answer: "أوسلو" },
    { question: "ما هي عاصمة أوروجواي؟", options: ["مونتيفيديو", "بوينس آيرس", "سانتياغو", "ليما"], answer: "مونتيفيديو" },
    { question: "ما هي عاصمة أيرلندا؟", options: ["دبلن", "ديري", "بيلفاست", "كورك"], answer: "دبلن" },
    { question: "ما هي عاصمة كولومبيا؟", options: ["ليما", "بوغوتا", "كاراكاس", "بوينس آيرس"], answer: "بوغوتا" },
    { question: "ما هي عاصمة المكسيك؟", options: ["مكسيكو سيتي", "كانكون", "غوادالاخارا", "مونتيري"], answer: "مكسيكو سيتي" },
    { question: "ما هي عاصمة بيرو؟", options: ["ليما", "كوسكو", "أريكويبا", "تروخيو"], answer: "ليما" },
    { question: "ما هي عاصمة تركيا؟", options: ["اسطنبول", "أنقرة", "أزمير", "بورصة"], answer: "أنقرة" },
    { question: "ما هي عاصمة أفغانستان؟", options: ["كابول", "هرات", "قندهار", "مزار شريف"], answer: "كابول" },
    { question: "ما هي عاصمة الجزائر؟", options: ["وهران", "الجزائر العاصمة", "قسنطينة", "تلمسان"], answer: "الجزائر العاصمة" },
    { question: "ما هي عاصمة النمسا؟", options: ["فيينا", "سالزبورغ", "لينز", "غراتس"], answer: "فيينا" },
    { question: "ما هي عاصمة الدنمارك؟", options: ["كوبنهاجن", "أرهوس", "أودنسه", "آلبورغ"], answer: "كوبنهاجن" },
    { question: "ما هي عاصمة المغرب؟", options: ["الرباط", "الدار البيضاء", "فاس", "مراكش"], answer: "الرباط" },
    { question: "ما هي عاصمة كوريا الجنوبية؟", options: ["بيونغ يانغ", "سيول", "بوسان", "إنشيون"], answer: "سيول" },
    { question: "ما هي عاصمة الأردن؟", options: ["عمان", "العقبة", "إربد", "البتراء"], answer: "عمان" },
    { question: "ما هي عاصمة لبنان؟", options: ["بيروت", "طرابلس", "صيدا", "جبيل"], answer: "بيروت" },
    { question: "ما هي عاصمة سوريا؟", options: ["دمشق", "حلب", "حمص", "اللاذقية"], answer: "دمشق" },
    { question: "ما هي عاصمة السعودية؟", options: ["مكة المكرمة", "الرياض", "جدة", "المدينة المنورة"], answer: "الرياض" },
    { question: "ما هي عاصمة الإمارات؟", options: ["دبي", "أبوظبي", "الشارقة", "العين"], answer: "أبوظبي" },
    { question: "ما هي عاصمة قطر؟", options: ["الدوحة", "الريان", "الوكرة", "مسيعيد"], answer: "الدوحة" },
    { question: "ما هي عاصمة الكويت؟", options: ["الكويت", "الأحمدي", "حولي", "الفروانية"], answer: "الكويت" },
    { question: "ما هي عاصمة عمان؟", options: ["صحار", "نزوى", "صلالة", "مسقط"], answer: "مسقط" },
    { question: "ما هي عاصمة البحرين؟", options: ["المنامة", "المحرق", "عالي", "الرفاع"], answer: "المنامة" },
    { question: "ما هي عاصمة اليمن؟", options: ["عدن", "صنعاء", "تعز", "حضرموت"], answer: "صنعاء" },
    { question: "ما هي عاصمة تونس؟", options: ["صفاقس", "القيروان", "سوسة", "تونس"], answer: "تونس" },
    { question: "ما هي عاصمة ليبيا؟", options: ["بنغازي", "طرابلس", "مصراتة", "سبها"], answer: "طرابلس" },
    { question: "ما هي عاصمة السودان؟", options: ["بورسودان", "أم درمان", "الخرطوم", "كسلا"], answer: "الخرطوم" },
    { question: "ما هي عاصمة الصومال؟", options: ["هرجيسا", "بوساسو", "مقديشو", "كيسمايو"], answer: "مقديشو" },
    { question: "ما هي عاصمة جيبوتي؟", options: ["جيبوتي", "علي صبيح", "تاجورة", "أوبوك"], answer: "جيبوتي" },
    { question: "ما هي عاصمة موريتانيا؟", options: ["نواذيبو", "الزويرات", "نواكشوط", "كيهيدي"], answer: "نواكشوط" },
    { question: "ما هي عاصمة جزر القمر؟", options: ["موتسامودو", "موروني", "فومبوني", "مبويدي"], answer: "موروني" },
    { question: "ما هي عاصمة نيجيريا؟", options: ["لاغوس", "أبوجا", "إبادان", "كانو"], answer: "أبوجا" },
    { question: "ما هي عاصمة جنوب إفريقيا؟", options: ["كيب تاون", "جوهانسبرغ", "ديربان", "بريتوريا"], answer: "بريتوريا" },
    { question: "ما هي عاصمة السنغال؟", options: ["داكار", "تييس", "سالي", "مبور"], answer: "داكار" },
    { question: "ما هي عاصمة كوت ديفوار؟", options: ["أبيدجان", "ياموسوكرو", "بواكي", "دالوا"], answer: "ياموسوكرو" },
    { question: "ما هي عاصمة غانا؟", options: ["كوماسي", "أكرا", "تاكورادي", "تامالي"], answer: "أكرا" },
    { question: "ما هي عاصمة أنغولا؟", options: ["لوبانغو", "هوامبو", "بينغيلا", "لواندا"], answer: "لواندا" },
    { question: "ما هي عاصمة تنزانيا؟", options: ["دار السلام", "دودوما", "موانزا", "أروشا"], answer: "دودوما" },
    { question: "ما هي عاصمة كينيا؟", options: ["مومباسا", "نيروبي", "دار السلام", "عنتيبي"], answer: "نيروبي" },
    { question: "ما هي عاصمة إثيوبيا؟", options: ["أديس أبابا", "جوندرا", "هرار", "ديرة داوا"], answer: "أديس أبابا" },
    { question: "ما هي عاصمة الفلبين؟", options: ["مانيلا", "سيبو", "دافاو", "كيويان"], answer: "مانيلا" },
    { question: "ما هي عاصمة بولندا؟", options: ["كراكوف", "وارسو", "غدانسك", "وودج"], answer: "وارسو" },
    { question: "ما هي عاصمة سويسرا؟", options: ["زيورخ", "جنيف", "لوزان", "برن"], answer: "برن" },
    { question: "ما هي عاصمة السنغال؟", options: ["داكار", "تييس", "سالي", "مبور"], answer: "داكار" },
    { question: "ما هي عاصمة أيسلندا؟", options: ["ريكيافيك", "أكورييري", "كيفلافيك", "فيستمانا أيجار"], answer: "ريكيافيك" },
    { question: "ما هي عاصمة فنزويلا؟", options: ["كاراكاس", "ماراكايبو", "بلنسية", "سيوداد بوليفار"], answer: "كاراكاس" },
    { question: "ما هي عاصمة كوبا؟", options: ["هافانا", "سانتياغو", "كاماجوي", "سانت كلارا"], answer: "هافانا" },
    { question: "ما هي عاصمة كوبا؟", options: ["هافانا", "سانتياغو", "كاماجوي", "سانت كلارا"], answer: "هافانا" },
    { question: "ما هي عاصمة اليونان؟", options: ["أثينا", "سالونيك", "باتراس", "هيراكليون"], answer: "أثينا" },
    { question: "ما هي عاصمة إيران؟", options: ["طهران", "مشهد", "أصفهان", "شيراز"], answer: "طهران" },
    { question: "ما هي عاصمة فيتنام؟", options: ["هانوي", "هوشي منه", "دا نانغ", "هوي آن"], answer: "هانوي" },
    { question: "ما هي عاصمة أوروجواي؟", options: ["مونتيفيديو", "بوينس آيرس", "سانتياغو", "ليما"], answer: "مونتيفيديو" },
    { question: "ما هي عاصمة أفغانستان؟", options: ["كابول", "هرات", "قندهار", "مزار شريف"], answer: "كابول" }
];

// ====== منطق اللعبة الرئيسي ======
// العناصر
const mainMenu = document.getElementById('main-menu');
const gameScreen = document.getElementById('game-screen');
const infoScreen = document.getElementById('info-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const infoBtn = document.getElementById('info-btn');
const backInfoBtn = document.getElementById('back-info-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionCountElement = document.getElementById('question-count');
const questionElement = document.getElementById('question');
const optionsContainer = document.getElementById('options');
const feedbackElement = document.getElementById('feedback');
const optionButtons = document.querySelectorAll('.option-btn');
const correctAnswersElement = document.getElementById('correct-answers');

let currentQuestionIndex = 0;
let correctAnswers = 0;
let shuffledQuestions = [];

// وظيفة لعرض شاشة معينة
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

// وظيفة لبدء اللعبة
function startGame() {
    currentQuestionIndex = 0;
    correctAnswers = 0;
    shuffledQuestions = shuffleArray(questions);
    showQuestion();
}

// وظيفة لعرض السؤال الحالي
function showQuestion() {
    if (currentQuestionIndex < shuffledQuestions.length) {
        const currentQuestion = shuffledQuestions[currentQuestionIndex];
        
        questionCountElement.textContent = `السؤال ${currentQuestionIndex + 1} من ${shuffledQuestions.length}`;
        questionElement.textContent = currentQuestion.question;
        
        const shuffledOptions = shuffleArray(currentQuestion.options);
        
        optionButtons.forEach((btn, index) => {
            btn.textContent = shuffledOptions[index];
            btn.classList.remove('correct', 'wrong');
            btn.disabled = false;
        });
        
        feedbackElement.textContent = '';
        nextBtn.style.display = 'none';
        
        showScreen(gameScreen);
    } else {
        showResults();
    }
}

// وظيفة لعرض النتائج
function showResults() {
    correctAnswersElement.textContent = correctAnswers;
    showScreen(resultScreen);
}

// وظيفة لخلط عناصر مصفوفة
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// التحقق من الإجابة
optionsContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('option-btn')) {
        const selectedAnswer = event.target.textContent;
        const correctAnswer = shuffledQuestions[currentQuestionIndex].answer;
        
        optionButtons.forEach(btn => btn.disabled = true);
        
        if (selectedAnswer === correctAnswer) {
            event.target.classList.add('correct');
            feedbackElement.textContent = 'إجابة صحيحة! 🎉';
            correctAnswers++;
        } else {
            event.target.classList.add('wrong');
            feedbackElement.textContent = `إجابة خاطئة. الإجابة الصحيحة هي: ${correctAnswer}`;
        }
        nextBtn.style.display = 'inline-block';
    }
});

// معالجة أحداث الأزرار
startBtn.addEventListener('click', startGame);

infoBtn.addEventListener('click', () => {
    showScreen(infoScreen);
});

backInfoBtn.addEventListener('click', () => {
    showScreen(mainMenu);
});

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});

restartBtn.addEventListener('click', () => {
    startGame();
});

// عند تحميل الصفحة، عرض القائمة الرئيسية
window.onload = () => {
    showScreen(mainMenu);
};