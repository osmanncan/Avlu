import { wideSizes } from "./ui";
import { LuImages, LuPlus } from "react-icons/lu";
import { useEffect, useState } from "react";
import { projects, type Project } from "./data";
import { Arrow, Logo, Photo, Modal, pad, useSwipe } from "./ui";
type Open = (project: Project, index: number) => void;
export function Hero({
  index,
  step,
  open,
}: {
  index: number;
  step: (n: number) => void;
  open: Open;
}) {
  const project = projects[index];
  const [a, b, c, d] = project.sides;
  const swipe = useSwipe(step);
  return (
    <div id="top">
      <div className="stage">
        <header>
          <a className="identity" href="#top" aria-label="Avlu ana sayfa">
            <Logo />
            AVLU
          </a>
          <nav>
            <a href="#projects">Projeler</a>
            <a href="#studio">Stüdyo</a>
            <a className="desktop" href="#materials">
              Yüzeyler
            </a>
          </nav>
          <a href="#contact">
            İletişim <Arrow turn={-45} />
          </a>
        </header>
        <h1>
          Avlu Mimarlık<sup aria-hidden="true">✳</sup>
        </h1>
        <div id="frames" {...swipe}>
          {[a, b, project.photos[0].id, c, d].map((id, i) => (
            <button
              className="frame"
              key={i}
              onClick={() =>
                i === 2 ? open(project, 0) : step(Math.sign(i - 2))
              }
              aria-label={
                i === 2
                  ? "Galeriyi aç"
                  : i < 2
                    ? "Önceki projeyi göster"
                    : "Sonraki projeyi göster"
              }
            >
              <Photo
                key={id}
                id={id}
                alt={i === 2 ? project.name : ""}
                priority={i === 2}
                sizes={i === 2 ? "100vw" : "(max-width:700px) 26vw, 20vw"}
              />
            </button>
          ))}
        </div>
        <div className="bar">
          <div className="meta" aria-live="polite">
            <span className="num">
              {pad(index + 1)} / {pad(projects.length)}
            </span>
            <i />
            <b>{project.name}</b>
          </div>
          <a className="scroll" href={"#" + project.id}>
            <Arrow turn={90} />
            Aşağı kaydır
          </a>
          <div className="controls">
            <button aria-label="Önceki proje" onClick={() => step(-1)}>
              <Arrow turn={180} />
            </button>
            <button aria-label="Sonraki proje" onClick={() => step(1)}>
              <Arrow />
            </button>
          </div>
        </div>
        <div className="caption">
          <h2>{project.name}</h2>
          <p>{project.place}</p>
        </div>
      </div>
    </div>
  );
}
export function ProjectIndex() {
  return (
    <section id="projects">
      <div className="label">Proje dizini &nbsp; / &nbsp; 2023–2026</div>
      <h2 className="heading">Seçili projeler</h2>
      <div id="index">
        {projects.map((p, i) => (
          <a key={p.id} href={"#" + p.id}>
            <small>{pad(i + 1)}</small>
            <Photo id={p.photos[0].id} sizes="120px" />
            <strong>{p.name}</strong>
            <small>{p.place}</small>
            <span className="project-arrow">
              <Arrow />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
export function Story({ project: p, open }: { project: Project; open: Open }) {
  const [one, two, closing] = p.description;
  function zoom(i: number) {
    const photo = p.photos[i];
    return (
      <button
        className="zoom"
        onClick={() => open(p, i)}
        aria-label={"Büyüt — " + photo.alt}
      >
        <Photo
          {...photo}
          sizes={
            i === 3
              ? wideSizes
              : i === 1
                ? "(max-width:700px) 100vw, 60vw"
                : "(max-width:700px) 75vw, 35vw"
          }
        />
        <span className="zoom-plus" aria-hidden="true">
          <LuPlus strokeWidth={1.7} />
        </span>
      </button>
    );
  }
  return (
    <article id={p.id} aria-labelledby={p.id + "-name"}>
      <div className="cover">
        <div>
          <Photo {...p.photos[0]} />
          <h2 className="heading">{p.name}</h2>
        </div>
      </div>
      <div className="essay">
        <div>
          <div className="label">{p.place}</div>
          <h3 id={p.id + "-name"}>{p.name}</h3>
          <span>{p.category}</span>
          <br />
          <button className="jump" onClick={() => open(p, 0)}>
            <LuImages aria-hidden="true" strokeWidth={1.6} />
            Galeriyi aç
          </button>
        </div>
        <div>
          <p>{one}</p>
          <p>{two}</p>
        </div>
      </div>
      <div className="spread">
        {[1, 2].map((i) => (
          <figure key={i}>
            {zoom(i)}
            <figcaption>
              <span>
                {pad(i)} / {p.photos[i].alt}
              </span>
              {i === 1 && <span>{p.name}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="wide">{zoom(3)}</div>
      <div className="closing">
        <div className="label">03 / {p.photos[3].alt}</div>
        <p>{closing}</p>
      </div>
    </article>
  );
}
export function Gallery({
  project,
  initial,
  close,
}: {
  project: Project;
  initial: number;
  close: () => void;
}) {
  const [idx, set] = useState(initial);
  const count = project.photos.length;
  const move = (n: number) => set((i) => (i + n + count) % count);
  const swipe = useSwipe(move);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [count]);
  const photo = project.photos[idx];
  return (
    <Modal id="gallery" label="Proje galerisi" close={close}>
      <div className="lightbox" {...swipe}>
        <Photo {...photo} full priority />
      </div>
      <div className="viewer">
        <span aria-live="polite">
          {pad(idx + 1)} / {pad(count)}　{project.name}
          {idx > 0 && " · " + photo.alt}
        </span>
        <button onClick={() => move(-1)} aria-label="Önceki fotoğraf">
          <Arrow turn={180} />
        </button>
        <button onClick={() => move(1)} aria-label="Sonraki fotoğraf">
          <Arrow />
        </button>
      </div>
    </Modal>
  );
}
