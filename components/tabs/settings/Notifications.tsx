import React from "react";
import  Switch  from "@/components/ui/Switch";

export default function Notifications() {
  const notifications = [
    "Tabor Study starts automatically",
    "There are no more test results to collect available (find them in the “Test access” section)",
    "Tabor Study ends automatically",
  ];

  return (
    <div className="profile_settings rounded-lg bg-[var(--color-Background-bg-secondary)] border border-[var(--color-Border-border-primary)] mt-[24px] flex flex-col gap-6 md:mt-0">
      <h1 className="heading-h5 p-4 border-b border-[var(--color-Border-border-primary)] text-[var(--color-Text-primary)]">
        Notifications
      </h1>

      <div className="notify gap-6 px-4 pb-6">
        <div className="notification flex flex-col gap-4">
          <h1 className="large-bold text-[var(--color-Text-primary)]">
            Send me an email when
          </h1>

          <ul className="flex flex-col gap-4">
            {notifications.map((item, index) => (
              <li
                key={index}
                className="flex justify-between items-center gap-4 medium-regular text-[var(--color-Text-secondary)]"
              >
                <span className="flex-1 leading-relaxed">{item}</span>
                <Switch />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
