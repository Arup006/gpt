"use client";

import React from "react";
import { Palette } from "lucide-react";
import { useTheme } from "@/app/theme-provider";

type ThemeOption = "light" | "dark" | "minimal";

const themeOptions: { value: ThemeOption; label: string; emoji: string }[] = [
  { value: "light", label: "Light", emoji: "☀️" },
  { value: "dark", label: "Dark", emoji: "🌙" },
  { value: "minimal", label: "Minimal", emoji: "✨" },
];

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = React.useState(false);

  const currentThemeLabel =
    themeOptions.find((t) => t.value === theme)?.label || "Dark";

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-800 minimal:hover:bg-gray-100 border border-transparent hover:border-gray-300 dark:hover:border-gray-700 minimal:hover:border-gray-300"
        aria-label="Theme selector"
        title="Choose theme"
      >
        <Palette size={18} />
        <span className="text-sm font-medium">{currentThemeLabel}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-background border border-border rounded-lg shadow-lg z-50 overflow-hidden">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => {
                setTheme(option.value);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 flex items-center gap-2 transition-colors duration-200 ${
                theme === option.value
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted text-foreground"
              }`}
            >
              <span className="text-lg">{option.emoji}</span>
              <span className="font-medium">{option.label}</span>
              {theme === option.value && (
                <span className="ml-auto text-sm">✓</span>
              )}
            </button>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};
