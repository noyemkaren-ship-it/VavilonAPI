import { useState } from "react";

interface Lesson {
  id: string;
  title: string;
  tag: string;
  body: string;
  task: string;
}

const lessons: Lesson[] = [
  {
    id: "def",
    title: "Функции: def",
    tag: "Основы",
    body: `
      <p><b>Функция</b> — это именованный блок кода, который можно вызывать сколько угодно раз. В Python функции объявляются ключевым словом <code>def</code>.</p>
      <pre><code>def greet(name):
    return f"Привет, {name}!"

print(greet("Мир"))  # Привет, Мир!</code></pre>
      <p>Из чего состоит объявление:</p>
      <ul>
        <li><code>def</code> — ключевое слово</li>
        <li><code>greet</code> — имя функции</li>
        <li><code>(name)</code> — параметры (аргументы)</li>
        <li><code>:</code> — двоеточие открывает тело</li>
        <li><code>return</code> — что функция вернёт</li>
      </ul>
      <p><b>Параметры по умолчанию</b> задаются прямо в скобках:</p>
      <pre><code>def power(base, exp=2):
    return base ** exp

power(3)     # 9
power(3, 3)  # 27</code></pre>
      <p><b>Важно:</b> тело функции выделяется отступом (4 пробела). Без отступа Python выдаст ошибку <code>IndentationError</code>.</p>
    `,
    task: "Напиши функцию <code>square(n)</code>, которая возвращает квадрат числа. Вызови её для 5 и 12.",
  },
  {
    id: "class",
    title: "Классы: class",
    tag: "ООП",
    body: `
      <p><b>Класс</b> — это шаблон для создания объектов. Объект хранит данные (<i>атрибуты</i>) и умеет выполнять действия (<i>методы</i>).</p>
      <pre><code>class User:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    def hello(self):
        return f"Меня зовут {self.name}, мне {self.age}"

u = User("Алиса", 20)
print(u.hello())  # Меня зовут Алиса, мне 20</code></pre>
      <p>Разбор:</p>
      <ul>
        <li><code>class User:</code> — объявление класса</li>
        <li><code>__init__</code> — конструктор, вызывается при создании объекта</li>
        <li><code>self</code> — ссылка на сам объект (первый аргумент каждого метода)</li>
        <li><code>self.name = name</code> — сохранение атрибута</li>
      </ul>
      <p><b>Наследование</b> позволяет переиспользовать код:</p>
      <pre><code>class Admin(User):
    def ban(self, other):
        return f"{self.name} забанил {other.name}"</code></pre>
    `,
    task: "Создай класс <code>Book</code> с полями <code>title</code> и <code>author</code> и методом <code>info()</code>, который возвращает строку «Название — Автор».",
  },
  {
    id: "combine",
    title: "def + class вместе",
    tag: "Практика",
    body: `
      <p>Функции и классы отлично работают в паре. Часто методы класса вызывают внешние функции или другие методы.</p>
      <pre><code>def validate_email(email):
    return "@" in email

class Account:
    def __init__(self, email):
        self.email = email
        self.active = False

    def activate(self):
        if validate_email(self.email):
            self.active = True
            return "Аккаунт активирован"
        return "Некорректный email"

acc = Account("user@mail.ru")
print(acc.activate())  # Аккаунт активирован</code></pre>
      <p>Так устроен и <b>Vavilon API</b>: маршруты — это функции, а данные запроса и ответа — объекты классов (модели).</p>
      <pre><code>class UserModel:
    def __init__(self, name):
        self.name = name

@app.get("/user")
def get_user():
    return UserModel("Алиса")</code></pre>
    `,
    task: "Сделай класс <code>Calculator</code> с методом <code>add(a, b)</code> и функцией <code>is_even(n)</code>. Проверь: калькулятор складывает, функция проверяет чётность.",
  },
];

export default function Teach() {
  const [openId, setOpenId] = useState<string | null>(lessons[0].id);

  return (
    <section className="teach">
      <header className="teach__header">
        <h1>Обучающая информация</h1>
        <p className="teach__lead">
          Короткие уроки по Python: функции <code>def</code>, классы <code>class</code> и как они
          работают вместе в Vavilon API.
        </p>
      </header>

      <div className="teach__list">
        {lessons.map((lesson) => {
          const isOpen = openId === lesson.id;
          return (
            <article
              key={lesson.id}
              className={`lesson ${isOpen ? "lesson--open" : ""}`}
            >
              <button
                className="lesson__head"
                onClick={() => setOpenId(isOpen ? null : lesson.id)}
                aria-expanded={isOpen}
              >
                <span className="lesson__tag">{lesson.tag}</span>
                <span className="lesson__title">{lesson.title}</span>
                <span className="lesson__toggle">{isOpen ? "−" : "+"}</span>
              </button>

              {isOpen && (
                <div className="lesson__content">
                  <div
                    className="lesson__body"
                    dangerouslySetInnerHTML={{ __html: lesson.body }}
                  />

                  <div className="lesson__task">
                    <span className="lesson__task-label">Задание</span>
                    <p dangerouslySetInnerHTML={{ __html: lesson.task }} />
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <footer className="teach__footer">
        <h2>Куда дальше?</h2>
        <p>
          Освоил <code>def</code> и <code>class</code> — переходи к
          <a href="#" onClick={(e) => e.preventDefault()}> презентации</a>, где разбирается HTTP,
          асинхронность и устройство Vavilon API на FastAPI.
        </p>
      </footer>
    </section>
  );
}