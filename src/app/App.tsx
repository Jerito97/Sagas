import { Route, Router, Switch, useParams } from 'wouter-preact';
import { useHashLocation } from 'wouter-preact/use-hash-location';
import type { ComponentChildren } from 'preact';
import { SagaProvider } from './saga-context';
import { ScrollMemory } from './ScrollMemory';
import { TabBar } from './TabBar';
import { aroundNav } from './transition';
import { SagaPicker } from '../sections/SagaPicker';
import { Home } from '../sections/Home';
import { Works } from '../sections/Works';
import { WorkDetail } from '../sections/WorkDetail';
import { Start } from '../sections/Start';
import { Tracker } from '../sections/Tracker';
import { Characters } from '../sections/Characters';
import { CharacterDetail } from '../sections/CharacterDetail';
import { Trees } from '../sections/Trees';
import { TreeView } from '../sections/TreeView';
import { Timeline } from '../sections/Timeline';
import { Search } from '../sections/Search';
import { Favorites } from '../sections/Favorites';
import { Quiz } from '../sections/Quiz';
import { EncyclopediaHub, EncyclopediaList } from '../sections/Encyclopedia';
import { EntryDetail } from '../sections/EntryDetail';
import { isEncyclopediaKind } from '../core/entities';
import { sagas } from '../core/data';
import { t } from '../i18n/en';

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

export function App() {
  return (
    <Router hook={useHashLocation} aroundNav={aroundNav}>
      <ScrollMemory />
      <Switch>
        <Route path="/">
          <SagaPicker />
        </Route>
        <Route path="/:saga">
          <SagaShell>
            <Home />
          </SagaShell>
        </Route>
        <Route path="/:saga/works">
          <SagaShell>
            <Works />
          </SagaShell>
        </Route>
        <Route path="/:saga/works/:id">
          {(p: { id: string }) => (
            <SagaShell>
              <WorkDetail id={p.id} />
            </SagaShell>
          )}
        </Route>
        <Route path="/:saga/start/:order?">
          {(p: { order?: string }) => (
            <SagaShell>
              <Start orderId={p.order} />
            </SagaShell>
          )}
        </Route>
        <Route path="/:saga/explore">
          <SagaShell>
            <EncyclopediaHub />
          </SagaShell>
        </Route>
        <Route path="/:saga/explore/:kind">
          {(p: { kind: string }) => (
            <SagaShell>{isEncyclopediaKind(p.kind) ? <EncyclopediaList kind={p.kind} /> : <EncyclopediaHub />}</SagaShell>
          )}
        </Route>
        <Route path="/:saga/explore/:kind/:id">
          {(p: { kind: string; id: string }) => (
            <SagaShell>{isEncyclopediaKind(p.kind) ? <EntryDetail kind={p.kind} id={p.id} /> : <EncyclopediaHub />}</SagaShell>
          )}
        </Route>
        <Route path="/:saga/characters">
          <SagaShell>
            <Characters />
          </SagaShell>
        </Route>
        <Route path="/:saga/characters/:id">
          {(p: { id: string }) => (
            <SagaShell>
              <CharacterDetail id={p.id} />
            </SagaShell>
          )}
        </Route>
        <Route path="/:saga/trees">
          <SagaShell>
            <Trees />
          </SagaShell>
        </Route>
        <Route path="/:saga/trees/:id/:focus?">
          {(p: { id: string; focus?: string }) => (
            <SagaShell>
              <TreeView id={p.id} focus={p.focus} />
            </SagaShell>
          )}
        </Route>
        <Route path="/:saga/timeline">
          <SagaShell>
            <Timeline />
          </SagaShell>
        </Route>
        <Route path="/:saga/search">
          <SagaShell>
            <Search />
          </SagaShell>
        </Route>
        <Route path="/:saga/quiz">
          <SagaShell>
            <Quiz />
          </SagaShell>
        </Route>
        <Route path="/:saga/favorites">
          <SagaShell>
            <Favorites />
          </SagaShell>
        </Route>
        <Route path="/:saga/progress">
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
