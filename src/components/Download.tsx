import { useState } from "react";

export default function Download({
  fileUrl = "/archive.zip",
  fileName = "archive.zip",
}) {
  const [status, setStatus] = useState("idle"); // 'idle' | 'downloading' | 'done'

  const statusText = {
    idle: "Ждём вашей установки",
    downloading: "Начинаем скачивание...",
    done: "Спасибо за установку!",
  };

  const handleDownload = () => {
    if (status === "downloading") return;

    setStatus("downloading");

    setTimeout(() => {
      setStatus("done");
    }, 1000);
  };

  return (
    <section className="download">
      <h1>Установка</h1>
      <p className="download__status">{statusText[status]}</p>

      <a
        href={fileUrl}
        download={fileName}
        onClick={handleDownload}
        aria-disabled={status === "downloading"}
        className={`download__btn ${status === "done" ? "download__btn--done" : ""}`}
      >
        {status === "done" ? "Скачать снова" : "Установить"}
      </a>
    </section>
  );
}
