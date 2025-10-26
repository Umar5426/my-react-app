import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-1 rounded-lg ${
          language === "en"
            ? "bg-green-600 text-white"
            : "bg-gray-200 dark:bg-gray-700"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("ar")}
        className={`px-3 py-1 rounded-lg ${
          language === "ar"
            ? "bg-green-600 text-white"
            : "bg-gray-200 dark:bg-gray-700"
        }`}
      >
        ع
      </button>
    </div>
  );
}
