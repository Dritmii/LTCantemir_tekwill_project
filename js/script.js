const defaultNewsItems = [
    {
        id: 140,
        title: {
            ru: 'Лица лицея: Кирилл Самохвалов',
            ro: 'Fețele liceului: Kirill Samohvalov'
        },
        excerpt: {
            ru: 'Знакомьтесь с нашими лучшими! Кирилл (12А) — призер олимпиад, успешно сдал Cambridge и Certiport и освобожден от BAC по румынскому.',
            ro: 'Faceți cunoștință cu cei mai buni! Kirill (12A) — premiant al olimpiadelor, a susținut Cambridge și Certiport și este scutit de BAC la română.'
        },
        date: '18.03.2026',
        image: 'image/news_kirill_140.jpg',
        link: 'https://t.me/newDCantemira/140'
    },
    {
        id: 136,
        title: {
            ru: 'Наши — в финале Tekwill Junior Ambassadors 2026🏆',
            ro: 'Ai noștri — în finala Tekwill Junior Ambassadors 2026🏆'
        },
        excerpt: {
            ru: 'Андрей Повар стал абсолютным победителем среди учеников 10–12 классов Республики Молдова. Гордимся!',
            ro: 'Andrei Povar a devenit câștigătorul absolut printre elevii claselor 10–12 din Republica Moldova. Suntem mândri!'
        },
        date: '15.03.2026',
        image: 'image/news_tekwill_winners.jpg',
        link: 'https://t.me/newDCantemira/136'
    },
    {
        id: 133,
        title: {
            ru: 'Гордость лицея — наши математики!',
            ro: 'Mândria liceului — matematicienii noștri!'
        },
        excerpt: {
            ru: 'Артём Годованчук (2-е место) и Андрей Повар (3-е место) стали призерами Республиканской Олимпиады по математике и информатике.',
            ro: 'Artem Godovanciuc (locul 2) și Andrei Povar (locul 3) au devenit premianți ai Olimpiadei Republicane de matematică și informatică.'
        },
        date: '10.03.2026',
        image: 'image/news_olympiad_133.jpg',
        link: 'https://t.me/newDCantemira/133'
    },
    {
        id: 129,
        title: {
            ru: 'Рок-бэнд «Перемена» — серебряные призеры!',
            ro: 'Rock-band «Peremena» — premianți cu argint!'
        },
        excerpt: {
            ru: 'Наша группа заняла II место в конкурсе «Гимн молодёжи» в рамках масштабного проекта «Бельцы — столица молодёжи 2026».',
            ro: 'Trupa noastră a ocupat locul II la concursul „Imnul tineretului” în cadrul proiectului „Bălți – capitala tineretului 2026”.'
        },
        date: '02.03.2026',
        image: 'image/news_peremena_131.jpg',
        link: 'https://t.me/newDCantemira/129'
    },
    {
        id: 117,
        title: {
            ru: '🏆 Победа в игре «Что? Где? Когда?»',
            ro: '🏆 Victorie la jocul „Ce? Unde? Când?”'
        },
        excerpt: {
            ru: 'Команда лицеистов под руководством Анны Валерьевны Сивун заняла I место в городской интеллектуальной игре. Гордимся нашими эрудитами!',
            ro: 'Echipa de liceeni, sub conducerea de Anna Sivun, a ocupat locul I la jocul intelectual orășenesc. Suntem mândri de erudiții noștri!'
        },
        date: '21.02.2026',
        image: 'image/news_intellectual_117.png',
        link: 'https://t.me/newDCantemira/117'
    },
    {
        id: 109,
        title: {
            ru: 'Учебный день в Парламенте РМ',
            ro: 'O zi de studiu la Parlamentul RM'
        },
        excerpt: {
            ru: 'Лицеисты посетили Парламент Республики Молдова в рамках проекта "Legea pentru Tineri", обсудив идеи молодежных инициатив.',
            ro: 'Liceenii au vizitat Parlamentul Republicii Moldova în cadrul proiectului „Legea pentru Tineri”, discutând idei de inițiative pentru tineret.'
        },
        date: '20.02.2026',
        image: 'image/news_parliament_109.png',
        link: 'https://t.me/newDCantemira/109'
    },
    {
        image: 'image/photo_2026-02-20_22-24-50.jpg',
        title: {
            ru: 'Национальный день чтения',
            ro: 'Ziua Națională a Lecturii'
        },
        excerpt: {
            ru: 'В лицее прошли творческие встречи и выставки, посвященные любви к книге и чтению.',
            ro: 'În liceu au avut loc întâlniri creative și expoziții dedicate dragostei de carte și lectură.'
        },
        date: '15.02.2024'
    },
    {
        image: 'image/photo_2026-02-20_22-24-51 (2).jpg',
        title: {
            ru: 'Инженерные проекты учащихся',
            ro: 'Proiecte de inginerie ale elevilor'
        },
        excerpt: {
            ru: 'Наши ученики представили действующие модели из дерева, созданные в рамках уроков технологий и STEM.',
            ro: 'Elevii noștri au prezentat modele funcționale din lemn, create în cadrul lecțiilor de tehnologie și STEM.'
        },
        date: '10.02.2024'
    },
    {
        image: 'image/photo_2026-02-20_22-24-48.jpg',
        title: {
            ru: 'Уголок традиций: "Casa Mare"',
            ro: 'Colțul tradițiilor: "Casa Mare"'
        },
        excerpt: {
            ru: 'В нашем лицее бережно хранят культурное наследие через этнографическую экспозицию народных традиций.',
            ro: 'În liceul nostru păstrăm cu grijă moștenirea culturală prin expoziția etnografică a tradițiilor populare.'
        },
        date: '05.02.2024'
    },
    {
        image: 'image/photo_2026-02-20_22-24-52.jpg',
        title: {
            ru: 'Курс графического дизайна',
            ro: 'Curs de design grafic'
        },
        excerpt: {
            ru: 'Ученики развивают творческие навыки, изучая основы визуальной коммуникации и брендинга.',
            ro: 'Elevii își dezvoltă abilitățile creative studiind bazele comunicării vizuale și ale brandingului.'
        },
        date: '25.01.2024'
    },
    {
        image: 'image/photo_2026-02-20_22-24-54.jpg',
        title: {
            ru: 'Модернизация учебных кабинетов',
            ro: 'Modernizarea sălilor de clasă'
        },
        excerpt: {
            ru: 'Обновленные компьютерные классы и уютные зоны отдыха создают идеальную атмосферу для обучения.',
            ro: 'Sălile de calculatoare renovate și zonele de odihnă confortabile creează o atmosferă ideală pentru învățare.'
        },
        date: '15.01.2024'
    }
];

const newsItems = typeof window !== 'undefined' && window.newsItems ? window.newsItems : defaultNewsItems;

const teachersData = {
    administration: [
        {
            name: { ru: 'Мурзак Анжела Григорьевна', ro: 'Murzac Angela' },
            position: { ru: 'Директор', ro: 'Director' },
            subject: { ru: 'Управление', ro: 'Management' },
            photo: 'image/teachers/real/murzac_angela.jpg'
        },
        {
            name: { ru: 'Анна Валерьевна Сивун', ro: 'Anna Sivun' },
            position: { ru: 'Администрация', ro: 'Administrație' },
            subject: { ru: 'Администрирование', ro: 'Administrare' },
            photo: 'image/teachers/real/sivun_anna.jpg'
        },
        {
            name: { ru: 'Тетелюк Сергей Николаевич', ro: 'Teteliuc Serghei' },
            position: { ru: 'Администрация', ro: 'Administrație' },
            subject: { ru: 'Администрирование', ro: 'Administrare' },
            photo: 'image/teachers/real/teteliuc_serghei.jpg'
        }
    ],
    highSchool: [
        {
            name: { ru: 'Фуртура Эмилия', ro: 'Furtura Emilia' },
            position: { ru: 'Учитель румынского языка', ro: 'Profesor de limba română' },
            subject: { ru: 'Румынский язык', ro: 'Limba română' },
            photo: 'image/teachers/real/furtura_emilia.jpg'
        },
        {
            name: { ru: 'Плешко Тамара Ивановна', ro: 'Pleșco Tamara' },
            position: { ru: 'Учитель истории', ro: 'Profesor de istorie' },
            subject: { ru: 'История', ro: 'Istorie' },
            photo: 'image/teachers/real/plesco_tamara.jpg'
        },
        {
            name: { ru: 'Елена Николаевна Ротару', ro: 'Elena Rotaru' },
            position: { ru: 'Учитель физики', ro: 'Profesor de fizică' },
            subject: { ru: 'Физика', ro: 'Fizică' },
            photo: 'image/teachers/stock/stock1.jpg'
        },
        {
            name: { ru: 'Светлана Георгиевна Ботнару', ro: 'Svetlana Botnaru' },
            position: { ru: 'Учитель географии', ro: 'Profesor de geografie' },
            subject: { ru: 'География', ro: 'Geografie' },
            photo: 'image/teachers/stock/stock2.jpg'
        },
        {
            name: { ru: 'Марина Ивановна Кожухарь', ro: 'Marina Cojuhari' },
            position: { ru: 'Учитель биологии', ro: 'Profesor de biologie' },
            subject: { ru: 'Биология', ro: 'Biologie' },
            photo: 'image/teachers/stock/stock3.jpg'
        },
        {
            name: { ru: 'Ольга Васильевна Сырбу', ro: 'Olga Sîrbu' },
            position: { ru: 'Учитель химии', ro: 'Profesor de chimie' },
            subject: { ru: 'Химия', ro: 'Chimie' },
            photo: 'image/teachers/stock/stock4.jpg'
        }
    ],
    elementarySchool: [
        {
            name: { ru: 'Василий Петрович Гросу', ro: 'Vasile Grosu' },
            position: { ru: 'Учитель начальных классов', ro: 'Profesor de clase primare' },
            subject: { ru: 'Начальные классы', ro: 'Clase primare' },
            photo: 'image/teachers/stock/stock5.jpg'
        },
        {
            name: { ru: 'Игорь Иванович Мунтяну', ro: 'Igor Munteanu' },
            position: { ru: 'Учитель информатики', ro: 'Profesor de informatică' },
            subject: { ru: 'Информатика', ro: 'Informatică' },
            photo: 'image/teachers/stock/stock6.jpg'
        },
        {
            name: { ru: 'Наталья Дмитриевна Лупу', ro: 'Natalia Lupu' },
            position: { ru: 'Учитель начальных классов', ro: 'Profesor de clase primare' },
            subject: { ru: 'Начальные классы', ro: 'Clase primare' },
            photo: 'image/teachers/stock/stock7.jpg'
        },
        {
            name: { ru: 'Анна Викторовна Козлова', ro: 'Anna Cozlova' },
            position: { ru: 'Учитель английского языка', ro: 'Profesor de limba engleză' },
            subject: { ru: 'Английский язык', ro: 'Limba engleză' },
            photo: 'image/teachers/stock/stock8.jpg'
        },
        {
            name: { ru: 'Андрей Витальевич Енаки', ro: 'Andrei Enachi' },
            position: { ru: 'Учитель ИЗО', ro: 'Profesor de arte plastice' },
            subject: { ru: 'ИЗО', ro: 'Arte plastice' },
            photo: 'image/teachers/stock/stock9.jpg'
        },
        {
            name: { ru: 'Виктор Павлович Русу', ro: 'Victor Rusu' },
            position: { ru: 'Учитель физкультуры', ro: 'Profesor de educație fizică' },
            subject: { ru: 'Физкультура', ro: 'Educație fizică' },
            photo: 'image/teachers/stock/stock10.jpg'
        }
    ]
};

const achievementsData = [
    {
        pride: true,
        image: 'image/news_ksenia_142.jpg',
        title: {
            ru: 'Наша гордость: Ксения Боровецкая',
            ro: 'Mândria noastră: Ksenia Borovețkaia'
        },
        description: {
            ru: 'Успешно сданы Кембриджский экзамен и румынский язык. Первые места на олимпиадах, потрясающий вокал и стабильно высокие результаты!',
            ro: 'A susținut cu succes examenul Cambridge și cel de limbă română. Locuri de frunte la olimpiade, o voce uimitoare și rezultate constant înalte!'
        },
        date: 'Март 2026',
        link: 'https://t.me/newDCantemira/142'
    },
    {
        pride: true,
        image: 'image/news_tekwill_winners.jpg',
        title: {
            ru: 'Наша гордость: Андрей Повар',
            ro: 'Mândria noastră: Andrei Povar'
        },
        description: {
            ru: 'Победитель Tekwill Junior Ambassadors 2026. Андрей занял 1-е место среди учеников 10-12 классов всей страны.',
            ro: 'Câștigătorul Tekwill Junior Ambassadors 2026. Andrei a ocupat locul 1 printre elevii claselor 10-12 din toată țara.'
        },
        date: '2026',
        link: 'https://t.me/newDCantemira/136'
    },
    {
        pride: true,
        image: 'image/news_kirill_140.jpg',
        title: {
            ru: 'Лица лицея: Кирилл Самохвалов',
            ro: 'Fețele liceului: Kirill Samohvalov'
        },
        description: {
            ru: 'Выдающиеся успехи в учебе: освобождение от BAC по румынскому языку и международные сертификаты Cambridge и Certiport.',
            ro: 'Succese deosebite în studii: scutire de BAC la limba română și certificate internaționale Cambridge și Certiport.'
        },
        date: '2026',
        link: 'https://t.me/newDCantemira/140'
    },
    {
        pride: true,
        image: 'image/news_olympiad_133.jpg',
        title: {
            ru: 'Призеры Республиканской Олимпиады',
            ro: 'Premiații Olimpiadei Republicane'
        },
        description: {
            ru: 'Артём Годованчук (II место) и Андрей Повар (III место) достойно представили лицей на республиканском уровне по математике.',
            ro: 'Artem Godovanciuc (locul II) și Andrei Povar (locul III) au reprezentat cu demnitate liceul la nivel republican la matematică.'
        },
        date: '2026',
        link: 'https://t.me/newDCantemira/133'
    },
    {
        image: 'image/IMG_20260220_200214.jpg',
        title: {
            ru: 'Успех на национальном уровне (2025)',
            ro: 'Succes la nivel național (2025)'
        },
        description: {
            ru: 'Лицей им. Д. Кантемира занял почетное III место в национальном конкурсе интеллектуальных игр "Sub căciula lui Guguță".',
            ro: 'Liceul Teoretic "D. Cantemir" a ocupat locul III la concursul național de jocuri intelectuale "Sub căciula lui Guguță".'
        },
        date: '2025'
    },
    {
        image: 'image/photo_2026-02-20_22-24-49.jpg',
        title: {
            ru: 'Галерея славы: интеллектуальные победы',
            ro: 'Galeria gloriei: victorii intelectuale'
        },
        description: {
            ru: 'Наши ученики ежегодно пополняют коллекцию трофеев престижными наградами в интеллектуальных и творческих состязаниях.',
            ro: 'Elevii noștri adaugă anual trofee noi în colecția primită la competiții intelectuale și creative de prestigiu.'
        },
        date: '2024'
    },
    {
        image: 'image/achievement_best_project.jpg',
        title: {
            ru: 'Награда за лучший школьный проект',
            ro: 'Premiu pentru cel mai bun proiect școlar'
        },
        description: {
            ru: 'Проект наших учащихся получил высокую оценку на муниципальном конкурсе инновационных идей.',
            ro: 'Proiectul elevilor noștri a fost înalt apreciat în cadrul concursului municipal de idei inovatoare.'
        },
        date: '2024'
    },
    {
        image: 'image/achievement_math_olympiad.jpg',
        title: {
            ru: 'Олимпийский резерв',
            ro: 'Rezerva olimpică'
        },
        description: {
            ru: 'Постоянные призовые места на олимпиадах по математике и точным наукам демонстрируют высокий уровень подготовки.',
            ro: 'Locurile premiante constante la olimpiadele de matematică și științe exacte demonstrează un nivel înalt de pregătire.'
        },
        date: '2024'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const translations = window.TRANSLATIONS || {};
    const htmlEl = document.documentElement;
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const langSelector = document.querySelector('.language-selector');
    const langCurrent = document.querySelector('[data-current-lang]');
    const langOptions = document.querySelectorAll('[data-lang-option]');
    const heroButton = document.querySelector('.hero-button');
    const carouselTrack = document.querySelector('.carousel-track');
    const carouselDots = document.querySelector('.carousel-indicators');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const newsGrid = document.getElementById('news-grid');

    let currentLang = localStorage.getItem('lang') || 'ru';
    let currentIndex = 0;
    var newsCards = [];
    const isSubPage = window.location.pathname.includes('/pages/');

    const baseNewsHref = isSubPage ? 'news.html' : 'pages/news.html';
    const imgPrefix = isSubPage ? '../' : '';

    function t(key, fallback = '') {
        var dict = translations[currentLang] || {};
        return key.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), dict) || fallback;
    }

    function applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const translated = t(key, el.textContent);
            el.textContent = translated;
        });

        if (langCurrent) {
            langCurrent.textContent = currentLang.toUpperCase();
        }

        htmlEl.setAttribute('lang', currentLang);
        renderNews();
        renderTeachers();
        renderAchievements();
    }

    function toggleLangDropdown(force) {
        if (!langSelector) return;
        const isOpen = force !== undefined ? force : !langSelector.classList.contains('open');
        if (isOpen) {
            langSelector.classList.add('open');
        } else {
            langSelector.classList.remove('open');
        }
    }

    function setLang(lang, force = false) {
        if (lang === currentLang && !force) return;
        currentLang = lang;
        localStorage.setItem('lang', lang);
        langOptions.forEach((opt) => opt.classList.toggle('active', opt.dataset.langOption === lang));
        applyTranslations();
    }

    function createCarouselCard(item) {
        const card = document.createElement('a');
        card.className = 'news-card';
        const imgUrl = imgPrefix + item.image;
        const bgImage = item.image ? `style="background-image:url('${imgUrl}');"` : '';
        card.innerHTML = `
            <div class="news-image-placeholder" ${bgImage}></div>
            <div class="news-content">
                <h3 class="news-title">${item.title[currentLang]}</h3>
                <p class="news-excerpt">${item.excerpt[currentLang]}</p>
                <span class="news-meta">${item.date}</span>
                <span class="news-link">${t('news.readMore', 'Читать далее →')}</span>
            </div>
        `;
        return card;
    }

    function buildCarousel() {
        if (!carouselTrack || !carouselDots || !prevBtn || !nextBtn) return;
        carouselTrack.innerHTML = '';
        carouselDots.innerHTML = '';

        newsItems.forEach((item, index) => {
            const dot = document.createElement('span');
            dot.className = `carousel-dot${index === 0 ? ' active' : ''}`;
            dot.dataset.index = String(index);
            carouselDots.appendChild(dot);
        });

        const lastItem = newsItems[newsItems.length - 1];
        const lastClone = createCarouselCard(lastItem);
        lastClone.setAttribute('href', lastItem.link || baseNewsHref);
        if (lastItem.link) lastClone.setAttribute('target', '_blank');
        carouselTrack.appendChild(lastClone);

        newsItems.forEach((item) => {
            const card = createCarouselCard(item);
            card.setAttribute('href', item.link || baseNewsHref);
            if (item.link) card.setAttribute('target', '_blank');
            carouselTrack.appendChild(card);
        });

        const firstItem = newsItems[0];
        const firstClone = createCarouselCard(firstItem);
        firstClone.setAttribute('href', firstItem.link || baseNewsHref);
        if (firstItem.link) firstClone.setAttribute('target', '_blank');
        carouselTrack.appendChild(firstClone);

        newsCards = Array.from(carouselTrack.querySelectorAll('.news-card'));

        currentIndex = 1;
        attachDotHandlers();

        carouselTrack.style.transition = 'none';
        updateCarousel();
        setTimeout(() => {
            carouselTrack.style.transition = 'transform 0.5s ease';
        }, 50);
    }

    function updateCarousel() {
        if (!carouselTrack || newsCards.length === 0) return;
        const cardWidth = newsCards[0].offsetWidth;
        const translateX = -currentIndex * cardWidth;
        carouselTrack.style.transform = `translateX(${translateX}px)`;

        let dotIndex;
        if (currentIndex === 0) {
            dotIndex = newsItems.length - 1;
        } else if (currentIndex === newsCards.length - 1) {
            dotIndex = 0;
        } else {
            dotIndex = currentIndex - 1;
        }

        carouselDots.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
            if (idx === dotIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    function attachDotHandlers() {
        carouselDots.querySelectorAll('.carousel-dot').forEach((dot) => {
            dot.addEventListener('click', () => {
                currentIndex = Number(dot.dataset.index) + 1;
                updateCarousel();
            });
        });
    }

    function renderNewsGrid() {
        if (!newsGrid) return;
        newsGrid.innerHTML = '';
        newsItems.forEach((item) => {
            const card = document.createElement('a');
            card.className = 'news-card-grid';
            card.href = item.link || baseNewsHref;
            if (item.link) card.target = '_blank';

            const image = document.createElement('div');
            image.className = 'news-thumb';
            image.style.backgroundImage = `url('${imgPrefix + item.image}')`;

            const body = document.createElement('div');
            body.className = 'news-card-body';
            const title = document.createElement('h3');
            title.className = 'news-title';
            title.textContent = item.title[currentLang];
            const excerpt = document.createElement('p');
            excerpt.className = 'news-excerpt';
            excerpt.textContent = item.excerpt[currentLang];
            const meta = document.createElement('span');
            meta.className = 'news-meta';
            meta.textContent = item.date;
            const linkIndicator = document.createElement('span');
            linkIndicator.className = 'news-link';
            linkIndicator.textContent = t('news.readMore', 'Читать далее →');

            body.appendChild(title);
            body.appendChild(excerpt);
            body.appendChild(meta);
            body.appendChild(linkIndicator);

            card.appendChild(image);
            card.appendChild(body);
            newsGrid.appendChild(card);
        });
    }

    function renderNews() {
        buildCarousel();
        renderNewsGrid();
    }

    function closeMenu() {
        if (burger) burger.classList.remove('active');
        if (nav) nav.classList.remove('open');
        document.body.classList.remove('no-scroll');
        if (burger) burger.setAttribute('aria-expanded', 'false');
    }

    function smoothScrollToAnchor(hash) {
        if (!hash) return;

        var targetId = hash.substring(1);
        var targetElement = document.getElementById(targetId);

        if (targetElement) {
            var headerHeight = 0;
            var pos = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

            window.scrollTo({
                top: pos,
                behavior: 'smooth'
            });
        }
    }

    function handleAnchorLinks() {
        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');

                if (!href || href === '#' || href === '#!') {
                    return;
                }

                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    e.preventDefault();
                    smoothScrollToAnchor(href);

                    if (window.innerWidth <= 768) {
                        closeMenu();
                    }

                    if (history.pushState) {
                        history.pushState(null, null, href);
                    }
                }
            });
        });

        if (window.location.hash) {
            setTimeout(() => {
                smoothScrollToAnchor(window.location.hash);
            }, 100);
        }
    }

    if (burger && nav) {
        burger.addEventListener('click', () => {
            var willOpen = !nav.classList.contains('open');
            nav.classList.toggle('open', willOpen);
            burger.classList.toggle('active', willOpen);
            document.body.classList.toggle('no-scroll', willOpen);
            burger.setAttribute('aria-expanded', String(willOpen));
        });
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                closeMenu();
            }
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
        updateCarousel();
    });

    if (langSelector) {
        langSelector.addEventListener('click', (event) => {
            event.stopPropagation();
            toggleLangDropdown();
        });
    }

    langOptions.forEach((option) => {
        option.addEventListener('click', (event) => {
            event.stopPropagation();
            const lang = option.dataset.langOption;
            toggleLangDropdown(false);
            setLang(lang);
        });
    });

    document.addEventListener('click', (event) => {
        if (langSelector && !langSelector.contains(event.target)) {
            toggleLangDropdown(false);
        }
    });

    let isTransitioning = false;

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (isTransitioning) return;
            currentIndex -= 1;
            updateCarousel();
            checkLoop();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (isTransitioning) return;
            currentIndex += 1;
            updateCarousel();
            checkLoop();
        });
    }

    function checkLoop() {
        isTransitioning = true;
        setTimeout(() => {
            isTransitioning = false;
            if (currentIndex === newsCards.length - 1) {
                carouselTrack.style.transition = 'none';
                currentIndex = 1;
                updateCarousel();
                setTimeout(() => {
                    carouselTrack.style.transition = 'transform 0.5s ease';
                }, 50);
            }
            if (currentIndex === 0) {
                carouselTrack.style.transition = 'none';
                currentIndex = newsCards.length - 2;
                updateCarousel();
                setTimeout(() => {
                    carouselTrack.style.transition = 'transform 0.5s ease';
                }, 50);
            }
        }, 500);
    }

    function renderTeachers() {
        const adminGrid = document.getElementById('teachers-administration');
        const highSchoolGrid = document.getElementById('teachers-highschool');
        const elementaryGrid = document.getElementById('teachers-elementary');

        if (adminGrid) {
            adminGrid.innerHTML = '';
            teachersData.administration.forEach((teacher) => {
                const card = createTeacherCard(teacher);
                adminGrid.appendChild(card);
            });
        }

        if (highSchoolGrid) {
            highSchoolGrid.innerHTML = '';
            teachersData.highSchool.forEach((teacher) => {
                const card = createTeacherCard(teacher);
                highSchoolGrid.appendChild(card);
            });
        }

        if (elementaryGrid) {
            elementaryGrid.innerHTML = '';
            teachersData.elementarySchool.forEach((teacher) => {
                const card = createTeacherCard(teacher);
                elementaryGrid.appendChild(card);
            });
        }
    }

    function createTeacherCard(teacher) {
        const card = document.createElement('div');
        card.className = 'teacher-card';
        const photo = document.createElement('div');
        photo.className = 'teacher-photo';
        var finalPhotoPath = teacher.photo;
        if (!isSubPage && finalPhotoPath.startsWith('../')) {
            finalPhotoPath = finalPhotoPath.substring(3);
        } else if (isSubPage && !finalPhotoPath.startsWith('../')) {
            finalPhotoPath = '../' + finalPhotoPath;
        }
        photo.style.backgroundImage = `url('${finalPhotoPath}')`;

        const info = document.createElement('div');
        info.className = 'teacher-info';
        const name = document.createElement('h3');
        name.className = 'teacher-name';
        name.textContent = teacher.name[currentLang];
        const position = document.createElement('p');
        position.className = 'teacher-position';
        position.textContent = teacher.position[currentLang];
        const subject = document.createElement('p');
        subject.className = 'teacher-subject';
        subject.textContent = teacher.subject[currentLang];

        info.appendChild(name);
        info.appendChild(position);
        info.appendChild(subject);

        card.appendChild(photo);
        card.appendChild(info);
        return card;
    }

    function renderAchievements() {
        const prideGrid = document.getElementById('pride-grid');
        const achievementsGrid = document.getElementById('achievements-grid');
        if (!prideGrid && !achievementsGrid) return;

        if (prideGrid) prideGrid.innerHTML = '';
        if (achievementsGrid) achievementsGrid.innerHTML = '';
        achievementsData.forEach((achievement) => {
            const card = document.createElement(achievement.link ? 'a' : 'article');
            card.className = 'achievement-card';
            if (achievement.link) {
                card.href = achievement.link;
                card.target = '_blank';
            }

            const image = document.createElement('div');
            image.className = 'achievement-image';
            image.style.backgroundImage = `url('${imgPrefix + achievement.image}')`;

            const content = document.createElement('div');
            content.className = 'achievement-content';
            const title = document.createElement('h3');
            title.className = 'achievement-title';
            title.textContent = achievement.title[currentLang];
            const description = document.createElement('p');
            description.className = 'achievement-description';
            description.textContent = achievement.description[currentLang];
            const date = document.createElement('span');
            date.className = 'achievement-date';
            date.textContent = achievement.date;

            content.appendChild(title);
            content.appendChild(description);
            content.appendChild(date);

            card.appendChild(image);
            card.appendChild(content);

            if (achievement.pride && prideGrid) {
                prideGrid.appendChild(card);
            } else if (!achievement.pride && achievementsGrid) {
                achievementsGrid.appendChild(card);
            }
        });
    }

    handleAnchorLinks();

    function initScrollReveal() {
        const revealElements = document.querySelectorAll('section, .news-card-grid, .teacher-card, .achievement-card');
        revealElements.forEach(el => el.classList.add('reveal'));

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    }

    setLang(currentLang, true);
    initScrollReveal();

    if (heroButton) {
        heroButton.addEventListener('click', () => {
            window.location.href = 'pages/achievements.html';
        });
    }

    const scrollToTopBtn = document.getElementById('scrollToTop');
    if (scrollToTopBtn) {
        const toggleButton = () => {
            if (window.scrollY > 400) {
                scrollToTopBtn.classList.add('show');
            } else {
                scrollToTopBtn.classList.remove('show');
            }
        };

        window.addEventListener('scroll', toggleButton, { passive: true });
        toggleButton();

        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    const receptionForm = document.getElementById('reception-form');
    const receptionTableContainer = document.getElementById('reception-table-container');

    if (receptionForm && receptionTableContainer) {
        function renderReceptionTable() {
            const requests = JSON.parse(localStorage.getItem('receptionRequests') || '[]');
            if (requests.length === 0) {
                receptionTableContainer.innerHTML = `<p class="no-data-msg" data-i18n="reception.noRequests">${t('reception.noRequests', 'У вас пока нет поданных обращений.')}</p>`;
                return;
            }

            let html = `
                <table class="reception-table">
                    <thead>
                        <tr>
                            <th data-i18n="reception.colDate">${t('reception.colDate', 'Дата')}</th>
                            <th data-i18n="reception.colType">${t('reception.colType', 'Тип')}</th>
                            <th data-i18n="reception.colMessage">${t('reception.colMessage', 'Сообщение')}</th>
                        </tr>
                    </thead>
                    <tbody>
            `;

            requests.forEach(req => {
                html += `
                    <tr>
                        <td>${req.date}</td>
                        <td>${req.type}</td>
                        <td>${req.message}</td>
                    </tr>
                `;
            });

            html += `</tbody></table>`;
            receptionTableContainer.innerHTML = html;
        }

        receptionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('user-name').value;
            const contact = document.getElementById('user-contact').value;
            const type = document.getElementById('request-type').value;
            const message = document.getElementById('user-message').value;
            const date = new Date().toLocaleDateString();

            const requests = JSON.parse(localStorage.getItem('receptionRequests') || '[]');
            requests.push({ name, contact, type, message, date });
            localStorage.setItem('receptionRequests', JSON.stringify(requests));

            alert(t('reception.successMsg', 'Ваше обращение успешно сохранено!'));
            receptionForm.reset();
            renderReceptionTable();
        });

        renderReceptionTable();
    }
});