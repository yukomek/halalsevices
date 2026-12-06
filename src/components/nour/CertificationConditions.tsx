import { useMemo, useState } from 'react';
import {
  BadgeCheck, Beef, BookOpenCheck, CheckCircle2, ChevronLeft, ChevronRight,
  ClipboardList, Droplets, Drumstick, Factory, Hand, HeartHandshake,
  ListChecks, Search, ShieldCheck, X,
} from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import {
  conditionChapters, normalizeConditionText,
  type ConditionChapter, type ConditionGroup,
} from '@/lib/certification-conditions';
import type { Lang } from '@/lib/nour-content';

const chapterIcons = [
  Droplets, Hand, ClipboardList, BadgeCheck, ShieldCheck,
  Beef, Drumstick, Factory, HeartHandshake,
] as const;

const labels = {
  es: {
    eyebrow: 'PLIEGO DE CONDICIONES',
    title: 'Consulta los requisitos por tema',
    description: 'Selecciona un tema, despliega sus apartados o busca una palabra para localizar rápidamente la condición que necesitas.',
    search: 'Buscar en todas las condiciones',
    placeholder: 'Buscar por palabra, requisito o actividad…',
    clear: 'Borrar búsqueda',
    open: 'Abrir apartados',
    close: 'Cerrar apartados',
    topic: 'Tema',
    sections: 'apartados',
    found: 'apartados encontrados',
    noResults: 'No hay condiciones que coincidan con tu búsqueda.',
    noResultsHelp: 'Prueba con otra palabra o revisa los temas disponibles.',
    prev: 'Tema anterior',
    next: 'Tema siguiente',
  },
  fr: {
    eyebrow: 'CAHIER DES CONDITIONS',
    title: 'Consultez les exigences par thème',
    description: 'Sélectionnez un thème, dépliez ses sections ou recherchez un mot pour retrouver rapidement la condition recherchée.',
    search: 'Rechercher dans toutes les conditions',
    placeholder: 'Rechercher un mot, une exigence ou une activité…',
    clear: 'Effacer la recherche',
    open: 'Ouvrir les sections',
    close: 'Fermer les sections',
    topic: 'Thème',
    sections: 'sections',
    found: 'sections trouvées',
    noResults: 'Aucune condition ne correspond à votre recherche.',
    noResultsHelp: 'Essayez un autre mot ou consultez les thèmes disponibles.',
    prev: 'Thème précédent',
    next: 'Thème suivant',
  },
  en: {
    eyebrow: 'CONDITIONS DOCUMENT',
    title: 'Explore the requirements by topic',
    description: 'Select a topic, expand its sections or search for a word to quickly find the condition you need.',
    search: 'Search all conditions',
    placeholder: 'Search by word, requirement or activity…',
    clear: 'Clear search',
    open: 'Expand sections',
    close: 'Collapse sections',
    topic: 'Topic',
    sections: 'sections',
    found: 'sections found',
    noResults: 'No conditions match your search.',
    noResultsHelp: 'Try another word or browse the available topics.',
    prev: 'Previous topic',
    next: 'Next topic',
  },
} as const;

function GroupBody({ group }: { group: ConditionGroup }) {
  return (
    <div className="conditions-group-body">
      {group.paragraphs?.map((paragraph) => (
        <p key={paragraph} className="conditions-group-intro">{paragraph}</p>
      ))}
      <ul className="conditions-list">
        {group.items.map((item) => (
          <li key={item}>
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CertificationConditions({ lang }: { lang: Lang }) {
  const t = labels[lang];
  const chapters = conditionChapters[lang];
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? '');
  const [openGroups, setOpenGroups] = useState<string[]>([chapters[0]?.groups[0]?.id ?? '']);
  const [query, setQuery] = useState('');
  const normalizedQuery = normalizeConditionText(query);
  const activeIndex = Math.max(0, chapters.findIndex((chapter) => chapter.id === activeId));
  const activeChapter = chapters[activeIndex] ?? chapters[0];

  const searchResults = useMemo(() => {
    if (!normalizedQuery) return [] as ConditionChapter[];
    return chapters.flatMap((chapter) => {
      const chapterMatches = normalizeConditionText(chapter.title).includes(normalizedQuery);
      const groups = chapter.groups.flatMap((group) => {
        const groupMatches = chapterMatches || normalizeConditionText(group.title).includes(normalizedQuery);
        const paragraphs = groupMatches
          ? group.paragraphs
          : group.paragraphs?.filter((paragraph) => normalizeConditionText(paragraph).includes(normalizedQuery));
        const items = groupMatches
          ? group.items
          : group.items.filter((item) => normalizeConditionText(item).includes(normalizedQuery));
        if (!groupMatches && !paragraphs?.length && items.length === 0) return [];
        return [{ ...group, ...(paragraphs ? { paragraphs } : {}), items }];
      });
      return groups.length > 0 ? [{ ...chapter, groups }] : [];
    });
  }, [chapters, normalizedQuery]);

  if (!activeChapter) return null;
  const ActiveIcon = chapterIcons[activeIndex] ?? BookOpenCheck;
  const allOpen = activeChapter.groups.every((group) => openGroups.includes(group.id));
  const resultCount = searchResults.reduce((total, chapter) => total + chapter.groups.length, 0);

  function selectChapter(index: number) {
    const nextChapter = chapters[index];
    if (!nextChapter) return;
    setActiveId(nextChapter.id);
    setOpenGroups(nextChapter.groups[0] ? [nextChapter.groups[0].id] : []);
  }

  return (
    <section className="conditions-block" aria-labelledby="conditions-title">
      <div className="conditions-heading">
        <div>
          <span className="eyebrow text-petrol">{t.eyebrow}</span>
          <h2 id="conditions-title">{t.title}</h2>
        </div>
        <p>{t.description}</p>
      </div>

      <div className="conditions-search">
        <Search size={21} aria-hidden="true" />
        <label className="sr-only" htmlFor={`conditions-search-${lang}`}>{t.search}</label>
        <input
          id={`conditions-search-${lang}`}
          type="search"
          value={query}
          placeholder={t.placeholder}
          onChange={(event) => setQuery(event.target.value)}
        />
        {query && (
          <button type="button" onClick={() => setQuery('')} aria-label={t.clear} title={t.clear}>
            <X size={19} aria-hidden="true" />
          </button>
        )}
      </div>

      {normalizedQuery ? (
        <div className="conditions-results" aria-live="polite">
          <div className="conditions-results-count">
            <ListChecks size={19} aria-hidden="true" />
            <strong>{resultCount}</strong> {t.found}
          </div>
          {searchResults.length === 0 ? (
            <div className="conditions-empty">
              <Search size={28} aria-hidden="true" />
              <h3>{t.noResults}</h3>
              <p>{t.noResultsHelp}</p>
              <Button type="button" variant="outline" onClick={() => setQuery('')}>{t.clear}</Button>
            </div>
          ) : (
            searchResults.map((chapter) => (
              <section className="conditions-result-chapter" key={chapter.id}>
                <h3>{chapter.title}</h3>
                {chapter.groups.map((group) => (
                  <article className="conditions-result-group" key={group.id}>
                    <h4>{group.title}</h4>
                    <GroupBody group={group} />
                  </article>
                ))}
              </section>
            ))
          )}
        </div>
      ) : (
        <div className="conditions-layout">
          <nav className="conditions-nav" aria-label={t.eyebrow}>
            {chapters.map((chapter, index) => {
              const Icon = chapterIcons[index] ?? BookOpenCheck;
              const isActive = chapter.id === activeChapter.id;
              return (
                <button
                  type="button"
                  key={chapter.id}
                  className={`conditions-nav-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => selectChapter(index)}
                >
                  <span className="conditions-nav-icon"><Icon size={19} aria-hidden="true" /></span>
                  <span className="conditions-nav-copy">
                    <small>{String(index + 1).padStart(2, '0')}</small>
                    <span>{chapter.title}</span>
                  </span>
                  <ChevronRight className="conditions-nav-arrow" size={17} aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <article className="conditions-stage" aria-live="polite">
            <header className="conditions-stage-head">
              <div className="conditions-stage-title">
                <span className="conditions-stage-icon"><ActiveIcon size={24} aria-hidden="true" /></span>
                <div>
                  <span>{t.topic} {String(activeIndex + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</span>
                  <h3>{activeChapter.title}</h3>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setOpenGroups(allOpen ? [] : activeChapter.groups.map((group) => group.id))}
              >
                <ListChecks size={16} aria-hidden="true" />
                {allOpen ? t.close : t.open}
              </Button>
            </header>
            <p className="conditions-stage-summary">{activeChapter.summary}</p>
            <div className="conditions-stage-count">{activeChapter.groups.length} {t.sections}</div>

            <Accordion type="multiple" value={openGroups} onValueChange={setOpenGroups} className="conditions-accordion">
              {activeChapter.groups.map((group) => (
                <AccordionItem value={group.id} key={group.id} className="conditions-group">
                  <AccordionTrigger className="conditions-group-trigger">
                    <span>{group.title}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <GroupBody group={group} />
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            <footer className="conditions-stage-footer">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={activeIndex === 0}
                onClick={() => selectChapter(activeIndex - 1)}
              >
                <ChevronLeft size={16} aria-hidden="true" />{t.prev}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={activeIndex === chapters.length - 1}
                onClick={() => selectChapter(activeIndex + 1)}
              >
                {t.next}<ChevronRight size={16} aria-hidden="true" />
              </Button>
            </footer>
          </article>
        </div>
      )}
    </section>
  );
}
