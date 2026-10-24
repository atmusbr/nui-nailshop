import isBrowser from "@utils/isBrowser";

if (import.meta.env.DEV && isBrowser()) {
  const RESOURCE = "nailshop";
  const THEME_URL = "https://cdn.atmus.dev.br/theme.json";
  const BACKGROUND_URL = "https://cdn.atmus.dev.br/background-customize.jpg";
  const FAVICON_URL = "https://cdn.atmus.dev.br/favicon.png";

  window.GetParentResourceName ??= () => RESOURCE;

  const realFetch = window.fetch.bind(window);
  let themeCache;
  const getTheme = async () => {
    if (themeCache) return themeCache;
    try {
      const response = await realFetch(THEME_URL);
      themeCache = await response.json();
    } catch (error) {
      console.warn("[mock] usando tema padrão", error);
      themeCache = {};
    }
    return themeCache;
  };

  const callbacks = {
    Theme: () => getTheme(),
    Apply: (body) => {
      console.log("[mock] Apply", body);
      return {};
    },
    Remove: (body) => {
      console.log("[mock] Remove", body);
      return {};
    },
    Close: (body) => {
      console.log("[mock] Close", body);
      return {};
    },
    Notify: (body) => {
      console.log(
        `[mock] Notify (${body?.Color ?? "amarelo"})`,
        body?.Message ?? "",
      );
      return {};
    },
  };

  window.fetch = async (input, init) => {
    const url = typeof input === "string" ? input : (input?.url ?? "");
    const match = new RegExp(
      `^https?://(?:${RESOURCE}|vrp|nui-fallback)/(.+)$`,
    ).exec(url);
    if (!match) return realFetch(input, init);

    let body = {};
    try {
      if (init?.body) body = JSON.parse(init.body);
    } catch {
      /* noop */
    }
    const handler = callbacks[match[1]];
    const data = handler ? await handler(body) : {};
    return new Response(JSON.stringify(data ?? {}), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  const applyAssets = () => {
    let icon = document.querySelector("link[rel~='icon']");
    if (!icon) {
      icon = document.createElement("link");
      icon.rel = "icon";
      document.head.appendChild(icon);
    }
    icon.href = FAVICON_URL;
    Object.assign(document.body.style, {
      backgroundImage: `url("${BACKGROUND_URL}")`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    });
  };
  if (document.body) applyAssets();
  else document.addEventListener("DOMContentLoaded", applyAssets);

  const send = (Action, Payload) =>
    window.postMessage({ Action, Payload }, "*");
  const sampleNails = {
    45: { Bone: 45, Length: "med", Pattern: "diamond", Color: 3 },
    50: { Bone: 50, Length: "med", Pattern: "diamond", Color: 3 },
  };
  window.nui = {
    send,
    open: (Nails = sampleNails) => send("Open", { Nails }),
    close: () => send("Close"),
    apply: (Nails = sampleNails) => send("Open", { Nails }),
    notify: (Message, Color = "amarelo") => send("Notify", { Message, Color }),
  };

  const seed = () => {
    send("Open", { Nails: sampleNails });
    console.log(
      "%c[mock] window.nui.open(), window.nui.close(), window.nui.notify(msg, color)",
      "font-weight:bold",
    );
  };
  setTimeout(seed, 50);
}
