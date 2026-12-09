import { getSingleton } from "@/lib/admin/data";
import { profileFields } from "@/lib/content/collections";
import { EntryForm } from "@/components/admin/EntryForm";

export default async function ProfilePage() {
  const data = await getSingleton("profile");
  return (
    <div>
      <p className="text-eyebrow text-accent-ink">Singleton</p>
      <h1 className="mt-3 text-h2-sans">Profile</h1>
      <p className="mt-2 text-sm text-muted">Your name, story and contact details, used across the hero, about, contact, footer and terminal.</p>
      <div className="mt-10">
        <EntryForm fields={profileFields} initial={data} folder="profile" mode={{ kind: "singleton", key: "profile" }} />
      </div>
    </div>
  );
}
