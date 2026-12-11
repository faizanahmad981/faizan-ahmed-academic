import ProfileHero from "@/components/home/ProfileHero";
import Container from "@/components/ui/Container";

type Props = {
  children: React.ReactNode;
  showHero?: boolean;
};

export default function PageShell({ children, showHero = false }: Props) {
  return (
    <div className="page">
      <Container>
        {showHero ? <ProfileHero /> : null}
        <main id="main-content" className="page__main">
          {children}
        </main>
      </Container>
    </div>
  );
}
