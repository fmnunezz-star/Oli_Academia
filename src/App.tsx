import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AcademyHub } from './app/AcademyHub';
import { applyCurrentAcademyTheme, loadAcademyCompanion } from './core/academyCompanion';
import { loadAcademyProfile, saveAcademyProfile } from './core/academyProfile';
import type { AcademyModule, AcademyProfile, ModuleProps } from './core/types';
import { primeLowLatencyAudioContext } from './modules/piano/audio/micGesturePrimer';
import { CatMascot } from './modules/piano/components/CatMascot';
import { getModuleById } from './modules/registry';

// Cache lazy-loaded components per module ID so React doesn't re-create lazy wrappers on render
const lazyModuleCache = new Map<string, React.LazyExoticComponent<React.ComponentType<ModuleProps>>>();

function getLazyModuleComponent(
  mod: AcademyModule
): React.LazyExoticComponent<React.ComponentType<ModuleProps>> | null {
  if (mod.status !== 'active' || !mod.load) return null;
  let cached = lazyModuleCache.get(mod.id);
  if (!cached) {
    cached = React.lazy(mod.load);
    lazyModuleCache.set(mod.id, cached);
  }
  return cached;
}

function readModuleIdFromHash(): string | null {
  const hash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!hash) return null;
  const mod = getModuleById(hash);
  return mod && mod.status === 'active' ? mod.id : null;
}

function writeModuleIdToHash(moduleId: string | null): void {
  const targetHash = moduleId ? `#/${moduleId}` : '#/';
  if (window.location.hash !== targetHash) {
    window.location.hash = targetHash;
  }
}

export function App() {
  const [profile, setProfile] = useState<AcademyProfile>(() => {
    applyCurrentAcademyTheme();
    return loadAcademyProfile();
  });
  const [activeModuleId, setActiveModuleId] = useState<string | null>(() => readModuleIdFromHash());

  useEffect(() => {
    applyCurrentAcademyTheme();
  }, [activeModuleId]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveModuleId(readModuleIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeModuleId]);

  const updateProfile = useCallback((patch: Partial<AcademyProfile>) => {
    setProfile((prev) => {
      const next: AcademyProfile = { ...prev, ...patch };
      saveAcademyProfile(next);
      return next;
    });
  }, []);

  const handleSelectModule = useCallback(
    (moduleId: string) => {
      const mod = getModuleById(moduleId);
      if (!mod || mod.status !== 'active') return;
      if (mod.id === 'piano') {
        primeLowLatencyAudioContext();
      }
      updateProfile({ lastModuleId: mod.id });
      setActiveModuleId(mod.id);
      writeModuleIdToHash(mod.id);
    },
    [updateProfile]
  );

  const handleBackToAcademy = useCallback(() => {
    setActiveModuleId(null);
    writeModuleIdToHash(null);
  }, []);

  const activeModule = useMemo(() => getModuleById(activeModuleId), [activeModuleId]);
  const ActiveComponent = useMemo(
    () => (activeModule ? getLazyModuleComponent(activeModule) : null),
    [activeModule]
  );
  const companion = useMemo(() => loadAcademyCompanion(), [activeModuleId]);

  if (activeModule && ActiveComponent) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-michi-pattern flex flex-col items-center justify-center p-6">
            <div
              className="flex flex-col items-center justify-center gap-3 px-8 py-7 rounded-[2rem] border-2 text-center shadow-tactile-card animate-pop-bounce"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--surface-border)',
                color: 'var(--text-primary)'
              }}
            >
              <CatMascot
                catId={companion.catId}
                accessories={companion.accessories}
                size="lg"
                mood="happy"
                label={`Cargando ${activeModule.title}`}
              />
              <div className="font-display text-2xl font-bold tracking-tight flex items-center gap-2">
                <span>{activeModule.emoji}</span>
                <span>Abriendo {activeModule.title}...</span>
              </div>
              <p
                className="text-sm font-semibold"
                style={{ color: 'var(--text-secondary)' }}
              >
                {companion.equippedCat.name} está preparando todo para vos ✨
              </p>
            </div>
          </div>
        }
      >
        <ActiveComponent
          onBackToAcademy={handleBackToAcademy}
          studentName={profile.studentName}
        />
      </Suspense>
    );
  }

  return (
    <AcademyHub
      profile={profile}
      onUpdateProfile={updateProfile}
      onSelectModule={handleSelectModule}
    />
  );
}

export default App;
