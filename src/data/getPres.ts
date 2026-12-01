export interface Pres {
    id: number;
    head: string;
    content: string;
}

export function getPres(): Pres[] {
    return [
        // ───────────────────────── 0. Вступление ─────────────────────────
        {
            id: 0,
            head: 'Vavilon API',
            content: `
                <p class="pres-lead">Что разберём за эту презентацию:</p>
                <div class="pres-map">
                    <div class="pres-map__node">HTTP / HTTPS</div>
                    <div class="pres-map__arrow">→</div>
                    <div class="pres-map__node">Python + async</div>
                    <div class="pres-map__arrow">→</div>
                    <div class="pres-map__node">def / class</div>
                    <div class="pres-map__arrow">→</div>
                    <div class="pres-map__node">Vavilon API</div>
                    <div class="pres-map__arrow">→</div>
                    <div class="pres-map__node">HTML</div>
                    <div class="pres-map__arrow">→</div>
                    <div class="pres-map__node">Шаблонизаторы</div>
                </div>
                <p class="pres-note">Каждый блок — один слайд. Схемы покажут, как всё связано.</p>
            `,
        },

        // ───────────────────────── 1. HTTP / HTTPS ─────────────────────────
        {
            id: 1,
            head: 'HTTP и HTTPS',
            content: `
                <div class="diagram diagram--http">
                    <div class="diagram__side">
                        <div class="diagram__box diagram__box--client">Браузер<br><small>клиент</small></div>
                    </div>
                    <div class="diagram__flow">
                        <div class="diagram__line">
                            <span class="diagram__label diagram__label--req">request →</span>
                        </div>
                        <div class="diagram__line diagram__line--reverse">
                            <span class="diagram__label diagram__label--res">← response</span>
                        </div>
                    </div>
                    <div class="diagram__side">
                        <div class="diagram__box diagram__box--server">Сервер<br><small>Vavilon API</small></div>
                    </div>
                </div>

                <div class="pres-grid pres-grid--2">
                    <div class="pres-card">
                        <div class="pres-card__title">HTTP</div>
                        <p>Данные идут <b>открытым текстом</b>. Видно всё: заголовки, тело, куки.</p>
                    </div>
                    <div class="pres-card pres-card--accent">
                        <div class="pres-card__title">HTTPS</div>
                        <p>Тот же HTTP, но внутри <b>TLS-туннеля</b>. Данные зашифрованы, поэтому «замочек» в браузере.</p>
                    </div>
                </div>

                <div class="diagram diagram--tls">
                    <div class="diagram__box diagram__box--client">Клиент</div>
                    <div class="diagram__tunnel">
                        <span>🔒 TLS-шифрование</span>
                    </div>
                    <div class="diagram__box diagram__box--server">Сервер</div>
                </div>
            `,
        },

        // ───────────────────────── 2. Request / Response + методы ─────────────────────────
        {
            id: 2,
            head: 'Request, Response и методы',
            content: `
                <div class="diagram diagram--rr">
                    <div class="diagram__box diagram__box--client">Клиент</div>
                    <div class="diagram__col">
                        <div class="diagram__packet diagram__packet--req">
                            <div class="diagram__packet-title">REQUEST</div>
                            <ul>
                                <li><b>метод</b> — GET / POST / PUT / DELETE</li>
                                <li><b>URL</b> — куда идём</li>
                                <li><b>заголовки</b> — кто мы и что хотим</li>
                                <li><b>тело</b> — данные (у POST / PUT)</li>
                            </ul>
                        </div>
                        <div class="diagram__packet diagram__packet--res">
                            <div class="diagram__packet-title">RESPONSE</div>
                            <ul>
                                <li><b>статус</b> — 200 / 404 / 500</li>
                                <li><b>заголовки</b> — тип, куки, кэш</li>
                                <li><b>тело</b> — HTML, JSON, файл</li>
                            </ul>
                        </div>
                    </div>
                    <div class="diagram__box diagram__box--server">Сервер</div>
                </div>

                <div class="pres-methods">
                    <div class="method method--get">
                        <div class="method__verb">GET</div>
                        <div class="method__desc">Получить данные. Ничего не меняет.</div>
                    </div>
                    <div class="method method--post">
                        <div class="method__verb">POST</div>
                        <div class="method__desc">Создать новое. Данные в теле запроса.</div>
                    </div>
                    <div class="method method--put">
                        <div class="method__verb">PUT</div>
                        <div class="method__desc">Обновить существующее целиком.</div>
                    </div>
                    <div class="method method--delete">
                        <div class="method__verb">DELETE</div>
                        <div class="method__desc">Удалить ресурс.</div>
                    </div>
                </div>

                <div class="pres-code-row">
                    <pre><code>GET  /users        → список
POST /users        → создать
PUT  /users/1      → обновить #1
DELETE /users/1    → удалить #1</code></pre>
                </div>
            `,
        },

        // ───────────────────────── 3. Python и асинхронность ─────────────────────────
        {
            id: 3,
            head: 'Python и асинхронность',
            content: `
                <div class="diagram diagram--sync">
                    <div class="diagram__col-label">Синхронно</div>
                    <div class="diagram__track">
                        <div class="diagram__block" style="width:30%">Задача A</div>
                        <div class="diagram__block" style="width:30%">Задача B</div>
                        <div class="diagram__block" style="width:30%">Задача C</div>
                    </div>
                    <div class="diagram__time">время →</div>
                </div>

                <div class="diagram diagram--async">
                    <div class="diagram__col-label">Асинхронно</div>
                    <div class="diagram__track">
                        <div class="diagram__block diagram__block--a" style="width:30%">A</div>
                        <div class="diagram__block diagram__block--b" style="width:30%">B</div>
                        <div class="diagram__block diagram__block--c" style="width:30%">C</div>
                        <div class="diagram__block diagram__block--a" style="width:30%">A ждёт</div>
                        <div class="diagram__block diagram__block--b" style="width:30%">B ждёт</div>
                    </div>
                    <div class="diagram__time">время →</div>
                </div>

                <pre><code>async def get_users():
    return await db.fetch_all()</code></pre>
                <p class="pres-note">Пока один запрос ждёт БД — сервер обслуживает другие. Так Vavilon API держит сотни соединений.</p>
            `,
        },

        // ───────────────────────── 4. Функции и классы ─────────────────────────
        {
            id: 4,
            head: 'Функции и классы',
            content: `
                <div class="pres-grid pres-grid--2">
                    <div class="pres-card">
                        <div class="pres-card__title">def — функция</div>
                        <pre><code>def greet(name):
    return f"Привет, {name}"</code></pre>
                        <div class="diagram diagram--fn">
                            <div class="diagram__box diagram__box--small">вход<br>name</div>
                            <div class="diagram__arrow">→</div>
                            <div class="diagram__box diagram__box--small diagram__box--process">def</div>
                            <div class="diagram__arrow">→</div>
                            <div class="diagram__box diagram__box--small diagram__box--out">выход<br>строка</div>
                        </div>
                    </div>
                    <div class="pres-card pres-card--accent">
                        <div class="pres-card__title">class — шаблон объекта</div>
                        <pre><code>class User:
    def __init__(self, name):
        self.name = name
    def hello(self):
        return f"Я {self.name}"</code></pre>
                        <div class="diagram diagram--cls">
                            <div class="diagram__cls">class User</div>
                            <div class="diagram__arrow">↓ создаём</div>
                            <div class="diagram__instances">
                                <span>User("Аня")</span>
                                <span>User("Боб")</span>
                            </div>
                        </div>
                    </div>
                </div>
                <p class="pres-note">Маршруты в FastAPI — это <b>функции</b>, а модели данных — <b>классы</b>.</p>
            `,
        },

        // ───────────────────────── 5. Vavilon API ─────────────────────────
        {
            id: 5,
            head: 'Библиотека Vavilon API',
            content: `
                <div class="diagram diagram--arch">
                    <div class="diagram__layer">Браузер / клиент</div>
                    <div class="diagram__arrow">↓ HTTP</div>
                    <div class="diagram__layer diagram__layer--accent">Vavilon API (обёртка)</div>
                    <div class="diagram__arrow">↓</div>
                    <div class="diagram__layer">FastAPI</div>
                    <div class="diagram__arrow">↓</div>
                    <div class="diagram__layer">Python + Pydantic</div>
                </div>

                <pre><code>from vavilon import Vavilon

app = Vavilon()

@app.get("/")
def home():
    return {"hello": "world"}</code></pre>

                <div class="pres-grid pres-grid--3">
                    <div class="pres-card pres-card--mini">Быстрые маршруты</div>
                    <div class="pres-card pres-card--mini">Валидация Pydantic</div>
                    <div class="pres-card pres-card--mini">Swagger из коробки</div>
                </div>
            `,
        },

        // ───────────────────────── 6. HTML-теги ─────────────────────────
        {
            id: 6,
            head: 'Простые HTML-теги',
            content: `
                <div class="diagram diagram--tree">
                    <div class="diagram__node">html</div>
                    <div class="diagram__children">
                        <div class="diagram__node">head</div>
                        <div class="diagram__node">body</div>
                    </div>
                    <div class="diagram__children diagram__children--deep">
                        <div class="diagram__node">h1</div>
                        <div class="diagram__node">p</div>
                        <div class="diagram__node">ul → li</div>
                        <div class="diagram__node">a</div>
                        <div class="diagram__node">button</div>
                    </div>
                </div>

                <pre><code>&lt;h1&gt;Vavilon API&lt;/h1&gt;
&lt;p&gt;Создаём реальные сайты&lt;/p&gt;
&lt;button&gt;Начать&lt;/button&gt;</code></pre>
                <p class="pres-note">HTML — структура. CSS — красота. JavaScript — логика.</p>
            `,
        },

        // ───────────────────────── 7. Шаблонизаторы ─────────────────────────
        {
            id: 7,
            head: 'Шаблонизаторы',
            content: `
                <p class="pres-lead">Шаблонизатор — это «форма» для HTML, в которую подставляются данные.</p>

                <div class="diagram diagram--tpl">
                    <div class="diagram__box diagram__box--tpl">
                        <div class="diagram__tpl-title">Шаблон (template)</div>
                        <pre><code>&lt;h1&gt;{{ title }}&lt;/h1&gt;
&lt;p&gt;Привет, {{ user.name }}!&lt;/p&gt;
{% for item in items %}
  &lt;li&gt;{{ item }}&lt;/li&gt;
{% endfor %}</code></pre>
                    </div>
                    <div class="diagram__arrow diagram__arrow--big">+ данные</div>
                    <div class="diagram__box diagram__box--data">
                        <div class="diagram__tpl-title">Данные (context)</div>
                        <pre><code>{
  "title": "Vavilon",
  "user": {"name": "Аня"},
  "items": ["A", "B"]
}</code></pre>
                    </div>
                </div>

                <div class="diagram__arrow diagram__arrow--center">↓ рендер</div>

                <div class="diagram__box diagram__box--out-full">
                    <div class="diagram__tpl-title">Готовый HTML</div>
                    <pre><code>&lt;h1&gt;Vavilon&lt;/h1&gt;
&lt;p&gt;Привет, Аня!&lt;/p&gt;
&lt;li&gt;A&lt;/li&gt;
&lt;li&gt;B&lt;/li&gt;</code></pre>
                </div>

                <div class="pres-grid pres-grid--3">
                    <div class="pres-card pres-card--mini">Jinja2 — Python</div>
                    <div class="pres-card pres-card--mini">EJS / Handlebars — JS</div>
                    <div class="pres-card pres-card--mini">Blade / Twig — PHP</div>
                </div>

                <p class="pres-note">FastAPI и Vavilon API используют <b>Jinja2</b>: один шаблон → разные страницы для разных пользователей.</p>
            `,
        },
    ];
}