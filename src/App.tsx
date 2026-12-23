import { useState } from 'react';
import { BrowserRouter, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CharacterEditor } from './pages/CharacterEditor';
import { useCharacterStore } from './store/characterStore';

const HOME_BG = '/assets/backgrounds/home-page.jpeg';
const START_BTN_IMG = '/assets/ui/start-button.png';

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const hasSaved = useCharacterStore((s) => s.savedCharacters.length > 0);
  const navigate = useNavigate();

  const handleExit = () => {
    window.close();
    setStatusNote('Browser tabs cannot always close via script—return to the title button or close this tab.');
  };

  return (
    <section className="relative flex h-full w-full flex-col justify-between p-8 text-white">
      {menuOpen && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/55 via-black/20 to-transparent" />
      )}

      {!menuOpen ? (
        <div className="relative z-10 flex h-full w-full items-end justify-end pb-6 pr-6">
          <button
            type="button"
            onClick={() => {
              setStatusNote(null);
              setMenuOpen(true);
            }}
            aria-label="Open main menu"
            className="group cursor-pointer rounded-2xl p-2 transition hover:scale-105 active:scale-95"
          >
            <img
              src={START_BTN_IMG}
              alt="Start button"
              className="w-40 max-w-none object-contain drop-shadow-lg sm:w-100"
            />
          </button>
        </div>
      ) : (


        <>
          <div className="relative z-10 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-purple-950/80 px-3 py-1.5 text-xs font-medium text-white ring-1 ring-white/30 hover:bg-purple-900"
            >
              Back
            </button>
            <h1 className="text-4xl font-bold tracking-wide drop-shadow">angel-baker</h1>
          </div>

          <nav className="relative z-10 flex flex-col items-end gap-3 pb-8 pr-6">
            <button
              type="button"
              onClick={() => navigate('/editor')}
              className="w-52 rounded-xl bg-white/90 px-5 py-3 text-center text-sm font-semibold text-purple-950 shadow hover:bg-white"
            >
              Play
            </button>
            {hasSaved && (
              <button
                type="button"
                onClick={() => navigate('/gallery')}
                className="w-52 rounded-xl bg-purple-950/85 px-5 py-3 text-center text-sm font-semibold text-white ring-1 ring-white/40 hover:bg-purple-900"
              >
                Continue
              </button>
            )}
            <button
              type="button"
              onClick={() => navigate('/gallery')}
              className="w-52 rounded-xl bg-purple-950/75 px-5 py-3 text-center text-sm font-medium text-white ring-1 ring-white/30 hover:bg-purple-900"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => navigate('/settings')}
              className="w-52 rounded-xl bg-purple-950/75 px-5 py-3 text-center text-sm font-medium text-white ring-1 ring-white/30 hover:bg-purple-900"
            >
              Settings
            </button>
            <button
              type="button"
              onClick={() => navigate('/credits')}
              className="w-52 rounded-xl bg-purple-950/75 px-5 py-3 text-center text-sm font-medium text-white ring-1 ring-white/30 hover:bg-purple-900"
            >
              Credits
            </button>
            <button
              type="button"
              onClick={handleExit}
              className="w-52 rounded-xl bg-neutral-950/80 px-5 py-3 text-center text-sm font-medium text-rose-200 ring-1 ring-rose-300/30 hover:bg-neutral-900"
            >
              Exit
            </button>
            {statusNote && (
              <p className="mt-1 max-w-xs text-right text-xs text-white/90 drop-shadow">
                {statusNote}
              </p>
            )}
          </nav>
        </>
      )}
    </section>
  );
}

function Gallery() {
  const { savedCharacters, loadCharacter, deleteCharacter } = useCharacterStore();

  return (
    <main className="h-full overflow-y-auto bg-neutral-50/95 p-6 text-neutral-900">
      <h1 className="mb-4 text-2xl font-bold">Gallery</h1>
      {savedCharacters.length === 0 ? (
        <p className="text-sm text-neutral-500">No saved characters yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {savedCharacters.map((char) => (
            <div key={char.id} className="rounded-xl border border-black/10 bg-white p-4">
              <div className="font-medium">{char.name}</div>
              <div className="mt-3 flex gap-2">
                <NavLink
                  to="/editor"
                  onClick={() => loadCharacter(char.id)}
                  className="rounded-lg bg-neutral-900 px-3 py-1.5 text-xs text-white"
                >
                  Edit
                </NavLink>
                <button
                  type="button"
                  onClick={() => deleteCharacter(char.id)}
                  className="rounded-lg border border-black/15 px-3 py-1.5 text-xs"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

function Settings() {
  const resetSaves = () => {
    localStorage.removeItem('angel-baker-state-v1');
    window.location.reload();
  };

  return (
    <main className="h-full overflow-y-auto bg-neutral-50/95 p-6 text-neutral-900">
      <h1 className="mb-4 text-2xl font-bold">Settings</h1>
      <div className="space-y-4 rounded-xl border border-black/10 bg-white p-5 text-sm">
        <p className="text-neutral-600">
          Prototype persistence uses browser LocalStorage on this device only.
        </p>
        <button
          type="button"
          onClick={resetSaves}
          className="rounded-lg bg-rose-700 px-4 py-2 font-medium text-white hover:bg-rose-800"
        >
          Reset Local Game Data
        </button>
      </div>
    </main>
  );
}

function Credits() {
  return (
    <main className="h-full overflow-y-auto bg-neutral-50/95 p-6 text-neutral-900">
      <h1 className="mb-4 text-2xl font-bold">Credits</h1>
      <div className="space-y-2 rounded-xl border border-black/10 bg-white p-5 text-sm">
        <p>
          <strong>Art &amp; UI Assets:</strong> Friend / Artist (hand-drawn original artwork)
        </p>
        <p>
          <strong>Code &amp; Integration:</strong> Tshedup (angel-baker browser prototype)
        </p>
      </div>
    </main>
  );
}

function StageShell() {
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  return (
    <div className="flex h-full w-full items-center justify-center bg-neutral-950">
      <div
        className="flex shrink-0 flex-col overflow-hidden bg-purple-950 shadow-2xl"
        style={{
          aspectRatio: '4 / 3',
          width: 'min(100vw, calc(100dvh * 4 / 3))',
          height: 'min(100dvh, calc(100vw * 3 / 4))',
          backgroundImage: isHome ? `url("${HOME_BG}")` : undefined,
          backgroundSize: '100% 100%',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <header className="relative z-10 flex h-12 shrink-0 items-center gap-4 border-b border-black/10 bg-white/95 px-5 text-neutral-900">
          <NavLink to="/" className="text-sm font-medium">
            Home
          </NavLink>
          <NavLink to="/editor" className="text-sm font-medium">
            Editor
          </NavLink>
          <NavLink to="/gallery" className="text-sm font-medium">
            Gallery
          </NavLink>
          <NavLink to="/settings" className="text-sm font-medium">
            Settings
          </NavLink>
          <NavLink to="/credits" className="text-sm font-medium">
            Credits
          </NavLink>
        </header>

        <div className="min-h-0 flex-1 overflow-hidden">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/editor" element={<CharacterEditor />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/credits" element={<Credits />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StageShell />
    </BrowserRouter>
  );
}