import { useEffect, useRef, useState, type FormEvent } from "react";
import { MUNICIPALITIES, SITE } from "../data/site";
import { SERVICE_ORDER, SERVICES } from "../data/services";
import { trackEvent } from "../utils/analytics";

interface QuoteFormProps {
  preselectedService?: string;
}

export function QuoteForm({ preselectedService = "" }: QuoteFormProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const [nombre, setNombre] = useState("");
  const [tel, setTel] = useState("");
  const [mail, setMail] = useState("");
  const [muni, setMuni] = useState("");
  const [serv, setServ] = useState(preselectedService);
  const [desc, setDesc] = useState("");
  const [gotcha, setGotcha] = useState("");
  const [ok, setOk] = useState(false);
  const [status, setStatus] = useState<{
    type: "" | "ok" | "err";
    text: string;
  }>({ type: "", text: "" });

  useEffect(() => {
    if (preselectedService) {
      setServ(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus({ type: "", text: "" });

    if (gotcha.trim()) return;

    const cleanNombre = nombre.trim();
    const cleanTel = tel.trim().replace(/[\s\-().]/g, "");
    const cleanMail = mail.trim();
    const cleanDesc = desc.trim();

    const invalid =
      cleanNombre.length < 3 ||
      !/^(\+?57)?3\d{9}$|^\+?\d{7,12}$/.test(cleanTel) ||
      (cleanMail !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanMail)) ||
      !muni ||
      !serv ||
      cleanDesc.length < 10 ||
      !ok;

    if (invalid) {
      setStatus({
        type: "err",
        text: "Revise los campos obligatorios: nombre, teléfono válido, municipio, servicio, descripción (mín. 10 caracteres) y la autorización de datos.",
      });
      formRef.current?.reportValidity();
      return;
    }

    const body = `Nombre: ${cleanNombre}\nTeléfono: ${tel.trim()}\nCorreo: ${
      cleanMail || "—"
    }\nMunicipio: ${muni}\nServicio: ${serv}\n\n${cleanDesc}`;

    const href = `mailto:${SITE.mail}?subject=${encodeURIComponent(
      `Solicitud de cotización: ${serv}`
    )}&body=${encodeURIComponent(body)}`;

    trackEvent("generate_lead", { service: serv, municipality: muni });

    setStatus({
      type: "ok",
      text: "Gracias. Su solicitud está lista; se abrirá su aplicación de correo para enviarla.",
    });
    window.location.href = href;
  };

  return (
    <form
      ref={formRef}
      className="form rv"
      id="form"
      noValidate
      aria-label="Formulario de cotización"
      onSubmit={handleSubmit}
    >
      <div className="fld">
        <label htmlFor="f-n">Nombre *</label>
        <input
          id="f-n"
          name="nombre"
          autoComplete="name"
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </div>

      <div className="fld">
        <label htmlFor="f-t">Teléfono *</label>
        <input
          id="f-t"
          name="tel"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          value={tel}
          onChange={(e) => setTel(e.target.value)}
        />
      </div>

      <div className="fld full">
        <label htmlFor="f-m">Correo electrónico</label>
        <input
          id="f-m"
          name="mail"
          type="email"
          autoComplete="email"
          value={mail}
          onChange={(e) => setMail(e.target.value)}
        />
      </div>

      <div className="fld">
        <label htmlFor="f-mu">Municipio *</label>
        <select
          id="f-mu"
          name="muni"
          required
          value={muni}
          onChange={(e) => setMuni(e.target.value)}
        >
          <option value="">Seleccione…</option>
          {MUNICIPALITIES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="fld">
        <label htmlFor="f-sv">Servicio de interés *</label>
        <select
          id="f-sv"
          name="serv"
          required
          value={serv}
          onChange={(e) => setServ(e.target.value)}
        >
          <option value="">Seleccione…</option>
          {SERVICE_ORDER.map((slug) => (
            <option key={slug} value={SERVICES[slug].n}>
              {SERVICES[slug].n}
            </option>
          ))}
        </select>
      </div>

      <div className="fld full">
        <label htmlFor="f-d">Descripción de la necesidad *</label>
        <textarea
          id="f-d"
          name="desc"
          required
          minLength={10}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>

      <input
        className="hp"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={gotcha}
        onChange={(e) => setGotcha(e.target.value)}
      />

      <label className="consent full">
        <input
          type="checkbox"
          name="ok"
          required
          checked={ok}
          onChange={(e) => setOk(e.target.checked)}
        />
        <span>
          Autorizo el tratamiento de mis datos personales para gestionar esta
          solicitud, conforme a la política de privacidad (por aprobar por la
          empresa). *
        </span>
      </label>

      <div className="full">
        <button className="btn black" type="submit" id="send">
          Enviar solicitud
        </button>
      </div>

      <p
        className={`status full${status.type ? ` ${status.type}` : ""}`}
        id="status"
        role="status"
        aria-live="polite"
      >
        {status.text}
      </p>

      <p className="fnote full" style={{ color: "var(--mute-l)" }}>
        Al enviar se abrirá su aplicación de correo con la solicitud lista para Elite
        Securitys. El envío automático se activará al definir el correo o sistema
        receptor.
      </p>
    </form>
  );
}
