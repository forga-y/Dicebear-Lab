import { Footer } from '../components/Footer';
import { TopBar } from '../components/TopBar';
import { ArchitecturePage } from '../pages/ArchitecturePage';
import { ArchivePage } from '../pages/ArchivePage';
import { CharacterPage } from '../pages/CharacterPage';
import { GalleryPage } from '../pages/GalleryPage';
import { StudioPage } from '../pages/StudioPage';
import { StyleDetailPage } from '../pages/StyleDetailPage';
import { useAppRouter } from './RouterProvider';

export function AppShell() {
  const { route } = useAppRouter();

  const renderPage = () => {
    switch (route.page) {
      case 'studio':
        return <StudioPage />;
      case 'character':
        return <CharacterPage />;
      case 'monograph':
        return (
          <StyleDetailPage
            styleId={route.styleId ?? 'lorelei'}
            initialSeed={route.seed}
          />
        );
      case 'architecture':
        return <ArchitecturePage />;
      case 'archive':
        return <ArchivePage />;
      case 'gallery':
      default:
        return <GalleryPage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#121210]">
      <TopBar />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}
