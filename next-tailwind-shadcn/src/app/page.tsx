"use client";

import { GenerativeForm } from "@generative-forms/react-form";
import { useState } from "react";
import { configuration } from "@/config";

export default function Home() {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      className={`w-screen h-screen p-2 md:p-8 bg-background ${isDark ? "dark" : ""}`}
    >
      <button
        type="button"
        onClick={() => setIsDark(!isDark)}
        className="block ml-auto mb-4 px-4 py-2 bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-md hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
      >
        {isDark ? "Light" : "Dark"} Mode
      </button>
      <div className="md:w-[80%] max-w-175 mx-auto">
        <GenerativeForm
          config={configuration}
          onStepSuccess={{
            personalInformationStep: (data) => {
              console.log("Personal Information Step Handler:", data);
              console.log(
                "emailAddress:",
                data.contactInformationGroup.emailAddress,
              );
            },
            addressInformationStep: (data) => {
              console.log("Address Information Step Handler:", data);
              console.log("city:", data.locationDetailsGroup.city);
            },
            preferencesStep: (data) => {
              console.log("Preferences Step Handler:", data);
              console.log(
                "contactMethod:",
                data.communicationSettingsGroup.contactMethod,
              );
            },
          }}
          onSubmit={(data) => {
            console.log("Final Submit:", data);
            const method =
              data.preferencesStep.communicationSettingsGroup.contactMethod;
            console.log("Contact method:", method);
          }}
        />
      </div>
    </div>
  );
}
