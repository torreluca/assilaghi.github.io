import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getClosures, getNotices, getOffices, getSettings } from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [settings, offices, notices] = await Promise.all([getSettings(), getOffices(), getNotices(true)]);
  await getClosures();

  return (
    <>
      <Header />
      {notices.length > 0 ? (
        <div className="notice-bar" role="status">
          <div className="wrap">
            {notices.map((notice) => (
              <p key={notice.id}>{notice.message}</p>
            ))}
          </div>
        </div>
      ) : null}
      <main id="contenuto">{children}</main>
      <Footer settings={settings} offices={offices} />
    </>
  );
}
