import { wideSizes } from "./ui";
import { LuCheck, LuPlus, LuMinus } from "react-icons/lu";
import { useState } from "react";
import { Photo, pad } from "./ui";
import { samples, steps } from "./data";
export function Studio() {
  const [sample, choose] = useState(0);
  const [step, setStep] = useState(0);
  const [name, , picture, description] = samples[sample];
  const active = steps[step];
  return (
    <>
      <section id="materials">
        <div className="label">Malzeme arşivi</div>
        <div className="materialLayout">
          <div>
            <h2 className="heading">Yüzeyler</h2>
            <div id="samples">
              {samples.map(([label, color], i) => (
                <button
                  key={label}
                  aria-pressed={sample === i}
                  onClick={() => choose(i)}
                >
                  <i style={{ background: color }} />
                  {label}
                  {sample === i && <LuCheck aria-hidden="true" />}
                </button>
              ))}
            </div>
            <p id="texture" aria-live="polite">
              {description}
            </p>
          </div>
          <div className="sampleImage">
            <Photo
              key={picture}
              id={picture}
              alt={name + " yüzeyi"}
              sizes="600px"
            />
          </div>
        </div>
      </section>
      <section id="studio">
        <div className="label">Stüdyo &nbsp; / &nbsp; İstanbul</div>
        <h2 className="heading">
          Çizimden önce
          <br />
          arazide.
        </h2>
        <div className="wide">
          <Photo
            id="30"
            sizes={wideSizes}
            alt="Avlu stüdyosunda proje masası"
          />
        </div>
        <div className="essay">
          <div className="label">Avlu Mimarlık</div>
          <div>
            <p>
              İlk görüşmeye bir eskiz defteriyle gidiyoruz. Sabah kahvesinin
              nerede içildiğini, yazın hangi odanın fazla ısındığını, misafir
              geldiğinde masanın nereye taşındığını soruyoruz.
            </p>
            <p>
              İstanbul’daki stüdyomuzda konut, iç mekân ve küçük ölçekli
              konaklama projeleri tasarlıyoruz. İlk arazi ziyaretinden
              şantiyedeki son malzeme kararına kadar aynı ekiple çalışıyoruz.
            </p>
          </div>
        </div>
      </section>
      <section id="process">
        <div>
          <div className="label">Çalışma biçimimiz</div>
          <h2 className="heading">Süreç</h2>
          <figure>
            <Photo
              id={active.photo}
              key={active.photo}
              alt={active.caption}
              sizes="(max-width:700px) 90vw, 42vw"
            />
            <figcaption>{active.caption}</figcaption>
          </figure>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <details
              key={s.title}
              name="process"
              open={step === i}
              onToggle={(e) => {
                if (e.currentTarget.open) setStep(i);
              }}
            >
              <summary>
                <span>
                  {pad(i + 1)} &nbsp; {s.title}
                </span>
                <LuPlus aria-hidden="true" className="expand" />
                <LuMinus aria-hidden="true" className="collapse" />
              </summary>
              <p>{s.body}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
