import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
} from "react-router-dom";
import { useEffect } from "react";
import { Header } from "./components/layout/Header";
import { Linktree } from "./pages/Linktree";
import { ProjectsPage } from "./pages/ProjectsPage";
import { ContactPage } from "./pages/ContactPage";
import { SnippetsPage } from "./pages/SnippetsPage";
import { AnimeList } from "./pages/AnimeList";
import { MangaList } from "./pages/MangaList";
import { PortfolioPage } from "./pages/portfolio/PortfolioPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { MomPage } from "./pages/MomPage";
import { IS_MOM_HOST } from "./lib/host";
import { Seasons } from "./themes";
import { Footer } from "./components/layout/Footer";
import { Fx, SmoothScroll } from "./lib/fx";
import { jumpToTop } from "./lib/scroll";
import { Secrets } from "./lib/secrets";
import { WikiIndexPage, WikiPage } from "./pages/wikis";
import { IS_WIKI_HOST, wikiHref, WIKI_HOME } from "./pages/wikis/wikiContent";
import {
  DogApi,
  LoginSignup,
  FrostedProfile,
  DarkModeToggle,
  ToastNotifications,
  AnimatedBackground,
  SimpleCalculator,
  MemoryMatch,
  SimpleClicker,
  CustomAdvancement,
  CustomBlock,
  CustomItem,
  CustomRecipe,
  CustomTrigger,
  Giveaway,
  PokemonGame,
  VoterOnlyCmd,
  ClickingGame,
  BloxfruitsStock,
  FunctionCallback,
  HomeTour,
  WordleGame,
} from "./pages/snippets";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    jumpToTop();
  }, [pathname]);
  return null;
}

export function App() {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/+$/, "");
  const bare = IS_MOM_HOST || (!IS_WIKI_HOST && path === "/mom");
  const reading = IS_WIKI_HOST
    ? path.split("/").filter(Boolean).length >= 2
    : /^\/wiki\/[^/]+\/[^/]+$/.test(path) || /^\/snippet\/.+/.test(path);
  return (
    <div>
      <div className="app-bg" />
      <SmoothScroll />
      <ScrollToTop />
      <Fx />
      <Secrets />
      <Seasons />
      {!bare && <Header />}
      <div className="fx-page">
        {IS_MOM_HOST ? (
          <Routes>
            <Route path="*" element={<MomPage />} />
          </Routes>
        ) : IS_WIKI_HOST ? (
          <WikiRoutes />
        ) : (
          <MainRoutes />
        )}
      </div>
      {!bare && !reading && <Footer />}
    </div>
  );
}
function WikiHomeRedirect() {
  const { wiki } = useParams();
  if (!wiki) return <Navigate to={WIKI_HOME} replace />;
  return <Navigate to={wikiHref(wiki, "main")} replace />;
}

function WikiRoutes() {
  return (
    <Routes>
      <Route path="/" element={<WikiIndexPage />} />
      <Route path="/:wiki" element={<WikiHomeRedirect />} />
      <Route path="/:wiki/:page" element={<WikiPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

function MainRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Linktree />} />
      <Route path="/wiki" element={<WikiIndexPage />} />
      <Route path="/wiki/:wiki" element={<WikiHomeRedirect />} />
      <Route path="/wiki/:wiki/:page" element={<WikiPage />} />
      <Route path="/now" element={<Navigate to="/wiki/now/main" replace />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/snippet" element={<SnippetsPage />} />
      <Route path="/snippet/web/dog" element={<DogApi />} />
      <Route path="/snippet/web/signup" element={<LoginSignup />} />
      <Route path="/snippet/web/frosted-profile" element={<FrostedProfile />} />
      <Route path="/snippet/web/darkmode-toggle" element={<DarkModeToggle />} />
      <Route
        path="/snippet/web/toast-notification"
        element={<ToastNotifications />}
      />
      <Route path="/snippet/web/background" element={<AnimatedBackground />} />
      <Route path="/snippet/web/calculator" element={<SimpleCalculator />} />
      <Route path="/snippet/web/memory" element={<MemoryMatch />} />
      <Route path="/snippet/web/clicker" element={<SimpleClicker />} />
      <Route path="/snippet/mc/advancement" element={<CustomAdvancement />} />
      <Route path="/snippet/mc/block" element={<CustomBlock />} />
      <Route path="/snippet/mc/item" element={<CustomItem />} />
      <Route path="/snippet/mc/recipe" element={<CustomRecipe />} />
      <Route path="/snippet/mc/trigger" element={<CustomTrigger />} />
      <Route path="/snippet/bdfd/giveaway" element={<Giveaway />} />
      <Route path="/snippet/bdfd/pokemon" element={<PokemonGame />} />
      <Route path="/snippet/bdfd/voter-only" element={<VoterOnlyCmd />} />
      <Route path="/snippet/bdfd/clicking" element={<ClickingGame />} />
      <Route path="/snippet/bdfd/bf-stock" element={<BloxfruitsStock />} />
      <Route path="/snippet/bdfd/functions" element={<FunctionCallback />} />
      <Route path="/snippet/bdfd/home" element={<HomeTour />} />
      <Route path="/snippet/bdfd/wordle" element={<WordleGame />} />
      <Route path="/contact" element={<ContactPage />} />
      <Route path="/anime-list" element={<AnimeList />} />
      <Route path="/manga-list" element={<MangaList />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/mom" element={<MomPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
