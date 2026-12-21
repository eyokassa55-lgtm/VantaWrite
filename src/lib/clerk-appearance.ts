export const clerkAppearance = {
  variables: {
    colorPrimary: "#672c81",
    colorPrimaryForeground: "#ffffff",
    colorText: "#21162c",
    colorTextSecondary: "#594e65",
    colorBackground: "#ffffff",
    colorInputBackground: "#f8f9fa",
    colorInputText: "#21162c",
    borderRadius: "0.75rem",
    fontFamily: "var(--dm), system-ui, sans-serif",
  },
  elements: {
    rootBox: "mx-auto w-full",
    card: "rounded-2xl border border-border/70 shadow-[0_1px_2px_rgba(15,23,20,0.04),0_16px_40px_rgba(103,44,129,0.10)]",
    headerTitle: "text-foreground font-bold",
    headerSubtitle: "text-muted",
    socialButtonsBlockButton:
      "border border-border bg-card text-foreground hover:bg-mint-dark/40",
    formButtonPrimary:
      "rounded-xl bg-primary text-primary-foreground hover:bg-primary-hover shadow-[0_1px_2px_rgba(103,44,129,0.18),0_8px_20px_rgba(103,44,129,0.16)]",
    formFieldInput: "rounded-xl border-border bg-[#f8f9fa] focus:ring-primary",
    footerActionLink: "text-primary hover:text-primary-hover",
    identityPreviewEditButton: "text-primary",
    formFieldLabel: "text-foreground",
    dividerLine: "bg-border",
    dividerText: "text-muted",
  },
};
