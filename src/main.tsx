import { LuMenu } from "react-icons/lu";
import { useState, useEffect, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { projects, type Project } from "./data";
import { studio } from "./contactData";
import { Contact, Profile } from "./Contact";
import { Hero, Story, Gallery, ProjectIndex } from "./Projects";
import { Studio } from "./Studio";
import { Modal, Logo, Arrow } from "./ui";
import { useMotion } from "./motion";
import "./style.css";

const sections = [
  ["projects", "Projeler"],
  ["materials", "Yüzeyler"],
  ["studio", "Stüdyo"],
  ["process", "Süreç"],
  ["contact", "İletişim"],
];
function Footer() {
  return (
    <footer id="footer">
      <div className="footer-links">
        <div className="location">
          <Logo />
          <span>İstanbul, Türkiye</span>
        </div>
        <div>
          <h2>Projeler</h2>
          {projects.map((p) => (
            <a key={p.id} href={"#" + p.id}>
              {p.name}
            </a>
          ))}
        </div>
        <div>
          <h2>Ofis</h2>
          {sections.slice(1).map(([id, name]) => (
            <a key={id} href={"#" + id}>
              {name}
            </a>
          ))}
        </div>
      </div>
      <a href="#top" className="wordmark">
        Avlu Mimarlık
      </a>
      <div className="bottom">
        <span>© 2026 Avlu Mimarlık</span>
        <a href="#top">
          Başa dön <Arrow turn={-90} />
        </a>
      </div>
    </footer>
  );
}
function App() {
  const [index, select] = useState(0);
  const [menu, setMenu] = useState(false);
  const [gallery, setGallery] = useState<{
    project: Project;
    initial: number;
  } | null>(null);
  const [hash, setHash] = useState(location.hash);
  const profile = studio.profiles.find((p) => "#" + p.slug === hash);
  const current = projects[index];
  const step = (n: number) =>
    select((i) => (i + n + projects.length) % projects.length);
  const open = (project: Project, initial: number) =>
    setGallery({ project, initial });
  useMotion(current.id);
  useEffect(() => {
    const sync = () => setHash(location.hash);
    window.addEventListener("hashchange", sync);
    const anchor = document.getElementById(location.hash.slice(1));
    if (anchor) anchor.scrollIntoView({ behavior: "instant" });
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (
        menu ||
        gallery ||
        profile ||
        scrollY > 30 ||
        e.altKey ||
        e.metaKey ||
        e.ctrlKey
      )
        return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [menu, gallery, profile]);
  return (
    <>
      <a className="skip" href="#projects">
        Projelere geç
      </a>
      <main>
        <Hero {...{ index, step, open }} />
        <div id="feature">
          <Story project={current} open={open} />
        </div>
        <ProjectIndex />
        <div id="stories">
          {projects
            .filter((p) => p !== current)
            .map((p) => (
              <Story key={p.id} project={p} open={open} />
            ))}
        </div>
        <Studio />
        <Contact />
      </main>
      <Footer />
      <div id="dock" hidden>
        <button aria-haspopup="dialog" onClick={() => setMenu(true)}>
          Menü <LuMenu aria-hidden="true" />
        </button>
        <a href="#top" aria-label="Başa dön">
          <Arrow turn={-90} />
        </a>
      </div>
      {menu && (
        <Modal id="menu" label="Sayfa menüsü" close={() => setMenu(false)}>
          {[["top", "Ana sayfa"], ...sections].map(([id, title]) => (
            <a href={"#" + id} key={id} onClick={() => setMenu(false)}>
              {title}
            </a>
          ))}
        </Modal>
      )}
      {gallery && <Gallery {...gallery} close={() => setGallery(null)} />}
      {profile && (
        <Modal
          id="social"
          label={profile.name}
          close={() => {
            history.replaceState(null, "", "#contact");
            setHash("#contact");
          }}
        >
          <Profile profile={profile} />
        </Modal>
      )}
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
