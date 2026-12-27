import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { AcademyHub } from './app/AcademyHub';
import { loadAcademyProfile, saveAcademyProfile } from './core/academyProfile';
import type { AcademyModule, AcademyProfile, ModuleProps } from './core/types';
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
  const [profile, setProfile] = useState<AcademyProfile>(() => loadAcademyProfile());
  const [activeModuleId, setActiveModuleId] = useState<string | null>(() => readModuleIdFromHash());

  useEffect(() => {
    const handleHashChange = () => {
      setActiveModuleId(readModuleIdFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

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

  if (activeModule && ActiveComponent) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 bg-slate-950 text-slate-100">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-500/30 via-indigo-500/30 to-fuchsia-500/30 border border-white/15 flex items-center justify-center text-5xl animate-bounce">
              {activeModule.emoji}
            </div>
            <div className="text-xl font-black text-white">
              Abriendo {activeModule.title}...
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
