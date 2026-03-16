(() => {
  const templateMain = document.querySelector("main[data-template='page.beatagain']");

  if (!templateMain) {
    return;
  }

  document.body.classList.add("beatagain-template");

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const supportsHover = window.matchMedia("(hover: hover)").matches;
  const header = document.querySelector("[data-ba-header]");
  const navToggle = document.querySelector("[data-ba-nav-toggle]");
  const navPanel = document.querySelector("[data-ba-nav-panel]");
  const revealItems = Array.from(document.querySelectorAll("[data-ba-reveal]"));
  const floatItems = Array.from(document.querySelectorAll("[data-ba-float]"));
  const mobileCta = document.querySelector("[data-ba-mobile-cta]");
  const orderShell = document.querySelector("[data-ba-order-shell]");

  revealItems.forEach((item) => {
    const delay = item.getAttribute("data-ba-reveal-delay");

    if (delay) {
      item.style.setProperty("--ba-reveal-delay", `${delay}ms`);
    }
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px"
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    if (mobileCta && orderShell) {
      const ctaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            mobileCta.classList.toggle("is-hidden", entry.isIntersecting);
          });
        },
        {
          threshold: 0.22
        }
      );

      ctaObserver.observe(orderShell);
    }
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  const setHeaderState = () => {
    if (!header) {
      return;
    }

    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  setHeaderState();
  window.addEventListener("scroll", setHeaderState, { passive: true });

  if (navToggle && header && navPanel) {
    navToggle.addEventListener("click", () => {
      const isOpen = header.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    navPanel.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") {
        return;
      }

      header.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  }

  if (!prefersReducedMotion && supportsHover) {
    document.querySelectorAll("[data-ba-magnetic]").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;

        element.style.setProperty("--magnetic-x", `${x * 0.06}px`);
        element.style.setProperty("--magnetic-y", `${y * 0.06}px`);
      });

      element.addEventListener("pointerleave", () => {
        element.style.setProperty("--magnetic-x", "0px");
        element.style.setProperty("--magnetic-y", "0px");
      });
    });
  }

  if (!prefersReducedMotion && floatItems.length) {
    let rafId = null;

    const updateFloat = () => {
      rafId = null;
      const scrollY = window.scrollY || 0;

      floatItems.forEach((item) => {
        const speed = Number(item.getAttribute("data-speed") || 0.1);
        const offset = scrollY * speed;
        item.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    const onFloatScroll = () => {
      if (rafId) {
        return;
      }

      rafId = window.requestAnimationFrame(updateFloat);
    };

    updateFloat();
    window.addEventListener("scroll", onFloatScroll, { passive: true });
  }

  const form = document.querySelector("[data-ba-checkout-form]");

  if (form) {
    const variantInput = form.querySelector("[data-ba-variant-input]");
    const steps = Array.from(form.querySelectorAll("[data-ba-step]"));
    const nextButton = form.querySelector("[data-ba-next]");
    const prevButton = form.querySelector("[data-ba-prev]");
    const submitButton = form.querySelector("[data-ba-submit]");
    const progressFill = form.querySelector("[data-ba-progress-fill]");
    const progressLabel = form.querySelector("[data-ba-progress-label]");
    const feedback = form.querySelector("[data-ba-feedback]");
    const packageCards = Array.from(document.querySelectorAll("[data-ba-package-card]"));
    const packageRadios = Array.from(form.querySelectorAll("input[name='properties[Paket]']"));
    const occasionTriggers = Array.from(document.querySelectorAll("[data-ba-prefill-moment]"));
    const summaryMap = {
      Moment: form.querySelector("[data-ba-summary='Moment']"),
      "Für wen": form.querySelector("[data-ba-summary='Für wen']"),
      Stimmung: form.querySelector("[data-ba-summary='Stimmung']"),
      Paket: form.querySelector("[data-ba-summary='Paket']"),
      "Kurzer Wunsch": form.querySelector("[data-ba-summary='Kurzer Wunsch']")
    };

    const packageVariantMap = packageCards.reduce((map, card) => {
      map[card.dataset.packageKey] = card.dataset.packageVariant || "";
      return map;
    }, {});

    let currentStepIndex = Math.max(
      0,
      steps.findIndex((step) => step.classList.contains("is-active"))
    );

    if (currentStepIndex === -1) {
      currentStepIndex = 0;
    }

    const syncChoiceStates = () => {
      form.querySelectorAll(".ba-choice").forEach((choice) => {
        const input = choice.querySelector("input");
        choice.classList.toggle("is-selected", Boolean(input?.checked));
      });
    };
    const updateSummary = () => {
      const moment = form.querySelector("input[name='properties[Moment]']:checked")?.value;
      const recipient = form.querySelector("input[name='properties[Für wen]']")?.value.trim();
      const mood = form.querySelector("input[name='properties[Stimmung]']:checked")?.value;
      const packageValue = form.querySelector("input[name='properties[Paket]']:checked")?.value;
      const wish = form.querySelector("textarea[name='properties[Kurzer Wunsch]']")?.value.trim();

      if (summaryMap.Moment) {
        summaryMap.Moment.textContent = moment || "Noch offen";
      }

      if (summaryMap["Für wen"]) {
        summaryMap["Für wen"].textContent = recipient || "Noch offen";
      }

      if (summaryMap.Stimmung) {
        summaryMap.Stimmung.textContent = mood || "Noch offen";
      }

      if (summaryMap.Paket) {
        summaryMap.Paket.textContent = packageValue || "Noch offen";
      }

      if (summaryMap["Kurzer Wunsch"]) {
        summaryMap["Kurzer Wunsch"].textContent = wish || "Ein Satz genügt";
      }
    };

    const syncPackageUi = (packageKey) => {
      packageCards.forEach((card) => {
        const active = card.dataset.packageKey === packageKey;
        card.classList.toggle("is-selected", active);
      });

      form.querySelectorAll("[data-ba-package-choice]").forEach((choice) => {
        choice.classList.toggle("is-selected", choice.dataset.baPackageChoice === packageKey);
      });
    };

    const selectPackage = (packageKey) => {
      if (!packageKey || !packageVariantMap[packageKey]) {
        return;
      }

      syncPackageUi(packageKey);

      const radio = form.querySelector(`input[data-package-key='${packageKey}']`);

      if (radio) {
        radio.checked = true;
      }

      if (variantInput) {
        variantInput.value = packageVariantMap[packageKey];
      }

      syncChoiceStates();
      updateSummary();
    };

    const showFeedback = (message, isError = false) => {
      if (!feedback) {
        return;
      }

      feedback.textContent = message;
      feedback.style.color = isError ? "#7A4A5D" : "";
    };

    const validateStep = (stepIndex) => {
      const step = steps[stepIndex];

      if (!step) {
        return true;
      }

      const radioGroups = new Set();
      step.querySelectorAll("input[type='radio'][required]").forEach((input) => {
        radioGroups.add(input.name);
      });

      for (const groupName of radioGroups) {
        if (!form.querySelector(`input[name='${groupName}']:checked`)) {
          const firstInput = step.querySelector(`input[name='${groupName}']`);
          firstInput?.focus();
          return false;
        }
      }

      const requiredFields = Array.from(step.querySelectorAll("input[required]:not([type='radio']), textarea[required], select[required]"));

      for (const field of requiredFields) {
        if (!field.reportValidity()) {
          return false;
        }
      }

      return true;
    };

    const showStep = (stepIndex) => {
      currentStepIndex = Math.min(Math.max(stepIndex, 0), steps.length - 1);

      steps.forEach((step, index) => {
        step.classList.toggle("is-active", index === currentStepIndex);
      });

      if (prevButton) {
        prevButton.disabled = currentStepIndex === 0;
      }

      if (nextButton) {
        nextButton.hidden = currentStepIndex === steps.length - 1;
      }

      if (submitButton) {
        submitButton.hidden = currentStepIndex !== steps.length - 1;
      }

      if (progressFill) {
        const progress = ((currentStepIndex + 1) / steps.length) * 100;
        progressFill.style.width = `${progress}%`;
      }

      if (progressLabel) {
        progressLabel.textContent = `Schritt ${currentStepIndex + 1} von ${steps.length}`;
      }

      showFeedback("");
      syncChoiceStates();
      updateSummary();
    };

    occasionTriggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const moment = trigger.getAttribute("data-ba-prefill-moment");

        if (!moment) {
          return;
        }

        const target = form.querySelector(`input[name='properties[Moment]'][value='${moment}']`);

        if (target) {
          target.checked = true;
          syncChoiceStates();
          updateSummary();
        }
      });
    });

    packageCards.forEach((card) => {
      const button = card.querySelector(".ba-package__button");
      const handler = () => selectPackage(card.dataset.packageKey);

      card.addEventListener("click", (event) => {
        if (event.target.closest(".ba-package__button") || event.target.closest("a")) {
          return;
        }

        handler();
      });

      button?.addEventListener("click", handler);
    });

    packageRadios.forEach((radio) => {
      radio.addEventListener("change", () => selectPackage(radio.dataset.packageKey));
    });

    form.addEventListener("input", () => {
      syncChoiceStates();
      updateSummary();
    });

    form.addEventListener("change", () => {
      syncChoiceStates();
      updateSummary();
    });

    const defaultPackage = form.getAttribute("data-default-package");

    if (defaultPackage) {
      selectPackage(defaultPackage);
    }

    if (nextButton) {
      nextButton.addEventListener("click", () => {
        if (!validateStep(currentStepIndex)) {
          showFeedback("Bitte vervollständige diesen Schritt.", true);
          return;
        }

        showStep(currentStepIndex + 1);
      });
    }

    if (prevButton) {
      prevButton.addEventListener("click", () => showStep(currentStepIndex - 1));
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      for (let index = 0; index < steps.length; index += 1) {
        if (!validateStep(index)) {
          showStep(index);
          showFeedback("Bitte vervollständige zuerst die offenen Schritte.", true);
          return;
        }
      }

      if (form.getAttribute("data-ready") !== "true" || !variantInput?.value) {
        showFeedback("Bitte verknüpfe zuerst ein Paket-Produkt im Theme Editor.", true);
        return;
      }

      if (submitButton) {
        submitButton.disabled = true;
      }

      showFeedback("Wir bereiten deinen Checkout vor...");

      try {
        const response = await fetch("/cart/add.js", {
          method: "POST",
          headers: {
            Accept: "application/json"
          },
          body: new FormData(form)
        });

        if (!response.ok) {
          const errorPayload = await response.json().catch(() => null);
          throw new Error(errorPayload?.description || "Der Artikel konnte nicht in den Warenkorb gelegt werden.");
        }

        window.location.href = "/checkout";
      } catch (error) {
        showFeedback(error.message || "Der Checkout konnte gerade nicht geöffnet werden.", true);

        if (submitButton) {
          submitButton.disabled = false;
        }
      }
    });

    syncChoiceStates();
    showStep(currentStepIndex);
  }

  const faqGroups = document.querySelectorAll("[data-ba-faq]");

  faqGroups.forEach((group) => {
    const items = Array.from(group.querySelectorAll(".ba-faq-item"));

    items.forEach((item) => {
      const trigger = item.querySelector("[data-ba-faq-trigger]");
      const panel = item.querySelector("[data-ba-faq-panel]");

      if (!trigger || !panel) {
        return;
      }

      if (item.classList.contains("is-open")) {
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      }

      trigger.addEventListener("click", () => {
        const shouldOpen = !item.classList.contains("is-open");

        items.forEach((faqItem) => {
          const faqTrigger = faqItem.querySelector("[data-ba-faq-trigger]");
          const faqPanel = faqItem.querySelector("[data-ba-faq-panel]");

          faqItem.classList.remove("is-open");
          faqTrigger?.setAttribute("aria-expanded", "false");

          if (faqPanel) {
            faqPanel.style.maxHeight = "0px";
          }
        });

        if (!shouldOpen) {
          return;
        }

        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.style.maxHeight = `${panel.scrollHeight}px`;
      });
    });
  });
})();




