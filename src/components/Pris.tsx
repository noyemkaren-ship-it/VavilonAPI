import { getPres } from "../data/getPres.ts";
import { useState } from "react";

export default function Pris() {
    const pris = getPres();
    const [index, setIndex] = useState(0);
    const slide = pris[index];

    const prev = () => index > 0 && setIndex(index - 1);
    const next = () => index < pris.length - 1 && setIndex(index + 1);

    return (
        <section className="pris">
            <div className="pris__counter">
                Слайд {index + 1} из {pris.length}
            </div>

            <h1 className="pris__title">{slide.head}</h1>

            <div
                className="pris__body"
                dangerouslySetInnerHTML={{ __html: slide.content }}
            />

            <div className="pris__nav">
                <button
                    className="pris__btn"
                    onClick={prev}
                    disabled={index === 0}
                >
                    ← Назад
                </button>
                <button
                    className="pris__btn pris__btn--primary"
                    onClick={next}
                    disabled={index === pris.length - 1}
                >
                    Вперёд →
                </button>
            </div>
        </section>
    );
}