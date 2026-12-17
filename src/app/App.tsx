import { Route, Router, Switch, useParams } from 'wouter-preact';
import { useHashLocation } from 'wouter-preact/use-hash-location';
import { useEffect } from 'preact/hooks';
import { useLocation } from 'wouter-preact';
import type { ComponentChildren } from 'preact';
import { SagaProvider } from './saga-context';
import { TabBar } from './TabBar';
import { SagaPicker } from '../sections/SagaPicker';
import { Home } from '../sections/Home';
import { Works } from '../sections/Works';
import { WorkDetail } from '../sections/WorkDetail';
import { Start } from '../sections/Start';
import { Tracker } from '../sections/Tracker';
import { sagas } from '../core/data';
import { t } from '../i18n/es-AR';

function SagaShell({ children }: { children: ComponentChildren }) {
  const { saga } = useParams<{ saga: string }>();
  if (!sagas.some((s) => s.id === saga && s.enabled)) return <SagaPicker />;
  return (
    <SagaProvider sagaId={saga}>
      {children}
      <TabBar sagaId={saga} />
    </SagaProvider>
  );
}

function ScrollTop() {
  const [loc] = useLocation();
  useEffect(() => window.scrollTo(0, 0), [loc]);
  return null;
}

export function App() {
  return (
    <Router hook={useHashLocation}>
      <ScrollTop />
      <Switch>
        <Route path="/">
          <SagaPicker />
        </Route>
        <Route path="/:saga">
          <SagaShell>
            <Home />
          </SagaShell>
        </Route>
        <Route path="/:saga/obras">
          <SagaShell>
            <Works />
          </SagaShell>
        </Route>
        <Route path="/:saga/obras/:id">
          {(p: { id: string }) => (
            <SagaShell>
              <WorkDetail id={p.id} />
            </SagaShell>
          )}
        </Route>
        <Route path="/:saga/empezar/:order?">
          {(p: { order?: string }) => (
            <SagaShell>
              <Start orderId={p.order} />
            </SagaShell>
          )}
        </Route>
        <Route path="/:saga/progreso">
          <SagaShell>
            <Tracker />
          </SagaShell>
        </Route>
        <Route>
          <main class="page">
            <p class="empty">{t.works.notFound}</p>
          </main>
        </Route>
      </Switch>
    </Router>
  );
}
