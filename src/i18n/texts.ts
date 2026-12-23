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
We sent you a 6-digit code. It may be in Spam. | Мы отправили код из 6 цифр. Он может быть в папке «Спам». | 6 цифрдан тұратын код жібердік. Ол «Спам» қалтасында болуы мүмкін.
Didn't receive a code? Resend | Код не пришёл? Отправить ещё раз | Код келмеді ме? Қайта жіберу
Didn't receive a code? Resend ({}) | Код не пришёл? Отправить ещё раз ({}) | Код келмеді ме? Қайта жіберу ({})
Enter verification code | Введите код из письма | Хаттағы кодты енгізіңіз
Edit email address | Изменить почту | Поштаны өзгерту
Create your LEVEL UP account | Создайте аккаунт LEVEL UP | LEVEL UP аккаунтын ашыңыз
Use Apple, Google or your email | Через Apple, Google или почту | Apple, Google немесе пошта арқылы
Enter your email address | Введите почту | Поштаңызды енгізіңіз
A quick security check | Быстрая проверка безопасности | Жылдам қауіпсіздік тексеруі
It usually takes a few seconds. | Обычно это занимает несколько секунд. | Әдетте бірнеше секунд алады.
The security check is taking longer than usual. Reload the page, or continue with Google or Apple. | Проверка идёт дольше обычного. Обновите страницу или войдите через Google или Apple. | Тексеру әдеттегіден ұзақ жүріп жатыр. Бетті жаңартыңыз немесе Google не Apple арқылы кіріңіз.
This email already has a LEVEL UP account. Press “Sign in” below. | У этой почты уже есть аккаунт LEVEL UP. Нажмите «Войти» ниже. | Бұл поштада LEVEL UP аккаунты бар. Төмендегі «Кіру» түймесін басыңыз.
There is no account with this email or username. Press “Create an account” below. | Аккаунта с такой почтой или именем нет. Нажмите «Создать аккаунт» ниже. | Мұндай пошта не атпен аккаунт жоқ. Төмендегі «Аккаунт ашу» түймесін басыңыз.
The code is not correct. Check it and try again. | Код неверный. Проверьте его и попробуйте ещё раз. | Код қате. Тексеріп, қайта көріңіз.
Too many attempts from this network. Wait a minute and try again. | Слишком много попыток из этой сети. Подождите минуту и попробуйте снова. | Бұл желіден тым көп әрекет жасалды. Бір минут күтіп, қайта көріңіз.
New accounts cannot be created right now: the limit of the sign-in service is reached. Tell your teacher. | Сейчас нельзя создать новый аккаунт: достигнут лимит сервиса входа. Сообщите учителю. | Қазір жаңа аккаунт ашу мүмкін емес: кіру қызметінің лимиті толды. Мұғалімге айтыңыз.
We cannot send more emails today. Use Google or Apple to continue. | Сегодня больше нельзя отправить письма. Войдите через Google или Apple. | Бүгін енді хат жіберу мүмкін емес. Google не Apple арқылы кіріңіз.
Welcome to LEVEL UP! Start with the placement test to find your level. | Добро пожаловать в LEVEL UP! Начните с теста на уровень. | LEVEL UP-қа қош келдіңіз! Деңгей тестінен бастаңыз.
Welcome to LEVEL UP! Create your first class in Classes and share its code with your students. | Добро пожаловать в LEVEL UP! Создайте первый класс в разделе «Классы» и передайте код ученикам. | LEVEL UP-қа қош келдіңіз! «Сыныптар» бөлімінде алғашқы сыныпты ашып, кодын оқушыларға беріңіз.
Welcome to LEVEL UP! You have a student account for now. Ask the LEVEL UP administrator to turn on teacher access: see Classes. | Добро пожаловать в LEVEL UP! Пока у вас аккаунт ученика. Попросите администратора LEVEL UP включить доступ учителя: см. «Классы». | LEVEL UP-қа қош келдіңіз! Әзірге сізде оқушы аккаунты. LEVEL UP әкімшісінен мұғалім рұқсатын қосуды сұраңыз: «Сыныптар» бөлімін қараңыз.
The AI tutor is not activated yet. | ИИ-репетитор ещё не подключён. | ЖИ-репетитор әлі қосылмаған.
The school has not activated the AI tutor yet. | Школа ещё не подключила ИИ-репетитора. | Мектеп ЖИ-репетиторды әлі қоспаған.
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
A1 Level | Уровень A1 | A1 деңгейі
A2 Level | Уровень A2 | A2 деңгейі
B1 Level | Уровень B1 | B1 деңгейі
B2 Level | Уровень B2 | B2 деңгейі
C1 Level | Уровень C1 | C1 деңгейі
C2 Level | Уровень C2 | C2 деңгейі
To A2 | До A2 | A2 деңгейіне дейін
To B1 | До B1 | B1 деңгейіне дейін
To B2 | До B2 | B2 деңгейіне дейін
To C1 | До C1 | C1 деңгейіне дейін
To C2 | До C2 | C2 деңгейіне дейін
Works graded: {} | Проверено работ: {} | Тексерілген жұмыс: {}
In review: {} | На проверке: {} | Тексеруде: {}
Continue reading | Продолжить чтение | Оқуды жалғастыру
{}% read | Прочитано {}% | {}% оқылды
Students ({}) | Ученики ({}) | Оқушылар ({})
The list could not be loaded. Reload the page. | Не удалось загрузить список. Обновите страницу. | Тізімді жүктеу мүмкін болмады. Бетті жаңартыңыз.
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
Friends are almost ready | Раздел «Друзья» почти готов | «Достар» бөлімі дайын болуға жақын
They switch on as soon as the school database is updated. | Он включится, как только обновят школьную базу данных. | Мектеп дерекқоры жаңартылған соң бірден қосылады.
Friends could not load | Не удалось загрузить друзей | Достарды жүктеу мүмкін болмады
Check your internet connection and open this page again. | Проверьте интернет и откройте страницу ещё раз. | Интернетті тексеріп, бетті қайта ашыңыз.
Friend requests ({}) | Заявки в друзья ({}) | Достыққа өтінімдер ({})
My friends ({}) | Мои друзья ({}) | Менің достарым ({})
No friends yet. Add a classmate below. | Друзей пока нет. Добавьте одноклассника ниже. | Әзірге достар жоқ. Төменнен сыныптасты қосыңыз.
Classmates | Одноклассники | Сыныптастар
Search classmates | Поиск одноклассников | Сыныптастарды іздеу
Search by first name | Поиск по имени | Аты бойынша іздеу
Nobody with that name in your classes. | В ваших классах нет никого с таким именем. | Сыныптарыңызда мұндай есімді оқушы жоқ.
No classmates in your classes yet. | В ваших классах пока нет одноклассников. | Сыныптарыңызда әзірге сыныптастар жоқ.
Answer the friend requests above. | Ответьте на заявки выше. | Жоғарыдағы өтінімдерге жауап беріңіз.
All your classmates are already your friends. | Все одноклассники уже у вас в друзьях. | Барлық сыныптастарыңыз достарыңыздың қатарында.
Add friend | Добавить | Қосу
Request sent | Заявка отправлена | Өтінім жіберілді
Accept | Принять | Қабылдау
Decline | Отклонить | Қабылдамау
Remove {} from your friends? | Удалить {} из друзей? | {} достарыңыздан жойылсын ба?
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
{}: this part is not switched on yet. | {}: этот раздел пока не включён. | {}: бұл бөлім әлі қосылмаған.
`;
// ---------- the students' English tutor ----------
const TUTOR = `
Before you start | Перед началом | Бастамас бұрын
Send | Отправить | Жіберу
Consent, withdrawal and deletion | Согласия, отзыв и удаление | Келісімдер, қайтарып алу және жою
Consent step (draft) | Шаг согласия (черновик) | Келісім қадамы (жоба)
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
// The Speaking studio: buttons, statuses, tasks, errors and the report. What the partner says stays English.
const SPEAKING = `
Partner: {} · examiner: {} · pronunciation: {} | Партнёр: {} · экзаменатор: {} · произношение: {} | Серіктес: {} · емтихан алушы: {} · айтылу: {}
The live voice could not start. The session continues with text. | Живой голос не запустился. Занятие продолжается с текстом. | Тірі дауыс іске қосылмады. Сабақ мәтінмен жалғасады.
Listen (browser voice): {} | Послушать (голос браузера): {} | Тыңдау (браузер дауысы): {}
Listen: {} | Послушать: {} | Тыңдау: {}
The studio voice is not set up correctly yet. The text is shown on the screen. | Студийный голос пока настроен неправильно. Текст показан на экране. | Студия дауысы әлі дұрыс бапталмаған. Мәтін экранда көрсетілген.
The AI did not answer in time. The guided partner continues. | ИИ не ответил вовремя. Продолжает партнёр с готовыми вопросами. | ЖИ уақытында жауап бермеді. Дайын сұрақтары бар серіктес жалғастырады.
The AI service is busy now. The guided partner continues. | Сервис ИИ сейчас занят. Продолжает партнёр с готовыми вопросами. | ЖИ қызметі қазір бос емес. Дайын сұрақтары бар серіктес жалғастырады.
The AI service had an error. The guided partner continues. | В сервисе ИИ произошла ошибка. Продолжает партнёр с готовыми вопросами. | ЖИ қызметінде қате болды. Дайын сұрақтары бар серіктес жалғастырады.
You have reached the limit for this hour. Try again later. | Лимит на этот час исчерпан. Попробуйте позже. | Осы сағаттағы шек таусылды. Кейінірек көріңіз.
Too many requests in a minute. Please wait a moment. | Слишком много запросов за минуту. Немного подождите. | Бір минутта тым көп сұрау. Сәл күтіңіз.
Talk with a partner, take an IELTS-style test, play real-life situations and work on pronunciation. The studio gives learning estimates; an official score comes only from a teacher. | Разговаривайте с партнёром, пройдите тест в формате IELTS, сыграйте жизненную ситуацию и потренируйте произношение. Студия даёт учебную оценку; официальную оценку ставит только учитель. | Серіктеспен сөйлесіңіз, IELTS форматындағы тест тапсырыңыз, өмірлік жағдайларды ойнаңыз және айтылымды жаттықтырыңыз. Студия оқу бағасын береді; ресми бағаны тек мұғалім қояды.
Loading the Speaking studio… | Загружаем студию говорения… | Айтылым студиясы жүктелуде…
Classic timed practice | Обычная тренировка с таймером | Таймермен кәдімгі жаттығу
Speaking studio | Студия говорения | Айтылым студиясы
Speak, get feedback, improve | Говорите, получайте отзыв, улучшайте речь | Сөйлеңіз, пікір алыңыз, жетіліңіз
Four ways to practise at your level. Choose a level if you want an easier or harder session. | Четыре способа тренироваться на вашем уровне. Можно выбрать уровень полегче или посложнее. | Деңгейіңізге сай жаттығудың төрт жолы. Жеңілірек не күрделірек деңгейді таңдауға болады.
Conversation | Разговор | Әңгіме
A guided talk on a topic at your level. The partner asks questions and reacts to your answers. | Разговор на тему вашего уровня. Партнёр задаёт вопросы и отвечает на ваши слова. | Деңгейіңізге сай тақырыптағы әңгіме. Серіктес сұрақ қойып, жауабыңызға үн қатады.
IELTS Speaking | Говорение в формате IELTS | IELTS форматындағы айтылым
Parts 1, 2 and 3 with a cue card and timers, and an unofficial band estimate. | Части 1, 2 и 3 с карточкой и таймером и неофициальная оценка в баллах. | 1, 2 және 3-бөлім: карточка, таймер және бейресми балл.
Real-Life Situations | Жизненные ситуации | Өмірлік жағдайлар
Spin the wheel: airport, doctor, job interview… Play a role and complete missions. | Крутите колесо: аэропорт, врач, собеседование… Сыграйте роль и выполните задания. | Дөңгелекті айналдырыңыз: әуежай, дәрігер, жұмысқа сұхбат… Рөлді ойнап, тапсырмаларды орындаңыз.
Pronunciation & Fluency | Произношение и беглость | Айтылым және еркін сөйлеу
Read aloud or speak freely. The report shows your pace, pauses and melody. | Читайте вслух или говорите свободно. Отчёт покажет темп, паузы и мелодику речи. | Дауыстап оқыңыз немесе еркін сөйлеңіз. Есеп қарқынды, кідірістерді және сөз әуенін көрсетеді.
Speaking progress | Прогресс в говорении | Айтылым прогресі
Microphone and privacy | Микрофон и приватность | Микрофон және құпиялық
What is working now | Что работает сейчас | Қазір не жұмыс істейді
Your answers | Ваши ответы | Жауаптарыңыз
You type. You can turn on the microphone. | Вы печатаете. Можно включить микрофон. | Сіз теріп жазасыз. Микрофонды қосуға болады.
Microphone or typing | Микрофон или текст | Микрофон немесе мәтін
This browser cannot turn speech into text: type your answers | Этот браузер не распознаёт речь: печатайте ответы | Бұл браузер сөзді танымайды: жауапты теріп жазыңыз
Partner | Партнёр | Серіктес
AI partner | ИИ-партнёр | ЖИ серіктес
Guided partner with prepared questions (not AI) | Партнёр с готовыми вопросами (не ИИ) | Дайын сұрақтары бар серіктес (ЖИ емес)
Guided partner (not AI) | Партнёр с готовыми вопросами (не ИИ) | Дайын сұрақтары бар серіктес (ЖИ емес)
Examiner (prepared questions, not AI) | Экзаменатор (готовые вопросы, не ИИ) | Емтихан алушы (дайын сұрақтар, ЖИ емес)
Partner’s voice | Голос партнёра | Серіктестің дауысы
{}, the same in every mode | {}, один во всех режимах | {}, барлық режимде бірдей
The studio voice is not connected yet: you read the partner’s lines | Студийный голос пока не подключён: реплики партнёра вы читаете | Студия дауысы әлі қосылмаған: серіктестің сөзін оқисыз
Feedback | Отзыв | Пікір
Automatic check and AI feedback at the end | Автоматическая проверка и отзыв ИИ в конце | Автоматты тексеру және соңында ЖИ пікірі
Automatic check of common mistakes (not AI) | Автоматическая проверка частых ошибок (не ИИ) | Жиі кездесетін қателерді автоматты тексеру (ЖИ емес)
checking… | проверяем… | тексерілуде…
How do you want to answer? | Как вы хотите отвечать? | Қалай жауап бергіңіз келеді?
With the microphone, your words appear on the screen as you speak. The browser will ask for permission when you press Start speaking. You can also type at any moment. | С микрофоном ваши слова появляются на экране, пока вы говорите. Браузер спросит разрешение, когда вы нажмёте «Начать говорить». Печатать тоже можно в любой момент. | Микрофонмен сөйлегенде сөздеріңіз экранда шығады. «Сөйлеуді бастау» түймесін басқанда браузер рұқсат сұрайды. Кез келген сәтте теріп жазуға да болады.
This browser cannot turn speech into text, so you type your answers. To speak, open LEVEL UP in Chrome, Edge or Safari. | Этот браузер не распознаёт речь, поэтому ответы нужно печатать. Чтобы говорить, откройте LEVEL UP в Chrome, Edge или Safari. | Бұл браузер сөзді танымайды, сондықтан жауапты теріп жазасыз. Сөйлеу үшін LEVEL UP-ты Chrome, Edge немесе Safari-де ашыңыз.
Privacy: | Приватность: | Құпиялық:
To recognise the words, Safari sends the sound to Apple. | Чтобы распознать слова, Safari отправляет звук в Apple. | Сөздерді тану үшін Safari дыбысты Apple-ға жібереді.
To recognise the words, Chrome and Edge send the sound to Google or Microsoft. | Чтобы распознать слова, Chrome и Edge отправляют звук в Google или Microsoft. | Сөздерді тану үшін Chrome мен Edge дыбысты Google-ға немесе Microsoft-қа жібереді.
LEVEL UP does not receive or keep it. | LEVEL UP не получает и не хранит его. | LEVEL UP оны алмайды және сақтамайды.
Let me listen to my recording in the report. | Дать мне послушать свою запись в отчёте. | Есепте өз жазбамды тыңдауға мүмкіндік беру.
It stays in this tab only and is deleted when you leave the report. | Запись остаётся только в этой вкладке и удаляется, когда вы закрываете отчёт. | Жазба тек осы қойындыда қалады және есептен шыққанда жойылады.
English accent | Акцент английского | Ағылшын акценті
British | Британский | Британдық
American | Американский | Америкалық
It helps to recognise your words. Your own accent is welcome. | Это помогает распознать ваши слова. Ваш собственный акцент — это нормально. | Бұл сөздеріңізді тануға көмектеседі. Өз акцентіңізбен сөйлей беріңіз.
Do not say your full name, address, school or phone number. If you are under 18, use the microphone only if your parents and school agree. | Не называйте полное имя, адрес, школу и номер телефона. Если вам нет 18 лет, пользуйтесь микрофоном только с согласия родителей и школы. | Толық аты-жөніңізді, мекенжайыңызды, мектебіңізді және телефон нөміріңізді айтпаңыз. 18-ге толмасаңыз, микрофонды ата-анаңыз бен мектеп келіссе ғана пайдаланыңыз.
Use the microphone | Включить микрофон | Микрофонды қосу
Type my answers | Печатать ответы | Жауапты теріп жазу
Conversation · {} | Разговор · {} | Әңгіме · {}
Topic: | Тема: | Тақырып:
The partner uses simple words. | Партнёр говорит простыми словами. | Серіктес қарапайым сөздермен сөйлейді.
The partner uses everyday English. | Партнёр говорит на обычном разговорном английском. | Серіктес күнделікті ағылшын тілінде сөйлейді.
The partner uses advanced English. | Партнёр говорит на продвинутом английском. | Серіктес жоғары деңгейлі ағылшын тілінде сөйлейді.
Mistakes are explained in the report, not during the talk. | Ошибки объясняются в отчёте, а не во время разговора. | Қателер әңгіме кезінде емес, есепте түсіндіріледі.
Your day | Ваш день | Сіздің күніңіз
Family and friends | Семья и друзья | Отбасы мен достар
Food | Еда | Тамақ
Learning | Учёба | Оқу
Travel | Путешествия | Саяхат
Technology | Технологии | Технология
Education | Образование | Білім
Society | Общество | Қоғам
End | Завершить | Аяқтау
Time left | Осталось времени | Қалған уақыт
Ready | Готово к началу | Бастауға дайын
Listening now | Слушаю вас | Сізді тыңдап тұрмын
Thinking | Думаю | Ойлануда
Partner is speaking | Партнёр говорит | Серіктес сөйлеп тұр
Processing | Обрабатываем | Өңделуде
Completed | Завершено | Аяқталды
Error | Ошибка | Қате
You are typing | Вы печатаете | Сіз теріп жазып отырсыз
Microphone is on | Микрофон включён | Микрофон қосулы
Voice: | Голос: | Дауыс:
Browser voice: on | Голос браузера: включён | Браузер дауысы: қосулы
Browser voice: off | Голос браузера: выключен | Браузер дауысы: өшірулі
The studio voice is not connected yet. This is the ordinary voice of your browser and it can sound robotic. | Студийный голос пока не подключён. Это обычный голос браузера, он может звучать как робот. | Студия дауысы әлі қосылмаған. Бұл — браузердің кәдімгі дауысы, ол робот сияқты естілуі мүмкін.
Problem: | Проблема: | Мәселе:
Your browser is asking to use the microphone. | Браузер просит доступ к микрофону. | Браузер микрофонға рұқсат сұрап тұр.
Press Allow, and the conversation will start. | Нажмите «Разрешить», и разговор начнётся. | «Рұқсат беру» түймесін басыңыз, сонда әңгіме басталады.
Part 2 · cue card | Часть 2 · карточка | 2-бөлім · карточка
Preparation: {} | Подготовка: {} | Дайындық: {}
Make notes if you like. | Можно делать заметки. | Белгілеп жазуға болады.
Speaking: {} | Говорение: {} | Сөйлеу: {}
Finished | Закончить ответ | Жауапты аяқтау
Speak now. Press "Finished" when you are done. | Говорите. Когда закончите, нажмите «Закончить ответ». | Сөйлеңіз. Біткен соң «Жауапты аяқтау» түймесін басыңыз.
Transcript | Текст разговора | Әңгіме мәтіні
Press Start. The partner asks the first question, and you type your answers. | Нажмите «Начать». Партнёр задаст первый вопрос, а вы напечатаете ответ. | «Бастау» түймесін басыңыз. Серіктес алғашқы сұрақты қояды, ал сіз жауапты теріп жазасыз.
Press Start speaking and allow the microphone. The partner asks the first question; then just talk. | Нажмите «Начать говорить» и разрешите микрофон. Партнёр задаст первый вопрос, дальше просто говорите. | «Сөйлеуді бастау» түймесін басып, микрофонға рұқсат беріңіз. Серіктес алғашқы сұрақты қояды, әрі қарай жай сөйлей беріңіз.
You (typed) | Вы (текстом) | Сіз (мәтінмен)
You | Вы | Сіз
You… | Вы… | Сіз…
Start speaking | Начать говорить | Сөйлеуді бастау
Try the microphone again | Попробовать микрофон ещё раз | Микрофонды қайта қосып көру
Continue by typing | Продолжить текстом | Мәтінмен жалғастыру
Skip the partner's line | Пропустить реплику партнёра | Серіктестің сөзін өткізіп жіберу
Stop and get results | Закончить и увидеть результат | Аяқтап, нәтижені көру
Analysing your answers… | Анализируем ваши ответы… | Жауаптарыңыз талдануда…
Type your answer… | Напечатайте ответ… | Жауапты теріңіз…
Or type your answer… | Или напечатайте ответ… | Немесе жауапты теріңіз…
Stop this session? Your answers so far will be analysed. | Завершить занятие? Ваши ответы будут проанализированы. | Сабақты аяқтайсыз ба? Осыған дейінгі жауаптарыңыз талданады.
I heard you, but no words were recognised. Try again a little louder, or type your answer. | Я слышу вас, но слова не распознаны. Повторите чуть громче или напечатайте ответ. | Дауысыңыз естілді, бірақ сөздер танылмады. Сәл қаттырақ қайталаңыз немесе жауапты теріп жазыңыз.
Speech recognition is blocked in this browser: type your answers in the box. | В этом браузере распознавание речи недоступно: печатайте ответы в поле. | Бұл браузерде сөзді тану қолжетімсіз: жауапты өріске теріп жазыңыз.
Speech recognition has no connection now. Type your answers in the box. | Нет связи с распознаванием речи. Печатайте ответы в поле. | Сөзді тану қызметімен байланыс жоқ. Жауапты өріске теріп жазыңыз.
Microphone permission was denied. Allow the microphone for this site in the browser settings (the lock icon next to the address), then try again. | Доступ к микрофону запрещён. Разрешите микрофон для этого сайта в настройках браузера (значок замка рядом с адресом) и попробуйте снова. | Микрофонға рұқсат берілмеді. Браузер баптауларынан (мекенжай жанындағы құлып белгісі) осы сайтқа микрофонды қосып, қайталап көріңіз.
No microphone was found. Connect a headset or use a device with a microphone. | Микрофон не найден. Подключите гарнитуру или возьмите устройство с микрофоном. | Микрофон табылмады. Гарнитура қосыңыз немесе микрофоны бар құрылғыны алыңыз.
The microphone is used by another app. Close it and try again. | Микрофон занят другой программой. Закройте её и попробуйте снова. | Микрофонды басқа бағдарлама пайдаланып тұр. Оны жауып, қайталап көріңіз.
This browser cannot record audio. Use a recent Chrome, Edge or Safari. | Этот браузер не записывает звук. Откройте новую версию Chrome, Edge или Safari. | Бұл браузер дыбыс жаза алмайды. Chrome, Edge немесе Safari-дің жаңа нұсқасын ашыңыз.
The microphone works only on a secure (https) page. | Микрофон работает только на защищённой странице (https). | Микрофон тек қорғалған (https) бетте жұмыс істейді.
You are offline. Check the internet connection. You can continue by typing. | Нет интернета. Проверьте соединение. Можно продолжить текстом. | Интернет жоқ. Байланысты тексеріңіз. Мәтінмен жалғастыруға болады.
No connection to LEVEL UP. The guided partner continues. | Нет связи с LEVEL UP. Продолжает партнёр с готовыми вопросами. | LEVEL UP-пен байланыс жоқ. Дайын сұрақтары бар серіктес жалғастырады.
The voice service did not accept the server key. The text is shown on the screen. | Голос сейчас недоступен. Текст показан на экране. | Дауыс қазір қолжетімсіз. Мәтін экранда көрсетілген.
This browser could not play the voice. The text is shown on the screen. | Браузер не смог включить голос. Текст показан на экране. | Браузер дауысты қоса алмады. Мәтін экранда көрсетілген.
The partner's voice did not load. Read the line on the screen; the session continues. | Голос партнёра не загрузился. Прочитайте реплику на экране; занятие продолжается. | Серіктестің дауысы жүктелмеді. Сөзін экраннан оқыңыз; сабақ жалғасады.
No speech was heard in the recording. | В записи не слышно речи. | Жазбада сөз естілмейді.
The recording is too short. | Запись слишком короткая. | Жазба тым қысқа.
The recording is too long. | Запись слишком длинная. | Жазба тым ұзын.
This AI feature is not switched on for LEVEL UP yet. | Эта функция ИИ пока не включена. | Бұл ЖИ мүмкіндігі әлі қосылмаған.
Something went wrong. Please try again. | Что-то пошло не так. Попробуйте ещё раз. | Бірдеңе дұрыс болмады. Қайталап көріңіз.
Practice in the IELTS format with original LEVEL UP questions. The band is an | Тренировка в формате IELTS с вопросами LEVEL UP. Балл — это | LEVEL UP сұрақтарымен IELTS форматындағы жаттығу. Балл — бұл
unofficial estimate | неофициальная оценка | бейресми баға
from your answers, with examples; it is not an IELTS result. | по вашим ответам, с примерами; это не результат IELTS. | жауаптарыңыз бойынша, мысалдарымен; бұл IELTS нәтижесі емес.
Full test | Полный тест | Толық тест
Parts 1, 2 and 3, about 12–14 minutes | Части 1, 2 и 3, около 12–14 минут | 1, 2 және 3-бөлім, шамамен 12–14 минут
Part 1 · Interview | Часть 1 · Интервью | 1-бөлім · Сұхбат
Questions about you and everyday topics | Вопросы о вас и повседневные темы | Өзіңіз туралы және күнделікті тақырыптағы сұрақтар
Part 2 · Long turn | Часть 2 · Длинный ответ | 2-бөлім · Ұзақ жауап
Cue card, 1 minute to prepare, up to 2 minutes to talk | Карточка, 1 минута на подготовку, до 2 минут на ответ | Карточка, дайындыққа 1 минут, жауапқа 2 минутқа дейін
Part 3 · Discussion | Часть 3 · Обсуждение | 3-бөлім · Талқылау
Abstract questions, reasons and comparisons | Общие вопросы, причины и сравнения | Жалпы сұрақтар, себептер мен салыстырулар
Fluency and Coherence | Беглость и связность | Еркіндік және байланыстылық
Lexical Resource | Словарный запас | Сөздік қор
Grammatical Range and Accuracy | Разнообразие и точность грамматики | Грамматиканың әртүрлілігі мен дұрыстығы
— Speaking at length without long pauses, linking ideas logically. | — Говорить развёрнуто, без долгих пауз, логично связывать мысли. | — Ұзақ кідіріссіз кеңінен сөйлеу, ойды қисынды байланыстыру.
— Range and accuracy of vocabulary, including less common words and collocations. | — Разнообразие и точность слов, включая редкие слова и устойчивые сочетания. | — Сөздердің әртүрлілігі мен дәлдігі, сирек сөздер мен тіркестерді қоса.
— A mix of simple and complex structures, and how many sentences are error-free. | — Сочетание простых и сложных конструкций и доля предложений без ошибок. | — Қарапайым және күрделі құрылымдар, қатесіз сөйлемдердің үлесі.
— How easy you are to understand: sounds, word and sentence stress, rhythm and intonation. An accent is fine. | — Насколько легко вас понять: звуки, ударение, ритм и интонация. Акцент — это нормально. | — Сізді түсіну қаншалықты оңай: дыбыстар, екпін, ырғақ және интонация. Акцент болса, ештеңе етпейді.
IELTS Speaking · full test | Говорение IELTS · полный тест | IELTS айтылым · толық тест
IELTS Speaking · Part {} | Говорение IELTS · часть {} | IELTS айтылым · {}-бөлім
The examiner asks one question at a time. In Part 2 the long turn continues until the timer ends or you press Finished. | Экзаменатор задаёт вопросы по одному. В части 2 вы говорите, пока не закончится таймер или пока не нажмёте «Закончить ответ». | Емтихан алушы сұрақтарды бір-бірлеп қояды. 2-бөлімде таймер біткенше немесе «Жауапты аяқтау» түймесін басқанша сөйлейсіз.
Situation · {} | Ситуация · {} | Жағдай · {}
Category | Категория | Санат
Difficulty | Сложность | Қиындығы
Any | Любая | Кез келген
Easy | Легко | Жеңіл
Hard | Сложно | Қиын
Situations | Ситуаций | Жағдайлар
Wheel of situations | Колесо ситуаций | Жағдайлар дөңгелегі
Spinning… | Крутится… | Айналуда…
Spin | Крутить | Айналдыру
or choose | или выберите | немесе таңдаңыз
This situation is written for {} and above; the partner will keep the language simple for {}. | Эта ситуация рассчитана на уровень {} и выше; для уровня {} партнёр будет говорить проще. | Бұл жағдай {} және одан жоғары деңгейге арналған; {} деңгейі үшін серіктес қарапайым сөйлейді.
Play this situation | Сыграть эту ситуацию | Осы жағдайды ойнау
from {} | от {} | {} бастап
You: | Вы: | Сіз:
Partner: | Партнёр: | Серіктес:
Goal: | Цель: | Мақсат:
Scoring: each mission counts when you say it in your own words; the report also shows fluency, grammar and vocabulary. | Оценка: задание засчитывается, когда вы сказали это своими словами; отчёт также покажет беглость, грамматику и лексику. | Бағалау: тапсырма өз сөзіңізбен айтқанда есептеледі; есепте еркін сөйлеу, грамматика және лексика да көрсетіледі.
The report shows what can be measured from your recording: pace, pauses and melody. Single sounds are not scored yet. | Отчёт показывает то, что можно измерить по записи: темп, паузы и мелодику. Отдельные звуки пока не оцениваются. | Есеп жазбадан өлшеуге болатынын көрсетеді: қарқын, кідірістер және әуен. Жеке дыбыстар әзірге бағаланбайды.
Free speech, 30 seconds | Свободная речь, 30 секунд | Еркін сөйлеу, 30 секунд
Talk about your day. Fluency and intelligibility. | Расскажите о своём дне. Беглость и понятность. | Күніңіз туралы айтыңыз. Еркіндік және түсініктілік.
Test phrase | Тестовая фраза | Сынақ сөйлемі
Free speech | Свободная речь | Еркін сөйлеу
Free speech (30 s) | Свободная речь (30 с) | Еркін сөйлеу (30 с)
Pronunciation test phrase | Тестовая фраза на произношение | Айтылымға арналған сынақ сөйлемі
Sounds · {} | Звуки · {} | Дыбыстар · {}
Listen to the model | Послушать образец | Үлгіні тыңдау
Listen (browser voice) | Послушать (голос браузера) | Тыңдау (браузер дауысы)
Speak for up to 30 seconds: what did you do yesterday, and what are you planning for the weekend? | Говорите до 30 секунд: что вы делали вчера и что планируете на выходные? | 30 секундқа дейін сөйлеңіз: кеше не істедіңіз және демалыс күндеріне не жоспарлап отырсыз?
Tap to hear a minimal pair. | Нажмите, чтобы услышать пару похожих слов. | Ұқсас екі сөзді тыңдау үшін басыңыз.
Recording · {} / 0:30 | Запись · {} / 0:30 | Жазылуда · {} / 0:30
Stop and analyse | Остановить и проверить | Тоқтатып, талдау
You chose typing. This exercise needs the microphone. | Вы выбрали ввод текстом. Для этого упражнения нужен микрофон. | Сіз мәтінмен жауап беруді таңдадыңыз. Бұл жаттығуға микрофон керек.
Pronunciation | Произношение | Айтылым
Fluency | Беглость | Еркін сөйлеу
Coherence | Связность | Байланыстылық
Task completion | Выполнение задания | Тапсырманы орындау
from your audio | по вашей записи | жазбаңыз бойынша
from your words | по вашим словам | сөздеріңіз бойынша
AI estimate | оценка ИИ | ЖИ бағасы
not measured | не измерялось | өлшенбеді
Session report · | Отчёт о занятии · | Сабақ есебі ·
Results | Результаты | Нәтижелер
Estimated CEFR level: | Примерный уровень CEFR: | Шамамен CEFR деңгейі:
low confidence | низкая точность оценки | баға дәлдігі төмен
medium confidence | средняя точность оценки | баға дәлдігі орташа
high confidence | высокая точность оценки | баға дәлдігі жоғары
about {} words per answer | около {} слов в ответе | жауапта шамамен {} сөз
structures: {} | конструкции: {} | құрылымдар: {}
mostly simple sentences | в основном простые предложения | негізінен қарапайым сөйлемдер
simple sentences | простые предложения | қарапайым сөйлемдер
contrast or condition clause | придаточное условия или уступки | шартты не қарсылықты бағыныңқы
relative clause | определительное придаточное | анықтауыштық бағыныңқы
conditional | условное предложение | шартты сөйлем
perfect tense | перфектное время | перфект шағы
passive | пассивный залог | ырықсыз етіс
modal verb | модальный глагол | модаль етістік
advanced structure | сложная конструкция | күрделі құрылым
{}% of longer sentences without a detected mistake | {}% длинных предложений без найденных ошибок | ұзын сөйлемдердің {}%-ында қате табылмады
B2+ words: {} | слова уровня B2+: {} | B2+ деңгейіндегі сөздер: {}
Practice time: {}. | Время практики: {}. | Жаттығу уақыты: {}.
Scores are learning estimates, not an exam grade. | Баллы — это учебная оценка, а не экзаменационная отметка. | Ұпайлар — оқу бағасы, емтихан бағасы емес.
Practice again | Ещё раз | Тағы бір рет
Speaking home | К студии говорения | Айтылым студиясына
Not measured yet | Пока не измеряется | Әзірге өлшенбейді
Pronunciation is never judged from the text | Произношение никогда не оценивается по тексту | Айтылым ешқашан мәтін бойынша бағаланбайды
{} words per minute | {} слов в минуту | минутына {} сөз
pauses over 1 s: {} (longest {} s) | пауз дольше 1 с: {} (самая длинная {} с) | 1 с-тан ұзақ кідіріс: {} (ең ұзағы {} с)
no audio timing (typed answers or the recording was too short) | время речи не измерено (ответы текстом или запись слишком короткая) | сөйлеу уақыты өлшенбеді (жауап мәтінмен берілді немесе жазба тым қысқа)
fillers: {}, repetitions: {}, self-corrections: {} (speech recognition may drop some of them) | слов-заполнителей: {}, повторов: {}, самоисправлений: {} (распознавание может пропустить часть) | бос сөздер: {}, қайталау: {}, өзін түзету: {} (тану кезінде кейбірі түсіп қалуы мүмкін)
Pauses and repetitions are fluency, not pronunciation | Паузы и повторы — это беглость, а не произношение | Кідіріс пен қайталау — еркін сөйлеуге жатады, айтылымға емес
mistakes found by the automatic check: {} | ошибок найдено автоматически: {} | автоматты түрде табылған қателер: {}
Too few words to judge | Слишком мало слов для оценки | Бағалау үшін сөз тым аз
words: {} | слов: {} | сөздер: {}
variety: {} | разнообразие: {} | әртүрлілігі: {}
{}% of level-listed words are B2 or higher | {}% слов из списков уровней — B2 и выше | деңгей тізіміндегі сөздердің {}%-ы B2 және жоғары
idiomatic: {} | устойчивые выражения: {} | тұрақты тіркестер: {}
Linking words used: {} | Слова-связки: {} | Байланыстырушы сөздер: {}
none | нет | жоқ
{} of {} missions completed | Выполнено заданий: {} из {} | Орындалған тапсырма: {} / {}
{} answers, about {} words each | Ответов: {}, примерно по {} слов | Жауап саны: {}, әрқайсысында шамамен {} сөз
No answers | Ответов нет | Жауап жоқ
IELTS-style bands (unofficial) · overall {} | Баллы в стиле IELTS (неофициально) · общий {} | IELTS үлгісіндегі балдар (бейресми) · жалпы {}
Criterion | Критерий | Критерий
Band | Балл | Балл
Why | Почему | Неліктен
Overall band not given: at least one criterion could not be measured (usually Pronunciation, which is not switched on yet). | Общий балл не поставлен: хотя бы один критерий не измерен (обычно произношение, оно пока не включено). | Жалпы балл қойылмады: кемінде бір критерий өлшенбеді (әдетте айтылым, ол әлі қосылмаған).
Unofficial practice estimate in the IELTS format. It is not an IELTS result and is not endorsed by IELTS. | Неофициальная учебная оценка в формате IELTS. Это не результат IELTS и не одобрено IELTS. | IELTS форматындағы бейресми оқу бағасы. Бұл IELTS нәтижесі емес және IELTS мақұлдамаған.
Missions | Задания | Тапсырмалар
Examples: | Примеры: | Мысалдар:
Delete the result: {} | Удалить результат: {} | Нәтижені жою: {}
Fluency: {} | Беглость: {} | Еркін сөйлеу: {}
Overall: {} | Общий балл: {} | Жалпы ұпай: {}
Pronunciation: {} | Произношение: {} | Айтылым: {}
— not yet | — пока нет | — әлі жоқ
What you did well | Что получилось хорошо | Не жақсы шықты
Mistakes to improve | Над чем поработать | Түзететін қателер
No common mistakes were found. The check is automatic; a teacher can find more. | Частых ошибок не найдено. Проверка автоматическая; учитель может найти больше. | Жиі кездесетін қателер табылмады. Тексеру автоматты; мұғалім көбірек табуы мүмкін.
Pronunciation practice | Тренировка произношения | Айтылым жаттығуы
Sounds are not scored yet. Common sounds for Russian and Kazakh speakers to check: /θ/ and /ð/, /w/ and /v/, /ɪ/ and /iː/ — practise them in Pronunciation & Fluency. | Звуки пока не оцениваются. Проверьте звуки, трудные для говорящих на русском и казахском: /θ/ и /ð/, /w/ и /v/, /ɪ/ и /iː/ — их можно тренировать в разделе «Произношение и беглость». | Дыбыстар әзірге бағаланбайды. Орыс және қазақ тілділерге қиын дыбыстарды тексеріңіз: /θ/ және /ð/, /w/ және /v/, /ɪ/ және /iː/ — оларды «Айтылым және еркін сөйлеу» бөлімінде жаттықтырыңыз.
Better way to say it | Как сказать лучше | Қалай жақсырақ айтуға болады
Nothing to rephrase this time. | В этот раз перефразировать нечего. | Бұл жолы қайта құрастыратын ештеңе жоқ.
New vocabulary | Новая лексика | Жаңа сөздер
You used a range of structures: {}. | Вы использовали разные конструкции: {}. | Сіз әртүрлі құрылым қолдандыңыз: {}.
You linked your ideas with {}. | Вы связывали мысли словами {}. | Ойларыңызды мына сөздермен байланыстырдыңыз: {}.
Good words for your level: {}. | Хорошие слова для вашего уровня: {}. | Деңгейіңізге сай жақсы сөздер: {}.
You spoke without long pauses. | Вы говорили без долгих пауз. | Ұзақ кідіріссіз сөйледіңіз.
You completed every mission of the situation. | Вы выполнили все задания ситуации. | Жағдайдың барлық тапсырмасын орындадыңыз.
Your answers were developed, not just one or two words. | Ваши ответы были развёрнутыми, а не из одного-двух слов. | Жауаптарыңыз бір-екі сөз емес, кеңейтілген болды.
You kept the conversation going in English. That is the first step. | Вы поддержали разговор на английском. Это первый шаг. | Ағылшын тілінде әңгімені жалғастырдыңыз. Бұл — алғашқы қадам.
Instead of “{}”: {} | Вместо “{}”: {} | “{}” орнына: {}
Grammar: {} | Грамматика: {} | Грамматика: {}
Fluency: prepare two or three starter phrases (“That’s a good question…”, “Let me think…”) to fill a pause in English. | Беглость: подготовьте две-три фразы для начала ответа (“That’s a good question…”, “Let me think…”), чтобы заполнять паузы на английском. | Еркін сөйлеу: кідірісті ағылшынша толтыру үшін екі-үш бастама фраза дайындаңыз (“That’s a good question…”, “Let me think…”).
Develop each answer: give a reason and an example (“because…, for example…”). | Развивайте каждый ответ: называйте причину и пример (“because…, for example…”). | Әр жауапты кеңейтіңіз: себебі мен мысалын айтыңыз (“because…, for example…”).
Mission to repeat: {}. | Повторите задание: {}. | Қайталайтын тапсырма: {}.
Try a harder task at {}. | Попробуйте задание посложнее, уровень {}. | {} деңгейіндегі күрделірек тапсырманы орындап көріңіз.
From your recording | По вашей записи | Жазбаңыз бойынша
{} s of speech | {} с речи | {} с сөйлеу
pauses: {}, longer than 1 s: {} | пауз: {}, дольше 1 с: {} | кідірістер: {}, 1 с-тан ұзағы: {}
about {} syllables per second | около {} слогов в секунду | секундына шамамен {} буын
pace not measured | темп не измерен | қарқын өлшенбеді
pitch range {} semitones (quite flat: try more rise and fall) | диапазон голоса {} полутонов (ровно: добавьте подъёмы и спады) | дауыс ауқымы {} жартылай тон (біркелкі: көтеріп-түсіріп сөйлеңіз)
pitch range {} semitones (lively) | диапазон голоса {} полутонов (живо) | дауыс ауқымы {} жартылай тон (жанды)
pitch not measured | высота голоса не измерена | дауыс биіктігі өлшенбеді
the recording was very quiet | запись очень тихая | жазба өте ақырын
These are signal measures (time and melody). They are not used as pronunciation errors. | Это измерения звука (время и мелодика). Они не считаются ошибками произношения. | Бұл — дыбыс өлшемдері (уақыт пен әуен). Олар айтылым қатесі ретінде саналмайды.
Your recording | Ваша запись | Сіздің жазбаңыз
Delete my recording now | Удалить мою запись сейчас | Жазбамды қазір жою
Only in this tab. It is deleted when you leave this report. | Только в этой вкладке. Удаляется, когда вы закрываете отчёт. | Тек осы қойындыда. Есептен шыққанда жойылады.
How these results were made | Как получены эти результаты | Бұл нәтижелер қалай алынды
Pronunciation was not measured: this feature is not switched on yet. Pace and pauses come from your recording; sounds and stress are not scored. | Произношение не измерялось: эта функция пока не включена. Темп и паузы взяты из вашей записи; звуки и ударение не оцениваются. | Айтылым өлшенбеді: бұл мүмкіндік әлі қосылмаған. Қарқын мен кідірістер жазбаңыздан алынды; дыбыстар мен екпін бағаланбайды.
The CEFR estimate is uncertain: speak for longer for a more reliable estimate. | Оценка CEFR неточная: говорите дольше, чтобы она была надёжнее. | CEFR бағасы дәл емес: сенімдірек болуы үшін ұзағырақ сөйлеңіз.
Some answers were typed: they count for language, not for fluency or pronunciation. | Часть ответов напечатана: они учитываются для языка, но не для беглости и произношения. | Кейбір жауап теріп жазылған: олар тіл үшін есептеледі, бірақ еркін сөйлеу мен айтылымға есептелмейді.
Speech recognition can correct or miss words, so the transcript may differ from what you said. Grammar is checked by rules that find common mistakes only. | Распознавание речи может исправить или пропустить слова, поэтому текст может отличаться от сказанного. Грамматику проверяют правила, которые находят только частые ошибки. | Сөзді тану кейбір сөзді түзетуі не өткізіп жіберуі мүмкін, сондықтан мәтін айтқаныңыздан өзгеше болуы ықтимал. Грамматиканы тек жиі кездесетін қателерді табатын ережелер тексереді.
The recognised text is shown for information only. Speech recognition guesses words from context, so a correct-looking text does not prove correct pronunciation. | Распознанный текст показан только для справки. Программа угадывает слова по контексту, поэтому правильный текст не доказывает правильное произношение. | Танылған мәтін тек анықтама үшін көрсетілген. Бағдарлама сөздерді мәнмәтінге қарап болжайды, сондықтан дұрыс мәтін дұрыс айтылымды дәлелдемейді.
Delete this result? | Удалить этот результат? | Бұл нәтижені жоясыз ба?
Delete ALL your Speaking results? This cannot be undone. | Удалить ВСЕ ваши результаты по говорению? Отменить это нельзя. | Айтылым бойынша БАРЛЫҚ нәтижені жоясыз ба? Мұны қайтару мүмкін емес.
Sessions | Занятия | Сабақтар
Minutes of practice | Минут практики | Жаттығу минуттары
Average score | Средний балл | Орташа ұпай
Situations practised | Пройдено ситуаций | Өтілген жағдайлар
Situations practised: | Пройденные ситуации: | Өтілген жағдайлар:
IELTS tests | Тестов IELTS | IELTS тесттері
Overall | Общий балл | Жалпы ұпай
latest {} | последний: {} | соңғысы: {}
No data yet. | Данных пока нет. | Әзірге дерек жоқ.
Latest results | Последние результаты | Соңғы нәтижелер
Delete all | Удалить всё | Барлығын жою
Session | Занятие | Сабақ
Date | Дата | Күні
Score | Балл | Ұпай
Pron. | Произн. | Айтыл.
No Speaking sessions yet. Finish a session and your results appear here. | Занятий пока нет. Завершите занятие, и результаты появятся здесь. | Әзірге сабақ жоқ. Сабақты аяқтасаңыз, нәтижелер осында шығады.
A finished time (yesterday, last week, two days ago) needs the past simple, not have or has. | С завершённым временем (yesterday, last week, two days ago) нужен Past Simple, без have и has. | Аяқталған уақытпен (yesterday, last week, two days ago) Past Simple керек, have/has емес.
After a number above one, or after many and several, the noun is plural. | После числа больше одного, many и several существительное стоит во множественном числе. | Бірден үлкен саннан, many және several сөздерінен кейін зат есім көпше түрде тұрады.
After can, must, should, will and other modal verbs, use the verb without to. | После can, must, should, will и других модальных глаголов глагол ставится без to. | Can, must, should, will және басқа модаль етістіктерден кейін етістік to-сыз тұрады.
After did or didn’t, use the base form of the verb. | После did и didn’t нужна начальная форма глагола. | Did және didn’t сөздерінен кейін етістіктің бастапқы түрі керек.
After have, has or had, use the past participle (third form). | После have, has и had нужна третья форма глагола. | Have, has және had сөздерінен кейін етістіктің үшінші түрі керек.
After this helping verb, use the base form: no -s. | После этого вспомогательного глагола нужна начальная форма, без -s. | Бұл көмекші етістіктен кейін бастапқы түрі керек, -s жалғанбайды.
After to, use the base form of the verb. | После to нужна начальная форма глагола. | To сөзінен кейін етістіктің бастапқы түрі керек.
After want, use to before the next verb. | После want перед следующим глаголом нужно to. | Want сөзінен кейін келесі етістік алдында to керек.
Do not put am, is or are before the base form of a verb. | Не ставьте am, is или are перед начальной формой глагола. | Етістіктің бастапқы түрінің алдына am, is не are қойылмайды.
For age, English uses be: I am 15 years old. | Возраст в английском говорят с глаголом be: I am 15 years old. | Ағылшын тілінде жас be етістігімен айтылады: I am 15 years old.
In a question the helping verb goes before the subject: What do you like? Why are you late? | В вопросе вспомогательный глагол стоит перед подлежащим: What do you like? Why are you late? | Сұрақта көмекші етістік бастауыштың алдында тұрады: What do you like? Why are you late?
It’s = it is. Its means “belonging to it”. | It’s = it is. Its означает «его, её» (о предмете). | It’s = it is. Its — «оның» (зат туралы).
Modal verbs make the negative without do: can’t, mustn’t, shouldn’t, won’t. | Модальные глаголы образуют отрицание без do: can’t, mustn’t, shouldn’t, won’t. | Модаль етістіктердің болымсыз түрі do-сыз жасалады: can’t, mustn’t, shouldn’t, won’t.
More than one: use there are. | Если предметов больше одного, нужно there are. | Біреуден көп болса, there are керек.
One person or thing: the present simple verb takes -s. | Один человек или предмет: в Present Simple к глаголу добавляется -s. | Бір адам не зат: Present Simple-де етістікке -s жалғанады.
One person or thing: use a or an before the noun. | Один человек или предмет: перед существительным нужен a или an. | Бір адам не зат: зат есім алдында a не an керек.
People and children are plural. | People и children — множественное число. | People және children — көпше түр.
The -ing form needs am, is or are (or was, were) before it. | Перед формой на -ing нужно am, is или are (или was, were). | -ing түрінің алдында am, is не are (немесе was, were) керек.
The word is already comparative: do not add more. | Слово уже в сравнительной степени: more не нужно. | Сөз салыстырмалы шырайда тұр: more қосылмайды.
This noun has an irregular plural. | У этого слова особая форма множественного числа. | Бұл зат есімнің көпше түрі ерекше.
This noun is uncountable in English: it has no plural. | В английском это слово неисчисляемое: множественного числа у него нет. | Ағылшын тілінде бұл сөз саналмайды: көпше түрі жоқ.
This verb is irregular: its past form does not end in -ed. | Это неправильный глагол: в прошедшем времени у него нет -ed. | Бұл — бұрыс етістік: өткен шақта -ed жалғанбайды.
Use a before a consonant sound. | Перед согласным звуком нужен a. | Дауыссыз дыбыстың алдында a керек.
Use an before a vowel sound. | Перед гласным звуком нужен an. | Дауысты дыбыстың алдында an керек.
Use many with things you can count. | С исчисляемыми предметами нужно many. | Саналатын заттармен many қолданылады.
Very and more do not go before a verb: I really like it, I like it more. | Very и more не ставятся перед глаголом: I really like it, I like it more. | Very мен more етістік алдына қойылмайды: I really like it, I like it more.
Very much goes after the thing you like: I like football very much. | Very much ставится после того, что вам нравится: I like football very much. | Very much ұнайтын заттан кейін тұрады: I like football very much.
With I, use am. | С I нужно am. | I сөзімен am керек.
With I, you, we and they, the verb has no -s. | С I, you, we и they глагол без -s. | I, you, we және they сөздерімен етістікке -s жалғанбайды.
With I, you, we and they, use don’t. | С I, you, we и they нужно don’t. | I, you, we және they сөздерімен don’t керек.
With he, she and it, the present simple verb takes -s. | С he, she и it в Present Simple к глаголу добавляется -s. | He, she және it сөздерімен Present Simple-де етістікке -s жалғанады.
With he, she and it, use doesn’t. | С he, she и it нужно doesn’t. | He, she және it сөздерімен doesn’t керек.
With he, she and it, use is. | С he, she и it нужно is. | He, she және it сөздерімен is керек.
With you, we and they, use are or were. | С you, we и they нужно are или were. | You, we және they сөздерімен are не were керек.
Wrong or missing preposition. | Неверный или пропущенный предлог. | Предлог қате немесе түсіп қалған.
Yesterday, last week and two days ago need the past simple. | С yesterday, last week и two days ago нужен Past Simple. | Yesterday, last week және two days ago сөздерімен Past Simple керек.
Your place | Ваше место | Сіздің орныңыз
· To move up: {} XP | · До следующего места: {} XP | · Келесі орынға дейін: {} XP
· To move up: {} tasks | · До следующего места: заданий {} | · Келесі орынға дейін: {} тапсырма
· To move up: {} days | · До следующего места: дней {} | · Келесі орынға дейін: {} күн
· top of the class! | · первое место в классе! | · сыныпта бірінші!
(you) | (вы) | (сіз)
Placement confirmed | Уровень подтверждён тестом | Деңгей тестпен расталды
{} task: {} Record yourself and use the self-check. | Задание {}: {} Запишите себя и проверьте по списку. | {} тапсырмасы: {} Өзіңізді жазып, тізім бойынша тексеріңіз.
{} Record yourself and use the self-check. | {} Запишите себя и проверьте по списку. | {} Өзіңізді жазып, тізім бойынша тексеріңіз.
Airport check-in | Регистрация на рейс | Рейске тіркелу
Hotel check-in | Заселение в отель | Қонақүйге орналасу
Restaurant | Ресторан | Мейрамхана
Bank | Банк | Банк
Shopping mall | Торговый центр | Сауда орталығы
Train station | Вокзал | Вокзал
Doctor's appointment | Приём у врача | Дәрігер қабылдауы
Job interview | Собеседование | Жұмысқа сұхбат
University admission | Поступление в вуз | ЖОО-ға түсу
Asking for directions | Как пройти | Жол сұрау
Car rental | Аренда машины | Көлік жалдау
Customer support call | Звонок в поддержку | Қолдауға қоңырау
Coffee shop | Кофейня | Кофехана
Supermarket | Супермаркет | Супермаркет
Travel agency | Турагентство | Туристік агенттік
Immigration interview | Паспортный контроль | Паспорттық бақылау
Making a reservation | Бронь столика | Үстел брондау
Returning a product | Возврат товара | Тауарды қайтару
Talking to a teacher | Разговор с учителем | Мұғаліммен сөйлесу
Meeting new people | Новые знакомства | Жаңа таныстар
Services | Услуги | Қызметтер
Shopping | Покупки | Сауда
Health | Здоровье | Денсаулық
Work & Study | Работа и учёба | Жұмыс және оқу
Official | Официальное | Ресми
Social | Общение | Қарым-қатынас
Passenger | Пассажир | Жолаушы
Check-in agent | Сотрудник регистрации | Тіркеу қызметкері
Guest | Гость | Қонақ
Receptionist | Администратор отеля | Қонақүй әкімшісі
Customer | Клиент | Клиент
Waiter | Официант | Даяшы
Bank adviser | Консультант банка | Банк кеңесшісі
Shopper | Покупатель | Сатып алушы
Shop assistant | Продавец-консультант | Дүкен кеңесшісі
Traveller | Путешественник | Саяхатшы
Ticket office clerk | Кассир | Кассир
Patient | Пациент | Пациент
Doctor | Врач | Дәрігер
Candidate | Кандидат | Үміткер
Camp manager | Руководитель лагеря | Лагерь басшысы
Applicant | Абитуриент | Талапкер
Admissions tutor | Член приёмной комиссии | Қабылдау комиссиясының мүшесі
Tourist | Турист | Турист
Local resident | Местный житель | Жергілікті тұрғын
Rental desk agent | Сотрудник проката | Жалға беру қызметкері
Support agent | Оператор поддержки | Қолдау операторы
Barista | Бариста | Бариста
Shop worker | Работник магазина | Дүкен қызметкері
Travel agent | Турагент | Турагент
Visitor | Гость страны | Елге келген қонақ
Border officer | Пограничник | Шекарашы
Caller | Звонящий | Қоңырау шалушы
Restaurant host | Администратор ресторана | Мейрамхана әкімшісі
Camper | Участник лагеря | Лагерь қатысушысы
New friend from another country | Новый друг из другой страны | Басқа елден келген жаңа дос
Check in, drop your bag and find your gate. | Пройти регистрацию, сдать багаж и найти свой выход. | Тіркеліп, жүкті тапсырып, шығу қақпасын табу.
You are checking in for a flight to London at Astana airport. | Вы регистрируетесь на рейс в Лондон в аэропорту Астаны. | Сіз Астана әуежайында Лондон рейсіне тіркеліп жатырсыз.
Show your documents | Покажите документы | Құжаттарыңызды көрсетіңіз
Answer the security questions | Ответьте на вопросы о безопасности | Қауіпсіздік сұрақтарына жауап беріңіз
Ask about your baggage | Спросите о багаже | Жүгіңіз туралы сұраңыз
Find out your gate number | Узнайте номер выхода | Шығу қақпасының нөмірін біліңіз
Check in and learn about breakfast and Wi-Fi. | Заселиться и узнать о завтраке и Wi-Fi. | Орналасып, таңғы ас пен Wi-Fi туралы білу.
You arrive at a hotel in Edinburgh where you booked a room. | Вы приезжаете в отель в Эдинбурге, где забронировали номер. | Сіз Эдинбургтегі бөлме брондаған қонақүйге келдіңіз.
Say that you have a booking | Скажите, что у вас есть бронь | Бронь бар екенін айтыңыз
Say how many nights you are staying | Скажите, на сколько ночей вы приехали | Неше түнге келгеніңізді айтыңыз
Ask about breakfast | Спросите о завтраке | Таңғы ас туралы сұраңыз
Ask about the Wi-Fi | Спросите о Wi-Fi | Wi-Fi туралы сұраңыз
Order a meal and a drink, ask a question about the menu and pay. | Заказать еду и напиток, спросить о меню и расплатиться. | Тамақ пен сусынға тапсырыс беріп, мәзір туралы сұрап, есеп айырысу.
You are having dinner at a small restaurant. | Вы ужинаете в небольшом ресторане. | Сіз шағын мейрамханада кешкі ас ішіп отырсыз.
Order a main course | Закажите основное блюдо | Негізгі тағамға тапсырыс беріңіз
Order a drink | Закажите напиток | Сусынға тапсырыс беріңіз
Ask a question about a dish | Спросите о блюде | Тағам туралы сұраңыз
Ask for the bill | Попросите счёт | Есепшотты сұраңыз
Open an account and understand the card and fees. | Открыть счёт и разобраться с картой и платой. | Шот ашып, карта мен төлемдерді түсіну.
You want to open a student bank account. | Вы хотите открыть студенческий счёт в банке. | Сіз банкте студенттік шот ашқыңыз келеді.
Explain what you want | Объясните, что вам нужно | Не керек екенін түсіндіріңіз
Say which documents you have | Скажите, какие документы у вас есть | Қандай құжаттарыңыз бар екенін айтыңыз
Ask about fees | Спросите о комиссиях | Комиссия туралы сұраңыз
Ask when the card arrives | Спросите, когда придёт карта | Карта қашан келетінін сұраңыз
Find the right size, ask the price and pay. | Найти свой размер, узнать цену и заплатить. | Өз өлшеміңізді тауып, бағасын сұрап, төлеу.
You are buying a jacket in a clothes shop. | Вы покупаете куртку в магазине одежды. | Сіз киім дүкенінде күрте сатып алып жатырсыз.
Say what you are looking for | Скажите, что вы ищете | Не іздеп жүргеніңізді айтыңыз
Ask for your size or colour | Спросите свой размер или цвет | Өлшеміңізді не түсін сұраңыз
Ask to try it on | Попросите примерить | Киіп көруге рұқсат сұраңыз
Ask the price and pay | Узнайте цену и заплатите | Бағасын сұрап, төлеңіз
Buy the right ticket and find the platform. | Купить нужный билет и найти платформу. | Керек билетті алып, платформаны табу.
You need a ticket from London to Oxford. | Вам нужен билет из Лондона в Оксфорд. | Сізге Лондоннан Оксфордқа билет керек.
Say where you are going | Скажите, куда вы едете | Қайда бара жатқаныңызды айтыңыз
Choose single or return | Выберите билет в одну сторону или туда и обратно | Бір жаққа не екі жаққа билет таңдаңыз
Ask about the next train | Спросите о следующем поезде | Келесі пойыз туралы сұраңыз
Find out the platform | Узнайте номер платформы | Платформа нөмірін біліңіз
Describe your symptoms and understand the advice. | Описать симптомы и понять совет врача. | Белгілерді сипаттап, дәрігердің кеңесін түсіну.
You have felt ill for three days and see a doctor. | Вам нездоровится три дня, и вы пришли к врачу. | Үш күннен бері ауырып жүрсіз және дәрігерге келдіңіз.
Describe your symptoms | Опишите симптомы | Белгілерді сипаттаңыз
Say how long you have felt ill | Скажите, сколько дней вы болеете | Қанша уақыт ауырып жүргеніңізді айтыңыз
Answer about medicine and allergies | Ответьте о лекарствах и аллергии | Дәрі мен аллергия туралы жауап беріңіз
Ask what you should do | Спросите, что вам делать | Не істеу керегін сұраңыз
Present your experience and strengths and ask a good question. | Рассказать об опыте и сильных сторонах и задать хороший вопрос. | Тәжірибеңіз бен күшті жақтарыңызды айтып, жақсы сұрақ қою.
You are interviewing for a summer job at a sports camp for children. | Вы на собеседовании на летнюю работу в детском спортивном лагере. | Сіз балалар спорт лагеріндегі жазғы жұмысқа сұхбаттасып отырсыз.
Introduce yourself | Представьтесь | Өзіңізді таныстырыңыз
Describe relevant experience | Расскажите о подходящем опыте | Сәйкес тәжірибеңіз туралы айтыңыз
Give a strength with an example | Назовите сильную сторону и пример | Күшті жағыңызды мысалмен айтыңыз
Ask the interviewer a question | Задайте вопрос собеседнику | Сұхбат алушыға сұрақ қойыңыз
Explain your choice, your goals and how you will cope with studying abroad. | Объяснить свой выбор, цели и то, как вы справитесь с учёбой за границей. | Таңдауыңызды, мақсатыңызды және шетелде қалай оқитыныңызды түсіндіру.
You are in an admission interview for a foundation programme in the UK. | Вы на собеседовании для поступления на подготовительную программу в Великобритании. | Сіз Ұлыбританиядағы дайындық бағдарламасына түсу сұхбатындасыз.
Explain why you chose the programme | Объясните, почему выбрали программу | Бағдарламаны неге таңдағаныңызды түсіндіріңіз
Describe your long-term goals | Опишите свои долгосрочные цели | Ұзақ мерзімді мақсаттарыңызды айтыңыз
Talk about a challenge you overcame | Расскажите о трудности, с которой вы справились | Жеңген қиындығыңыз туралы айтыңыз
Explain how you will adapt to life abroad | Объясните, как привыкнете к жизни за границей | Шетел өміріне қалай бейімделетініңізді түсіндіріңіз
Find the way to the museum and check how long it takes. | Узнать дорогу до музея и сколько времени она займёт. | Мұражайға баратын жолды және қанша уақыт кететінін білу.
You are lost in a city centre and ask a local person for help. | Вы заблудились в центре города и просите помощи у местного жителя. | Сіз қала орталығында адасып, жергілікті тұрғыннан көмек сұрадыңыз.
Ask the way to the museum | Спросите дорогу до музея | Мұражайға баратын жолды сұраңыз
Check or repeat the directions | Уточните или повторите маршрут | Бағытты нақтылаңыз не қайталаңыз
Ask how far it is | Спросите, далеко ли это | Қаншалықты алыс екенін сұраңыз
Thank the person | Поблагодарите | Алғыс айтыңыз
Choose a car, understand insurance and the return rules. | Выбрать машину, понять страховку и правила возврата. | Көлік таңдап, сақтандыру мен қайтару ережесін түсіну.
You are renting a car for a family trip (you are the adult driver in this role-play). | Вы берёте машину в аренду для семейной поездки (в этой игре вы взрослый водитель). | Отбасылық сапарға көлік жалдап жатырсыз (бұл ойында сіз ересек жүргізушісіз).
Say what kind of car you need | Скажите, какая машина вам нужна | Қандай көлік керек екенін айтыңыз
Say how long you need it | Скажите, на сколько дней она нужна | Неше күнге керек екенін айтыңыз
Ask about insurance | Спросите о страховке | Сақтандыру туралы сұраңыз
Ask about returning the car | Спросите о возврате машины | Көлікті қайтару туралы сұраңыз
Explain the problem clearly and agree on a solution. | Понятно объяснить проблему и договориться о решении. | Мәселені анық түсіндіріп, шешімге келу.
Your new headphones stopped working and you call the support line. | Ваши новые наушники сломались, и вы звоните в поддержку. | Жаңа құлаққабыңыз істен шықты, сіз қолдау қызметіне қоңырау шалдыңыз.
Describe the problem | Опишите проблему | Мәселені сипаттаңыз
Say when you bought it | Скажите, когда вы это купили | Қашан сатып алғаныңызды айтыңыз
Explain what you have already tried | Объясните, что вы уже пробовали | Не істеп көргеніңізді түсіндіріңіз
Ask for a repair, a replacement or a refund | Попросите ремонт, замену или возврат денег | Жөндеуді, ауыстыруды не ақшаны қайтаруды сұраңыз
Order, answer the barista's questions and pay. | Сделать заказ, ответить на вопросы бариста и заплатить. | Тапсырыс беріп, баристаның сұрақтарына жауап беріп, төлеу.
You order a drink and a snack in a café. | Вы заказываете напиток и перекус в кафе. | Сіз кафеде сусын мен жеңіл тамаққа тапсырыс бересіз.
Choose the size | Выберите размер | Өлшемін таңдаңыз
Order something to eat | Закажите что-нибудь поесть | Жейтін бірдеңеге тапсырыс беріңіз
Say "to have here" or "to take away" | Скажите “to have here” или “to take away” | “To have here” не “to take away” деп айтыңыз
Find the products and pay at the till. | Найти продукты и заплатить на кассе. | Азық-түлікті тауып, кассада төлеу.
You cannot find some products in a supermarket. | Вы не можете найти некоторые продукты в супермаркете. | Супермаркетте кейбір өнімді таба алмай жүрсіз.
Ask where a product is | Спросите, где находится продукт | Өнімнің қайда екенін сұраңыз
Understand and repeat the aisle | Поймите и повторите номер ряда | Қатар нөмірін түсініп, қайталаңыз
Pay | Заплатите | Төлеңіз
Explain what you want, compare two offers and choose one. | Объяснить, чего вы хотите, сравнить два предложения и выбрать одно. | Не қалайтыныңызды түсіндіріп, екі ұсынысты салыстырып, біреуін таңдау.
You want to book a family holiday by the sea. | Вы хотите забронировать семейный отдых у моря. | Сіз теңіз жағасында отбасылық демалыс брондағыңыз келеді.
Say where and when you want to go | Скажите, куда и когда хотите поехать | Қайда және қашан барғыңыз келетінін айтыңыз
Say who is travelling | Скажите, кто едет | Кім баратынын айтыңыз
Compare the two offers | Сравните два предложения | Екі ұсынысты салыстырыңыз
Make a decision | Примите решение | Шешім қабылдаңыз
You arrive in the UK for a two-week English course and talk to a border officer. | Вы прилетели в Великобританию на двухнедельный курс английского и говорите с пограничником. | Сіз Ұлыбританияға екі апталық ағылшын курсына келіп, шекарашымен сөйлесіп тұрсыз.
Explain the purpose of your visit | Объясните цель визита | Сапарыңыздың мақсатын түсіндіріңіз
Say how long you are staying | Скажите, на сколько вы приехали | Қанша уақытқа келгеніңізді айтыңыз
Say where you are staying | Скажите, где вы остановились | Қайда тұратыныңызды айтыңыз
Confirm that you have a return ticket | Подтвердите, что у вас есть обратный билет | Қайтар билетіңіз бар екенін растаңыз
Book a table for the right day, time and number of people. | Забронировать столик на нужный день, время и число гостей. | Керек күнге, уақытқа және адам санына үстел брондау.
You phone a restaurant to book a table for a birthday dinner. | Вы звоните в ресторан, чтобы заказать столик на день рождения. | Туған күнге үстел брондау үшін мейрамханаға қоңырау шалдыңыз.
Say you want to book a table | Скажите, что хотите заказать столик | Үстел брондағыңыз келетінін айтыңыз
Give the day and time | Назовите день и время | Күні мен уақытын айтыңыз
Say how many people | Скажите, сколько будет гостей | Неше адам болатынын айтыңыз
Make a special request | Попросите о чём-то особенном | Ерекше өтініш айтыңыз
Return the shoes and get an exchange or a refund. | Вернуть обувь и получить обмен или деньги. | Аяқкиімді қайтарып, ауыстыру не ақшаны алу.
The shoes you bought last week are too small. You take them back to the shop. | Обувь, которую вы купили на прошлой неделе, мала. Вы несёте её обратно в магазин. | Өткен аптада алған аяқкиіміңіз кішкентай болып шықты. Оны дүкенге қайтарып апардыңыз.
Say you want to return something | Скажите, что хотите вернуть товар | Тауарды қайтарғыңыз келетінін айтыңыз
Explain the problem | Объясните проблему | Мәселені түсіндіріңіз
Choose an exchange or a refund | Выберите обмен или возврат денег | Ауыстыруды не ақшаны қайтаруды таңдаңыз
Explain why you were absent and find out what to do. | Объяснить, почему вас не было, и узнать, что делать. | Неге болмағаныңызды түсіндіріп, не істеу керегін білу.
You missed a lesson and talk to your teacher about the homework. | Вы пропустили урок и говорите с учителем о домашнем задании. | Сіз сабақты жіберіп алып, мұғаліммен үй тапсырмасы туралы сөйлесіп тұрсыз.
Explain why you were absent | Объясните, почему вас не было | Неге болмағаныңызды түсіндіріңіз
Ask what you missed | Спросите, что вы пропустили | Не жіберіп алғаныңызды сұраңыз
Ask about the deadline | Спросите о сроке сдачи | Тапсыру мерзімін сұраңыз
Thank the teacher politely | Вежливо поблагодарите учителя | Мұғалімге сыпайы алғыс айтыңыз
Introduce yourself, find two things in common and make a plan. | Представиться, найти две общие темы и договориться о плане. | Танысып, екі ортақ нәрсе тауып, жоспар құру.
You meet another student at an international summer camp. | Вы знакомитесь с другим учеником в международном летнем лагере. | Халықаралық жазғы лагерьде басқа оқушымен танысасыз.
Introduce yourself and your country | Расскажите о себе и своей стране | Өзіңіз бен еліңізді таныстырыңыз
Talk about your hobbies | Расскажите о своих увлечениях | Хоббиіңіз туралы айтыңыз
Ask the other person a question | Задайте вопрос собеседнику | Әңгімелесушіге сұрақ қойыңыз
Suggest doing something together | Предложите что-нибудь сделать вместе | Бірге бірдеңе істеуді ұсыныңыз
/θ/ and /ð/ (think, this) | /θ/ и /ð/ (think, this) | /θ/ және /ð/ (think, this)
Put the tip of your tongue lightly between your teeth and blow air. It is not /s/, /t/, /z/ or /d/. | Слегка просуньте кончик языка между зубами и выдохните. Это не /s/, /t/, /z/ и не /d/. | Тіл ұшын тіс арасына сәл қойып, ауа шығарыңыз. Бұл /s/, /t/, /z/ не /d/ емес.
/w/ and /v/ (wine, vine) | /w/ и /v/ (wine, vine) | /w/ және /v/ (wine, vine)
For /w/ round your lips and do not touch your teeth. For /v/ the top teeth touch the lower lip. | Для /w/ округлите губы, не касаясь зубов. Для /v/ верхние зубы касаются нижней губы. | /w/ үшін ерінді дөңгелетіп, тіске тигізбеңіз. /v/ үшін жоғарғы тіс астыңғы ерінге тиеді.
/ɪ/ and /iː/ (ship, sheep) | /ɪ/ и /iː/ (ship, sheep) | /ɪ/ және /iː/ (ship, sheep)
/iː/ is long and tense, with a smile; /ɪ/ is short and relaxed. | /iː/ — долгий и напряжённый, как с улыбкой; /ɪ/ — короткий и расслабленный. | /iː/ — созылыңқы, күлімсірегендей; /ɪ/ — қысқа әрі босаң.
/æ/ and /e/ (bad, bed) | /æ/ и /e/ (bad, bed) | /æ/ және /e/ (bad, bed)
For /æ/ open your mouth wider and lower your jaw. | Для /æ/ откройте рот шире и опустите челюсть. | /æ/ үшін ауызды кеңірек ашып, жақты түсіріңіз.
/h/ (hat, hello) | Звук /h/ (hat, hello) | /h/ дыбысы (hat, hello)
English /h/ is only breath, much softer than the Russian or Kazakh х. | Английский /h/ — это просто выдох, намного мягче русского или казахского «х». | Ағылшынша /h/ — жай ғана дем, орыс не қазақ тіліндегі «х»-дан әлдеқайда жұмсақ.
/ŋ/ (sing, thing) | Звук /ŋ/ (sing, thing) | /ŋ/ дыбысы (sing, thing)
Do not add a /g/ at the end: the back of the tongue touches the soft palate and the air goes through the nose. | Не добавляйте /g/ в конце: задняя часть языка касается мягкого нёба, воздух идёт через нос. | Соңына /g/ қоспаңыз: тілдің түбі жұмсақ таңдайға тиіп, ауа мұрыннан шығады (қазақша «ң» сияқты).
Consonant clusters (street, months) | Сочетания согласных (street, months) | Дауыссыздар тіркесі (street, months)
Do not add a vowel between the consonants: "street", not "sutreet". | Не вставляйте гласный между согласными: “street”, а не “sutreet”. | Дауыссыздар арасына дауысты қоспаңыз: “street”, “sutreet” емес.
Weak forms and the schwa /ə/ | Слабые формы и звук /ə/ | Әлсіз формалар және /ə/ дыбысы
Small words like "to", "of", "a", "and" are usually weak: /tə/, /əv/, /ə/, /ən/. | Короткие слова “to”, “of”, “a”, “and” обычно безударные: /tə/, /əv/, /ə/, /ən/. | “To”, “of”, “a”, “and” сияқты қысқа сөздер әдетте екпінсіз: /tə/, /əv/, /ə/, /ən/.
Word stress (PHOtograph, phoTOgrapher) | Ударение в слове (PHOtograph, phoTOgrapher) | Сөз екпіні (PHOtograph, phoTOgrapher)
Make the stressed syllable longer, louder and higher; reduce the others. | Ударный слог произносите длиннее, громче и выше, остальные — слабее. | Екпінді буынды ұзағырақ, қаттырақ және жоғарырақ, қалғанын әлсізірек айтыңыз.
Intonation in questions and lists | Интонация в вопросах и перечислениях | Сұрақ пен тізбедегі интонация
Yes/no questions often rise at the end; wh- questions and statements usually fall. In a list, each item rises and the last one falls. | В вопросах «да/нет» голос в конце обычно идёт вверх, в вопросах с wh- и утверждениях — вниз. В перечислении каждый пункт вверх, последний — вниз. | «Иә/жоқ» сұрақтарында дауыс соңында көтеріледі, wh- сұрақтары мен хабарлы сөйлемде түседі. Тізбеде әр сөз көтеріліп, соңғысы түседі.
Linking and connected speech | Слитная речь | Сөздерді байланыстырып айту
Join a final consonant to the next vowel: "turn_it_off", "an_apple". | Соединяйте последний согласный со следующим гласным: “turn_it_off”, “an_apple”. | Соңғы дауыссызды келесі дауыстымен қосып айтыңыз: “turn_it_off”, “an_apple”.
Contrastive stress | Смысловое ударение | Мағыналық екпін
Stress the word that carries new or contrasting information. | Выделяйте слово с новой или противоположной информацией. | Жаңа не қарама-қарсы мағынасы бар сөзге екпін түсіріңіз.
Speaking practice saved · +{} XP | Занятие по говорению сохранено · +{} XP | Айтылым сабағы сақталды · +{} XP
Speaking practice saved | Занятие по говорению сохранено | Айтылым сабағы сақталды
All Speaking results deleted | Все результаты по говорению удалены | Айтылым бойынша барлық нәтиже жойылды
Speaking result deleted | Результат по говорению удалён | Айтылым нәтижесі жойылды
Application rejected | Заявка отклонена | Өтінім қабылданбады
Application sent to the administrators | Заявка отправлена администраторам | Өтінім әкімшілерге жіберілді
Avatar removed | Аватар удалён | Аватар жойылды
Avatar updated | Аватар обновлён | Аватар жаңартылды
Email confirmed. Welcome to LEVEL UP! | Почта подтверждена. Добро пожаловать в LEVEL UP! | Пошта расталды. LEVEL UP-қа қош келдіңіз!
Email confirmed. Your teacher application was sent to the administrators | Почта подтверждена. Ваша заявка учителя отправлена администраторам | Пошта расталды. Мұғалімдік өтініміңіз әкімшілерге жіберілді
Mock Test result saved | Результат пробного теста сохранён | Сынақ тестінің нәтижесі сақталды
Mock exam result saved | Результат пробного экзамена сохранён | Сынақ емтиханының нәтижесі сақталды
Topic Test result saved | Результат теста по теме сохранён | Тақырып тестінің нәтижесі сақталды
Nickname reset | Псевдоним сброшен | Лақап ат бастапқы күйге қайтарылды
Nickname saved | Псевдоним сохранён | Лақап ат сақталды
Username saved | Имя пользователя сохранено | Пайдаланушы аты сақталды
Photo approved | Фото одобрено | Фото мақұлданды
Photo rejected | Фото отклонено | Фото қабылданбады
Photo sent to a moderator for review | Фото отправлено модератору на проверку | Фото модераторға тексеруге жіберілді
Progress restored from your account | Прогресс восстановлен из вашего аккаунта | Прогресс аккаунтыңыздан қалпына келтірілді
Progress saved. You can return to the test at any time | Прогресс сохранён. К тесту можно вернуться в любой момент | Прогресс сақталды. Тестке кез келген уақытта оралуға болады
Report sent to moderators | Жалоба отправлена модераторам | Шағым модераторларға жіберілді
Restriction applied | Ограничение применено | Шектеу қойылды
Warning issued | Предупреждение вынесено | Ескерту жасалды
Speaking sent to the teacher. The scale stays at 0 until it is graded | Ответ отправлен учителю. Шкала останется на 0, пока его не оценят | Жауап мұғалімге жіберілді. Бағаланғанша шкала 0 болып тұрады
Streak freeze purchased | Заморозка серии куплена | Серияны қатыру сатып алынды
Friend request sent to {} | Запрос в друзья отправлен: {} | Достыққа сұрау жіберілді: {}
Grade submitted: {}/100 | Оценка отправлена: {}/100 | Баға жіберілді: {}/100
Needs review · {}% | Нужно повторить · {}% | Қайталау керек · {}%
Nearly there · {}% | Почти готово · {}% | Аз қалды · {}%
Mastered · {}% | Освоено · {}% | Меңгерілді · {}%
Needs review | Нужно повторить | Қайталау керек
Nearly there | Почти готово | Аз қалды
Mastered | Освоено | Меңгерілді
· your level | · ваш уровень | · деңгейіңіз
Average | Средний балл | Орташа балл
Last hand-in | Последняя сдача | Соңғы тапсыру
One long academic passage with matching headings, True / False / Not Given, sentence completion and multiple choice. 13 questions. | Один длинный академический текст: заголовки к абзацам, верно / неверно / не сказано, дополнить предложения и выбор ответа. 13 вопросов. | Бір ұзақ академиялық мәтін: абзацқа тақырып таңдау, дұрыс / бұрыс / айтылмаған, сөйлемді толықтыру және жауап таңдау. 13 сұрақ.
Two long academic passages: matching headings, matching information, True / False / Not Given, summary completion and inference. Harder than the first reading test. 20 questions. | Два длинных академических текста: заголовки, поиск информации, верно / неверно / не сказано, дополнить пересказ и сделать вывод. Сложнее первого теста по чтению. 20 вопросов. | Екі ұзақ академиялық мәтін: тақырып таңдау, ақпарат табу, дұрыс / бұрыс / айтылмаған, қысқаша мазмұнды толықтыру және қорытынды жасау. Бірінші оқу тестінен қиынырақ. 20 сұрақ.
Two everyday texts: matching information and True / False / Not Given, then summary completion. 11 questions. | Два бытовых текста: поиск информации, верно / неверно / не сказано, затем дополнить пересказ. 11 вопросов. | Екі күнделікті мәтін: ақпарат табу, дұрыс / бұрыс / айтылмаған, содан кейін қысқаша мазмұнды толықтыру. 11 сұрақ.
A phone booking (form completion), a short talk (multiple choice) and a discussion between two students (matching and multiple choice). British English voices. 12 questions. | Бронирование по телефону (заполнить форму), короткое выступление (выбор ответа) и разговор двух студентов (соответствия и выбор ответа). Британские голоса. 12 вопросов. | Телефонмен брондау (форма толтыру), қысқа сөз (жауап таңдау) және екі студенттің әңгімесі (сәйкестендіру және жауап таңдау). Британдық дауыстар. 12 сұрақ.
Four recordings that get harder: a form, a talk with note completion, a tutorial discussion and an academic lecture. British English synthesised voices. 16 questions. | Четыре записи, каждая сложнее: форма, выступление с заметками, обсуждение на занятии и академическая лекция. Синтезированные британские голоса. 16 вопросов. | Біртіндеп қиындайтын төрт жазба: форма, жазбаларды толықтыру, сабақтағы талқылау және академиялық дәріс. Синтезделген британдық дауыстар. 16 сұрақ.
An argumentative essay of at least 250 words, assessed on four criteria. Automatic estimate only. | Эссе-рассуждение не меньше 250 слов, оценка по четырём критериям. Только автоматическая оценка. | Кемінде 250 сөзден тұратын дәлелді эссе, төрт өлшем бойынша бағаланады. Тек автоматты баға.
An extended argumentative essay (300+ words) that must evaluate competing arguments, not just list them. Automatic estimate only — the automatic check cannot confirm C2. | Большое эссе-рассуждение (от 300 слов): нужно оценить разные аргументы, а не просто перечислить. Только автоматическая оценка — она не может подтвердить C2. | Үлкен дәлелді эссе (300 сөзден бастап): әртүрлі дәлелдерді тек санап шықпай, бағалау керек. Тек автоматты баға — ол C2 деңгейін растай алмайды.
A semi-formal letter of at least 150 words with three points to cover. Automatic estimate only. | Полуофициальное письмо не меньше 150 слов по трём пунктам. Только автоматическая оценка. | Үш тармақты қамтитын кемінде 150 сөзден тұратын жартылай ресми хат. Тек автоматты баға.
Three parts: personal questions, a long turn with one minute to prepare, and a discussion. Record yourself, listen back and use the self-check; a teacher review is optional. | Три части: вопросы о себе, длинный ответ с минутой на подготовку и обсуждение. Запишите себя, послушайте и проверьте по списку; проверка учителем по желанию. | Үш бөлім: өзіңіз туралы сұрақтар, бір минут дайындалатын ұзақ жауап және талқылау. Өзіңізді жазып, тыңдап, тізім бойынша тексеріңіз; мұғалім тексеруі міндетті емес.
An abstract long turn and a demanding discussion with follow-up questions. Record yourself, listen back and use the self-check; a teacher review is optional. | Длинный ответ на отвлечённую тему и сложное обсуждение с дополнительными вопросами. Запишите себя, послушайте и проверьте по списку; проверка учителем по желанию. | Дерексіз тақырыпқа ұзақ жауап және қосымша сұрақтары бар күрделі талқылау. Өзіңізді жазып, тыңдап, тізім бойынша тексеріңіз; мұғалім тексеруі міндетті емес.
General Training Reading · Community centre and workplace | Чтение (General Training) · Общественный центр и работа | Оқылым (General Training) · Қоғамдық орталық және жұмыс орны
Academic and General Training | Academic и General Training | Academic және General Training
Listening · Three recordings | Аудирование · Три записи | Тыңдалым · Үш жазба
Listening · Advanced (four parts) | Аудирование · Сложный уровень (четыре части) | Тыңдалым · Күрделі деңгей (төрт бөлім)
Writing · Academic essay (Task 2 style) | Письмо · Академическое эссе (как Task 2) | Жазылым · Академиялық эссе (Task 2 үлгісінде)
Writing · Advanced argument (C1–C2) | Письмо · Сложное рассуждение (C1–C2) | Жазылым · Күрделі дәлелдеу (C1–C2)
Writing · Letter (General Training Task 1 style) | Письмо · Личное письмо (как General Training Task 1) | Жазылым · Хат (General Training Task 1 үлгісінде)
Speaking · Structured interview | Говорение · Интервью по частям | Айтылым · Бөлімдерге бөлінген сұхбат
Speaking · Advanced interview (C1–C2) | Говорение · Сложное интервью (C1–C2) | Айтылым · Күрделі сұхбат (C1–C2)
Students: {} · homework: {} | Учеников: {} · заданий: {} | Оқушылар: {} · тапсырмалар: {}
`;
// the teacher's cabinet: Overview, Homework, Review Center, Students, Settings (src/teacher)
const TEACHER = `
In progress | Идёт | Жүріп жатыр
All graded | Всё проверено | Бәрі тексерілді
Review works | Проверить работы | Жұмыстарды тексеру
{} min ago | {} мин назад | {} мин бұрын
{} h ago | {} ч назад | {} сағ бұрын
{} d ago | {} дн. назад | {} күн бұрын
Waiting | Ждут | Күтуде
Avatar {} | Аватар {} | Аватар {}
Class code {} | Код класса {} | Сынып коды {}
Everybody handed in and every work has a grade. | Все сдали, и каждая работа проверена. | Бәрі тапсырды және әр жұмыс тексерілді.
Homework comes here by itself when everybody has handed in and you have graded every work. | Задание попадает сюда само, когда все сдали и вы проверили каждую работу. | Бәрі тапсырып, сіз әр жұмысты тексергенде, тапсырма мұнда өзі түседі.
Archive a class in Classes: its homework and grades stay here. | Отправьте класс в архив в разделе «Классы»: его задания и оценки останутся здесь. | «Сыныптар» бөлімінде сыныпты мұрағаттаңыз: тапсырмалары мен бағалары осында қалады.
You have no archived classes with homework. | У вас нет классов в архиве с заданиями. | Мұрағатта тапсырмасы бар сыныптарыңыз жоқ.
Overview | Обзор | Шолу
Review Center | Центр проверки | Тексеру орталығы
Settings | Настройки | Баптаулар
What is happening in your classes today. | Что происходит в ваших классах сегодня. | Сыныптарыңызда бүгін не болып жатыр.
Welcome, {}! | Здравствуйте, {}! | Сәлеметсіз бе, {}!
Start reviewing | Начать проверку | Тексеруді бастау
Create homework | Создать задание | Тапсырма құру
Create your first class | Создайте первый класс | Алғашқы сыныпты құрыңыз
Give it a name and a level, for example 7A English, A2. | Дайте ему название и уровень, например «7A English», A2. | Оған атау мен деңгей беріңіз, мысалы, «7A English», A2.
Share the class code | Поделитесь кодом класса | Сынып кодын жіберіңіз
Students type it in Classes and appear in your list. | Ученики вводят его в разделе «Классы» и появляются в вашем списке. | Оқушылар оны «Сыныптар» бөлімінде енгізіп, тізіміңізде пайда болады.
Writing or Speaking, with a deadline. Their works come to the Review Center. | Письмо или говорение, со сроком. Работы приходят в Центр проверки. | Жазылым немесе айтылым, мерзімімен. Жұмыстар Тексеру орталығына түседі.
joined the class | теперь в классе | сыныпқа қосылды:
homework set for | — задание для класса | — тапсырма берілген сынып:
got feedback for | — отзыв за работу | — пікір алған жұмысы:
My classes | Мои классы | Менің сыныптарым
Levels and results | Уровни и результаты | Деңгейлер мен нәтижелер
Active homework | Активные задания | Белсенді тапсырмалар
Overdue: {} | Просрочено: {} | Мерзімі өткен: {}
Nothing is overdue | Просроченных нет | Мерзімі өткені жоқ
Waiting for review | Ждёт проверки | Тексеруді күтуде
Open the queue | Открыть очередь | Кезекті ашу
Recently submitted | Недавно сданные | Жақында тапсырылғандар
All works | Все работы | Барлық жұмыс
No works yet | Работ пока нет | Әзірге жұмыс жоқ
to review: {} | на проверку: {} | тексеруге: {}
Needs attention | Требует внимания | Назар аударыңыз
not handed in: {} | не сдали: {} | тапсырмағандар: {}
deadline: {} | срок: {} | мерзімі: {}
{} of {} handed in | сдали {} из {} | тапсырғаны: {} / {}
All on time | Всё вовремя | Бәрі уақытында
No overdue homework and no deadline in the next two days. | Нет просроченных заданий и сроков в ближайшие два дня. | Мерзімі өткен тапсырма да, жақын екі күнде аяқталатын мерзім де жоқ.
Recent activity | Последние события | Соңғы оқиғалар
Lessons and tests of the course are reviewed separately. | Уроки и тесты курса проверяются отдельно. | Курстың сабақтары мен тестілері бөлек тексеріледі.
Set homework, see who has handed it in and what waits for your review. | Задавайте задания, смотрите, кто сдал и что ждёт проверки. | Тапсырма беріңіз, кім тапсырғанын және не тексеруді күтіп тұрғанын көріңіз.
Homework sections | Разделы заданий | Тапсырма бөлімдері
Active | Активные | Белсенді
Submitted | Сданные | Тапсырылған
Drafts | Черновики | Нобайлар
Archived | Архив | Мұрағат
Finished homework | Завершённые задания | Аяқталған тапсырмалар
Homework of archived classes | Задания классов из архива | Мұрағаттағы сыныптардың тапсырмалары
All homework | Все задания | Барлық тапсырма
Overdue | Просрочено | Мерзімі өткен
Next deadlines | Ближайшие сроки | Жақын мерзімдер
No homework has a deadline ahead. | Заданий с предстоящим сроком нет. | Мерзімі алда тұрған тапсырма жоқ.
Press “Create homework” to set the first task. | Нажмите «Создать задание», чтобы дать первое. | Алғашқысын беру үшін «Тапсырма құру» түймесін басыңыз.
Show more | Показать ещё | Тағы көрсету
Nothing found | Ничего не найдено | Ештеңе табылмады
No works here yet | Здесь пока нет работ | Мұнда әзірге жұмыс жоқ
Change or clear the filters. | Измените или сбросьте фильтры. | Сүзгілерді өзгертіңіз немесе тазалаңыз.
No homework here | Здесь нет заданий | Мұнда тапсырма жоқ
Set on | Задано | Берілген күні
Hide students | Скрыть учеников | Оқушыларды жасыру
Edit | Изменить | Өзгерту
Opens a copy in the form; nothing is sent until you press the button. | Откроет копию в форме; ничего не отправится, пока вы не нажмёте кнопку. | Көшірмесін пішінде ашады; түймені баспайынша ештеңе жіберілмейді.
Use again | Задать снова | Қайта беру
Graded, no mark | Проверено без оценки | Бағасыз тексерілді
Graded: {} | Проверено: {} | Тексерілді: {}
Not handed in | Не сдано | Тапсырылмаған
Choose a class. | Выберите класс. | Сыныпты таңдаңыз.
Write a title. | Напишите название. | Атауын жазыңыз.
The deadline is in the past. | Срок уже прошёл. | Мерзім өтіп кеткен.
The instructions are too long. | Инструкция слишком длинная. | Нұсқаулық тым ұзын.
Homework from a draft | Задание из черновика | Нобайдан тапсырма
New homework | Новое задание | Жаңа тапсырма
Choose a class | Выберите класс | Сыныпты таңдаңыз
Students in this class: {} | Учеников в этом классе: {} | Бұл сыныптағы оқушылар: {}
Type | Тип | Түрі
Students write a text on the page. | Ученики пишут текст на странице. | Оқушылар мәтінді бетте жазады.
Students record their voice or choose an audio file. | Ученики записывают голос или выбирают аудиофайл. | Оқушылар дауысын жазады немесе аудиофайл таңдайды.
Title | Название | Атауы
e.g. Describe your weekend | например, Describe your weekend | мысалы, Describe your weekend
Topic (optional) | Тема (необязательно) | Тақырып (міндетті емес)
e.g. Free time | например, Free time | мысалы, Free time
Level (optional) | Уровень (необязательно) | Деңгей (міндетті емес)
Class level: {} | Уровень класса: {} | Сынып деңгейі: {}
Not set | Не указан | Көрсетілмеген
What should students write or say? You can add a link to a material. | Что ученики должны написать или сказать? Можно добавить ссылку на материал. | Оқушылар не жазуы немесе айтуы керек? Материалға сілтеме қосуға болады.
The topic and the level are shown to students above the instructions. | Тему и уровень ученики видят над инструкцией. | Тақырып пен деңгейді оқушылар нұсқаулықтың үстінен көреді.
Leave it empty for no deadline. | Оставьте пустым, если срока нет. | Мерзім болмаса, бос қалдырыңыз.
Minimum words (optional) | Минимум слов (необязательно) | Ең аз сөз саны (міндетті емес)
Sending… | Отправляем… | Жіберілуде…
Give to the class | Дать классу | Сыныпқа беру
Save as draft | Сохранить как черновик | Нобай ретінде сақтау
You have 20 drafts. Delete one to save a new one. | У вас 20 черновиков. Удалите один, чтобы сохранить новый. | Сізде 20 нобай бар. Жаңасын сақтау үшін біреуін өшіріңіз.
Edit homework | Изменить задание | Тапсырманы өзгерту
The class and the type cannot be changed. Handed-in work and grades stay. | Класс и тип изменить нельзя. Сданные работы и оценки сохранятся. | Сынып пен түрін өзгертуге болмайды. Тапсырылған жұмыстар мен бағалар сақталады.
Save changes | Сохранить изменения | Өзгерістерді сақтау
No drafts | Черновиков нет | Нобай жоқ
Fill in the form and press “Save as draft”. A draft is saved in your account; students do not see it. | Заполните форму и нажмите «Сохранить как черновик». Черновик хранится в вашем аккаунте, ученики его не видят. | Пішінді толтырып, «Нобай ретінде сақтау» түймесін басыңыз. Нобай аккаунтыңызда сақталады, оқушылар оны көрмейді.
Without a title | Без названия | Атаусыз
Draft | Черновик | Нобай
Not chosen | Не выбран | Таңдалмаған
Saved | Сохранено | Сақталды
Open and send | Открыть и отправить | Ашу және жіберу
Delete draft | Удалить черновик | Нобайды өшіру
Delete this draft? | Удалить этот черновик? | Бұл нобайды өшіру керек пе?
Draft saved in your account. Students do not see it. | Черновик сохранён в вашем аккаунте. Ученики его не видят. | Нобай аккаунтыңызда сақталды. Оқушылар оны көрмейді.
Close the form? What you typed will be lost. | Закрыть форму? Введённый текст пропадёт. | Пішінді жабу керек пе? Жазғаныңыз жоғалады.
Homework changed. Students see the new text and date. | Задание изменено. Ученики видят новый текст и срок. | Тапсырма өзгертілді. Оқушылар жаңа мәтін мен мерзімді көреді.
Your grade or comment is not saved. Leave it? | Оценка или комментарий не сохранены. Уйти? | Баға немесе пікір сақталмаған. Шығу керек пе?
Clear sounds, stress and intonation | Чёткие звуки, ударение и интонация | Анық дыбыстар, екпін және интонация
Pace, pauses, linking ideas | Темп, паузы, связь мыслей | Қарқын, кідіріс, ойларды байланыстыру
Tenses, word order, mistakes to repeat | Времена, порядок слов, ошибки для повторения | Шақтар, сөз тәртібі, қайталайтын қателер
Words for the topic, better choices | Слова по теме, более удачные варианты | Тақырып сөздері, жақсырақ нұсқалар
Is the task answered in full? | Выполнено ли задание полностью? | Тапсырма толық орындалған ба?
Paragraphs and linking words | Абзацы и слова-связки | Абзацтар мен жалғаулық сөздер
Feedback saved. The next work is open. | Отзыв сохранён. Открыта следующая работа. | Пікір сақталды. Келесі жұмыс ашылды.
Feedback saved. Nothing else waits here. | Отзыв сохранён. Больше здесь ничего не ждёт. | Пікір сақталды. Мұнда күтіп тұрған жұмыс қалмады.
Read or listen, give a grade and write feedback. The student sees it at once in Classes. | Читайте или слушайте, ставьте оценку и пишите отзыв. Ученик сразу увидит его в «Классах». | Оқыңыз немесе тыңдаңыз, баға қойып, пікір жазыңыз. Оқушы оны «Сыныптарда» бірден көреді.
Open next submission | Открыть следующую работу | Келесі жұмысты ашу
Type of work | Тип работы | Жұмыс түрі
Speaking to review: {} | Говорение на проверку: {} | Тексерілетін айтылым: {}
Writing to review: {} | Письмо на проверку: {} | Тексерілетін жазылым: {}
New work from your classes appears here by itself. | Новые работы ваших классов появляются здесь сами. | Сыныптарыңыздың жаңа жұмыстары мұнда өздігінен шығады.
This work is no longer here | Этой работы здесь больше нет | Бұл жұмыс енді мұнда жоқ
Choose a work | Выберите работу | Жұмысты таңдаңыз
All done | Всё проверено | Бәрі тексерілді
The student may have withdrawn it, or the homework was deleted. | Возможно, ученик отозвал её или задание удалено. | Оқушы оны қайтарып алған немесе тапсырма өшірілген болуы мүмкін.
Pick a work on the left, or start with the one that waits longest. | Выберите работу в списке или начните с той, что ждёт дольше всех. | Тізімнен жұмыс таңдаңыз немесе ең ұзақ күткенінен бастаңыз.
There is no work of this type waiting for you. | Работ этого типа на проверку нет. | Бұл түрдегі тексерілетін жұмыс жоқ.
Student's work | Работа ученика | Оқушының жұмысы
Back to the list | Назад к списку | Тізімге оралу
Recording | Запись | Жазба
Graded on | Проверено | Тексерілген күні
The student has just handed in a new version. | Ученик только что сдал новую версию. | Оқушы жаңа ғана жаңа нұсқасын тапсырды.
You see the new one now. | Сейчас вы видите новую. | Қазір жаңасын көріп тұрсыз.
The task | Задание | Тапсырма мәтіні
Student recording | Запись ученика | Оқушының жазбасы
There is no recording in this work. | В этой работе нет записи. | Бұл жұмыста жазба жоқ.
Loading the text… | Загружаем текст… | Мәтін жүктелуде…
Grade (0–100) | Оценка (0–100) | Баға (0–100)
You give the grade yourself. The programme does not suggest or change it. | Оценку ставите вы. Программа её не предлагает и не меняет. | Бағаны өзіңіз қоясыз. Бағдарлама оны ұсынбайды және өзгертпейді.
Comment for the student | Комментарий для ученика | Оқушыға пікір
What went well and what to work on | Что получилось и над чем поработать | Не жақсы шықты және немен жұмыс істеу керек
Comments by criteria (optional) | Комментарии по критериям (необязательно) | Критерийлер бойынша пікір (міндетті емес)
These are words, not separate marks: the student sees them under your comment. | Это слова, а не отдельные оценки: ученик видит их под вашим комментарием. | Бұл жеке баға емес, сөзбен пікір: оқушы оларды пікіріңіздің астынан көреді.
Saving… | Сохраняем… | Сақталуда…
Next submission | Следующая работа | Келесі жұмыс
After saving, open the next work | После сохранения открывать следующую работу | Сақтағаннан кейін келесі жұмысты ашу
Organisation | Структура | Құрылымы
Task | Задание | Тапсырма
The grade is a whole number from 0 to 100. | Оценка — целое число от 0 до 100. | Баға — 0-ден 100-ге дейінгі бүтін сан.
The feedback is too long: {} of {} characters. | Отзыв слишком длинный: {} из {} символов. | Пікір тым ұзын: {} / {} таңба.
Former student | Бывший ученик | Бұрынғы оқушы
Play | Воспроизвести | Ойнату
Pause | Пауза | Кідірту
Back 5 seconds | Назад на 5 секунд | 5 секунд артқа
Position in the recording | Место в записи | Жазбадағы орны
Playback speed | Скорость воспроизведения | Ойнату жылдамдығы
Playback speed: {} | Скорость воспроизведения: {} | Ойнату жылдамдығы: {}
Loading the recording… | Загружаем запись… | Жазба жүктелуде…
This browser could not play the recording. Try Chrome or Edge. | Этот браузер не смог воспроизвести запись. Попробуйте Chrome или Edge. | Бұл браузер жазбаны ойната алмады. Chrome немесе Edge қолданып көріңіз.
Language, messages, account and help. | Язык, сообщения, аккаунт и помощь. | Тіл, хабарламалар, аккаунт және көмек.
Interface language | Язык интерфейса | Интерфейс тілі
Menus, buttons and messages change at once. Lessons, tests and your students' works stay in English. | Меню, кнопки и сообщения меняются сразу. Уроки, тесты и работы учеников остаются на английском. | Мәзір, түймелер мен хабарламалар бірден өзгереді. Сабақтар, тестілер мен оқушы жұмыстары ағылшынша қалады.
Notifications and reviewing | Уведомления и проверка | Хабарламалар және тексеру
New work messages | Сообщения о новых работах | Жаңа жұмыс туралы хабарлама
A short message appears in LEVEL UP when a student hands in homework while the site is open. E-mails are not sent. | Когда ученик сдаёт работу, а сайт открыт, в LEVEL UP появляется короткое сообщение. Письма на почту не отправляются. | Сайт ашық кезде оқушы жұмыс тапсырса, LEVEL UP ішінде қысқа хабарлама шығады. Поштаға хат жіберілмейді.
Open the next work after saving | Открывать следующую работу после сохранения | Сақтағаннан кейін келесі жұмысты ашу
In the Review Center the next waiting work opens by itself when you save feedback. | В Центре проверки следующая работа открывается сама, когда вы сохраняете отзыв. | Тексеру орталығында пікірді сақтағанда келесі жұмыс өзі ашылады.
Appearance | Внешний вид | Көрінісі
Animations | Анимации | Анимациялар
Turn off movement on the pages of this browser. | Отключите движение на страницах в этом браузере. | Осы браузердегі беттерде қозғалысты өшіріңіз.
Account | Аккаунт | Аккаунт
Name and photo | Имя и фото | Аты мен фото
Sign-in and security | Вход и безопасность | Кіру және қауіпсіздік
E-mail, password, Google or Apple, and the devices where you are signed in. | Почта, пароль, Google или Apple и устройства, на которых вы вошли. | Пошта, құпиясөз, Google немесе Apple және сіз кірген құрылғылар.
Manage | Управлять | Басқару
Classes: {} · students: {} | Классов: {} · учеников: {} | Сыныптар: {} · оқушылар: {}
Names, levels and codes of your classes. | Названия, уровни и коды ваших классов. | Сыныптарыңыздың атаулары, деңгейлері мен кодтары.
On a shared computer always sign out: your data is removed from this browser. | На общем компьютере всегда выходите: ваши данные удаляются из этого браузера. | Ортақ компьютерде әрдайым шығыңыз: деректеріңіз осы браузерден өшіріледі.
Help and support | Помощь и поддержка | Көмек және қолдау
Answers, problem report and your data | Ответы, сообщение о проблеме и ваши данные | Жауаптар, мәселе туралы хабарлау және деректеріңіз
How the cabinet works, how to report a problem and how to download your data. | Как работает кабинет, как сообщить о проблеме и как скачать свои данные. | Кабинет қалай жұмыс істейді, мәселе туралы қалай хабарлау және деректерді қалай жүктеп алу керек.
Open Help | Открыть помощь | Көмекті ашу
Level, homework and grades of every student in your classes. | Уровень, задания и оценки каждого ученика ваших классов. | Сыныптарыңыздағы әр оқушының деңгейі, тапсырмалары мен бағалары.
All classes | Все классы | Барлық сынып
Order | Порядок | Реті
By name | По имени | Аты бойынша
Most homework missing | Больше всего несданных | Тапсырмағаны ең көп
Lowest average first | Сначала низкий средний балл | Алдымен төмен орташа баға
Highest average first | Сначала высокий средний балл | Алдымен жоғары орташа баға
missing: {} | не сдано: {} | тапсырылмаған: {}
Levels come from each student's own placement test or progress. Grades are the ones you gave. | Уровень берётся из теста или прогресса самого ученика. Оценки — те, что поставили вы. | Деңгей оқушының өз тесті немесе үлгерімінен алынады. Бағалар — сіз қойғандар.
joined: {} | в классе с {} | сыныпта: {} бастап
Works | Работы | Жұмыстар
This student has not handed in anything yet. | Этот ученик пока ничего не сдал. | Бұл оқушы әзірге ештеңе тапсырған жоқ.
New work handed in: {}, {} | Сдана новая работа: {}, {} | Жаңа жұмыс тапсырылды: {}, {}
New works handed in: {} | Сдано новых работ: {} | Тапсырылған жаңа жұмыстар: {}
The latest changes could not be read. | Не удалось прочитать последние изменения. | Соңғы өзгерістерді оқу мүмкін болмады.
Your classes could not be loaded. | Не удалось загрузить ваши классы. | Сыныптарыңызды жүктеу мүмкін болмады.
Loading your classes… | Загружаем ваши классы… | Сыныптарыңыз жүктелуде…
Homework belongs to a class. Create a class and share its code with your students. | Задание даётся классу. Создайте класс и поделитесь его кодом с учениками. | Тапсырма сыныпқа беріледі. Сынып құрып, кодын оқушыларға жіберіңіз.
Newest first | Сначала новые | Алдымен жаңалары
Oldest first | Сначала старые | Алдымен ескілері
By deadline | По сроку | Мерзімі бойынша
Most to review | Больше всего на проверку | Тексерілетіні ең көп
By title | По названию | Атауы бойынша
Waiting longest first | Сначала те, что ждут дольше | Алдымен ұзақ күткендері
By student | По ученику | Оқушы бойынша
Highest grade | Высокая оценка сначала | Алдымен жоғары баға
Search by title or text | Поиск по названию или тексту | Атауы немесе мәтіні бойынша іздеу
Search by student or title | Поиск по ученику или названию | Оқушы немесе атау бойынша іздеу
Search | Поиск | Іздеу
Filters: {} | Фильтры: {} | Сүзгілер: {}
Filters | Фильтры | Сүзгілер
All students | Все ученики | Барлық оқушы
All types | Все типы | Барлық түрі
Any status | Любой статус | Кез келген күй
With work to review | Есть работы на проверку | Тексерілетін жұмысы бар
Any date | Любая дата | Кез келген күн
Last 7 days | Последние 7 дней | Соңғы 7 күн
Last 30 days | Последние 30 дней | Соңғы 30 күн
Last 90 days | Последние 90 дней | Соңғы 90 күн
Clear | Сбросить | Тазалау
: create a class, share its 8-character code, see and manage its students. | : создайте класс, поделитесь кодом из 8 знаков, смотрите учеников и управляйте списком. | : сынып құрыңыз, 8 таңбалы кодын жіберіңіз, оқушыларды көріп, тізімді басқарыңыз.
: read or listen to the original, give a grade out of 100 and a comment. The student sees it at once. | : читайте или слушайте оригинал, ставьте оценку из 100 и пишите комментарий. Ученик сразу его видит. | : түпнұсқаны оқыңыз немесе тыңдаңыз, 100-ден баға қойып, пікір жазыңыз. Оқушы оны бірден көреді.
: set Writing or Speaking tasks, save drafts, see who has not handed in. | : давайте письменные и устные задания, сохраняйте черновики, смотрите, кто не сдал. | : жазбаша және ауызша тапсырма беріңіз, нобай сақтаңыз, кім тапсырмағанын көріңіз.
Choose a picture or upload your photo: PNG, JPG or WebP, up to 8 MB. Only you see it. | Выберите картинку или загрузите фото: PNG, JPG или WebP, до 8 МБ. Его видите только вы. | Суретті таңдаңыз немесе фото жүктеңіз: PNG, JPG немесе WebP, 8 МБ дейін. Оны тек сіз көресіз.
Choose another photo | Выбрать другое фото | Басқа фото таңдау
Classes, homework and grades are kept in the school database (Supabase). It is not connected on this address, so nothing is shown here instead of invented data. | Классы, задания и оценки хранятся в школьной базе (Supabase). На этом адресе она не подключена, поэтому здесь пусто, а не выдуманные данные. | Сыныптар, тапсырмалар мен бағалар мектеп базасында (Supabase) сақталады. Бұл мекенжайда ол қосылмаған, сондықтан ойдан шығарылған деректің орнына бос тұр.
Create a class, share its code and see who has joined. | Создайте класс, поделитесь кодом и смотрите, кто вступил. | Сынып құрып, кодын жіберіңіз және кім қосылғанын көріңіз.
E-mail: | Почта: | Пошта:
Edit class | Изменить класс | Сыныпты өзгерту
Homework of this class | Задания этого класса | Осы сыныптың тапсырмалары
Homework: {} · to review: {} | Заданий: {} · на проверку: {} | Тапсырмалар: {} · тексеруге: {}
New class name | Новое название класса | Сыныптың жаңа атауы
New photo | Новое фото | Жаңа фото
Open homework | Открыть задания | Тапсырмаларды ашу
Photo saved | Фото сохранено | Фото сақталды
Save photo | Сохранить фото | Фотоны сақтау
This is how your photo will look. | Так будет выглядеть ваше фото. | Фотоңыз осылай көрінеді.
This photo could not be saved. Choose another one. | Не удалось сохранить это фото. Выберите другое. | Бұл фотоны сақтау мүмкін болмады. Басқасын таңдаңыз.
This section needs the shared database | Этому разделу нужна общая база данных | Бұл бөлімге ортақ дерекқор керек
Works graded | Проверено работ | Тексерілген жұмыстар
Your name in LEVEL UP. It changes everywhere at once. | Ваше имя в LEVEL UP. Оно меняется сразу везде. | LEVEL UP ішіндегі атыңыз. Ол барлық жерде бірден өзгереді.
your photo | ваше фото | сіздің фотоңыз
This is your own class. | Это ваш собственный класс. | Бұл сіздің өз сыныбыңыз.
This work has already been graded and cannot be changed. | Эта работа уже проверена, изменить её нельзя. | Бұл жұмыс тексерілген, оны өзгертуге болмайды.
No connection to the server. Check the internet and try again. | Нет связи с сервером. Проверьте интернет и попробуйте снова. | Сервермен байланыс жоқ. Интернетті тексеріп, қайталап көріңіз.
The school server is not answering right now. Try again in a few minutes; if it keeps happening, tell your teacher. | Школьный сервер сейчас не отвечает. Попробуйте через несколько минут; если не поможет, скажите учителю. | Мектеп сервері қазір жауап бермейді. Бірнеше минуттан кейін қайталаңыз; көмектеспесе, мұғалімге айтыңыз.
Your profile is not ready yet. Reload the page. | Ваш профиль ещё не готов. Обновите страницу. | Профиліңіз әлі дайын емес. Бетті жаңартыңыз.
Give the class a name. | Дайте классу название. | Сыныпқа атау беріңіз.
The class was not changed. Reload the page and try again. | Класс не изменён. Обновите страницу и попробуйте снова. | Сынып өзгермеді. Бетті жаңартып, қайталап көріңіз.
A class code has 8 letters and digits, for example K7MP2QXA. | Код класса — 8 букв и цифр, например K7MP2QXA. | Сынып коды — 8 әріп пен сан, мысалы K7MP2QXA.
Give the homework a title. | Дайте заданию название. | Тапсырмаға атау беріңіз.
The deadline was not changed. Reload the page and try again. | Срок не изменён. Обновите страницу и попробуйте снова. | Мерзім өзгермеді. Бетті жаңартып, қайталап көріңіз.
The homework was not changed. Reload the page and try again. | Задание не изменено. Обновите страницу и попробуйте снова. | Тапсырма өзгермеді. Бетті жаңартып, қайталап көріңіз.
This work is no longer here. The student may have withdrawn it. | Этой работы больше нет. Возможно, ученик её отозвал. | Бұл жұмыс енді жоқ. Оқушы оны қайтарып алған болуы мүмкін.
Write your answer first. | Сначала напишите ответ. | Алдымен жауабыңызды жазыңыз.
The text is too long (maximum 12,000 characters). | Текст слишком длинный (не больше 12 000 знаков). | Мәтін тым ұзын (ең көбі 12 000 таңба).
Record or choose an audio file first. | Сначала запишите ответ или выберите аудиофайл. | Алдымен жауапты жазыңыз немесе аудиофайл таңдаңыз.
The recording is larger than 20 MB. Record a shorter answer. | Запись больше 20 МБ. Запишите ответ короче. | Жазба 20 МБ-тан үлкен. Қысқарақ жауап жазыңыз.
This file type is not supported. Use a recording from the page, or an MP3, M4A, OGG or WebM file. | Этот тип файла не поддерживается. Запишите ответ на странице или выберите MP3, M4A, OGG или WebM. | Бұл файл түрі қолдау таппайды. Жауапты бетте жазыңыз немесе MP3, M4A, OGG не WebM файлын таңдаңыз.
The recording was not found, or you do not have permission to listen to it. | Запись не найдена, или у вас нет права её слушать. | Жазба табылмады немесе оны тыңдауға рұқсатыңыз жоқ.
The score must be between 0 and 100. | Оценка должна быть от 0 до 100. | Баға 0 мен 100 аралығында болуы керек.
The feedback is too long (maximum 4,000 characters). | Отзыв слишком длинный (не больше 4000 знаков). | Пікір тым ұзын (ең көбі 4000 таңба).
The grade was not saved. Reload the page and try again. | Оценка не сохранена. Обновите страницу и попробуйте снова. | Баға сақталмады. Бетті жаңартып, қайталап көріңіз.
`;
export const TEXTS = [TUTOR, COMMON, AUTH, HOME, LEARN, TESTS, LIBRARY, CLASSES, STAFF, HELP, MORE, SPEAKING, TEACHER].join('\n');
