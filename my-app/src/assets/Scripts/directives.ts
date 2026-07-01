import { App, Directive } from "vue";

const focus: Directive = {
  mounted(el) {
    el.focus();
  },
};

const font: Directive = {
  mounted(el, binding) {
    const { value, modifiers } = binding;

    if (value)
      el.style.fontSize = typeof value === "number" ? `${value}px` : value;

    if (modifiers.bold) el.style.fontWeight = "bold";
    if (modifiers.light) el.style.fontWeight = "300";

    if (modifiers.italic) el.style.fontStyle = "italic";

    if (modifiers.uppercase) el.style.textTransform = "uppercase";
    if (modifiers.lowercase) el.style.textTransform = "lowercase";
    if (modifiers.capitalize) el.style.textTransform = "capitalize";
  },
  updated(el, binding) {
    const { value, modifiers } = binding;

    if (value)
      el.style.fontSize = typeof value === "number" ? `${value}px` : value;

    if (modifiers.bold) el.style.fontWeight = "bold";
    if (modifiers.light) el.style.fontWeight = "300";

    if (modifiers.italic) el.style.fontStyle = "italic";

    if (modifiers.uppercase) el.style.textTransform = "uppercase";
    if (modifiers.lowercase) el.style.textTransform = "lowercase";
    if (modifiers.capitalize) el.style.textTransform = "capitalize";
  },
};

const padding: Directive = {
  mounted(el, binding) {
    const val =
      typeof binding.value === "number" ? `${binding.value}px` : binding.value;

    if (binding.modifiers.top) el.style.paddingTop = val;
    if (binding.modifiers.bottom) el.style.paddingBottom = val;
    if (binding.modifiers.left) el.style.paddingLeft = val;
    if (binding.modifiers.right) el.style.paddingRight = val;

    // Default (all sides)
    if (
      !binding.modifiers.top &&
      !binding.modifiers.bottom &&
      !binding.modifiers.left &&
      !binding.modifiers.right
    ) {
      el.style.padding = val;
    }
  },
};

const margin: Directive = {
  mounted(el, binding) {
    const val =
      typeof binding.value === "number" ? `${binding.value}px` : binding.value;

    if (binding.modifiers.top) el.style.marginTop = val;
    if (binding.modifiers.bottom) el.style.marginBottom = val;
    if (binding.modifiers.left) el.style.marginLeft = val;
    if (binding.modifiers.right) el.style.marginRight = val;

    if (
      !binding.modifiers.top &&
      !binding.modifiers.bottom &&
      !binding.modifiers.left &&
      !binding.modifiers.right
    ) {
      el.style.margin = val;
    }
  },
  updated(el, binding) {
    const val =
      typeof binding.value === "number" ? `${binding.value}px` : binding.value;

    if (binding.modifiers.top) el.style.marginTop = val;
    if (binding.modifiers.bottom) el.style.marginBottom = val;
    if (binding.modifiers.left) el.style.marginLeft = val;
    if (binding.modifiers.right) el.style.marginRight = val;

    if (
      !binding.modifiers.top &&
      !binding.modifiers.bottom &&
      !binding.modifiers.left &&
      !binding.modifiers.right
    ) {
      el.style.margin = val;
    }
  },
};

const round: Directive = {
  mounted(el, binding) {
    const unit = binding.arg || "px";
    const value = binding.value;

    el.style.borderRadius =
      typeof value === "number" ? `${value}${unit}` : value;
  },
  updated(el, binding) {
    const unit = binding.arg || "px";
    const value = binding.value;

    el.style.borderRadius =
      typeof value === "number" ? `${value}${unit}` : value;
  },
};

const color: Directive = {
  mounted(el, binding) {
    el.style.color = binding.value || "black";
  },
};

const bgc: Directive = {
  mounted(el, binding) {
    el.style.backgroundColor = binding.value || "black";
  },
};

export default {
  install(app: App) {
    app.directive("focus", focus);
    app.directive("bgc", bgc);
    app.directive("color", color);
    app.directive("font", font);
    app.directive("padding", padding);
    app.directive("margin", margin);
    app.directive("round", round);
  },
};
