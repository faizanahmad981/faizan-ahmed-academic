import ProfileHero from "@/components/ProfileHero";

type Props = {
  children: React.ReactNode;
  showHero?: boolean;
  heroTagline?: boolean;
};

export default function PageShell({
  children,
  showHero = false,
  heroTagline = true,
}: Props) {
  return (
    <div className="page-shell">
      {showHero ? <ProfileHero showTagline={heroTagline} /> : null}
      <main id="main-content" className="main-content" role="main">
        {children}
      </main>
    </div>
  );
}
