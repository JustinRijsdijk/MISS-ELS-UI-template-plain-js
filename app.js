// A theme without a build step, on the theme SDK (window.MissElsUi).
// See https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/themes.md

const els = MissElsUi.connect();

const hud = document.getElementById("hud");
const stagesRow = document.getElementById("stages");
const tonesRow = document.getElementById("tones");
const highBeamButton = document.getElementById("highBeam");
const hornButton = document.getElementById("horn");

// in a normal browser (npm run dev) there is no MISS-ELS: use a demo vehicle
let demo = null;
if (window.parent === window && !("GetParentResourceName" in window)) {
  import("./demo.js").then(({ startDemo }) => (demo = startDemo(els)));
}

const act = (action) => (demo ? demo(action) : els.action(action));

const button = (text, pressed, onClick) => {
  const el = document.createElement("button");
  el.type = "button";
  el.append(...text);
  el.setAttribute("aria-pressed", String(pressed));
  el.addEventListener("click", onClick);
  return el;
};

const kbd = (key) => {
  const el = document.createElement("kbd");
  el.textContent = key;
  return el;
};

const render = ({ vehicle, canControl, panelOpen, settings }) => {
  // nothing outside an ELS vehicle, or when the server hides the HUD
  hud.hidden = !vehicle || (!settings.showHud && !panelOpen);
  if (hud.hidden) return;

  // the mouse only reaches the theme while the control panel is open
  const interactive = panelOpen && canControl;
  hud.className = `hud pos-${settings.position}${interactive ? " interactive" : ""}`;
  hud.style.setProperty("--scale", settings.scale);

  stagesRow.replaceChildren(
    ...vehicle.stages.map((stage) => {
      const text = stage.key ? [kbd(stage.key), stage.name] : [stage.name];
      const el = button(text, stage.on, () =>
        act({ type: "stage", number: stage.number }),
      );
      el.classList.toggle("emergency", stage.isEmergency);
      return el;
    }),
  );

  tonesRow.replaceChildren(
    ...[0, ...vehicle.sirens].map((tone) =>
      button(
        [tone === 0 ? "Siren off" : `Tone ${tone}`],
        vehicle.siren === tone,
        () => act({ type: "siren", tone }),
      ),
    ),
  );

  highBeamButton.setAttribute("aria-pressed", String(vehicle.highBeam));
  hornButton.setAttribute("aria-pressed", String(vehicle.horn));
  hornButton.hidden = !vehicle.hornAllowed;

  for (const el of hud.querySelectorAll("button")) el.disabled = !interactive;
};

highBeamButton.addEventListener("click", () => act({ type: "highBeam" }));
hornButton.addEventListener("pointerdown", () =>
  act({ type: "horn", down: true }),
);
hornButton.addEventListener("pointerup", () =>
  act({ type: "horn", down: false }),
);
hornButton.addEventListener("pointerleave", () => {
  if (els.state.vehicle?.horn) act({ type: "horn", down: false });
});

addEventListener("keydown", (event) => {
  if (event.key === "Escape" && els.state.panelOpen) els.closePanel();
});

els.subscribe(render);
