/* ============================================================================
   SCRIPT.JS — Renderiza la calculadora y el checklist a partir de data.js
   No requiere edición para actualizar contenido: eso vive en data.js.
   ============================================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function fmt(value, decimals) {
    var rounded = Number(value.toFixed(decimals));
    return rounded.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: decimals });
  }

  /* ---------------------------------------------------------------------- *
   * Equipo de trabajo (avatar con foto si existe, o iniciales de respaldo)
   * ---------------------------------------------------------------------- */
  function initials(name) {
    var parts = name.trim().split(/\s+/);
    var first = parts[0] ? parts[0].charAt(0) : "";
    var last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
    return (first + last).toUpperCase();
  }

  function initTeam() {
    var TEAM = ELIXIR_DATA.team;
    var grid = document.getElementById("team-grid");
    if (!grid || !TEAM) return;

    TEAM.forEach(function (person) {
      var card = document.createElement("div");
      card.className = "team-card";

      var avatar;
      if (person.photo) {
        avatar = document.createElement("img");
        avatar.className = "team-card__avatar team-card__avatar--photo";
        avatar.src = person.photo;
        avatar.alt = person.name;
      } else {
        avatar = document.createElement("div");
        avatar.className = "team-card__avatar team-card__avatar--placeholder";
        avatar.setAttribute("aria-hidden", "true");
        avatar.textContent = initials(person.name);
      }

      var name = document.createElement("span");
      name.className = "team-card__name";
      name.textContent = person.name;

      card.appendChild(avatar);
      card.appendChild(name);
      grid.appendChild(card);
    });
  }

  /* ---------------------------------------------------------------------- *
   * Calculadora de fórmula (con filtro por fase)
   * ---------------------------------------------------------------------- */
  function initCalculator() {
    var INGREDIENTS = ELIXIR_DATA.ingredients;
    var volumeInput = document.getElementById("volume-input");
    var presetButtons = Array.prototype.slice.call(document.querySelectorAll(".preset-btn"));
    var chipButtons = Array.prototype.slice.call(document.querySelectorAll(".chip[data-phase]"));
    var ingredientBody = document.getElementById("ingredient-body");
    var statApap = document.getElementById("stat-apap");
    var statDoses = document.getElementById("stat-doses");
    var statBottles = document.getElementById("stat-bottles");
    if (!volumeInput || !ingredientBody) return;

    var activePhase = "all";

    function renderIngredients(volume) {
      var scale = volume / 100;
      ingredientBody.innerHTML = "";
      INGREDIENTS.forEach(function (ing) {
        if (activePhase !== "all" && ing.phase !== activePhase) return;
        var qty = ing.base * scale;
        var qtyText = fmt(qty, ing.decimals) + " " + ing.unit;
        if (ing.mg) {
          qtyText += " (" + fmt(qty * 1000, 2) + " mg)";
        }
        var tr = document.createElement("tr");
        tr.innerHTML =
          "<td>" + ing.name + "</td>" +
          "<td><span class=\"phase-dot " + ing.phase + "\"></span>" + (ing.phase === "alc" ? "Alcohólica" : "Acuosa") + "</td>" +
          "<td class=\"qty\">" + qtyText + "</td>" +
          "<td class=\"role\">" + ing.role + "</td>";
        ingredientBody.appendChild(tr);
      });
    }

    function recalc() {
      var volume = parseFloat(volumeInput.value);
      if (!isFinite(volume) || volume <= 0) volume = 0;

      renderIngredients(volume);
      statApap.textContent = fmt(volume * 0.024, 3) + " g";
      statDoses.textContent = fmt(Math.floor(volume / 5), 0) + " dosis";
      statBottles.textContent = fmt(Math.ceil(volume / 100), 0) + (Math.ceil(volume / 100) === 1 ? " frasco" : " frascos");

      presetButtons.forEach(function (btn) {
        btn.classList.toggle("active", parseFloat(btn.dataset.vol) === volume);
      });
    }

    volumeInput.addEventListener("input", recalc);
    presetButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        volumeInput.value = btn.dataset.vol;
        recalc();
      });
    });
    chipButtons.forEach(function (chip) {
      chip.addEventListener("click", function () {
        activePhase = chip.dataset.phase;
        chipButtons.forEach(function (c) { c.classList.toggle("chip--active", c === chip); });
        recalc();
      });
    });

    recalc();
  }

  /* ---------------------------------------------------------------------- *
   * Checklist del SOP, agrupado en un acordeón por fase de manufactura
   * ---------------------------------------------------------------------- */
  function initSopChecklist() {
    var SOP_GROUPS = ELIXIR_DATA.sopGroups;
    var STORAGE_KEY = "elixir-apap-sop-v1";
    var sopGroupsEl = document.getElementById("sop-groups");
    var progressFill = document.getElementById("progress-fill");
    var progressText = document.getElementById("progress-text");
    var resetBtn = document.getElementById("reset-sop");
    if (!sopGroupsEl) return;

    function loadState() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { return {}; }
    }
    function saveState(state) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    var totalSteps = SOP_GROUPS.reduce(function (n, g) { return n + g.items.length; }, 0);
    var state = loadState();

    function updateProgress() {
      var checked = Object.keys(state).filter(function (k) { return state[k]; }).length;
      var pct = totalSteps ? Math.round((checked / totalSteps) * 100) : 0;
      progressFill.style.width = pct + "%";
      progressText.textContent = checked + " / " + totalSteps;
    }

    SOP_GROUPS.forEach(function (group, groupIndex) {
      var wrap = document.createElement("div");
      wrap.className = "sop-group" + (groupIndex === 0 ? " open" : "");

      var headerId = "sop-header-" + groupIndex;
      var bodyId = "sop-body-" + groupIndex;

      var header = document.createElement("button");
      header.type = "button";
      header.className = "sop-group__header";
      header.id = headerId;
      header.setAttribute("aria-expanded", groupIndex === 0 ? "true" : "false");
      header.setAttribute("aria-controls", bodyId);
      header.innerHTML =
        "<span class=\"sop-group__title\">" + group.title + "</span>" +
        "<span class=\"grp-badge\">" + group.items.length + " pasos</span>" +
        "<span class=\"sop-group__caret\" aria-hidden=\"true\">⌄</span>";

      header.addEventListener("click", function () {
        var isOpen = wrap.classList.toggle("open");
        header.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });

      var body = document.createElement("div");
      body.className = "sop-group__body";
      body.id = bodyId;
      body.setAttribute("role", "region");
      body.setAttribute("aria-labelledby", headerId);

      var list = document.createElement("ul");
      list.className = "sop-list";

      group.items.forEach(function (item) {
        var li = document.createElement("li");
        li.className = "sop-item" + (state[item.id] ? " checked" : "");
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.id = item.id;
        cb.checked = !!state[item.id];
        var label = document.createElement("label");
        label.setAttribute("for", item.id);
        label.innerHTML = item.html;

        cb.addEventListener("change", function () {
          state[item.id] = cb.checked;
          li.classList.toggle("checked", cb.checked);
          saveState(state);
          updateProgress();
        });

        li.appendChild(cb);
        li.appendChild(label);
        list.appendChild(li);
      });

      body.appendChild(list);
      wrap.appendChild(header);
      wrap.appendChild(body);
      sopGroupsEl.appendChild(wrap);
    });

    updateProgress();

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state = {};
        saveState(state);
        document.querySelectorAll(".sop-item input[type=checkbox]").forEach(function (cb) {
          cb.checked = false;
          cb.closest(".sop-item").classList.remove("checked");
        });
        updateProgress();
      });
    }
  }

  /* ---------------------------------------------------------------------- *
   * Línea de tiempo de estabilidad: clic resalta las filas de la tabla
   * de ensayos que aplican a ese punto de muestreo
   * ---------------------------------------------------------------------- */
  function initStabilityTimeline() {
    var items = Array.prototype.slice.call(document.querySelectorAll(".tl-item[data-time]"));
    var rows = Array.prototype.slice.call(document.querySelectorAll("#stability-table tbody tr"));
    var hint = document.getElementById("tl-hint");
    if (!items.length || !rows.length) return;

    function select(time) {
      var already = time === null;
      items.forEach(function (item) {
        item.classList.toggle("active", !already && item.dataset.time === time);
      });
      rows.forEach(function (row) {
        var times = (row.dataset.times || "").split(" ");
        if (already) {
          row.classList.remove("row--hit", "row--dim");
        } else {
          var hits = times.indexOf(time) !== -1;
          row.classList.toggle("row--hit", hits);
          row.classList.toggle("row--dim", !hits);
        }
      });
      if (hint) {
        hint.innerHTML = already
          ? "Toca <strong>t1</strong> o <strong>t2</strong> para resaltar qué ensayos aplican en ese punto de muestreo."
          : "Mostrando los ensayos que se repiten en <strong>" + time + "</strong>.";
      }
    }

    items.forEach(function (item) {
      item.addEventListener("click", function () {
        var isActive = item.classList.contains("active");
        select(isActive ? null : item.dataset.time);
      });
    });

    select(null);
  }

  /* ---------------------------------------------------------------------- *
   * Modales de "texto completo" (botón info -> tarjeta emergente)
   * ---------------------------------------------------------------------- */
  function initModals() {
    var openers = Array.prototype.slice.call(document.querySelectorAll("[data-modal-target]"));
    var modals = Array.prototype.slice.call(document.querySelectorAll(".modal"));
    if (!openers.length || !modals.length) return;

    function openModal(id) {
      var modal = document.getElementById(id);
      if (!modal) return;
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      var closeBtn = modal.querySelector(".modal__close");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal(modal) {
      modal.hidden = true;
      document.body.style.overflow = "";
    }

    openers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        openModal(btn.dataset.modalTarget);
      });
    });

    modals.forEach(function (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target.hasAttribute("data-modal-close")) closeModal(modal);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      modals.forEach(function (modal) {
        if (!modal.hidden) closeModal(modal);
      });
    });
  }

  /* ---------------------------------------------------------------------- *
   * Navbar: scroll suave + resaltado de sección activa
   * ---------------------------------------------------------------------- */
  function initNav() {
    var tocLinks = Array.prototype.slice.call(document.querySelectorAll("#toc-list a"));
    var sections = Array.prototype.slice.call(document.querySelectorAll(".doc-section"));

    tocLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        var target = document.getElementById(link.dataset.target);
        if (target) {
          target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        }
      });
    });

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            tocLinks.forEach(function (link) {
              link.classList.toggle("active", link.dataset.target === entry.target.id);
            });
          }
        });
      }, { rootMargin: "-15% 0px -70% 0px", threshold: 0 });

      sections.forEach(function (s) { observer.observe(s); });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTeam();
    initCalculator();
    initSopChecklist();
    initStabilityTimeline();
    initModals();
    initNav();
  });
})();
