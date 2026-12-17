// Interface texts: English | Russian | Kazakh, one per line. {} is a number, a name or another word that is kept.
// The Kazakh column and the school terms were written without a native reviewer: a teacher of Kazakh must read them
// before the school uses them (docs/CONTENT_REVIEW.md).
const COMMON = `
Open Classes | Открыть классы | Сыныптарды ашу
Your teacher gives Speaking tasks in Classes. Record your answer there and the teacher listens and gives a score. | Учитель даёт задания на говорение в разделе «Классы». Запишите ответ там, и учитель прослушает его и поставит оценку. | Мұғалім сөйлеу тапсырмаларын «Сыныптар» бөлімінде береді. Жауабыңызды сонда жазып алыңыз, мұғалім тыңдап, баға қояды.
+ Save | + Сохранить | + Сақтау
✓ Saved | ✓ Сохранено | ✓ Сақталды
My words is full ({}). Remove words you already know. | В «Моих словах» нет места ({}). Удалите слова, которые уже знаете. | «Менің сөздерімде» орын жоқ ({}). Білетін сөздеріңізді өшіріңіз.
Saved words go to My words in Smart review. They come back for a check after 1, 3, 7, 16 and 35 days. | Сохранённые слова попадают в «Мои слова» в умном повторении. Они вернутся на проверку через 1, 3, 7, 16 и 35 дней. | Сақталған сөздер ақылды қайталаудағы «Менің сөздерім» бөліміне түседі. Олар 1, 3, 7, 16 және 35 күннен кейін тексеруге қайтады.
My words ({}) | Мои слова ({}) | Менің сөздерім ({})
My words: {} of {} | Мои слова: {} из {} | Менің сөздерім: {} / {}
Stop | Стоп | Тоқтату
Be honest: this is your own check, not a score. | Отвечайте честно: это ваша самопроверка, а не оценка. | Шынайы жауап беріңіз: бұл баға емес, өзіңізді тексеру.
I knew it | Я знал(а) | Білдім
Not yet | Пока нет | Әзірге жоқ
No meaning saved. | Значение не сохранено. | Мағынасы сақталмаған.
Say the meaning to yourself, or use the word in a sentence. Then check. | Скажите значение про себя или придумайте предложение с этим словом. Потом проверьте. | Мағынасын іштей айтыңыз немесе сөзбен сөйлем құраңыз. Содан кейін тексеріңіз.
Show the meaning | Показать значение | Мағынасын көрсету
Words checked: {} | Проверено слов: {} | Тексерілген сөздер: {}
Words you knew come back later; the others come back today. | Слова, которые вы знали, вернутся позже, остальные — сегодня. | Білген сөздеріңіз кейін, қалғандары бүгін қайтады.
No saved words yet | Сохранённых слов пока нет | Әзірге сақталған сөз жоқ
Open a topic in Learn and press + Save next to new words. They come back here after 1, 3, 7, 16 and 35 days. | Откройте тему в разделе Learn и нажмите «+ Сохранить» рядом с новыми словами. Они вернутся сюда через 1, 3, 7, 16 и 35 дней. | Learn бөлімінде тақырыпты ашып, жаңа сөздердің жанындағы «+ Сақтау» батырмасын басыңыз. Олар осында 1, 3, 7, 16 және 35 күннен кейін қайтады.
Go to topics | К темам | Тақырыптарға өту
Words to check now: {} | Слов на проверку сейчас: {} | Қазір тексерілетін сөздер: {}
Nothing to check now. Next check: {} | Сейчас проверять нечего. Следующая проверка: {} | Қазір тексеретін ештеңе жоқ. Келесі тексеру: {}
Nothing to check now. | Сейчас проверять нечего. | Қазір тексеретін ештеңе жоқ.
Gaps: {} days. "Not yet" brings a word back today. | Интервалы: {} дн. «Пока нет» возвращает слово сегодня же. | Аралықтар: {} күн. «Әзірге жоқ» сөзді бүгін қайтарады.
Check words: {} | Проверить слова: {} | Сөздерді тексеру: {}
Check words | Проверить слова | Сөздерді тексеру
Show the list | Показать список | Тізімді көрсету
Hide the list | Скрыть список | Тізімді жасыру
Box {} | Ступень {} | {}-саты
Remove | Удалить | Өшіру
Remove from My words: {} | Удалить из «Моих слов»: {} | «Менің сөздерімнен» өшіру: {}
Save to My words: {} | Сохранить в «Мои слова»: {} | «Менің сөздерім» бөліміне сақтау: {}
Remove {} | Удалить {} | Өшіру: {}
Welcome to LEVEL UP | Добро пожаловать в LEVEL UP | LEVEL UP-қа қош келдіңіз
Sign in if you already have an account, or create a new one. | Войдите, если аккаунт уже есть, или создайте новый. | Аккаунтыңыз болса, кіріңіз немесе жаңасын ашыңыз.
Show all {} topics | Показать все темы: {} | Барлық тақырыптарды көрсету: {}
Show fewer topics | Показать меньше тем | Азырақ тақырып көрсету
Today | Сегодня | Бүгін
Not handed in on time | Не сдали вовремя | Уақытында тапсырмағандар
Everyone handed in the homework that is due. | Все сдали работы, срок которых прошёл. | Мерзімі өткен жұмыстарды бәрі тапсырды.
Waiting for your grade | Ждут вашей оценки | Бағаңызды күтуде
Due tomorrow | Срок сдачи завтра | Тапсыру мерзімі ертең
No homework is due tomorrow. | На завтра нет работ со сроком сдачи. | Ертеңге мерзімі бар жұмыс жоқ.
and {} more | и ещё {} | және тағы {}
earned | получено | алынды
{}: earned | {}: получено | {}: алынды
New badge: {} | Новый значок: {} | Жаңа белгі: {}
Level Assessed | Уровень определён | Деңгей анықталды
Seven Days in a Row | Семь дней подряд | Қатарынан жеті күн
Teacher's Grade | Оценка учителя | Мұғалім бағасы
50 Tasks Completed | 50 выполненных заданий | 50 тапсырма орындалды
New CEFR Level | Новый уровень CEFR | Жаңа CEFR деңгейі
Mistakes Mastered | Ошибки исправлены | Қателер түзетілді
New CEFR level: {}. Bonus +50 XP. | Новый уровень CEFR: {}. Бонус +50 XP. | Жаңа CEFR деңгейі: {}. Бонус +50 XP.
Skip to content | Перейти к содержанию | Мазмұнға өту
Home | Главная | Басты бет
Learn | Обучение | Оқу
Classes | Классы | Сыныптар
Leaderboard | Рейтинг | Рейтинг
Friends | Друзья | Достар
Profile | Профиль | Профиль
Help | Помощь | Көмек
Library | Библиотека | Кітапхана
Inbox | Входящие | Кіріс хабарлар
Inbox, {} unread | Входящие, непрочитанных: {} | Кіріс хабарлар, оқылмағаны: {}
Sections | Разделы | Бөлімдер
Sign out | Выйти | Шығу
Sign in | Войти | Кіру
Sign up | Зарегистрироваться | Тіркелу
Back | Назад | Артқа
Next | Далее | Келесі
Previous | Назад | Алдыңғы
Close | Закрыть | Жабу
Cancel | Отмена | Бас тарту
Save | Сохранить | Сақтау
Open | Открыть | Ашу
Start | Начать | Бастау
Continue | Продолжить | Жалғастыру
Change | Изменить | Өзгерту
Copy | Скопировать | Көшіру
Copied | Скопировано | Көшірілді
Delete | Удалить | Жою
Check | Проверить | Тексеру
Show | Показать | Көрсету
Yes | Да | Иә
No | Нет | Жоқ
Later | Позже | Кейін
Stay | Остаться | Қалу
Leave | Выйти | Шығу
leave | выйти | шығу
All | Все | Барлығы
or | или | немесе
and | и | және
of | из | /
Level | Уровень | Деңгей
Name | Имя | Аты
Role | Роль | Рөл
Status | Статус | Мәртебе
Time | Время | Уақыт
Details | Подробности | Толығырақ
Action | Действие | Әрекет
Who | Кто | Кім
Class | Класс | Сынып
Try again | Повторить | Қайталау
Loading… | Загрузка… | Жүктелуде…
Student | Ученик | Оқушы
Teacher | Учитель | Мұғалім
Moderator | Модератор | Модератор
Admin | Администратор | Әкімші
Director | Администрация школы | Мектеп әкімшілігі
School administration | Администрация школы | Мектеп әкімшілігі
Students | Ученики | Оқушылар
Reading | Чтение | Оқылым
Writing | Письмо | Жазылым
Listening | Аудирование | Тыңдалым
Speaking | Говорение | Айтылым
Grammar | Грамматика | Грамматика
Vocabulary | Лексика | Сөздік қор
Beginner | Начальный | Бастауыш
Elementary | Элементарный | Қарапайым
Intermediate | Средний | Орта
Upper-Intermediate | Выше среднего | Ортадан жоғары
Advanced | Продвинутый | Жоғары
Proficiency | Свободное владение | Еркін меңгеру
Not started | Не начато | Басталмаған
not started | не начато | басталмаған
mastered | освоено | меңгерілді
done | готово | дайын
Done | Готово | Дайын
words | слов | сөз
words · | слов · | сөз ·
pages | стр. | бет
units | разделов | бөлім
tests | тестов | тест
questions | вопросов | сұрақ
answered | отвечено | жауап берілді
correct | верно | дұрыс
min | мин | мин
min · | мин · | мин ·
· about | · около | · шамамен
about | около | шамамен
XP | XP | XP
LEVEL UP home | LEVEL UP, на главную | LEVEL UP, басты бет
`;
const AUTH = `
Learn English by level. | Учите английский по уровням. | Ағылшын тілін деңгейлер бойынша үйреніңіз.
Prove it with real practice. | Закрепляйте на практике. | Тәжірибеде бекітіңіз.
An adaptive CEFR studio: a placement test that finds your level, lessons from A1 to C2, IELTS-style mock exams and a library of free classics. | Тест, который определяет уровень, уроки от A1 до C2, пробные экзамены в стиле IELTS и библиотека бесплатной классики. | Деңгейді анықтайтын тест, A1-ден C2-ге дейінгі сабақтар, IELTS үлгісіндегі сынақ емтихандары және тегін классика кітапханасы.
Adaptive placement across A1–C2 | Тест на уровень от A1 до C2 | A1–C2 деңгейін анықтау тесті
Real reading, writing, listening and speaking tasks | Задания по чтению, письму, аудированию и говорению | Оқылым, жазылым, тыңдалым және айтылым тапсырмалары
Spaced review with three mastery boxes | Повторение ошибок в три шага | Қателерді үш қадаммен қайталау
Speaking practice with recording and self-check | Говорение с записью и самопроверкой | Жазып алу және өзін-өзі тексеру арқылы айтылым
Your path | Ваш путь | Сіздің жолыңыз
Your level updates as you complete tasks, and the placement test sets the starting point. | Тест задаёт начальный уровень, а задания помогают расти дальше. | Тест бастапқы деңгейді анықтайды, тапсырмалар әрі қарай өсуге көмектеседі.
Learn. Improve. Communicate. English by CEFR levels, A1 to C2. | Английский по уровням CEFR, от A1 до C2. | CEFR деңгейлері бойынша ағылшын тілі, A1-ден C2-ге дейін.
Create your account | Создайте аккаунт | Аккаунт ашыңыз
First, choose your account type. | Сначала выберите, кто вы. | Алдымен кім екеніңізді таңдаңыз.
I want to learn English | Я хочу учить английский | Ағылшын тілін үйренгім келеді
Placement test, lessons A1–C2, topic and mock tests. | Тест на уровень, уроки A1–C2, тесты по темам и пробные экзамены. | Деңгей тесті, A1–C2 сабақтары, тақырыптық және сынақ тесттері.
I teach English | Я преподаю английский | Ағылшын тілінен сабақ беремін
Starts as a student account until the administrator turns on teacher access. | Сначала это аккаунт ученика. Доступ учителя включает администратор. | Алдымен оқушы аккаунты болады. Мұғалім рұқсатын әкімші қосады.
Already have an account? | Уже есть аккаунт? | Аккаунтыңыз бар ма?
Student account | Аккаунт ученика | Оқушы аккаунты
Teacher account | Аккаунт учителя | Мұғалім аккаунты
Account type: | Тип аккаунта: | Аккаунт түрі:
Teacher (request) | Учитель (по заявке) | Мұғалім (өтінім бойынша)
Sign in with Apple, Google, email or username | Вход через Apple, Google, почту или имя пользователя | Apple, Google, пошта немесе пайдаланушы аты арқылы кіру
Opening {}… | Открываем {}… | {} ашылуда…
Continue in the {} window | Продолжи в окне {} | {} терезесінде жалғастыр
Choose your account there. LEVEL UP stays open here and signs you in by itself. | Выбери там свой аккаунт. LEVEL UP остаётся открытым здесь и сам выполнит вход. | Сол жерде аккаунтыңды таңда. LEVEL UP осы жерде ашық қалады және өзі кіргізеді.
Finishing sign-in… | Завершаем вход… | Кіру аяқталуда…
Your account opens in a few seconds. | Аккаунт откроется через несколько секунд. | Аккаунт бірнеше секундтан кейін ашылады.
Not signed in yet | Вход ещё не выполнен | Әлі кірген жоқсың
The {} window was closed before sign-in finished. | Окно {} закрылось до завершения входа. | {} терезесі кіру аяқталғанша жабылды.
Sign-in with {} was cancelled. Nothing was changed. | Вход через {} отменён. Ничего не изменилось. | {} арқылы кіру тоқтатылды. Ештеңе өзгерген жоқ.
Sign-in with {} did not finish. Try again or use your email. | Вход через {} не завершился. Попробуй ещё раз или войди по почте. | {} арқылы кіру аяқталмады. Қайталап көр немесе пошта арқылы кір.
Too many attempts. Wait a minute and try again. | Слишком много попыток. Подожди минуту и попробуй снова. | Әрекет тым көп. Бір минут күтіп, қайталап көр.
Show the window | Показать окно | Терезені көрсету
Use another way to sign in | Войти другим способом | Басқа жолмен кіру
New to LEVEL UP? | Впервые в LEVEL UP? | LEVEL UP-та алғаш рет пе?
Create an account | Создать аккаунт | Аккаунт ашу
Create account | Создать аккаунт | Аккаунт ашу
Sign in to LEVEL UP | Вход в LEVEL UP | LEVEL UP-қа кіру
Use Apple, Google, your email or your username | Apple, Google, почта или имя пользователя | Apple, Google, пошта немесе пайдаланушы аты
Email address or username | Почта или имя пользователя | Пошта немесе пайдаланушы аты
Email address | Электронная почта | Электрондық пошта
Username | Имя пользователя | Пайдаланушы аты
First name | Имя | Аты
Last name | Фамилия | Тегі
Password | Пароль | Құпиясөз
Enter email or username | Введите почту или имя пользователя | Пошта немесе пайдаланушы атын енгізіңіз
Enter your password | Введите пароль | Құпиясөзді енгізіңіз
Show password | Показать пароль | Құпиясөзді көрсету
Hide password | Скрыть пароль | Құпиясөзді жасыру
Forgot password? | Забыли пароль? | Құпиясөзді ұмыттыңыз ба?
Don’t have an account? | Нет аккаунта? | Аккаунтыңыз жоқ па?
Use another method | Другой способ | Басқа тәсіл
Check your email | Проверьте почту | Поштаңызды тексеріңіз
Couldn't find your account. | Аккаунт не найден. | Аккаунт табылмады.
Password is incorrect. Try again, or use another method. | Неверный пароль. Попробуйте ещё раз или выберите другой способ. | Құпиясөз қате. Қайта көріңіз немесе басқа тәсілді таңдаңыз.
Sign-in is unavailable | Вход недоступен | Кіру мүмкін емес
Continue your placement test? | Продолжить тест на уровень? | Деңгей тестін жалғастырасыз ба?
Find your level first? | Сначала узнаем ваш уровень? | Алдымен деңгейіңізді анықтайық па?
Your answers are saved. Pick up where you stopped, or come back to it later. | Ответы сохранены. Продолжите сейчас или вернитесь позже. | Жауаптарыңыз сақталды. Қазір жалғастырыңыз немесе кейін оралыңыз.
An adaptive test — grammar, vocabulary, reading, listening and a little writing — sets your starting level from A1 to C2, and Learn opens the right lessons. About 25–40 minutes; you can save and finish it later. | Тест по грамматике, лексике, чтению, аудированию и немного письму определит начальный уровень от A1 до C2 и откроет подходящие уроки. Около 25–40 минут, можно сохранить и закончить позже. | Грамматика, лексика, оқылым, тыңдалым және аздап жазылым тесті бастапқы деңгейіңізді (A1–C2) анықтап, сәйкес сабақтарды ашады. Шамамен 25–40 минут, сақтап, кейін аяқтауға болады.
Continue now | Продолжить сейчас | Қазір жалғастыру
Start the test now | Начать тест | Тестті бастау
`;
const HOME = `
Good morning | Доброе утро | Қайырлы таң
Good afternoon | Добрый день | Қайырлы күн
Good evening | Добрый вечер | Қайырлы кеш
Level not assessed yet | Уровень ещё не определён | Деңгей әлі анықталмаған
level not assessed yet | уровень ещё не определён | деңгей әлі анықталмаған
not assessed | не определён | анықталмаған
not assessed yet | ещё не определён | әлі анықталмаған
Keep going — you're doing great! | Так держать, у вас отлично получается! | Осылай жалғастырыңыз, жақсы келе жатырсыз!
Your English level hasn't been assessed yet. | Ваш уровень английского ещё не определён. | Ағылшын тілі деңгейіңіз әлі анықталмаған.
Take a placement test to discover your English level and get a personalised learning path. | Пройдите тест, чтобы узнать свой уровень и получить подходящие уроки. | Деңгейіңізді біліп, сәйкес сабақтар алу үшін тест тапсырыңыз.
Your test is saved ({} answered). Continue it to discover your English level and get a personalised learning path. | Тест сохранён (ответов: {}). Продолжите, чтобы узнать свой уровень. | Тест сақталды (жауап: {}). Деңгейіңізді білу үшін жалғастырыңыз.
Continue Placement Test | Продолжить тест на уровень | Деңгей тестін жалғастыру
Start Placement Test Now | Пройти тест на уровень | Деңгей тестін бастау
Continue your placement test · {} answered | Продолжите тест · ответов: {} | Тестті жалғастырыңыз · жауап: {}
Take the placement test to find your level | Пройдите тест, чтобы узнать уровень | Деңгейіңізді білу үшін тест тапсырыңыз
Continue learning | Продолжить обучение | Оқуды жалғастыру
Keep going with your current lesson. | Продолжите текущий урок. | Ағымдағы сабақты жалғастырыңыз.
Browse all levels | Все уровни | Барлық деңгейлер
lessons | уроков | сабақ
Review | Повторение | Қайталау
Revise your mistakes. | Повторите свои ошибки. | Қателеріңізді қайталаңыз.
Start review | Начать повторение | Қайталауды бастау
Review your mistakes | Повторите ошибки | Қателерді қайталаңыз
{} waiting. | Ждут повторения: {}. | Қайталауды күтуде: {}.
{} questions you answered wrongly are waiting. A three-minute session fixes most of them. | Вопросов с ошибками: {}. Трёх минут хватит, чтобы повторить большинство. | Қате жауап берілген сұрақтар: {}. Көбін үш минутта қайталауға болады.
Your Library | Ваша библиотека | Кітапханаңыз
books to read online and | книг для чтения онлайн и | онлайн оқуға арналған кітап және
textbook study plans, A1 to C2. | планов по учебникам, от A1 до C2. | оқулық жоспары, A1-ден C2-ге дейін.
Open the library | Открыть библиотеку | Кітапхананы ашу
Your weekly activity | Активность за неделю | Апталық белсенділік
Streak | Серия | Серия
Streak / best | Серия / лучшая | Серия / үздік
day | день | күн
days | дней | күн
XP to spend | XP можно потратить | XP жұмсауға болады
earned in total | заработано всего | барлығы жиналды
XP earned in total | XP заработано всего | барлығы жиналған XP
Freeze · 100 XP | Заморозка · 100 XP | Мұздату · 100 XP
Record a Speaking answer | Запишите устный ответ | Ауызша жауап жазыңыз
Open Speaking | Открыть говорение | Айтылымды ашу
Open Learn | Открыть обучение | Оқуды ашу
Practise words in context | Слова в контексте | Контекстегі сөздер
Complete one task today to start your streak. | Выполните сегодня одно задание, чтобы начать серию. | Серияны бастау үшін бүгін бір тапсырма орындаңыз.
Experience points | Очки опыта | Тәжірибе ұпайлары
Current daily streak | Текущая серия дней | Ағымдағы күндік серия
CEFR ladder, level not assessed yet | Шкала CEFR, уровень ещё не определён | CEFR шкаласы, деңгей әлі анықталмаған
Your account and sign-in settings. | Ваш аккаунт и настройки входа. | Аккаунт және кіру баптаулары.
Level ups | Повышений уровня | Деңгей көтерілді
Speaking scale | Шкала говорения | Айтылым шкаласы
not submitted | не сдано | тапсырылмаған
Only a live teacher can change this scale. | Эту шкалу меняет только учитель. | Бұл шкаланы тек мұғалім өзгертеді.
AI and auto-tests never do. | ИИ и автотесты её не меняют. | ЖИ мен автотесттер оны өзгертпейді.
Level progress | Прогресс уровня | Деңгей прогресі
English level not assessed yet. | Уровень английского ещё не определён. | Ағылшын тілі деңгейі әлі анықталмаған.
Tasks this week: | Заданий за неделю: | Осы аптадағы тапсырмалар:
Badges & goals | Значки и цели | Белгілер мен мақсаттар
{} of {} earned | Получено: {} из {} | Алынды: {} / {}
Take the placement test | Пройти тест на уровень | Деңгей тестін тапсыру
Study 7 days in a row | Заниматься 7 дней подряд | 7 күн қатарынан оқу
Get a grade from a live teacher | Получить оценку от учителя | Мұғалімнен баға алу
Complete 50 tasks | Выполнить 50 заданий | 50 тапсырма орындау
Raise your CEFR level | Повысить уровень CEFR | CEFR деңгейін көтеру
Master 5 mistakes from the mistake bank | Исправить 5 ошибок из банка ошибок | Қателер банкінен 5 қатені түзету
since Monday | с понедельника | дүйсенбіден бері
Last 35 days | Последние 35 дней | Соңғы 35 күн
less | меньше | аз
more | больше | көп
Avatar | Аватар | Аватар
Preset avatars | Готовые аватары | Дайын аватарлар
Preset avatars apply immediately. An uploaded photo is hidden from others until a moderator approves it. | Готовые аватары меняются сразу. Своё фото другие увидят после проверки модератором. | Дайын аватарлар бірден өзгереді. Жүктелген фотоны басқалар модератор тексергеннен кейін көреді.
default initials | инициалы | инициалдар
Upload your own photo | Загрузить своё фото | Өз фотоңызды жүктеу
Sign-in | Вход | Кіру
Sign-in methods | Способы входа | Кіру тәсілдері
Email · {} | Почта · {} | Пошта · {}
Username · {} | Имя пользователя · {} | Пайдаланушы аты · {}
Add a password, or connect Apple or Google to this same account. Each new method is verified first, so no duplicate account is created and your progress, results, friends and role stay on this account. | Добавьте пароль или подключите Apple или Google к этому же аккаунту. Каждый способ сначала проверяется, поэтому второй аккаунт не появится, а прогресс и роль сохранятся. | Осы аккаунтқа құпиясөз қосыңыз немесе Apple не Google байланыстырыңыз. Әр тәсіл алдымен тексеріледі, сондықтан екінші аккаунт ашылмайды, прогресс пен рөл сақталады.
Manage sign-in methods | Управлять способами входа | Кіру тәсілдерін басқару
Homework graded | Проверено работ | Тексерілген жұмыстар
`;
const LEARN = `
Your learning journey | Ваш путь в английском | Ағылшын тіліндегі жолыңыз
Build your skills. Reach your goals. | Развивайте навыки. Достигайте целей. | Дағдыларыңызды дамытыңыз. Мақсатыңызға жетіңіз.
Read and understand real English. | Читайте и понимайте живой английский. | Нағыз ағылшын тілінде оқып, түсініңіз.
Express your ideas in English. | Выражайте мысли на английском. | Ойыңызды ағылшынша жеткізіңіз.
Understand native speakers. | Понимайте носителей языка. | Тіл иелерін түсініңіз.
Speak with confidence. | Говорите уверенно. | Сенімді сөйлеңіз.
Go back and practice difficult topics. | Вернитесь к сложным темам. | Қиын тақырыптарға оралыңыз.
Mock Tests | Пробные экзамены | Сынақ емтихандары
Mock Test | Пробный экзамен | Сынақ емтиханы
A practice exam for each level, A1 to C2. | Пробный экзамен для каждого уровня, от A1 до C2. | Әр деңгейге арналған сынақ емтиханы, A1–C2.
Topic course | Курс по темам | Тақырыптық курс
Study one topic at a time, practise, then take its Topic Test. Topic Tests check what you studied — they do not change your CEFR level. | Изучите тему, потренируйтесь и пройдите тест по ней. Тесты по темам не меняют ваш уровень CEFR. | Тақырыпты оқып, жаттығып, тестін тапсырыңыз. Тақырыптық тесттер CEFR деңгейін өзгертпейді.
topics · | тем · | тақырып ·
All levels | Все уровни | Барлық деңгейлер
All lessons by level, A1 to C2 | Все уроки по уровням, от A1 до C2 | Деңгейлер бойынша барлық сабақтар, A1–C2
Topic level | Уровень темы | Тақырып деңгейі
← All topics | ← Все темы | ← Барлық тақырыптар
Topic | Тема | Тақырып
Topic Test · | Тест по теме · | Тақырып тесті ·
Start Topic Test | Начать тест по теме | Тақырып тестін бастау
Next topic: | Следующая тема: | Келесі тақырып:
Examples | Примеры | Мысалдар
Practice | Практика | Жаттығу
Exercises with instant feedback. They are not scored. | Упражнения с мгновенной проверкой. Без баллов. | Бірден тексерілетін жаттығулар. Баға қойылмайды.
Record your answer | Запишите ответ | Жауабыңызды жазыңыз
Check your answer yourself | Проверьте себя | Өзіңізді тексеріңіз
This task is self-checked and does not count towards the Topic Test score. | Это задание вы проверяете сами, в тест оно не входит. | Бұл тапсырманы өзіңіз тексересіз, ол тестке кірмейді.
Submit test | Сдать тест | Тестті тапсыру
Back to topic | Назад к теме | Тақырыпқа оралу
Back to Learn | Назад к обучению | Оқуға оралу
Back to | Назад: | Оралу:
You have mastered this topic. | Вы освоили эту тему. | Сіз бұл тақырыпты меңгердіңіз.
Almost there. Review the mistakes below, then try again. | Почти получилось. Разберите ошибки ниже и попробуйте снова. | Сәл қалды. Төмендегі қателерді қарап, қайта көріңіз.
Study the topic again — vocabulary, grammar and practice — then retake the test. | Повторите слова, грамматику и практику, затем пройдите тест снова. | Сөздерді, грамматиканы және жаттығуларды қайталап, тестті қайта тапсырыңыз.
Topic Tests check this topic only. They do not change your CEFR level. | Тест проверяет только эту тему и не меняет уровень CEFR. | Тест тек осы тақырыпты тексереді, CEFR деңгейін өзгертпейді.
Review the topic | Повторить тему | Тақырыпты қайталау
Leave this Topic Test? Your answers will not be saved. | Выйти из теста? Ответы не сохранятся. | Тесттен шығасыз ба? Жауаптар сақталмайды.
Listen to the recording (you can play it twice), then answer the listening questions. The transcript appears after you submit. | Прослушайте запись (можно два раза) и ответьте на вопросы. Текст записи появится после сдачи. | Жазбаны тыңдаңыз (екі рет болады), сосын сұрақтарға жауап беріңіз. Мәтіні тапсырғаннан кейін шығады.
Audio is not available on this device, so the listening questions are not part of this test. | На этом устройстве нет звука, поэтому вопросов по аудированию в тесте не будет. | Бұл құрылғыда дыбыс жоқ, сондықтан тестте тыңдалым сұрақтары болмайды.
Start lesson | Начать урок | Сабақты бастау
Continue lesson | Продолжить урок | Сабақты жалғастыру
Vocabulary lessons | Уроки лексики | Лексика сабақтары
Grammar lessons | Уроки грамматики | Грамматика сабақтары
Listening lessons | Уроки аудирования | Тыңдалым сабақтары
Reading texts | Тексты для чтения | Оқу мәтіндері
Writing tasks | Письменные задания | Жазбаша тапсырмалар
Speaking practice | Практика говорения | Айтылым жаттығуы
Real recordings | Настоящие записи | Нағыз жазбалар
Words in context | Слова в контексте | Контекстегі сөздер
Longer and harder texts at each level. | С каждым уровнем тексты длиннее и сложнее. | Деңгей сайын мәтіндер ұзарып, күрделене түседі.
Next level · {} | Следующий уровень · {} | Келесі деңгей · {}
opens at {} | откроется на {} | {} деңгейінде ашылады
{} tasks · opens at {} | Заданий: {} · откроется на {} | Тапсырма: {} · {} деңгейінде ашылады
{}-word text · {} questions | Слов: {} · вопросов: {} | Сөз: {} · сұрақ: {}
{} lines · {} questions | Реплик: {} · вопросов: {} | Реплика: {} · сұрақ: {}
Messages, emails, opinions, reports and essays — matched to your level. | Сообщения, письма, мнения, отчёты и эссе по вашему уровню. | Деңгейіңізге сай хабарламалар, хаттар, пікірлер, есептер және эссе.
Start writing | Начать писать | Жаза бастау
Write again | Написать ещё раз | Қайта жазу
All writing tasks | Все письменные задания | Барлық жазбаша тапсырмалар
Last attempt: | Последняя попытка: | Соңғы әрекет:
Tips | Советы | Кеңестер
Check my writing | Проверить текст | Мәтінді тексеру
Edit and check again | Исправить и проверить снова | Түзетіп, қайта тексеру
· at least {} to check | · для проверки нужно минимум {} | · тексеру үшін кемінде {} керек
Estimated level for this text: | Примерный уровень текста: | Мәтіннің шамамен деңгейі:
(automatic, low confidence; a teacher gives the final grade) | (автоматически, неточно; итоговую оценку ставит учитель) | (автоматты, дәл емес; соңғы бағаны мұғалім қояды)
The automatic check counts features such as length, linking words, word variety and sentence structure. It cannot judge meaning or accuracy like a teacher. | Автопроверка смотрит на длину, слова-связки, разнообразие слов и строение предложений. Смысл и точность она не оценит так, как учитель. | Автотексеру ұзындықты, байланыстырушы сөздерді, сөз әртүрлілігін және сөйлем құрылымын қарайды. Мағына мен дәлдікті мұғалімдей бағалай алмайды.
Style advice (these are not mistakes) | Советы по стилю (это не ошибки) | Стиль бойынша кеңестер (бұл қате емес)
Start listening | Начать слушать | Тыңдауды бастау
Back to recordings | Назад к записям | Жазбаларға оралу
Check answers | Проверить ответы | Жауаптарды тексеру
Read the transcript | Читать текст записи | Жазба мәтінін оқу
Waiting for the recording to load… | Запись загружается… | Жазба жүктелуде…
Unanswered questions count as wrong. | Вопросы без ответа считаются ошибкой. | Жауапсыз сұрақтар қате саналады.
Leave this listening task? Your answers will not be saved. | Выйти из задания? Ответы не сохранятся. | Тапсырмадан шығасыз ба? Жауаптар сақталмайды.
Best so far: | Лучший результат: | Үздік нәтиже:
Score: | Результат: | Нәтиже:
Source: | Источник: | Дереккөз:
Speakers: | Говорят: | Сөйлейтіндер:
Practise on your own: prepare, speak against the timer, record yourself, check your answer and compare it with a model. A teacher's score is optional. | Тренируйтесь сами: подготовьтесь, говорите по таймеру, запишите себя, проверьте ответ и сравните с образцом. Оценка учителя не обязательна. | Өзіңіз жаттығыңыз: дайындалып, таймермен сөйлеп, өзіңізді жазып, жауапты тексеріп, үлгімен салыстырыңыз. Мұғалім бағасы міндетті емес.
Timed answers with tips, follow-up questions, self-check and a model answer. | Ответы на время с советами, вопросами, самопроверкой и образцом. | Уақытпен жауап беру: кеңестер, қосымша сұрақтар, өзін-өзі тексеру және үлгі жауап.
s to prepare · | с на подготовку · | с дайындалуға ·
s to prepare | с на подготовку | с дайындалуға
s to speak | с на ответ | с сөйлеуге
All speaking tasks | Все задания по говорению | Барлық айтылым тапсырмалары
Start speaking now | Говорить сейчас | Қазір сөйлеу
Prepare | Подготовка | Дайындық
Prepare · | Подготовка · | Дайындық ·
Record | Записать | Жазу
Check yourself | Проверьте себя | Өзіңізді тексеріңіз
Show a model answer | Показать образец ответа | Үлгі жауапты көрсету
Save practice | Сохранить тренировку | Жаттығуды сақтау
Follow-up questions | Дополнительные вопросы | Қосымша сұрақтар
Record my answer for self-review (stays in this browser tab, not uploaded) | Записать ответ для себя (остаётся в этой вкладке, никуда не отправляется) | Жауабымды өзім үшін жазу (осы қойындыда қалады, ешқайда жіберілмейді)
Smart review | Умное повторение | Ақылды қайталау
Smart review · 3 minutes | Умное повторение · 3 минуты | Ақылды қайталау · 3 минут
Mistakes from tests and lessons collect here. Three correct answers retire a card. | Здесь собираются ошибки из тестов и уроков. После трёх верных ответов карточка уходит. | Мұнда тест пен сабақтағы қателер жиналады. Үш дұрыс жауаптан кейін карточка кетеді.
Today's trainer | Тренировка на сегодня | Бүгінгі жаттығу
Up to 5 cards in 3 minutes. Mastered so far: | До 5 карточек за 3 минуты. Уже освоено: | 3 минутта 5 карточкаға дейін. Меңгерілгені:
New {} · Improving {} · Almost mastered {} | Новые: {} · В работе: {} · Почти освоены: {} | Жаңа: {} · Жақсаруда: {} · Меңгеруге жақын: {}
Start the trainer | Начать тренировку | Жаттығуды бастау
Mistakes ({}) | Ошибки ({}) | Қателер ({})
The bank is empty | Ошибок нет | Қателер жоқ
No mistakes yet. New ones appear after tests and lessons and will be waiting here. | Пока ошибок нет. Новые появятся здесь после тестов и уроков. | Әзірге қате жоқ. Жаңалары тест пен сабақтан кейін осында шығады.
Go to lessons | К урокам | Сабақтарға өту
Time is up | Время вышло | Уақыт бітті
Session complete | Занятие завершено | Сабақ аяқталды
Nicely done | Отлично | Жарайсыз
Good effort — keep practising | Хорошо, продолжайте тренироваться | Жақсы, жаттыға беріңіз
Keep going — review the rules and try again | Повторите правила и попробуйте ещё раз | Ережелерді қайталап, қайта көріңіз
Start the tasks | Начать задания | Тапсырмаларды бастау
tasks · from easier to harder. Wrong answers go to Smart review. | заданий · от простых к сложным. Ошибки попадут в повторение. | тапсырма · оңайдан қиынға. Қателер қайталауға түседі.
Check answer | Проверить | Тексеру
Next task | Следующее задание | Келесі тапсырма
Finish session | Закончить | Аяқтау
Correct | Верно | Дұрыс
Correct. | Верно. | Дұрыс.
Not quite | Не совсем | Дәл емес
Correct answer: | Правильный ответ: | Дұрыс жауап:
Added to Smart review so you meet it again. | Добавлено в повторение, вы увидите это снова. | Қайталауға қосылды, оны тағы көресіз.
Three correct in a row — skipping an easier task. | Три верных подряд, пропускаем лёгкое задание. | Қатарынан үш дұрыс жауап, оңай тапсырманы өткіземіз.
Two mistakes in a row. | Две ошибки подряд. | Қатарынан екі қате.
Those tasks will come back at the end. | Эти задания вернутся в конце. | Бұл тапсырмалар соңында қайта келеді.
Read the explanation carefully before the next answer. | Внимательно прочитайте объяснение перед следующим ответом. | Келесі жауап алдында түсіндірмені мұқият оқыңыз.
Show the transcript instead | Показать текст записи | Жазба мәтінін көрсету
Tap the words below to build the sentence. | Нажимайте на слова ниже, чтобы составить предложение. | Сөйлем құрау үшін төмендегі сөздерді басыңыз.
Tap the words in the right order. | Нажимайте на слова в правильном порядке. | Сөздерді дұрыс ретпен басыңыз.
Tap a word in your sentence to remove it | Нажмите на слово в предложении, чтобы убрать его | Сөзді алып тастау үшін оны басыңыз
Enter to check | Enter — проверить | Enter — тексеру
Keys A–D · Enter to check | Клавиши A–D · Enter — проверить | A–D пернелері · Enter — тексеру
Your sentence | Ваше предложение | Сіздің сөйлеміңіз
your answer | ваш ответ | жауабыңыз
Your answer | Ваш ответ | Жауабыңыз
Answer {} | Ответ {} | {} жауап
Question {} | Вопрос {} | {} сұрақ
`;
const TESTS = `
Placement test (in progress) | Тест на уровень (идёт) | Деңгей тесті (жүріп жатыр)
Placement test | Тест на уровень | Деңгей тесті
Question | Вопрос | Сұрақ
· at most | · не больше | · ең көбі
Saved automatically | Сохраняется автоматически | Автоматты сақталады
Save & exit | Сохранить и выйти | Сақтап шығу
Choose one answer · keys A–D | Выберите один ответ · клавиши A–D | Бір жауапты таңдаңыз · A–D пернелері
Type your answer | Введите ответ | Жауапты жазыңыз
True, False or Not Given | Верно, неверно или не сказано | Дұрыс, бұрыс немесе айтылмаған
Does the statement agree with the text (True), contradict it (False), or is there no information about it (Not Given)? | Утверждение совпадает с текстом (True), противоречит ему (False) или об этом не сказано (Not Given)? | Тұжырым мәтінге сәйкес пе (True), қайшы ма (False), әлде бұл туралы айтылмаған ба (Not Given)?
Submit answer | Ответить | Жауап беру
Correct answers are shown in Review after the test. | Правильные ответы появятся в повторении после теста. | Дұрыс жауаптар тесттен кейін қайталауда көрсетіледі.
Progress | Прогресс | Прогресс
checking now | проверяется сейчас | қазір тексерілуде
The test ends when your level has been checked from both sides. | Тест закончится, когда уровень будет проверен сверху и снизу. | Деңгей жоғарыдан да, төменнен де тексерілгенде тест аяқталады.
Tests | Тесты | Тесттер
Answer options | Варианты ответа | Жауап нұсқалары
Test progress | Прогресс теста | Тест прогресі
All questions answered | Вы ответили на все вопросы | Барлық сұраққа жауап берілді
One last step: a short writing task. | Последний шаг: короткое письменное задание. | Соңғы қадам: қысқа жазбаша тапсырма.
See your result | Посмотреть результат | Нәтижені көру
An adaptive test from A1 to C2: grammar, vocabulary, reading and listening, then a short writing task. Usually 18–35 questions (up to 40 for advanced learners; never fewer than 18), about 25–40 minutes. | Тест от A1 до C2: грамматика, лексика, чтение и аудирование, затем короткое письменное задание. Обычно 18–35 вопросов (до 40 на высоких уровнях), около 25–40 минут. | A1–C2 тесті: грамматика, лексика, оқылым және тыңдалым, соңында қысқа жазбаша тапсырма. Әдетте 18–35 сұрақ (жоғары деңгейде 40-қа дейін), шамамен 25–40 минут.
Initial assessment. | Первая проверка. | Алғашқы тексеру.
This diagnostic test sets your starting level, and Learn then opens the lessons for that level. You can leave and continue later — your answers are saved. Full IELTS-style mock exams are separate and stay available in Learn. | Этот тест задаёт начальный уровень и открывает подходящие уроки. Можно выйти и продолжить позже, ответы сохраняются. Пробные экзамены в стиле IELTS находятся отдельно, в разделе «Обучение». | Бұл тест бастапқы деңгейді анықтап, сәйкес сабақтарды ашады. Шығып, кейін жалғастыруға болады, жауаптар сақталады. IELTS үлгісіндегі сынақтар «Оқу» бөлімінде бөлек тұр.
How it works | Как это устроено | Бұл қалай жұмыс істейді
You start with A2 questions. When a level is clearly secure, the next level opens; when a level is too hard, the test checks the level below. | Вы начинаете с вопросов A2. Если уровень даётся уверенно, открывается следующий; если слишком сложно, проверяется уровень ниже. | A2 сұрақтарынан бастайсыз. Деңгей сенімді болса, келесісі ашылады; тым қиын болса, төменгі деңгей тексеріледі.
Each level is confirmed with several questions from different skills, so a few lucky guesses or grammar alone cannot raise your result. | Каждый уровень подтверждают несколько вопросов по разным навыкам, поэтому угадать результат нельзя. | Әр деңгей түрлі дағдыдан бірнеше сұрақпен расталады, сондықтан нәтижені болжап табу мүмкін емес.
Listening recordings play through your browser, up to two times each. Headphones help. | Записи играют в браузере, каждую можно слушать до двух раз. Лучше в наушниках. | Жазбалар браузерде ойнайды, әрқайсысын екі ретке дейін тыңдауға болады. Құлаққап қолданған жөн.
Some questions ask you to type a word or phrase instead of choosing one. | В некоторых вопросах нужно написать слово или фразу. | Кей сұрақтарда сөз не сөз тіркесін жазу керек.
At the end you write a short text. It is assessed separately and does not change your overall level. | В конце вы напишете короткий текст. Он оценивается отдельно и не меняет общий уровень. | Соңында қысқа мәтін жазасыз. Ол бөлек бағаланады, жалпы деңгейді өзгертпейді.
Start the placement test | Начать тест на уровень | Деңгей тестін бастау
Current level: | Текущий уровень: | Қазіргі деңгей:
What you get | Что вы получите | Не аласыз
Overall CEFR estimate | Общая оценка по CEFR | CEFR бойынша жалпы баға
A1–C2, with how confident the estimate is | A1–C2 и насколько оценка надёжна | A1–C2 және бағаның сенімділігі
Skill profile | Профиль навыков | Дағдылар профилі
Grammar, vocabulary, reading, listening and a writing estimate | Грамматика, лексика, чтение, аудирование и оценка письма | Грамматика, лексика, оқылым, тыңдалым және жазылым бағасы
Next steps | Что дальше | Келесі қадамдар
Lessons and practice for your weaker skills | Уроки и практика для слабых навыков | Әлсіз дағдыларға сабақ пен жаттығу
Please note: | Важно: | Назар аударыңыз:
results are estimates, not an official certificate. Speaking is not scored automatically — practise it in Learn. | результат примерный, это не официальный сертификат. Говорение автоматически не оценивается. | нәтиже шамамен алынған, бұл ресми сертификат емес. Айтылым автоматты бағаланбайды.
Previous attempts: | Прошлые попытки: | Алдыңғы әрекеттер:
Your placement result | Результат теста | Тест нәтижесі
An estimate based on the evidence from this attempt. | Оценка по ответам этой попытки. | Осы әрекеттегі жауаптар бойынша баға.
Confidence: | Надёжность: | Сенімділік:
High | Высокая | Жоғары
Medium | Средняя | Орташа
Low | Низкая | Төмен
Recommended starting level: | Рекомендуем начать с уровня: | Ұсынылатын бастапқы деңгей:
Your level in LEVEL UP: | Ваш уровень в LEVEL UP: | LEVEL UP-тағы деңгейіңіз:
Estimate, not an official certificate · | Оценка, не официальный сертификат · | Баға, ресми сертификат емес ·
questions answered | вопросов отвечено | сұраққа жауап берілді
Skills | Навыки | Дағдылар
not enough evidence | мало данных | дерек аз
The writing task was skipped. | Письменное задание пропущено. | Жазбаша тапсырма өткізіліп жіберілді.
Writing: automatic feedback | Письмо: автоматический отзыв | Жазылым: автоматты пікір
Evidence by level | Ответы по уровням | Деңгейлер бойынша жауаптар
Strengths | Сильные стороны | Мықты жақтары
Needs work | Над чем работать | Жұмыс істеу керек
No single area stood out. | Явных сильных сторон не видно. | Айқын мықты жағы байқалмады.
No clear weak area in this attempt. | Явных слабых мест нет. | Айқын әлсіз жағы жоқ.
Recommended next steps | Рекомендуем дальше | Келесі ұсыныстар
Go to Learn | К обучению | Оқуға өту
Try a mock exam | Пройти пробный экзамен | Сынақ емтиханын тапсыру
About this result | Об этом результате | Бұл нәтиже туралы
Retake the test | Пройти снова | Қайта тапсыру
Retake the placement test | Пройти тест снова | Тестті қайта тапсыру
Retake the placement test? | Пройти тест снова? | Тестті қайта тапсырасыз ба?
Keep this result | Оставить этот результат | Осы нәтижені қалдыру
Start again | Начать заново | Қайта бастау
Practice exams written by LEVEL UP. They are not official CEFR, Cambridge or IELTS exams, scores are estimates, and they never change your CEFR level. | Пробные экзамены составлены LEVEL UP. Это не официальные экзамены CEFR, Cambridge или IELTS. Баллы примерные и не меняют ваш уровень. | Сынақтарды LEVEL UP құрастырған. Бұл CEFR, Cambridge не IELTS ресми емтиханы емес. Ұпайлар шамамен, деңгейіңізді өзгертпейді.
Mock Tests by level | Пробные экзамены по уровням | Деңгейлер бойынша сынақтар
A full practice exam for each CEFR level: Use of English, Reading, Listening, Writing and Speaking. Choose the level you want to practise. | Полный пробный экзамен для каждого уровня: Use of English, чтение, аудирование, письмо и говорение. Выберите уровень. | Әр деңгейге толық сынақ: Use of English, оқылым, тыңдалым, жазылым және айтылым. Деңгейді таңдаңыз.
Start Mock Test | Начать пробный экзамен | Сынақты бастау
Skill practice exams · IELTS-inspired | Экзамены по навыкам · в стиле IELTS | Дағдылар бойынша сынақтар · IELTS үлгісінде
Single-skill exams in an IELTS-like format for B1–C2 learners. | Экзамены по одному навыку в формате, похожем на IELTS, для B1–C2. | IELTS-ке ұқсас форматтағы бір дағдылық сынақтар, B1–C2.
target | цель | мақсат
Begin the exam | Начать экзамен | Емтиханды бастау
Submit answers | Сдать ответы | Жауаптарды тапсыру
Submit and go to Writing | Сдать и перейти к письму | Тапсырып, жазылымға өту
Get feedback | Получить отзыв | Пікір алу
Go to Speaking | Перейти к говорению | Айтылымға өту
Self-check | Самопроверка | Өзін-өзі тексеру
Finish and see results | Закончить и посмотреть результат | Аяқтап, нәтижені көру
Back to mock exams | Назад к пробным экзаменам | Сынақтарға оралу
Time used: | Затрачено времени: | Жұмсалған уақыт:
(over the time limit) | (дольше отведённого) | (берілген уақыттан асты)
Show transcript (practice only) | Показать текст (только для тренировки) | Мәтінді көрсету (тек жаттығу үшін)
Leave the mock exam | Выйти из экзамена | Емтиханнан шығу
Leave this practice test? | Выйти из теста? | Тесттен шығасыз ба?
Leave this practice test? Your answers will not be saved. | Выйти из теста? Ответы не сохранятся. | Тесттен шығасыз ба? Жауаптар сақталмайды.
Your answers in this attempt will not be saved. | Ответы этой попытки не сохранятся. | Бұл әрекеттің жауаптары сақталмайды.
Leave this Mock Test? This attempt will not be saved. | Выйти из экзамена? Эта попытка не сохранится. | Емтиханнан шығасыз ба? Бұл әрекет сақталмайды.
You have not answered any of the {} questions yet. Answer the questions before submitting, or use Exit to leave without saving. | Вы ещё не ответили ни на один из {} вопросов. Ответьте или выйдите без сохранения. | Сіз {} сұрақтың ешқайсысына жауап бермедіңіз. Жауап беріңіз немесе сақтамай шығыңыз.
{} of {} questions are still unanswered and will count as wrong. You cannot change answers after this step. Submit anyway? | Без ответа: {} из {}, они будут засчитаны как ошибки. Потом ответы изменить нельзя. Сдать? | Жауапсыз: {} / {}, олар қате саналады. Кейін жауапты өзгертуге болмайды. Тапсырасыз ба?
This is a LEVEL UP practice exam. It does not change your CEFR level ( | Это пробный экзамен LEVEL UP. Он не меняет ваш уровень CEFR ( | Бұл LEVEL UP сынақ емтиханы. Ол CEFR деңгейіңізді өзгертпейді (
`;
const LIBRARY = `
Books by English Level | Книги по уровням английского | Ағылшын тілі деңгейлері бойынша кітаптар
Read free books online, and follow a weekly plan for your paper textbooks in 2026–27. Everything is sorted by level. | Читайте бесплатные книги онлайн и занимайтесь по недельному плану с бумажными учебниками в 2026–27 году. Всё разложено по уровням. | Тегін кітаптарды онлайн оқып, 2026–27 жылы қағаз оқулықтармен апталық жоспар бойынша жұмыс істеңіз. Бәрі деңгей бойынша реттелген.
Search books | Поиск книг | Кітап іздеу
Search by title or author | Поиск по названию или автору | Атауы не авторы бойынша іздеу
Filter by level | Фильтр по уровню | Деңгей бойынша сүзу
Read online · free books | Читать онлайн · бесплатно | Онлайн оқу · тегін
Tap a cover and the book opens right here, page by page. Your place and bookmarks are saved. | Нажмите на обложку, и книга откроется здесь по страницам. Место и закладки сохраняются. | Мұқабаны басыңыз, кітап осында беттеп ашылады. Орныңыз бен бетбелгілер сақталады.
Short story | Рассказ | Әңгіме
Novel | Роман | Роман
Comic novel | Юмористический роман | Әзіл роман
Detective stories | Детективы | Детектив әңгімелер
Fairy tales | Сказки | Ертегілер
Children's story | Детская книга | Балалар кітабы
Famous stories | Знаменитые истории | Атақты әңгімелер
Adventure stories | Приключенческие рассказы | Шытырман әңгімелер
Adventure novel | Приключенческий роман | Шытырман роман
Ghost story | История о привидении | Елес туралы әңгіме
Science fiction | Научная фантастика | Ғылыми фантастика
Detective novel | Детективный роман | Детектив роман
{} words | Слов: {} | Сөз: {}
There is no such book in the Library. Choose one below. | Такой книги в библиотеке нет. Выберите из списка ниже. | Кітапханада мұндай кітап жоқ. Төменнен таңдаңыз.
Library sections | Разделы библиотеки | Кітапхана бөлімдері
Read online | Читать онлайн | Онлайн оқу
Paper textbook plans | Планы по бумажным учебникам | Қағаз оқулықтар жоспары
Show the books of every level | Показать книги всех уровней | Барлық деңгейдің кітаптарын көрсету
Show matching textbook plans | Показать подходящие планы учебников | Сәйкес оқулық жоспарларын көрсету
Online books are public-domain classics from Project Gutenberg and short stories written for LEVEL UP. | Онлайн-книги: классика из общественного достояния (Project Gutenberg) и рассказы, написанные для LEVEL UP. | Онлайн кітаптар: қоғамдық игіліктегі классика (Project Gutenberg) және LEVEL UP үшін жазылған әңгімелер.
No textbook plans match. | Подходящих планов нет. | Сәйкес жоспар табылмады.
There are no textbook plans at this level. | На этом уровне планов по учебникам нет. | Бұл деңгейде оқулық жоспарлары жоқ.
Plan only, no book text | Только план, без текста книги | Тек жоспар, кітап мәтіні жоқ
The textbooks are commercial titles, so LEVEL UP does not host their files: it shows the study plan only. Work through your own copy and mark your progress here. | Это коммерческие учебники, поэтому LEVEL UP не хранит их файлы и показывает только план занятий. Занимайтесь по своему экземпляру и отмечайте прогресс здесь. | Бұл коммерциялық оқулықтар, сондықтан LEVEL UP олардың файлдарын сақтамайды, тек оқу жоспарын көрсетеді. Өз кітабыңызбен жұмыс істеп, барысыңызды осында белгілеңіз.
Read at this level now | Что читать на этом уровне прямо сейчас | Осы деңгейде қазір оқуға болатын кітаптар
These books have their full text here, free of charge. | У этих книг здесь есть полный текст, бесплатно. | Бұл кітаптардың толық мәтіні осында, тегін.
Back to Library | Назад в библиотеку | Кітапханаға оралу
Chapter | Глава | Тарау
Go to chapter | Перейти к главе | Тарауға өту
Paper textbooks · study plans | Бумажные учебники · планы занятий | Қағаз оқулықтар · оқу жоспарлары
These are paid school textbooks. Their pages are protected by copyright, so LEVEL UP cannot show them: open one to see the weekly plan and track your progress in your own copy. | Это платные учебники. Их страницы защищены авторским правом, поэтому LEVEL UP их не показывает. Откройте учебник, чтобы увидеть план по неделям и отмечать прогресс по своей книге. | Бұл ақылы оқулықтар. Беттері авторлық құқықпен қорғалған, сондықтан LEVEL UP оларды көрсетпейді. Апталық жоспарды көріп, өз кітабыңыз бойынша прогресті белгілеу үшін оқулықты ашыңыз.
· Study Plan · | · План занятий · | · Оқу жоспары ·
Prepositions | Предлоги | Предлогтар
Grammar & vocabulary | Грамматика и лексика | Грамматика және лексика
Collocations | Словосочетания | Сөз тіркестері
Common mistakes | Частые ошибки | Жиі қателер
Exam practice | Подготовка к экзамену | Емтиханға дайындық
The textbooks are commercial titles, so LEVEL UP does not host their files: it shows the study plan only. Work through your own copy and mark your progress here. Online books are public-domain classics from Project Gutenberg and short stories written for LEVEL UP. | Учебники коммерческие, поэтому LEVEL UP хранит только план занятий. Занимайтесь по своей книге и отмечайте прогресс здесь. Онлайн доступны классика из Project Gutenberg в общественном достоянии и рассказы, написанные для LEVEL UP. | Оқулықтар коммерциялық, сондықтан LEVEL UP тек оқу жоспарын көрсетеді. Өз кітабыңызбен жұмыс істеп, прогресті осында белгілеңіз. Онлайн: Project Gutenberg қоғамдық игіліктегі классикасы және LEVEL UP үшін жазылған әңгімелер.
Read {} | Читать: {} | Оқу: {}
Study plan for {} (no online file) | План занятий: {} (без онлайн-файла) | Оқу жоспары: {} (онлайн файлсыз)
Bookmark | Закладка | Бетбелгі
Page | Страница | Бет
Go to page | Перейти к странице | Бетке өту
Text size | Размер текста | Мәтін өлшемі
Smaller text | Меньше текст | Мәтінді кішірейту
Larger text | Больше текст | Мәтінді үлкейту
Keys ← → or swipe to turn pages. | Листайте клавишами ← → или свайпом. | Беттерді ← → пернелерімен не сырғытып аударыңыз.
Original text written for LEVEL UP with AI help. Free for learners. Not yet reviewed by an English teacher. | Текст написан для LEVEL UP с помощью ИИ, бесплатно. Учитель английского его ещё не проверил. | Мәтін LEVEL UP үшін ЖИ көмегімен жазылған, тегін. Ағылшын тілі мұғалімі әлі тексермеген.
Short version of “{}” by {} (public domain), written for LEVEL UP with AI help. Not yet reviewed by an English teacher. | Короткая версия «{}» ({}, общественное достояние), написана для LEVEL UP с помощью ИИ. Учитель английского её ещё не проверил. | «{}» шығармасының қысқаша нұсқасы ({}, қоғамдық игілік), LEVEL UP үшін ЖИ көмегімен жазылған. Ағылшын тілі мұғалімі әлі тексермеген.
Old words: the book uses some words about people that are rude or racist today. They show how people wrote then; do not use them. | Старые слова: в книге есть слова о людях, которые сегодня считаются грубыми или расистскими. Так писали тогда; не используй их. | Ескі сөздер: кітапта адамдар туралы бүгінде дөрекі немесе нәсілшіл саналатын сөздер бар. Ол кезде солай жазған; оларды қолданба.
Easy classic | Классика на простом английском | Жеңіл ағылшын тіліндегі классика
This is a paper textbook | Это бумажный учебник | Бұл қағаз оқулық
Its pages are protected by copyright, so they cannot be shown here. Work in your own or the school library's copy and mark your progress on this page. | Страницы защищены авторским правом, поэтому здесь их нет. Занимайтесь по своей книге или по книге из школьной библиотеки и отмечайте прогресс тут. | Беттері авторлық құқықпен қорғалған, сондықтан мұнда жоқ. Өз кітабыңызбен не мектеп кітапханасындағы кітаппен жұмыс істеп, прогресті осы жерде белгілеңіз.
Read a free book online | Читать бесплатную книгу онлайн | Тегін кітапты онлайн оқу
Mark this week's goal done | Отметить цель недели | Апта мақсатын белгілеу
Plan for the year | План на год | Жылдық жоспар
The number in each week is where you should be by the end of that week. | Число в неделе показывает, до какого места нужно дойти к её концу. | Аптадағы сан сол аптаның соңында қай жерге жету керегін көрсетеді.
by the end of the week · | к концу недели · | апта соңына дейін ·
Goal: reach | Цель: дойти до | Мақсат: жету керек
One less | На один меньше | Біреуін азайту
One more | На один больше | Біреуін қосу
units done | разделов пройдено | бөлім өтілді
unit | раздела | бөлім
September | Сентябрь | Қыркүйек
October | Октябрь | Қазан
November | Ноябрь | Қараша
December | Декабрь | Желтоқсан
January | Январь | Қаңтар
February | Февраль | Ақпан
March | Март | Наурыз
April | Апрель | Сәуір
`;
const CLASSES = `
Join your teacher's class with a code, do your homework and read the feedback. | Вступите в класс по коду учителя, делайте домашние задания и читайте отзывы. | Мұғалім кодымен сыныпқа қосылып, үй тапсырмасын орындап, пікірлерді оқыңыз.
Create a class, share its code, set homework with deadlines and review the work of your students. | Создайте класс, дайте ученикам код, задавайте домашние задания и проверяйте работы. | Сынып ашып, кодын беріңіз, үй тапсырмасын қойып, оқушы жұмыстарын тексеріңіз.
Join a class | Вступить в класс | Сыныпқа қосылу
Join | Вступить | Қосылу
Class code | Код класса | Сынып коды
8-character code | Код из 8 знаков | 8 таңбалы код
Your teacher gives you the code. Joining lets the teacher see your homework and your name, level and handed-in work for this class. | Код даёт учитель. После вступления учитель увидит ваше имя, уровень и сданные работы в этом классе. | Кодты мұғалім береді. Қосылғаннан кейін мұғалім осы сыныптағы атыңызды, деңгейіңізді және тапсырған жұмыстарыңызды көреді.
Are you a teacher? Creating classes needs teacher access: ask the LEVEL UP administrator to turn it on for your account. | Вы учитель? Чтобы создавать классы, нужен доступ учителя. Попросите администратора LEVEL UP включить его. | Мұғалімсіз бе? Сынып ашу үшін мұғалім рұқсаты керек. LEVEL UP әкімшісінен қосуды сұраңыз.
You are not in a class yet | Вы пока не в классе | Сіз әлі сыныпта емессіз
Ask your teacher for the class code. | Попросите у учителя код класса. | Мұғалімнен сынып кодын сұраңыз.
Too many wrong class codes. Please wait an hour or ask your teacher for the code. | Слишком много неверных кодов класса. Подожди час или попроси код у учителя. | Сынып коды тым көп рет қате терілді. Бір сағат күт немесе кодты мұғаліміңнен сұра.
No class with this code. Check the code with your teacher. | Класса с таким кодом нет. Проверь код у учителя. | Мұндай кодпен сынып жоқ. Кодты мұғаліміңнен тексер.
You joined the class. | Вы вступили в класс. | Сіз сыныпқа қосылдыңыз.
You left the class. | Вы вышли из класса. | Сіз сыныптан шықтыңыз.
Leave {}? Your teacher will no longer see your new work. | Выйти из {}? Учитель больше не увидит ваши новые работы. | {} сыныбынан шығасыз ба? Мұғалім жаңа жұмыстарыңызды көрмейді.
Homework from your teacher appears here. | Здесь появятся задания от учителя. | Мұғалім тапсырмалары осында шығады.
to do | нужно сделать | орындау керек
Homework | Домашние задания | Үй тапсырмалары
No homework yet | Заданий пока нет | Әзірге тапсырма жоқ
Create a class | Создать класс | Сынып ашу
Create class | Создать класс | Сынып ашу
Class name | Название класса | Сынып атауы
Class name, e.g. 7A English | Название класса, например 7A English | Сынып атауы, мысалы 7A English
Class level | Уровень класса | Сынып деңгейі
Mixed level | Разные уровни | Аралас деңгей
Mixed | Разные | Аралас
Class created. Share its code with your students. | Класс создан. Передайте код ученикам. | Сынып ашылды. Кодын оқушыларға беріңіз.
Your classes | Ваши классы | Сіздің сыныптарыңыз
No classes yet | Классов пока нет | Әзірге сынып жоқ
Create your first class above. Students join it with the 8-character code. | Создайте первый класс выше. Ученики вступают по коду из 8 знаков. | Жоғарыда алғашқы сыныпты ашыңыз. Оқушылар 8 таңбалы кодпен қосылады.
Archive class | В архив | Мұрағатқа
Reopen class | Открыть снова | Қайта ашу
(archived) | (в архиве) | (мұрағатта)
Class archived: new students can no longer join. | Класс в архиве: новые ученики вступить не могут. | Сынып мұрағатта: жаңа оқушылар қосыла алмайды.
Class reopened. | Класс снова открыт. | Сынып қайта ашылды.
Invitation code: | Код приглашения: | Шақыру коды:
Students open Classes → Join a class and type this code. Archive the class to stop new students joining. | Ученики открывают «Классы» → «Вступить в класс» и вводят этот код. Чтобы закрыть набор, отправьте класс в архив. | Оқушылар «Сыныптар» → «Сыныпқа қосылу» бөлімін ашып, осы кодты енгізеді. Қабылдауды тоқтату үшін сыныпты мұрағатқа жіберіңіз.
Students ( | Ученики ( | Оқушылар (
No students have joined yet. | Учеников пока нет. | Әзірге оқушы жоқ.
Remove {} from {}? | Убрать {} из {}? | {} оқушысын {} сыныбынан шығарасыз ба?
Student removed. | Ученик убран. | Оқушы шығарылды.
Set homework | Задать домашнее задание | Үй тапсырмасын беру
Set a Writing or Speaking task above. | Задайте письменное или устное задание выше. | Жоғарыда жазбаша не ауызша тапсырма беріңіз.
Homework type | Вид задания | Тапсырма түрі
Homework title | Название задания | Тапсырма атауы
Title, e.g. Describe your weekend | Название, например Describe your weekend | Атауы, мысалы Describe your weekend
Instructions | Инструкция | Нұсқаулық
Instructions for students | Инструкция для учеников | Оқушыларға нұсқаулық
Deadline | Срок сдачи | Тапсыру мерзімі
Deadline (Kazakhstan time) | Срок сдачи (время Казахстана) | Тапсыру мерзімі (Қазақстан уақыты)
New deadline | Новый срок | Жаңа мерзім
New deadline (Kazakhstan time) | Новый срок (время Казахстана) | Жаңа мерзім (Қазақстан уақыты)
No deadline | Без срока | Мерзімсіз
Save deadline | Сохранить срок | Мерзімді сақтау
Deadline changed. Students see the new date. | Срок изменён. Ученики видят новую дату. | Мерзім өзгертілді. Оқушылар жаңа күнді көреді.
Deadline removed. Students can hand in at any time. | Срок убран. Сдать можно в любое время. | Мерзім алынды. Кез келген уақытта тапсыруға болады.
Deadline passed · | Срок прошёл · | Мерзім өтті ·
Due soon · | Скоро срок · | Мерзім жақын ·
Due | Сдать до | Тапсыру мерзімі
Minimum words | Минимум слов | Ең аз сөз саны
AI tools | Помощь ИИ | ЖИ көмегі
AI rule for this homework | Правило про ИИ для этого задания | Осы тапсырмаға ЖИ ережесі
AI rule of {} | Правило про ИИ: {} | ЖИ ережесі: {}
AI rule changed. Students see it in the homework. | Правило про ИИ изменено. Ученики видят его в задании. | ЖИ ережесі өзгертілді. Оқушылар оны тапсырмадан көреді.
No AI | Без ИИ | ЖИ-сіз
Limited AI | ИИ с ограничениями | ЖИ шектеулі
AI allowed | ИИ разрешён | ЖИ рұқсат
Homework set. Students in this class can see it now. | Задание отправлено. Ученики класса его уже видят. | Тапсырма берілді. Сынып оқушылары оны көріп тұр.
Homework deleted. | Задание удалено. | Тапсырма жойылды.
Delete homework | Удалить задание | Тапсырманы жою
Delete homework {} | Удалить задание {} | {} тапсырмасын жою
Change the deadline of {} | Изменить срок: {} | Мерзімін өзгерту: {}
Delete "{}" and all work handed in for it? This cannot be undone. | Удалить «{}» и все сданные работы? Вернуть будет нельзя. | «{}» және оған тапсырылған барлық жұмысты жоясыз ба? Қайтару мүмкін емес.
handed in | сдано | тапсырылды
Review work | Проверить работы | Жұмыстарды тексеру
Hide work | Скрыть работы | Жұмыстарды жасыру
Nothing handed in yet. | Работ пока нет. | Әзірге жұмыс жоқ.
to review | на проверке | тексеруде
late | с опозданием | кешіккен
graded {} | оценка {} | баға {}
Score /100 | Балл /100 | Ұпай /100
Score for {} | Балл: {} | Ұпай: {}
Feedback for {} | Отзыв: {} | Пікір: {}
Save feedback | Сохранить отзыв | Пікірді сақтау
Feedback saved. The student can see it now. | Отзыв сохранён. Ученик уже его видит. | Пікір сақталды. Оқушы оны көріп тұр.
See feedback | Посмотреть отзыв | Пікірді көру
Teacher feedback | Отзыв учителя | Мұғалім пікірі
View or change | Посмотреть или изменить | Көру не өзгерту
No comment. | Без комментария. | Түсініктеме жоқ.
Your answer: | Ваш ответ: | Жауабыңыз:
Your text has {} words; the task asks for at least {}. Hand it in anyway? | В тексте {} слов, а нужно минимум {}. Всё равно сдать? | Мәтінде {} сөз бар, кемінде {} керек. Сонда да тапсырасыз ба?
Handed in. Your teacher will see it. | Сдано. Учитель увидит работу. | Тапсырылды. Мұғалім жұмысты көреді.
Your new version was handed in. | Новая версия сдана. | Жаңа нұсқа тапсырылды.
Hand in | Сдать | Тапсыру
Hand in new version | Сдать новую версию | Жаңа нұсқаны тапсыру
Hand in recording | Сдать запись | Жазбаны тапсыру
Hand in new recording | Сдать новую запись | Жаңа жазбаны тапсыру
Your handed-in recording: | Ваша сданная запись: | Тапсырылған жазбаңыз:
Recording handed in. Your teacher can listen to it. | Запись сдана. Учитель может её прослушать. | Жазба тапсырылды. Мұғалім тыңдай алады.
Record answer | Записать ответ | Жауапты жазу
Record again | Записать заново | Қайта жазу
Choose audio file | Выбрать аудиофайл | Аудиофайл таңдау
recording… | идёт запись… | жазылуда…
Your recording before handing in | Ваша запись перед сдачей | Тапсыру алдындағы жазбаңыз
This file type is not supported. Use MP3, M4A, OGG or WebM. | Этот формат не подходит. Нужен MP3, M4A, OGG или WebM. | Бұл формат жарамайды. MP3, M4A, OGG не WebM керек.
Loading recording… | Запись загружается… | Жазба жүктелуде…
See how you rank in your class. Classmates see only your first name, the first letter of your surname and your points. | Ваше место в классе. Одноклассники видят только имя, первую букву фамилии и баллы. | Сыныптағы орныңыз. Сыныптастар тек атыңызды, тегіңіздің бірінші әрпін және ұпайларыңызды көреді.
This week | За неделю | Осы апта
All time | За всё время | Барлық уақыт
Tasks | Задания | Тапсырмалар
Period | Период | Кезең
Metric | Показатель | Көрсеткіш
Join a class to see your leaderboard | Вступите в класс, чтобы увидеть рейтинг | Рейтингті көру үшін сыныпқа қосылыңыз
Your teacher gives you a code. After you join, you can see how you rank among your classmates. | Учитель даст код. После вступления вы увидите своё место среди одноклассников. | Мұғалім код береді. Қосылғаннан кейін сыныптастар арасындағы орныңызды көресіз.
Add classmates as friends and compare progress on the leaderboard. Classmates see only your first name and the first letter of your surname. There are no private messages. | Добавляйте одноклассников в друзья и сравнивайте прогресс. Они видят только имя и первую букву фамилии. Личных сообщений нет. | Сыныптастарды досқа қосып, прогресті салыстырыңыз. Олар тек атыңыз бен тегіңіздің бірінші әрпін көреді. Жеке хабарлама жоқ.
Join a class to find your classmates | Вступите в класс, чтобы найти одноклассников | Сыныптастарды табу үшін сыныпқа қосылыңыз
Friends are classmates: after you join your class with the teacher's code, they appear here. | Друзья — это одноклассники. Они появятся здесь после вступления в класс. | Достар — сыныптастарыңыз. Сыныпқа қосылғаннан кейін осында шығады.
`;
const STAFF = `
Speaking queue | Очередь говорения | Айтылым кезегі
Speaking review | Проверка говорения | Айтылымды тексеру
Student database | База учеников | Оқушылар базасы
Course | Курс | Курс
Teacher console | Кабинет учителя | Мұғалім кабинеті
Admin console | Кабинет администратора | Әкімші кабинеті
Signed in as {}. Everything that needs your attention is one click away. | Вы вошли как {}. Всё важное рядом. | Сіз {} ретінде кірдіңіз. Маңызды нәрсенің бәрі осында.
Awaiting review | Ждут проверки | Тексеруді күтуде
submissions | работ | жұмыс
Graded | Проверено | Тексерілді
Average grade | Средний балл | Орташа ұпай
Homework to review | Домашние работы на проверку | Тексерілетін үй жұмыстары
{} waiting | Ждут: {} | Күтуде: {}
Nothing to review | Проверять нечего | Тексеретін ештеңе жоқ
Handed-in homework from your classes appears here. | Здесь появятся сданные работы ваших классов. | Сыныптарыңыздың тапсырған жұмыстары осында шығады.
Levels, test breakdowns and Speaking grades. | Уровни, результаты тестов и оценки за говорение. | Деңгейлер, тест нәтижелері және айтылым бағалары.
Open database | Открыть базу | Базаны ашу
Material review | Проверка материалов | Материалдарды тексеру
Check topics, stories and mock exams before students use them. | Проверьте темы, рассказы и экзамены до того, как их увидят ученики. | Тақырыптарды, әңгімелерді және сынақтарды оқушылар қолданғанға дейін тексеріңіз.
Open the list | Открыть список | Тізімді ашу
Open profile | Открыть профиль | Профильді ашу
Study assistant | Учебный помощник | Оқу көмекшісі
Class report | Отчёт по классу | Сынып есебі
Show report | Показать отчёт | Есепті көрсету
Who is active, what is handed in, and the topics where the class makes most mistakes. | Кто активен, что сдано и в каких темах класс чаще ошибается. | Кім белсенді, не тапсырылды және сынып қай тақырыптарда жиі қателеседі.
Recordings your students handed in for Speaking homework. Listen, give a score and a comment; the student sees them in Classes. | Устные работы учеников. Прослушайте, поставьте балл и напишите комментарий. Ученик увидит их в разделе «Классы». | Оқушылардың ауызша жұмыстары. Тыңдап, ұпай мен түсініктеме қойыңыз. Оқушы оларды «Сыныптар» бөлімінен көреді.
To review ({}) | На проверку ({}) | Тексеруге ({})
Graded ({}) | Проверено ({}) | Тексерілді ({})
New recordings from your classes appear here. | Здесь появятся новые записи ваших классов. | Сыныптарыңыздың жаңа жазбалары осында шығады.
No graded recordings yet | Проверенных записей пока нет | Әзірге тексерілген жазба жоқ
Students in your classes, their level and homework results. Only students who joined your classes with the code appear here. | Ученики ваших классов, их уровень и результаты. Здесь только те, кто вступил по коду. | Сыныптарыңыздағы оқушылар, деңгейі мен нәтижелері. Мұнда тек кодпен қосылғандар.
No students yet | Учеников пока нет | Әзірге оқушы жоқ
Search students | Поиск учеников | Оқушы іздеу
Search by name or class | Поиск по имени или классу | Аты не сыныбы бойынша іздеу
Export CSV | Скачать CSV | CSV жүктеу
English teachers check topics, stories and mock exams here. A material counts as approved only for the text that was checked. | Здесь учителя английского проверяют темы, рассказы и экзамены. Одобрение действует только для проверенного текста. | Мұнда ағылшын тілі мұғалімдері тақырыптарды, әңгімелерді және сынақтарды тексереді. Мақұлдау тек тексерілген мәтінге жарамды.
To check | Нужно проверить | Тексеру керек
Needs changes | Нужны правки | Түзету керек
Approved | Одобрено | Мақұлданды
Approve | Одобрить | Мақұлдау
approved | одобрено | мақұлданды
not checked | не проверено | тексерілмеген
Story | Рассказ | Әңгіме
Administration | Администрирование | Басқару
Applications | Заявки | Өтінімдер
Teacher applications | Заявки учителей | Мұғалім өтінімдері
Moderation | Модерация | Модерация
Database | База | База
Users | Пользователи | Пайдаланушылар
reports | жалоб | шағым
Open reports | Открытые жалобы | Ашық шағымдар
Audit log | Журнал действий | Әрекеттер журналы
Population health, service status, teacher applications and permissions — all in one console. | Пользователи, состояние сервисов, заявки учителей и права в одном месте. | Пайдаланушылар, қызметтер күйі, мұғалім өтінімдері және құқықтар бір жерде.
Service status | Состояние сервисов | Қызметтер күйі
Database (classes, homework, grades) | База данных (классы, задания, оценки) | Дерекқор (сыныптар, тапсырмалар, бағалар)
Sign-in (Clerk) | Вход (Clerk) | Кіру (Clerk)
Teacher assistant (AI) | Помощник учителя (ИИ) | Мұғалім көмекшісі (ЖИ)
Working | Работает | Жұмыс істеп тұр
Not configured | Не настроено | Бапталмаған
checked now | проверено сейчас | қазір тексерілді
Teacher requests | Заявки учителей | Мұғалім өтінімдері
People who chose “Teacher” at sign-up. Approve only teachers you know: check the name and the e-mail with the school. | Те, кто выбрал «Учитель» при регистрации. Одобряйте только знакомых учителей: сверьте имя и почту со школой. | Тіркелу кезінде «Мұғалім» таңдағандар. Тек өзіңіз білетін мұғалімдерді мақұлдаңыз: аты мен поштасын мектеппен салыстырыңыз.
All users | Все пользователи | Барлық пайдаланушылар
School in numbers | Школа в цифрах | Мектеп сандармен
Students who have finished the placement test. | Ученики, которые прошли Placement Test. | Placement Test тапсырған оқушылар.
The link may be old or typed with a mistake. Choose the topic from the list in Learn. | Ссылка могла устареть или содержит ошибку. Выберите тему из списка в разделе «Обучение». | Сілтеме ескірген немесе қате жазылған болуы мүмкін. Тақырыпты «Оқу» бөліміндегі тізімнен таңдаңыз.
Everyone who has opened LEVEL UP with an account. Roles are changed only in the Clerk dashboard. | Все, кто заходил в LEVEL UP с аккаунтом. Роли меняются только в панели Clerk. | LEVEL UP-қа аккаунтпен кіргендердің бәрі. Рөлдер тек Clerk панелінде өзгереді.
All roles | Все роли | Барлық рөлдер
Last active | Был активен | Соңғы белсенділік
Joined | Дата вступления | Қосылған күні
Search users | Поиск пользователей | Пайдаланушы іздеу
Search by name | Поиск по имени | Аты бойынша іздеу
Nobody found | Никого не найдено | Ешкім табылмады
Messages from Help ({}) | Сообщения из «Помощи» ({}) | «Көмек» хабарламалары ({})
Problems reported by students and teachers. The answer appears on their Help page. | Проблемы от учеников и учителей. Ответ появится у них на странице «Помощь». | Оқушылар мен мұғалімдер хабарлаған мәселелер. Жауап олардың «Көмек» бетінде шығады.
No open messages | Открытых сообщений нет | Ашық хабарлама жоқ
Answer and close | Ответить и закрыть | Жауап беріп жабу
Requests about personal data ({}) | Запросы о персональных данных ({}) | Жеке деректер туралы сұраулар ({})
Check who is asking before you act: for a child, contact the parent or the class teacher first. | Сначала проверьте, кто просит. Если это ребёнок, свяжитесь с родителем или классным руководителем. | Алдымен кім сұрағанын тексеріңіз. Бала болса, ата-анасына не сынып жетекшісіне хабарласыңыз.
No open requests | Открытых запросов нет | Ашық сұрау жоқ
Delete the data | Удалить данные | Деректерді жою
Reject | Отклонить | Қабылдамау
AI limits | Лимиты ИИ | ЖИ лимиттері
The server stops all AI requests when a limit is reached. | Когда лимит исчерпан, сервер останавливает все запросы к ИИ. | Лимит біткенде сервер ЖИ-ге барлық сұрауды тоқтатады.
Today: | Сегодня: | Бүгін:
AI assistant is on | Помощник ИИ включён | ЖИ көмекшісі қосулы
Requests per person per day | Запросов на человека в день | Бір адамға күніне сұрау
Requests per day for everyone | Запросов в день на всех | Барлығына күніне сұрау
Tokens per month | Токенов в месяц | Айына токен
Save limits | Сохранить лимиты | Лимиттерді сақтау
Action history | История действий | Әрекеттер тарихы
The last 60 important actions. The history cannot be edited or deleted from the site. | Последние 60 важных действий. Изменить или удалить историю с сайта нельзя. | Соңғы 60 маңызды әрекет. Тарихты сайттан өзгертуге не жоюға болмайды.
Nothing yet. | Пока пусто. | Әзірге бос.
Role changed | Роль изменена | Рөл өзгертілді
Grade changed | Оценка изменена | Баға өзгертілді
AI limits changed | Лимиты ИИ изменены | ЖИ лимиттері өзгертілді
Account data deleted | Данные аккаунта удалены | Аккаунт деректері жойылды
Class created | Класс создан | Сынып ашылды
Student joined a class | Ученик вступил в класс | Оқушы сыныпқа қосылды
Student left a class | Ученик вышел из класса | Оқушы сыныптан шықты
Consent form recorded | Согласие отмечено | Келісім белгіленді
Data request sent | Запрос о данных отправлен | Дерек сұрауы жіберілді
Data request approved | Запрос о данных одобрен | Дерек сұрауы мақұлданды
Help message answered | На сообщение ответили | Хабарламаға жауап берілді
Deleted account | Удалённый аккаунт | Жойылған аккаунт
School report | Отчёт по школе | Мектеп есебі
All active classes in numbers. Students’ names, texts and recordings are never shown here. | Все активные классы в цифрах. Имена, тексты и записи учеников здесь не показываются. | Барлық белсенді сыныптар санмен. Оқушылардың аты, мәтіндері мен жазбалары мұнда көрсетілмейді.
Students in classes | Учеников в классах | Сыныптардағы оқушылар
Active this week | Активны за неделю | Осы аптада белсенді
Homework set | Задано | Берілген тапсырма
Handed in | Сдано | Тапсырылды
A student in two classes is counted in both. The average grade is shown only from five grades. | Ученик двух классов считается в обоих. Средний балл виден, когда есть хотя бы пять оценок. | Екі сыныптағы оқушы екеуінде де саналады. Орташа ұпай кемінде бес баға болғанда көрсетіледі.
`;
const HELP = `
Quick answers, how to keep your account safe on school computers, and how to report a problem. | Быстрые ответы, безопасность на школьных компьютерах и как сообщить о проблеме. | Жылдам жауаптар, мектеп компьютеріндегі қауіпсіздік және мәселе туралы қалай хабарлау керек.
Using a school computer | На школьном компьютере | Мектеп компьютерінде
Always press | Всегда нажимайте | Әрқашан басыңыз:
when you finish. LEVEL UP then removes your data from this browser. | , когда закончили. LEVEL UP удалит ваши данные из этого браузера. | аяқтаған кезде. LEVEL UP деректеріңізді осы браузерден өшіреді.
If you forget, you are signed out automatically after 30 minutes without activity. | Если забудете, через 30 минут без действий вы выйдете автоматически. | Ұмытып кетсеңіз, 30 минут әрекетсіздіктен кейін автоматты түрде шығасыз.
Never let the browser save your password on a shared computer. | Не сохраняйте пароль в браузере на общем компьютере. | Ортақ компьютерде құпиясөзді браузерге сақтамаңыз.
Your work is saved in the school database, so you can continue on another computer. | Работы хранятся в базе, поэтому можно продолжить на другом компьютере. | Жұмысыңыз дерекқорда сақталады, басқа компьютерде жалғастыра аласыз.
For students | Ученикам | Оқушыларға
For teachers | Учителям | Мұғалімдерге
Cannot sign in? Use a one-time code sent to your e-mail, or Google or Apple: you do not need a password. | Не получается войти? Войди по одноразовому коду из почты или через Google или Apple: пароль не нужен. | Кіре алмайсың ба? Поштаға келген бір реттік кодпен немесе Google не Apple арқылы кір: құпиясөз керек емес.
Lost access to your e-mail? Tell your teacher. The school administrator checks who you are and restores your access. | Потерял(а) доступ к почте? Скажи учителю. Администратор школы проверит, что это ты, и восстановит доступ. | Поштаңа кіре алмайсың ба? Мұғаліміңе айт. Мектеп әкімшісі сенің кім екеніңді тексеріп, кіруді қалпына келтіреді.
Report a problem | Сообщить о проблеме | Мәселе туралы хабарлау
What kind of problem? | Что за проблема? | Қандай мәселе?
Cannot sign in | Не могу войти | Кіре алмаймын
A page does not work | Не работает страница | Бет жұмыс істемейді
Homework or grades | Задания или оценки | Тапсырма не баға
Voice recording | Запись голоса | Дауыс жазу
Wrong answer in a task | Ошибка в задании | Тапсырмадағы қате
Something else | Другое | Басқа
What happened? | Что случилось? | Не болды?
What did you do, and what went wrong? Please do not write passwords, phone numbers, addresses or other personal details. | Что вы делали и что пошло не так? Не пишите пароли, телефоны, адреса и другие личные данные. | Не істедіңіз және не дұрыс болмады? Құпиясөз, телефон, мекенжай және басқа жеке деректерді жазбаңыз.
The report contains the category, your role, the page, the time and your browser. It does not include your name, e-mail, homework or recordings. | В сообщении есть категория, ваша роль, страница, время и браузер. Имени, почты, работ и записей в нём нет. | Хабарламада санат, рөліңіз, бет, уақыт және браузер болады. Атыңыз, поштаңыз, жұмыстарыңыз бен жазбаларыңыз болмайды.
Send to the administrator | Отправить администратору | Әкімшіге жіберу
Sent. The answer will appear here. | Отправлено. Ответ появится здесь. | Жіберілді. Жауап осында шығады.
Copy report | Скопировать сообщение | Хабарламаны көшіру
Copying does not send anything: paste the copied report into a message to your teacher or school coordinator; they pass it to the LEVEL UP team. | Копирование ничего не отправляет. Вставьте текст в сообщение учителю или координатору школы, они передадут его команде LEVEL UP. | Көшіру ештеңе жібермейді. Мәтінді мұғалімге не мектеп үйлестірушісіне жіберіңіз, олар LEVEL UP командасына береді.
Your data | Ваши данные | Деректеріңіз
LEVEL UP stores your name, level, homework, grades and voice recordings in its database; sign-in is handled by Clerk. These services currently run outside Kazakhstan (database in the EU, sign-in service in the USA). Classmates see only your first name, the first letter of your surname and your points (Leaderboard and Friends). Private messages and the wall are turned off. To correct or delete your data, ask your teacher or school coordinator. | LEVEL UP хранит в базе ваше имя, уровень, задания, оценки и голосовые записи. За вход отвечает Clerk. Сейчас эти сервисы находятся за пределами Казахстана (база в ЕС, вход в США). Одноклассники видят только имя, первую букву фамилии и баллы. Личные сообщения и стена отключены. Чтобы исправить или удалить данные, обратитесь к учителю или координатору школы. | LEVEL UP дерекқорда атыңызды, деңгейіңізді, тапсырмаларыңызды, бағаларыңызды және дауыс жазбаларыңызды сақтайды. Кіруді Clerk басқарады. Қазір бұл қызметтер Қазақстаннан тыс жерде (дерекқор ЕО-да, кіру АҚШ-та). Сыныптастар тек атыңызды, тегіңіздің бірінші әрпін және ұпайларыңызды көреді. Жеке хабарламалар мен қабырға өшірілген. Деректерді түзету не жою үшін мұғалімге не мектеп үйлестірушісіне айтыңыз.
Download my data | Скачать мои данные | Деректерімді жүктеу
Documents (drafts, not yet approved by the school or a lawyer) | Документы (черновики, ещё не одобрены школой и юристом) | Құжаттар (жобалар, мектеп пен заңгер әлі мақұлдамаған)
Privacy policy | Политика конфиденциальности | Құпиялық саясаты
Terms of use | Правила использования | Пайдалану ережелері
How AI is used | Как используется ИИ | ЖИ қалай қолданылады
I have read them | Я прочитал(а) | Оқып шықтым
This is not a parent’s consent. The school collects that on paper. | Это не согласие родителей. Его школа собирает на бумаге. | Бұл ата-ана келісімі емес. Оны мектеп қағаз түрінде жинайды.
Hide me from the class leaderboard. Your teacher still sees your results. | Скрыть меня в рейтинге класса. Учитель по-прежнему видит результаты. | Мені сынып рейтингінен жасыру. Мұғалім нәтижелерді бәрібір көреді.
Ask about your data | Запрос о ваших данных | Деректеріңіз туралы сұрау
What would you like? | Что вы хотите? | Не қалайсыз?
A copy of my data | Копию моих данных | Деректерімнің көшірмесі
Correct my data | Исправить мои данные | Деректерімді түзету
Delete my account and data | Удалить мой аккаунт и данные | Аккаунтым мен деректерімді жою
Withdraw consent | Отозвать согласие | Келісімді қайтарып алу
Details, if needed | Подробности, если нужно | Қажет болса, толығырақ
Details of the request | Подробности запроса | Сұрау мәліметтері
Send request | Отправить запрос | Сұрау жіберу
You do not have permission to do this. | У вас нет прав на это действие. | Бұл әрекетке құқығыңыз жоқ.
No connection to the school database. Check the internet and try again. | Нет связи с базой. Проверьте интернет и попробуйте снова. | Дерекқормен байланыс жоқ. Интернетті тексеріп, қайталаңыз.
Something went wrong | Что-то пошло не так | Бірдеңе дұрыс болмады
Reload the page | Обновить страницу | Бетті жаңарту
`;
const MORE = `
Table | Таблица | Кесте
Your name | Ваше имя | Атыңыз
Use your real name, so your teacher can find your work. Classmates see only the first name and the first letter of the surname. | Укажите настоящее имя, чтобы учитель нашёл ваши работы. Одноклассники видят только имя и первую букву фамилии. | Мұғалім жұмысыңызды табуы үшін шын атыңызды жазыңыз. Сыныптастар тек атыңыз бен тегіңіздің бірінші әрпін көреді.
Save name | Сохранить имя | Атын сақтау
Name saved. | Имя сохранено. | Аты сақталды.
The name could not be saved. Try again. | Не удалось сохранить имя. Попробуйте снова. | Атын сақтау мүмкін болмады. Қайталаңыз.
{}: at least 2 letters | {}: минимум 2 буквы | {}: кемінде 2 әріп
{}: no longer than 30 characters | {}: не больше 30 знаков | {}: 30 таңбадан аспасын
{}: letters only (one hyphen or apostrophe allowed), no digits, spaces or symbols | {}: только буквы (можно один дефис или апостроф), без цифр, пробелов и знаков | {}: тек әріптер (бір дефис не апостроф болады), сан, бос орын және белгісіз
{}: do not mix Latin and Cyrillic letters | {}: не смешивайте латиницу и кириллицу | {}: латын мен кирилл әріптерін араластырмаңыз
{}: no tasks | {}: заданий нет | {}: тапсырма жоқ
{} · no tasks | {} · заданий нет | {} · тапсырма жоқ
Monday | Понедельник | Дүйсенбі
Tuesday | Вторник | Сейсенбі
Wednesday | Среда | Сәрсенбі
Thursday | Четверг | Бейсенбі
Friday | Пятница | Жұма
Saturday | Суббота | Сенбі
Sunday | Воскресенье | Жексенбі
{}, week {} | {}, неделя {} | {}, {}-апта
{} · week {} · Stage {} | {} · неделя {} · этап {} | {} · {}-апта · {}-кезең
Add a short bio from the editor below — it helps teachers and friends know you. | Напишите немного о себе в редакторе ниже, так учителя и друзья узнают вас лучше. | Төмендегі редакторда өзіңіз туралы аздап жазыңыз, мұғалімдер мен достар сізді жақсырақ біледі.
online now | сейчас онлайн | қазір онлайн
task | задание | тапсырма
tasks · | заданий · | тапсырма ·
active day | активный день | белсенді күн
active days | активных дней | белсенді күн
Daily activity heat map, last 35 days | Активность по дням, последние 35 дней | Күндік белсенділік, соңғы 35 күн
{}: {} of {} | {}: {} из {} | {}: {} / {}
Join your class in | Вступите в класс в разделе | Сыныпқа мына бөлімде қосылыңыз:
with the code from your teacher. | по коду от учителя. | мұғалім берген кодпен.
Hand in Writing and Speaking homework there; your teacher's score and comment appear on the same card. | Там же сдавайте письменные и устные работы. Балл и комментарий учителя появятся на той же карточке. | Жазбаша және ауызша жұмыстарды сол жерде тапсырыңыз. Мұғалімнің ұпайы мен түсініктемесі сол картада шығады.
has lessons from A1 to C2; the placement test shows your approximate level. | : уроки от A1 до C2. Тест покажет ваш примерный уровень. | : A1-ден C2-ге дейінгі сабақтар. Тест шамамен деңгейіңізді көрсетеді.
Are you a teacher? Ask the LEVEL UP administrator to turn on teacher access for your account; then | Вы учитель? Попросите администратора LEVEL UP включить доступ учителя, тогда в разделе | Мұғалімсіз бе? LEVEL UP әкімшісінен мұғалім рұқсатын қосуды сұраңыз, сонда
lets you create a class. | можно будет создать класс. | бөлімінде сынып аша аласыз.
plan | план | жоспар
{} units behind | Отставание: {} разделов | Артта қалу: {} бөлім
Academic Reading · {} | Академическое чтение · {} | Академиялық оқылым · {}
Write real texts and get feedback on four criteria, then practise the grammar you need: every lesson starts with a short rule and mixes several task types. | Пишите тексты и получайте отзыв по четырём критериям, затем тренируйте нужную грамматику. Каждый урок начинается с короткого правила. | Мәтін жазып, төрт өлшем бойынша пікір алыңыз, содан кейін керек грамматиканы жаттығыңыз. Әр сабақ қысқа ережеден басталады.
Read real texts — messages, notices, reviews and articles — and answer questions about the main idea, details and meaning. Then build your vocabulary. | Читайте сообщения, объявления, отзывы и статьи, отвечайте на вопросы о главной мысли и деталях, затем учите слова. | Хабарламалар, хабарландырулар, пікірлер мен мақалаларды оқып, негізгі ой мен мәліметтер туралы сұрақтарға жауап беріңіз, сосын сөз үйреніңіз.
Real recordings by human speakers for each level, plus practice dialogues voiced by an AI speech model (Kokoro), marked “AI voice”. Transcripts appear after you answer. | Настоящие записи людей для каждого уровня и учебные диалоги, озвученные ИИ (Kokoro), с пометкой «AI voice». Текст появится после ответа. | Әр деңгейге адамдардың нағыз жазбалары және ЖИ (Kokoro) дыбыстаған оқу диалогтары, «AI voice» белгісімен. Мәтін жауаптан кейін шығады.
Human speakers from VOA Learning English, BBC Learning English and TED — one per level, with LEVEL UP questions. | Записи VOA Learning English, BBC Learning English и TED, по одной на уровень, с вопросами LEVEL UP. | VOA Learning English, BBC Learning English және TED жазбалары, әр деңгейге біреуден, LEVEL UP сұрақтарымен.
{} · {} tasks | {} · заданий: {} | {} · тапсырма: {}
Get a teacher's score (optional) | Получить оценку учителя (по желанию) | Мұғалім бағасын алу (қалауыңызша)
Send one task per level to a teacher from your friends list. | Отправьте одно задание на уровень учителю из списка друзей. | Достар тізіміндегі мұғалімге әр деңгейден бір тапсырма жіберіңіз.
New submission | Новая работа | Жаңа жұмыс
Task level | Уровень задания | Тапсырма деңгейі
No teachers among your friends | Среди друзей нет учителей | Достар арасында мұғалім жоқ
Add a teacher first | Сначала добавьте учителя | Алдымен мұғалімді қосыңыз
Only teachers on your friends list can receive Speaking tasks. Until a teacher joins, use Speaking practice above — it does not need one. | Устные задания получают только учителя из списка друзей. Пока их нет, тренируйтесь выше, учитель там не нужен. | Ауызша тапсырмаларды тек достар тізіміндегі мұғалімдер алады. Әзірге жоғарыда жаттығыңыз, онда мұғалім қажет емес.
Find a teacher | Найти учителя | Мұғалім табу
Your answer or transcript | Ваш ответ или его текст | Жауабыңыз не оның мәтіні
characters · {} minimum | знаков · минимум {} | таңба · кемінде {}
Voice answer (optional) | Голосовой ответ (по желанию) | Дауыстық жауап (қалауыңызша)
Submit for review | Отправить на проверку | Тексеруге жіберу
Pick a teacher to continue. | Выберите учителя, чтобы продолжить. | Жалғастыру үшін мұғалімді таңдаңыз.
My submissions ({}) | Мои работы ({}) | Менің жұмыстарым ({})
Nothing submitted yet | Пока ничего не отправлено | Әзірге ештеңе жіберілмеген
Your Speaking scale stays at 0 until a teacher grades your first task. | Шкала говорения равна 0, пока учитель не оценит первое задание. | Мұғалім алғашқы тапсырманы бағалағанша айтылым шкаласы 0 болады.
Your scale | Ваша шкала | Сіздің шкалаңыз
How grading works | Как ставят оценки | Баға қалай қойылады
Only a live teacher can give a score. | Балл ставит только учитель. | Ұпайды тек мұғалім қояды.
Every graded task updates your scale immediately. | Каждая оценка сразу меняет вашу шкалу. | Әр баға шкалаңызды бірден өзгертеді.
The teacher's comment arrives in your inbox. | Комментарий учителя придёт во «Входящие». | Мұғалім түсініктемесі «Кіріс хабарларға» келеді.
Submissions stay visible here with their result. | Работы и результаты остаются здесь. | Жұмыстар мен нәтижелер осында қалады.
Write your answer, or a transcript of your voice reply (at least 20 characters) | Напишите ответ или текст голосового ответа (минимум 20 знаков) | Жауапты не дауыстық жауаптың мәтінін жазыңыз (кемінде 20 таңба)
queue | очередь | кезек
in {} class | в {} классе | {} сыныпта
in {} classes | в классах: {} | сыныптар саны: {}
classes | классы | сыныптар
Your public teacher profile and activity. | Ваш профиль учителя и активность. | Мұғалім профиліңіз және белсенділік.
Assistant | Помощник | Көмекші
Recordings you grade stay here. | Проверенные записи остаются здесь. | Тексерілген жазбалар осында қалады.
students | ученики | оқушылар
homework | задания | тапсырмалар
Handed in: | Сдано: | Тапсырылды:
· Average score: | · Средний балл: | · Орташа ұпай:
Share the class code from Classes; students appear here when they join. | Передайте код из раздела «Классы». Ученики появятся здесь, когда вступят. | «Сыныптар» бөліміндегі кодты беріңіз. Оқушылар қосылғанда осында шығады.
Levels come from each student's own placement test or progress. Scores are the ones you gave in Classes. | Уровень берётся из теста и прогресса ученика. Баллы — те, что вы поставили в «Классах». | Деңгей оқушының тесті мен прогресінен алынады. Ұпайлар — «Сыныптарда» өзіңіз қойғандар.
{} · your level | {} · ваш уровень | {} · деңгейіңіз
Writing and Speaking work you have graded in your classes. | Письменные и устные работы, которые вы проверили. | Өзіңіз тексерген жазбаша және ауызша жұмыстар.
: create a class, share its 8-character code, set Writing or Speaking homework. | : создайте класс, передайте код из 8 знаков, задайте письменную или устную работу. | : сынып ашып, 8 таңбалы кодты беріңіз, жазбаша не ауызша тапсырма қойыңыз.
: listen, give a score out of 100 and a comment. The student sees it at once. | : прослушайте, поставьте балл до 100 и напишите комментарий. Ученик увидит их сразу. | : тыңдап, 100-ге дейін ұпай және түсініктеме қойыңыз. Оқушы бірден көреді.
: results of your classes; | : результаты ваших классов; | : сыныптарыңыздың нәтижелері;
for your gradebook. | для вашего журнала. | журналыңыз үшін.
Teacher access is confirmed by the LEVEL UP administrator. Ask them if Classes asks you to join with a code. | Доступ учителя подтверждает администратор LEVEL UP. Обратитесь к нему, если «Классы» просят код. | Мұғалім рұқсатын LEVEL UP әкімшісі растайды. «Сыныптар» код сұраса, соған айтыңыз.
pending | ожидает | күтуде
— pending | — ожидает | — күтуде
Tasks completed | Выполнено заданий | Орындалған тапсырмалар
administration | администрирование | басқару
Search, inspect and export student records. | Поиск, просмотр и выгрузка данных учеников. | Оқушы деректерін іздеу, қарау және жүктеу.
Reports, profiles, content and restrictions. | Жалобы, профили, содержание и ограничения. | Шағымдар, профильдер, мазмұн және шектеулер.
Open moderation | Открыть модерацию | Модерацияны ашу
Open administration | Открыть администрирование | Басқаруды ашу
Recent platform activity | Последние действия | Соңғы әрекеттер
just now | только что | жаңа ғана
in this browser | в этом браузере | осы браузерде
CEFR distribution | Распределение по CEFR | CEFR бойынша бөліну
Checked from this browser when the page opened. Traffic and error monitoring are not connected yet. | Проверено из этого браузера при открытии страницы. Мониторинг посещений и ошибок ещё не подключён. | Бет ашылғанда осы браузерден тексерілді. Кіру мен қателер мониторингі әлі қосылмаған.
not tested | тест не пройден | тест тапсырылмаған
requests · This month: | запросов · За месяц: | сұрау · Осы айда:
tokens (upper estimate) | токенов (верхняя оценка) | токен (жоғарғы баға)
{} → {} | {} → {} | {} → {}
Accounts used in this browser | Аккаунты в этом браузере | Осы браузердегі аккаунттар
This is not the full list of users. All accounts and their roles are in the Clerk dashboard. | Это не полный список. Все аккаунты и роли находятся в панели Clerk. | Бұл толық тізім емес. Барлық аккаунттар мен рөлдер Clerk панелінде.
Real name | Настоящее имя | Шын аты
Nickname | Никнейм | Лақап аты
Name check | Проверка имени | Атын тексеру
verified | проверено | тексерілді
Role of | Роль: | Рөлі:
active | активен | белсенді
Roles are changed in the Clerk dashboard | Роли меняются в панели Clerk | Рөлдер Clerk панелінде өзгереді
Teacher, Moderator and Admin roles are assigned only in the Clerk dashboard (Users → user → Metadata → Public: | Роли учителя, модератора и администратора назначают только в панели Clerk (Users → user → Metadata → Public: | Мұғалім, модератор және әкімші рөлдері тек Clerk панелінде беріледі (Users → user → Metadata → Public:
), so nobody can give themselves a role from the browser. | ), поэтому никто не может дать себе роль из браузера. | ), сондықтан ешкім браузерден өзіне рөл бере алмайды.
Not available yet: the database update (migration 8) is not installed. | Пока недоступно: обновление базы (миграция 8) не установлено. | Әзірге қолжетімсіз: дерекқор жаңартуы (8-миграция) орнатылмаған.
`;
// ---------- the students' English tutor ----------
const TUTOR = `
Before you start | Перед началом | Бастамас бұрын
Send | Отправить | Жіберу
Consent, withdrawal and deletion | Согласия, отзыв и удаление | Келісімдер, қайтарып алу және жою
Consent step (draft, Preview only) | Шаг согласия (черновик, только Preview) | Келісім қадамы (жоба, тек Preview)
This is how the step could look. Nothing is saved and nothing is legally binding until the owner of the platform and a lawyer approve the text. | Так может выглядеть этот шаг. Ничего не сохраняется и не имеет юридической силы, пока владелец платформы и юрист не утвердят текст. | Бұл қадам осылай көрінуі мүмкін. Платформа иесі мен заңгер мәтінді бекіткенше ештеңе сақталмайды және заңды күші болмайды.
Who is signing? | Кто подписывает? | Кім қол қояды?
A parent or another legal representative of a student under 18 | Родитель или другой законный представитель ученика младше 18 лет | 18 жасқа толмаған оқушының ата-анасы немесе басқа заңды өкілі
A student under 18 | Ученик младше 18 лет | 18 жасқа толмаған оқушы
An adult, for themself | Взрослый за себя | Ересек адам өзі үшін
You cannot sign this yourself. Ask a parent: the school gives them a paper form and checks who signs it. | Ты не можешь подписать это сам(а). Попроси родителя: школа даст ему бумажную форму и проверит, кто подписывает. | Мұны өзің қол қойып бере алмайсың. Ата-анаңнан сұра: мектеп оларға қағаз форма береді және кім қол қоятынын тексереді.
Collecting and processing data | Сбор и обработка данных | Деректерді жинау және өңдеу
Name, e-mail, class, work, recordings and grades, only for English lessons. | Имя, почта, класс, работы, записи и оценки — только для уроков английского. | Аты, пошта, сынып, жұмыстар, жазбалар мен бағалар — тек ағылшын тілі сабақтары үшін.
Services that process the data | Сервисы, которые обрабатывают данные | Деректерді өңдейтін сервистер
Each service is named in the Privacy policy. A new service needs a new consent. | Каждый сервис назван в Политике конфиденциальности. Для нового сервиса нужно новое согласие. | Әр сервис Құпиялық саясатында аталған. Жаңа сервиске жаңа келісім керек.
Information about transfer abroad | Информация о передаче за границу | Шетелге беру туралы ақпарат
Some services work outside Kazakhstan. This does not replace storage in Kazakhstan, which the law requires. | Часть сервисов работает вне Казахстана. Это не заменяет хранение в Казахстане, которого требует закон. | Кейбір сервистер Қазақстаннан тыс жұмыс істейді. Бұл заң талап ететін Қазақстанда сақтауды алмастырмайды.
AI tutor (optional) | ИИ-помощник (по желанию) | ЖИ көмекшісі (қалау бойынша)
A separate permission. Without it the student uses everything else. | Отдельное разрешение. Без него ученик пользуется всем остальным. | Бөлек рұқсат. Онсыз оқушы қалғанының бәрін пайдаланады.
No box is ticked in advance. Each part is a separate choice and can be withdrawn later in Help. | Ни одна галочка не стоит заранее. Каждый пункт выбирается отдельно, и его можно отозвать в «Помощи». | Ешбір белгі алдын ала қойылмаған. Әр бөлім жеке таңдалады және оны кейін «Көмек» бөлімінде қайтарып алуға болады.
Save consent | Сохранить согласие | Келісімді сақтау
Read the full draft | Прочитать весь черновик | Жобаны толық оқу
Switched off: the text is not approved yet. | Выключено: текст ещё не утверждён. | Өшірулі: мәтін әлі бекітілмеген.
English tutor | Помощник по английскому | Ағылшын тілі көмекшісі
Explains and gives hints · you do the work | Объясняет и подсказывает · работу делаешь ты | Түсіндіреді және кеңес береді · жұмысты өзің орындайсың
Close the tutor | Закрыть помощника | Көмекшіні жабу
This is a computer program, not a person and not your teacher. | Это компьютерная программа, а не человек и не твой учитель. | Бұл — компьютерлік бағдарлама, адам да, мұғалімің де емес.
It can make mistakes. Check important things with your teacher or a dictionary. | Она может ошибаться. Важное проверяй у учителя или в словаре. | Ол қателесуі мүмкін. Маңызды нәрсені мұғалімнен немесе сөздіктен тексер.
It explains and gives hints. It does not do homework and does not give marks. | Она объясняет и подсказывает. Она не делает домашнюю работу и не ставит оценки. | Ол түсіндіреді және кеңес береді. Үй тапсырмасын орындамайды және баға қоймайды.
Do not write your name, phone, address, school or other personal details. | Не пиши своё имя, телефон, адрес, школу и другие личные данные. | Атыңды, телефоныңды, мекенжайыңды, мектебіңді және басқа жеке деректерді жазба.
If the AI model is connected, your question goes to a service outside Kazakhstan. Contacts and your name are removed first. | Если модель ИИ подключена, твой вопрос уходит в сервис за пределами Казахстана. Контакты и твоё имя сначала удаляются. | ЖИ моделі қосылған болса, сұрағың Қазақстаннан тыс сервиске жіберіледі. Алдымен байланыс деректері мен атың өшіріледі.
LEVEL UP does not save this chat. | LEVEL UP не сохраняет эту переписку. | LEVEL UP бұл сұхбатты сақтамайды.
I understand | Понятно | Түсіндім
Homework: | Домашнее задание: | Үй тапсырмасы:
Leave homework | Выйти из задания | Тапсырмадан шығу
What do you need help with? | С чем тебе помочь? | Саған не көмек керек?
My mistake | Моя ошибка | Менің қатем
Words | Слова | Сөздер
Ask a question about English | Задай вопрос об английском | Ағылшын тілі туралы сұрақ қой
Which rule is difficult for you? | Какое правило тебе трудно? | Қай ереже саған қиын?
Write your sentence and what confuses you | Напиши своё предложение и что непонятно | Сөйлеміңді және не түсініксіз екенін жаз
Write one to five English words | Напиши от одного до пяти английских слов | Бір-бес ағылшын сөзін жаз
Write the difficult sentence from your text | Напиши трудное предложение из текста | Мәтіндегі қиын сөйлемді жаз
Write one paragraph of your own text | Напиши один абзац своего текста | Өз мәтініңнің бір абзацын жаз
. Write in English or Russian. | . Пишите по-английски или по-русски. | . Ағылшынша немесе орысша жазыңыз.
Your question to the tutor | Твой вопрос помощнику | Көмекшіге сұрағың
The AI model is not connected for students yet. | Модель ИИ для учеников пока не подключена. | ЖИ моделі оқушыларға әзірге қосылмаған.
The AI model opens after the school records a parent’s permission. | Модель ИИ откроется, когда школа отметит разрешение родителя. | Мектеп ата-ананың рұқсатын белгілегеннен кейін ЖИ моделі ашылады.
The AI limit for the whole school has been reached. It starts again tomorrow or next month. | Лимит ИИ для всей школы исчерпан. Он снова откроется завтра или в следующем месяце. | Бүкіл мектепке арналған ЖИ лимиті таусылды. Ол ертең немесе келесі айда қайта ашылады.
The school has paused the AI tutor for now. | Школа временно приостановила ИИ-репетитора. | Мектеп ЖИ-репетиторды уақытша тоқтатты.
Please wait a minute before the next question. | Подожди минуту перед следующим вопросом. | Келесі сұрақ алдында бір минут күте тұр.
You have sent a lot of questions this hour. | За этот час ты отправил(а) много вопросов. | Осы сағатта көп сұрақ жібердің.
The AI service is busy now. | Сервис ИИ сейчас занят. | ЖИ сервисі қазір бос емес.
The AI model did not answer this time. | Модель ИИ на этот раз не ответила. | ЖИ моделі бұл жолы жауап бермеді.
AI answer. It can be wrong: check with your teacher or a dictionary. | Ответ ИИ. Он может быть неверным: проверь у учителя или в словаре. | ЖИ жауабы. Ол қате болуы мүмкін: мұғалімнен немесе сөздіктен тексер.
Answer from the built-in rules, without AI | Ответ из встроенных правил, без ИИ | Кірістірілген ережелерден алынған жауап, ЖИ-сіз
Hints only: you have homework that limits AI. | Только подсказки: у тебя есть задание, где ИИ ограничен. | Тек кеңестер: сенде ЖИ шектелген тапсырма бар.
Your teacher set this homework without AI. Do it yourself; you can ask your teacher for help. | Учитель задал эту работу без ИИ. Сделай её самостоятельно; помощь можно попросить у учителя. | Мұғалім бұл тапсырманы ЖИ-сіз берді. Оны өзің орында; көмекті мұғалімнен сұрауға болады.
I can explain and give hints, but I do not make whole pages or finished work for students. | Я могу объяснять и подсказывать, но не делаю за учеников целые страницы и готовые работы. | Мен түсіндіріп, кеңес бере аламын, бірақ оқушы үшін тұтас беттерді немесе дайын жұмысты жасамаймын.
Without the AI model I understand only questions in English, for example: Explain Present Perfect. | Без модели ИИ я понимаю вопросы только на английском, например: Explain Present Perfect. | ЖИ моделінсіз мен тек ағылшынша сұрақтарды түсінемін, мысалы: Explain Present Perfect.
Report a wrong or strange answer | Сообщить о неверном или странном ответе | Қате немесе оғаш жауап туралы хабарлау
Sent to the administrator. Thank you. | Отправлено администратору. Спасибо. | Әкімшіге жіберілді. Рахмет.
The report was not sent. Please tell your teacher. | Сообщение не отправлено. Скажи, пожалуйста, учителю. | Хабарлама жіберілмеді. Мұғаліміңе айт.
It sounds as if something serious may be happening. I am only a computer program for English, so please talk to a person you trust right now: a parent, a teacher or the school psychologist. In Kazakhstan you can call 111 (help for children and families, free, day and night). If there is danger now, call 112. You are not in trouble for asking for help. | Похоже, происходит что-то серьёзное. Я всего лишь программа для английского, поэтому, пожалуйста, прямо сейчас поговори с человеком, которому доверяешь: с родителем, учителем или школьным психологом. В Казахстане можно позвонить по номеру 111 (помощь детям и семьям, бесплатно, круглосуточно). Если опасность есть прямо сейчас, звони 112. За просьбу о помощи тебя не накажут. | Маңызды бір жағдай болып жатқан сияқты. Мен тек ағылшын тіліне арналған бағдарламамын, сондықтан дәл қазір сенетін адамыңмен сөйлес: ата-анаңмен, мұғаліммен немесе мектеп психологымен. Қазақстанда 111 нөміріне қоңырау шалуға болады (балалар мен отбасыларға көмек, тегін, тәулік бойы). Дәл қазір қауіп болса, 112 нөміріне қоңырау шал. Көмек сұрағаның үшін сені ешкім жазаламайды.
I cannot help with that here. I can help you with English: grammar, words, reading or your own writing. If something worries you, talk to a parent or a teacher. | С этим я здесь помочь не могу. Могу помочь с английским: грамматика, слова, чтение или твой собственный текст. Если тебя что-то беспокоит, поговори с родителем или учителем. | Бұл жерде мен оған көмектесе алмаймын. Ағылшын тілінен көмектесе аламын: грамматика, сөздер, оқу немесе өз мәтінің. Бірдеңе мазаласа, ата-анаңмен немесе мұғаліммен сөйлес.
Ask the tutor about this homework | Спросить помощника об этом задании | Осы тапсырма туралы көмекшіден сұрау
Did you use AI for this work? | Ты использовал(а) ИИ в этой работе? | Бұл жұмыста ЖИ қолдандың ба?
Which tool? For example: LEVEL UP tutor | Какой инструмент? Например: помощник LEVEL UP | Қай құрал? Мысалы: LEVEL UP көмекшісі
AI tool you used | Какой ИИ использован | Қолданылған ЖИ құралы
An honest “yes” does not lower your mark. You do not have to show your chat. | Честное «да» не снижает оценку. Показывать переписку не нужно. | Адал «иә» бағаны төмендетпейді. Сұхбатыңды көрсету міндетті емес.
Student: AI was used | Ученик: ИИ использован | Оқушы: ЖИ қолданылды
Student: no AI was used | Ученик: ИИ не использован | Оқушы: ЖИ қолданылмады
Students may use the AI tutor | Ученики могут пользоваться ИИ-помощником | Оқушылар ЖИ көмекшісін қолдана алады
Only with a parent’s permission recorded by the school | Только если школа отметила разрешение родителя | Тек мектеп ата-ананың рұқсатын белгілеген жағдайда
Switch this off only if a lawyer has confirmed that no permission is needed. | Отключай это, только если юрист подтвердил, что разрешение не нужно. | Рұқсат қажет емес екенін заңгер растаған жағдайда ғана өшіріңіз.
Permission for the AI tutor | Разрешение на ИИ-помощника | ЖИ көмекшісіне рұқсат
Permission for the AI tutor: {} | Разрешение на ИИ-помощника: {} | ЖИ көмекшісіне рұқсат: {}
Student AI settings changed | Изменены настройки ИИ для учеников | Оқушыларға арналған ЖИ баптаулары өзгертілді
Permission for the AI tutor recorded | Отмечено разрешение на ИИ-помощника | ЖИ көмекшісіне рұқсат белгіленді
Permission for the AI tutor withdrawn | Отозвано разрешение на ИИ-помощника | ЖИ көмекшісіне рұқсат қайтарып алынды
The AI tutor is temporarily unavailable. | ИИ-помощник временно недоступен. | ЖИ көмекшісі уақытша қолжетімсіз.
The school has not switched on the AI model for students yet. | Школа ещё не включила модель ИИ для учеников. | Мектеп оқушыларға арналған ЖИ моделін әлі қоспаған.
The school administrator has turned AI off for students. | Администратор школы выключил ИИ для учеников. | Мектеп әкімшісі оқушыларға ЖИ-ді өшірді.
The AI service is not set up on the server yet. | Сервис ИИ ещё не настроен на сервере. | ЖИ қызметі серверде әлі бапталмаған.
The AI limits cannot be checked right now. | Сейчас не удаётся проверить лимиты ИИ. | Қазір ЖИ шектеулерін тексеру мүмкін емес.
There is no connection to LEVEL UP. | Нет связи с LEVEL UP. | LEVEL UP-пен байланыс жоқ.
Please sign in again. | Пожалуйста, войдите снова. | Қайта кіріңіз.
Please try again later. | Попробуйте позже. | Кейінірек қайталап көріңіз.
The AI service did not answer this time. Please try again in a few minutes. | Сервис ИИ сейчас не ответил. Попробуйте через несколько минут. | ЖИ қызметі бұл жолы жауап бермеді. Бірнеше минуттан кейін қайталап көріңіз.
You can still use the lessons, Review and the Library. | Уроки, повторение и библиотека работают как обычно. | Сабақтар, қайталау және кітапхана әдеттегідей жұмыс істейді.
Study Plan | План занятий | Оқу жоспары
`;
export const TEXTS = [TUTOR, COMMON, AUTH, HOME, LEARN, TESTS, LIBRARY, CLASSES, STAFF, HELP, MORE].join('\n');
