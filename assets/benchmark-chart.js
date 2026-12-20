(() => {
  const chart = document.querySelector("#benchmark-scatter");
  const data = JSON.parse(document.querySelector("#benchmark-chart-data").textContent);
  const controls = chart.querySelector("form");
  const plot = chart.querySelector(".benchmark-chart-plot");
  const picker = controls.elements["chart-system"];
  const detail = chart.querySelector(".benchmark-chart-detail");
  const number = new Intl.NumberFormat("zh-TW");
  const percent = new Intl.NumberFormat("zh-TW", {
    style: "percent", minimumFractionDigits: 1, maximumFractionDigits: 1,
  });
  const xPosition = (memory) => 100 * Math.log10(memory / 10) / Math.log10(300);
  const yPosition = (accuracy) => 100 * (1 - accuracy) / .55;

  function addTick(axis, value, position, compact = false) {
    const tick = document.createElement("span");
    tick.className = `benchmark-chart-tick benchmark-chart-tick-${axis}`;
    if (compact) tick.classList.add("benchmark-chart-tick-compact");
    tick.style.setProperty("--position", `${position}%`);
    const label = document.createElement("span");
    label.className = "benchmark-chart-tick-label";
    label.textContent = number.format(value);
    tick.append(label);
    tick.setAttribute("aria-hidden", "true");
    plot.append(tick);
  }

  for (const value of [10, 20, 50, 100, 200, 500, 1000, 2000]) {
    addTick("x", value, xPosition(value), [20, 200, 1000].includes(value));
  }
  for (const value of [45, 50, 60, 70, 80, 90, 100]) {
    addTick("y", value, yPosition(value / 100), value === 45);
  }

  const points = data.systems.map((system) => {
    const option = document.createElement("option");
    option.value = system.id;
    option.textContent = system.name;
    picker.add(option);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "benchmark-chart-point";
    button.dataset.inputMethod = system.id;
    button.dataset.local = String(system.id === "keykey");
    button.style.left = `${xPosition(system.footprint / 10)}%`;

    const label = document.createElement("span");
    label.className = "benchmark-chart-label";
    label.setAttribute("aria-hidden", "true");
    plot.append(button, label);

    button.addEventListener("click", () => {
      picker.value = system.id;
      render();
    });
    return { system, button, label };
  });

  function intersects(a, b) {
    const gap = 4;
    return a.x < b.x + b.width + gap && a.x + a.width + gap > b.x
      && a.y < b.y + b.height + gap && a.y + a.height + gap > b.y;
  }

  function fitLabels() {
    const width = plot.clientWidth;
    const height = plot.clientHeight;
    const selected = picker.value;
    const positions = points.map(({ system, label, x, y }) => ({
      system, label, x: width * x / 100, y: height * y / 100,
    }));
    const dots = positions.map(({ x, y }) => ({ x: x - 6, y: y - 6, width: 12, height: 12 }));
    const placed = [];
    // Give the selected label first choice. On narrow screens it is the only inline label.
    positions.sort((a, b) => Number(b.system.id === selected) - Number(a.system.id === selected));
    for (const { system, label, x, y } of positions) {
      const active = system.id === selected;
      label.style.visibility = "hidden";
      if (width < 575 && !active) continue;
      const w = label.offsetWidth;
      const h = label.offsetHeight;
      const spots = [
        { x: x + 12, y: y - h / 2 },
        { x: x - w - 12, y: y - h / 2 },
        { x: x - w / 2, y: y - h - 12 },
        { x: x - w / 2, y: y + 12 },
      ];
      const boxes = spots.map((spot) => ({ ...spot, width: w, height: h }));
      const inPlot = (box) => box.x >= 0 && box.y >= 0
        && box.x + w <= width && box.y + h <= height;
      let box = boxes.find((candidate) => inPlot(candidate)
        && !dots.some((dot) => intersects(candidate, dot))
        && !placed.some((other) => intersects(candidate, other)));
      if (!box && active) box = boxes.find(inPlot);
      if (!box) continue;
      label.style.left = `${box.x}px`;
      label.style.top = `${box.y}px`;
      label.style.visibility = "visible";
      placed.push(box);
    }
  }

  function render() {
    const condition = controls.elements["chart-condition"].value;
    const corpus = controls.elements["chart-corpus"].value;
    const conditionName = data.conditions[condition];
    const { name: corpusName, count } = data.corpora[corpus];
    const selected = picker.value;
    for (const point of points) {
      const { system, button, label } = point;
      const correct = system.correct[condition][corpus];
      const accuracy = correct / count;
      const rate = percent.format(accuracy);
      point.x = xPosition(system.footprint / 10);
      point.y = yPosition(accuracy);
      button.style.top = `${point.y}%`;
      button.setAttribute("aria-pressed", String(system.id === selected));
      button.setAttribute("aria-label", `${system.name}，整句正確率 ${rate}，峰值 Footprint ${(system.footprint / 10).toFixed(1)} MiB`);
      label.classList.toggle("benchmark-chart-label-active", system.id === selected);
      label.textContent = `${system.name} ${rate}`;
      if (system.id !== selected) continue;

      detail.querySelector("[data-chart-name]").textContent = `${system.name} ${system.version}`;
      detail.querySelector("[data-chart-case]").textContent = `${conditionName} · ${corpusName} ${number.format(count)} 句`;
      detail.querySelector("[data-chart-rate]").textContent = rate;
      detail.querySelector("[data-chart-correct]").textContent = `${number.format(correct)}／${number.format(count)}`;
      detail.querySelector("[data-chart-errors]").textContent = number.format(count - correct);
      detail.querySelector("[data-chart-memory]").textContent = `${(system.footprint / 10).toFixed(1)} MiB`;
      detail.querySelector("[data-chart-source]").textContent = system.id === "keykey" ? "本機實測" : "Project Key 原報告";
    }
    fitLabels();
  }

  controls.addEventListener("change", render);
  controls.addEventListener("submit", (event) => event.preventDefault());
  picker.value = "keykey";
  chart.hidden = false;
  document.querySelector("[data-benchmark-chart-link]").hidden = false;
  render();
  chart.classList.add("benchmark-chart-ready");
  if (typeof ResizeObserver === "function") {
    new ResizeObserver(fitLabels).observe(plot);
  } else {
    window.addEventListener("resize", fitLabels);
  }
})();
