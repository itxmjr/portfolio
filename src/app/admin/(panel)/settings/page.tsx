import { getSingleton } from "@/lib/admin/data";
import { settingsFields } from "@/lib/content/collections";
import { EntryForm } from "@/components/admin/EntryForm";

export default async function SettingsPage() {
  const data = await getSingleton("settings");
  return (
    <div>
      <p className="text-eyebrow text-accent-ink">Singleton</p>
      <h1 className="mt-3 text-h2-sans">Site settings</h1>
      <p className="mt-2 text-sm text-muted">Accent, background and intro. The accent previews live as you click it; save to publish.</p>
      <div className="mt-10">
        <EntryForm fields={settingsFields} initial={data} folder="settings" mode={{ kind: "singleton", key: "settings" }} />
      </div>
    </div>
  );
}
