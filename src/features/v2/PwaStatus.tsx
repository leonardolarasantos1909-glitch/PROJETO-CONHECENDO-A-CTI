import { useEffect, useState } from "react";

export function PwaStatus({ available = true }: { available?: boolean }) {
  const [waiting, setWaiting] = useState<ServiceWorker | null>(null);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!import.meta.env.PROD || !("serviceWorker" in navigator)) return;
    let active = true;
    let registration: ServiceWorkerRegistration | undefined;
    const inspect = () => {
      if (!registration || !active) return;
      if (registration.waiting) setWaiting(registration.waiting);
      const candidate = registration.installing;
      if (candidate)
        candidate.addEventListener("statechange", () => {
          if (
            active &&
            candidate.state === "installed" &&
            navigator.serviceWorker.controller
          )
            setWaiting(candidate);
        });
    };
    void navigator.serviceWorker
      .register("/sw.js", { updateViaCache: "none" })
      .then((value) => {
        if (!active) return;
        registration = value;
        inspect();
        registration.addEventListener("updatefound", inspect);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
      registration?.removeEventListener("updatefound", inspect);
    };
  }, []);

  if (!available) return null;
  if (error)
    return (
      <p role="status" className="v2-update">
        O navegador bloqueou a preparação do cache offline.
      </p>
    );
  if (!waiting) return null;
  return (
    <div className="v2-update" role="status">
      <p>
        Nova versão disponível. Abra a atualização quando concluir a atividade
        atual.
      </p>
      <button
        className="secondary"
        disabled={updating}
        type="button"
        onClick={() => {
          setUpdating(true);
          navigator.serviceWorker.addEventListener(
            "controllerchange",
            () => location.reload(),
            { once: true },
          );
          waiting.postMessage({ type: "ACTIVATE_CTI_UPDATE" });
        }}
      >
        {updating ? "Atualizando…" : "Atualizar aplicativo"}
      </button>
    </div>
  );
}
