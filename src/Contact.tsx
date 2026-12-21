import { FaInstagram, FaPinterest, FaLinkedin } from "react-icons/fa6";
import { useState, type FormEvent } from "react";
import { studio, validate, type Errors, type Inquiry } from "./contactData";
import { Arrow, Photo } from "./ui";

const initial: Inquiry = { name: "", email: "", topic: "", message: "" };
const socialIcons: Record<string, typeof FaInstagram> = {
  instagram: FaInstagram,
  pinterest: FaPinterest,
  linkedin: FaLinkedin,
};
function ContactForm() {
  const [input, setInput] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const invalid = validate(input);
    setErrors(invalid);
    const first = Object.keys(invalid)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>("#field-" + first)?.focus();
      return;
    }
    setDone(true);
    setInput(initial);
  }
  function field(key: keyof Inquiry) {
    return {
      id: "field-" + key,
      value: input[key],
      required: true,
      "aria-invalid": !!errors[key],
      "aria-describedby": errors[key] ? key + "-error" : undefined,
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => {
        setInput({ ...input, [key]: e.target.value });
        setErrors({ ...errors, [key]: undefined });
      },
    };
  }
  const error = (key: keyof Inquiry) =>
    errors[key] && (
      <small role="alert" id={key + "-error"}>
        {errors[key]}
      </small>
    );
  if (done)
    return (
      <div className="confirmation">
        <h3 role="status">Form doğrulandı.</h3>
        <p>Bu bir demo. Mesajınız gönderilmedi ve bilgileriniz kaydedilmedi.</p>
        <button className="jump" autoFocus onClick={() => setDone(false)}>
          Yeni mesaj yaz <Arrow />
        </button>
      </div>
    );
  return (
    <form onSubmit={submit} noValidate autoComplete="off">
      <label>
        Ad soyad
        <input
          {...field("name")}
          placeholder="Adınız ve soyadınız"
          maxLength={90}
        />
        {error("name")}
      </label>
      <label>
        E-posta
        <input
          {...field("email")}
          placeholder="ad@ornek.com"
          type="email"
          maxLength={200}
        />
        {error("email")}
      </label>
      <label>
        Konu
        <select {...field("topic")}>
          <option value="">Konu seçin</option>
          {["Mimari proje", "İç mimarlık", "İş birliği", "Genel bilgi"].map(
            (t) => (
              <option key={t}>{t}</option>
            ),
          )}
        </select>
        {error("topic")}
      </label>
      <label>
        Mesaj
        <textarea
          {...field("message")}
          placeholder="Projenizden kısaca bahsedin…"
          rows={4}
          maxLength={1500}
        />
        {error("message")}
      </label>
      <div className="send">
        <p>Demo formu · Mesajlar iletilmez.</p>
        <button type="submit">
          Gönder <Arrow turn={-45} />
        </button>
      </div>
    </form>
  );
}
export function Contact() {
  return (
    <section id="contact">
      <div className="label">İletişim</div>
      <h2 className="heading">Bir projeniz mi var?</h2>
      <div className="contact-grid">
        <div className="info">
          <h3>İstanbul ofisi</h3>
          <address>
            {studio.address}
            <br />
            {studio.city}
          </address>
          <p>
            {studio.email}
            <br />
            {studio.phone}
          </p>
          <div className="social">
            {studio.profiles.map((p) => {
              const Icon = socialIcons[p.slug];
              return (
                <a
                  key={p.slug}
                  href={"#" + p.slug}
                  title={p.name}
                  aria-label={p.name}
                  aria-haspopup="dialog"
                >
                  <Icon aria-hidden="true" />
                </a>
              );
            })}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
export function Profile({
  profile,
}: {
  profile: (typeof studio.profiles)[number];
}) {
  return (
    <div className="profile">
      <div className="label">{profile.name}</div>
      <h2>{profile.handle}</h2>
      <div>
        {profile.images.map((id, i) => (
          <Photo
            key={id}
            id={id}
            sizes="260px"
            alt={"Avlu Mimarlık seçkisi " + (i + 1)}
          />
        ))}
      </div>
    </div>
  );
}
