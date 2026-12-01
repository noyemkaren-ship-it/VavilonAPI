export default function Home({
  title = "Vavilon API",
  subtitle = "Главная страница",
  description = "Проект для создания реальных сайтов и написания реальной бизнес-логики",
}) {
  return (
    <main className="home">
      <header className="home__header">
        <span className="home__badge">{subtitle}</span>
        <h1 className="home__title">{title}</h1>
      </header>

      <p className="home__description">{description}</p>
    </main>
  );
}
