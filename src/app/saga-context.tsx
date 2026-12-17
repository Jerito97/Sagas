import { createContext, type ComponentChildren } from 'preact';
import { useContext, useEffect, useState } from 'preact/hooks';
import { loadSaga, type SagaData } from '../core/data';
import { useProgress, type Progress } from '../core/storage';
import { Loading } from '../components/ui';

interface Ctx {
  data: SagaData;
  progress: Progress;
}

const SagaContext = createContext<Ctx | null>(null);

export function useSaga(): Ctx {
  const ctx = useContext(SagaContext);
  if (!ctx) throw new Error('useSaga fuera de SagaProvider');
  return ctx;
}

export function SagaProvider({ sagaId, children }: { sagaId: string; children: ComponentChildren }) {
  const [data, setData] = useState<SagaData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const progress = useProgress(sagaId);

  useEffect(() => {
    let alive = true;
    setData(null);
    loadSaga(sagaId)
      .then((d) => alive && setData(d))
      .catch((e: Error) => alive && setError(e.message));
    document.documentElement.dataset.saga = sagaId;
    return () => {
      alive = false;
    };
  }, [sagaId]);

  if (error) return <p class="empty">{error}</p>;
  if (!data) return <Loading />;
  return <SagaContext.Provider value={{ data, progress }}>{children}</SagaContext.Provider>;
}
