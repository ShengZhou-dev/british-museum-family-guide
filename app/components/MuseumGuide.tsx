"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { exhibits, type Exhibit } from "../data/exhibits";
import {
  museumLevels,
  museumMapPoints,
  OFFICIAL_MUSEUM_MAP,
  type MuseumLevelKey,
} from "../data/museum-map";

type View = "home" | "list" | "detail";
type DetailSection = "quick" | "story" | "together";
type ListFilter = "all" | "before" | "must" | "core" | "expanded" | "favorites";

const TOTAL_EXHIBITS = exhibits.length;
const MUST_SEE_IDS = new Set([
  "rosetta-stone",
  "lion-hunt",
  "admonitions-scroll",
  "parthenon",
  "sutton-hoo",
  "royal-game-ur",
  "hunefer-book-dead",
  "hoa-hakananai-a",
  "benin-bronzes",
  "david-vases",
  "ife-head",
  "gayer-anderson-cat",
]);
const CORE_EXHIBIT_IDS = new Set(exhibits.filter((item) => item.isCore).map((item) => item.id));

const STORAGE_KEYS = {
  completed: "bm-family-guide-completed",
  favorites: "bm-family-guide-favorites",
};

function readStoredList(key: string) {
  try {
    return JSON.parse(window.localStorage.getItem(key) ?? "[]") as string[];
  } catch {
    return [];
  }
}

function routeStage(item: Exhibit) {
  if (item.order <= 8) return "10:50—12:10 · 预约前底层路线";
  if (item.id === "admonitions-scroll") return "12:30 · 91a号厅固定预约";
  const level = museumMapPoints[item.id]?.level;
  if (level === "L5") return "预约后 · Level 5";
  if (level === "L3") return "预约后 · Level 3环形路线";
  if (level === "L2") return "继续下楼 · Level 2";
  if (level === "L1") return "继续下楼 · Level 1";
  if (level === "G") return "最后一圈 · 底层";
  return "收尾 · Level -2";
}

function PlaceholderArt({ exhibit, compact = false }: { exhibit: Exhibit; compact?: boolean }) {
  if (exhibit.image) {
    return (
      <div key={exhibit.id} className={`placeholder-art has-photo${compact ? " placeholder-art--compact" : ""}`}>
        {/* A plain image keeps dynamic local PWA assets compatible with the static GitHub Pages export. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="exhibit-photo"
          key={exhibit.image.src}
          src={exhibit.image.src}
          alt={exhibit.image.alt}
          loading={compact ? "lazy" : "eager"}
        />
        {!compact && (
          <div className="photo-caption">
            <span>现场识别图</span>
            <strong>{exhibit.visualCue}</strong>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`placeholder-art${compact ? " placeholder-art--compact" : ""}`}
      style={{ "--art-bg": exhibit.palette, "--art-accent": exhibit.accent } as React.CSSProperties}
      aria-label={`图片占位：${exhibit.visualCue}`}
    >
      <div className="placeholder-orbit" aria-hidden="true" />
      <span className="placeholder-symbol" aria-hidden="true">{exhibit.symbol}</span>
      {!compact && (
        <div className="placeholder-caption">
          <span>图片占位</span>
          <strong>{exhibit.visualCue}</strong>
        </div>
      )}
    </div>
  );
}

function MapPanel({
  selected,
  next,
  level,
  onLevelChange,
  onOpenExhibit,
}: {
  selected: Exhibit;
  next: Exhibit | null;
  level: MuseumLevelKey;
  onLevelChange: (level: MuseumLevelKey) => void;
  onOpenExhibit: (id: string) => void;
}) {
  const floor = museumLevels.find((item) => item.key === level) ?? museumLevels[1];
  const stops = exhibits.filter((item) => museumMapPoints[item.id]?.level === level);
  const selectedPoint = museumMapPoints[selected.id];
  const nextPoint = next ? museumMapPoints[next.id] : null;

  return (
    <section className="route-map" aria-label="博物馆示意导航">
      <header className="map-header">
        <div>
          <span className="card-kicker">FLOOR GUIDE</span>
          <h2>展厅导航</h2>
        </div>
        <span className="map-live-dot">示意</span>
      </header>

      <nav className="floor-tabs" aria-label="选择楼层">
        {museumLevels.map((item) => (
          <button
            key={item.key}
            className={item.key === level ? "is-active" : ""}
            onClick={() => onLevelChange(item.key)}
            aria-label={item.label}
          >
            {item.short}
          </button>
        ))}
      </nav>

      <div className="map-floor-name"><strong>{floor.label}</strong><span>{stops.length}个路线点</span></div>
      <div className="museum-schematic" aria-label={`${floor.label}路线示意图`}>
        <i className="map-wing map-wing--north" aria-hidden="true" />
        <i className="map-wing map-wing--south" aria-hidden="true" />
        <i className="map-wing map-wing--west" aria-hidden="true" />
        <i className="map-wing map-wing--east" aria-hidden="true" />
        <span className="map-court" aria-hidden="true">中庭</span>
        {stops.map((item) => {
          const point = museumMapPoints[item.id];
          const isCurrent = item.id === selected.id;
          const isNext = item.id === next?.id;
          return (
            <button
              key={item.id}
              className={`map-stop${isCurrent ? " is-current" : ""}${isNext ? " is-next" : ""}`}
              style={{ "--map-x": `${point.x}%`, "--map-y": `${point.y}%` } as React.CSSProperties}
              onClick={() => onOpenExhibit(item.id)}
              aria-label={`打开第${item.order}站 ${item.title}，${item.room}`}
              title={`${item.order}. ${item.title} · ${item.room}`}
            >
              {item.order}
            </button>
          );
        })}
      </div>

      <div className="map-legend"><span><i className="is-current" />当前</span><span><i className="is-next" />下一站</span></div>

      {selectedPoint.level === level ? (
        <div className="map-current-stop">
          <span>你正在看的展品</span>
          <strong>{selected.title}</strong>
          <small>{selected.room} · {floor.label}</small>
        </div>
      ) : (
        <div className="map-current-stop is-browsing">
          <span>正在浏览其他楼层</span>
          <strong>{floor.label}</strong>
          <small>点地图上的编号可直接打开展品</small>
        </div>
      )}

      {next && (
        <div className="map-next-stop">
          <span>下一站</span>
          <strong>{next.order}. {next.title}</strong>
          <small>{next.room}{nextPoint?.level !== selectedPoint.level ? ` · 前往${museumLevels.find((item) => item.key === nextPoint?.level)?.label}` : " · 同层"}</small>
        </div>
      )}

      <p className="map-disclaimer">这是路线示意，不是实时室内定位。楼梯、电梯与临时关闭请以现场标识为准。</p>
      <a className="official-map-link" href={OFFICIAL_MUSEUM_MAP} target="_blank" rel="noreferrer">
        打开馆方楼层地图 <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="progress-track" aria-label={`参观进度 ${value}/${TOTAL_EXHIBITS}`}>
      <span style={{ width: `${(value / TOTAL_EXHIBITS) * 100}%` }} />
    </div>
  );
}

export default function MuseumGuide() {
  const [view, setView] = useState<View>("home");
  const [selectedId, setSelectedId] = useState(exhibits[0].id);
  const [section, setSection] = useState<DetailSection>("quick");
  const [completed, setCompleted] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [listFilter, setListFilter] = useState<ListFilter>("all");
  const [offlineReady, setOfflineReady] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [mapLevel, setMapLevel] = useState<MuseumLevelKey>(museumMapPoints[exhibits[0].id].level);

  const selected = exhibits.find((item) => item.id === selectedId) ?? exhibits[0];
  const next = exhibits[selected.order] ?? null;
  const visibleExhibits = useMemo(
    () => exhibits.filter((item) => {
      if (listFilter === "before") return item.order <= 8;
      if (listFilter === "must") return MUST_SEE_IDS.has(item.id);
      if (listFilter === "core") return CORE_EXHIBIT_IDS.has(item.id);
      if (listFilter === "expanded") return !CORE_EXHIBIT_IDS.has(item.id);
      if (listFilter === "favorites") return favorites.includes(item.id);
      return true;
    }),
    [favorites, listFilter],
  );

  useEffect(() => {
    const hydrationFrame = window.requestAnimationFrame(() => {
      setCompleted(readStoredList(STORAGE_KEYS.completed));
      setFavorites(readStoredList(STORAGE_KEYS.favorites));
      setHydrated(true);
    });

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./" })
        .then((registration) => {
          if (registration.active) setOfflineReady(true);
          navigator.serviceWorker.addEventListener("controllerchange", () => setOfflineReady(true));
        })
        .catch(() => setOfflineReady(false));
    }
    return () => window.cancelAnimationFrame(hydrationFrame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEYS.completed, JSON.stringify(completed));
  }, [completed, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites, hydrated]);

  function openExhibit(id: string) {
    setSelectedId(id);
    setMapLevel(museumMapPoints[id]?.level ?? "G");
    setSection("quick");
    setView("detail");
    setMapOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleFavorite(id: string) {
    setFavorites((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function toggleCompleted(id: string) {
    setCompleted((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  const firstUnfinished = exhibits.find((item) => !completed.includes(item.id)) ?? exhibits[0];

  return (
    <main className="app-shell">
      <div className="ambient-shape ambient-shape--one" aria-hidden="true" />
      <div className="ambient-shape ambient-shape--two" aria-hidden="true" />

      {view === "home" && (
        <div className="screen home-screen">
          <header className="topbar">
            <button className="wordmark" onClick={() => setView("home")} aria-label="返回首页">
              <span className="wordmark-mark" aria-hidden="true">博</span>
              <span>大英博物馆<br /><small>亲子讲解</small></span>
            </button>
            <div className={`offline-pill${offlineReady ? " is-ready" : ""}`}>
              <span aria-hidden="true" />
              {offlineReady ? "可离线使用" : "正在准备离线"}
            </div>
          </header>

          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow">60件代表展品 · 核心30 + 扩展30 · 中文亲子路线</p>
              <h1>把世界历史，<br /><em>讲成她们听得懂的故事。</em></h1>
              <p className="hero-intro">
                这是爸爸的现场提词器。你看一眼，再用自己的话讲给9岁和13岁的女儿听。
              </p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => openExhibit(firstUnfinished.id)}>
                  {completed.length ? "继续参观" : "开始第1站"}<span aria-hidden="true">→</span>
                </button>
                <button className="secondary-button" onClick={() => setView("list")}>
                  浏览全部展品
                </button>
              </div>
            </div>

            <div className="route-ticket">
              <div className="ticket-topline">
                <span>今日路线</span>
                <strong>{completed.length}<small>/{TOTAL_EXHIBITS} 已完成</small></strong>
              </div>
              <Progress value={completed.length} />
              <button className="next-stop" onClick={() => openExhibit(firstUnfinished.id)}>
                <PlaceholderArt exhibit={firstUnfinished} compact />
                <span>
                  <small>{completed.length ? "下一站" : "从这里开始"}</small>
                  <strong>{firstUnfinished.order.toString().padStart(2, "0")} · {firstUnfinished.title}</strong>
                  <em>{firstUnfinished.room} · {firstUnfinished.duration}</em>
                </span>
                <b aria-hidden="true">›</b>
              </button>
            </div>
          </section>

          <section className="selection-logic" aria-labelledby="selection-logic-title">
            <div className="selection-logic__intro">
              <span className="card-kicker">WHY THESE 60</span>
              <h2 id="selection-logic-title">不是“最贵的六十件”，而是六十个观察世界的入口</h2>
              <p>这份菜单同时考虑历史代表性、孩子能否现场看出细节，以及真实参观时的展厅分布。原有30件仍标为核心，新增30件标为扩展；默认顺序则把它们按楼层与展厅重新合并，避免来回走。</p>
            </div>
            <div className="selection-criteria">
              <article><b>01</b><strong>文明与地域</strong><span>覆盖非洲、亚洲、欧洲、美洲与太平洋，不让“世界史”只剩地中海。</span></article>
              <article><b>02</b><strong>时间跨度</strong><span>从约120万年前的石器，到2004年的当代艺术，看到技术与观念的变化。</span></article>
              <article><b>03</b><strong>孩子可观察</strong><span>优先选择能数、找、比较、换角度观看的物件，而不只依赖年代记忆。</span></article>
              <article><b>04</b><strong>故事与证据</strong><span>每件都能讲“怎么知道”，并保留争议、不确定性和多种解释。</span></article>
              <article><b>05</b><strong>馆方代表性</strong><span>参考馆方重点路线、亲子路线与常设展厅，同时接受临时关闭或外借。</span></article>
              <article><b>06</b><strong>收藏史视角</strong><span>不回避殖民、战争、市场、发掘和返还讨论，解释物件为何会在伦敦。</span></article>
            </div>
          </section>

          <section className="appointment-plan" aria-label="预约时间路线">
            <div className="appointment-lead">
              <span className="appointment-time">12:30</span>
              <div>
                <span className="card-kicker">固定预约 · 全路线的时间锚点</span>
                <h2>《女史箴图》</h2>
                <p>Level 4 · 91a号厅 · 经90号厅进入</p>
              </div>
            </div>
            <div className="appointment-timeline">
              <div><b>10:50</b><span>入馆</span><p>中庭集合，快速确认路线</p></div>
              <div><b>11:05—12:05</b><span>预约前路线</span><p>连续走4、6、10号厅；7—8站按时间取舍</p></div>
              <div className="is-alert"><b>12:10</b><span>最迟转场</span><p>北楼梯 / 北电梯上到Level 4</p></div>
              <div className="is-anchor"><b>12:30</b><span>加入队列</span><p>按预约要求，不要提前排队</p></div>
            </div>
            <div className="appointment-rule">
              <strong>现场判断</strong>
              <p>若11:50还没离开6号厅，就跳过第7—8站，直接去Level 4。预约结束后先上Level 5，再按3 → 2 → 1 → 底层 → -2逐层下降。进入91a前先读好讲稿；馆方提示展厅内不允许 guided tours，进去后以安静观察为主。</p>
            </div>
          </section>

          <section className="home-grid" aria-label="参观提示">
            <article className="info-card info-card--warm">
              <span className="card-kicker">出发前</span>
              <h2>先完整打开一次</h2>
              <p>看到右上角“可离线使用”后，即使馆内网络不稳定，也能继续阅读。</p>
              <div className="wifi-lines" aria-hidden="true"><i /><i /><i /></div>
            </article>
            <article className="info-card">
              <span className="card-kicker">现场原则</span>
              <h2>少讲一点，多看一会儿</h2>
              <p>每件只选一个故事。孩子开始观察和提问时，就让讲解停下来。</p>
              <span className="big-quote" aria-hidden="true">“</span>
            </article>
          </section>

          <section className="preview-section">
            <div className="section-heading">
              <div>
                <span className="card-kicker">ROUTE PREVIEW</span>
                <h2>六十件代表作，按兴趣自由组合</h2>
              </div>
              <button onClick={() => setView("list")}>查看全部 <span aria-hidden="true">→</span></button>
            </div>
            <div className="mini-route">
              {exhibits.slice(0, 4).map((item) => (
                <button key={item.id} onClick={() => openExhibit(item.id)}>
                  <span className="mini-number">{item.order.toString().padStart(2, "0")}</span>
                  <span><strong>{item.title}</strong><small>{item.room}</small></span>
                  <em style={{ background: item.palette }} aria-hidden="true">{item.symbol}</em>
                </button>
              ))}
            </div>
          </section>

          <footer className="home-footer">
            <p>资料状态：60件原创讲解 · 每件深度版600—800字 · 展出状态请以现场为准</p>
            <button onClick={() => setView("list")}>打开路线</button>
          </footer>
        </div>
      )}

      {view === "list" && (
        <div className="screen list-screen">
          <header className="subpage-header">
            <button className="back-button" onClick={() => setView("home")} aria-label="返回首页">←</button>
            <div><span className="card-kicker">FAMILY ROUTE</span><h1>六十件展品</h1></div>
            <button
              className={`filter-button${listFilter === "favorites" ? " is-active" : ""}`}
              onClick={() => setListFilter(listFilter === "favorites" ? "all" : "favorites")}
            >
              {listFilter === "favorites" ? "显示全部" : `收藏 ${favorites.length}`}
            </button>
          </header>

          <div className="list-progress">
            <div><strong>{completed.length}</strong><span>件已完成</span></div>
            <Progress value={completed.length} />
            <span>{TOTAL_EXHIBITS - completed.length} 件待探索</span>
          </div>

          <nav className="route-filters" aria-label="筛选展品">
            <button className={listFilter === "all" ? "is-active" : ""} onClick={() => setListFilter("all")}>全部 60</button>
            <button className={listFilter === "before" ? "is-active" : ""} onClick={() => setListFilter("before")}>预约前 8</button>
            <button className={listFilter === "must" ? "is-active" : ""} onClick={() => setListFilter("must")}>必看 12</button>
            <button className={listFilter === "core" ? "is-active" : ""} onClick={() => setListFilter("core")}>核心 30</button>
            <button className={listFilter === "expanded" ? "is-active" : ""} onClick={() => setListFilter("expanded")}>扩展 30</button>
            <button className={listFilter === "favorites" ? "is-active" : ""} onClick={() => setListFilter("favorites")}>我的收藏</button>
            <button className="open-map-button" onClick={() => setMapOpen(true)}>⌖ 地图导航</button>
          </nav>

          <div className="exhibit-list">
            {visibleExhibits.map((item, index) => {
              const isDone = completed.includes(item.id);
              const isFavorite = favorites.includes(item.id);
              const stage = routeStage(item);
              const showStage = index === 0 || routeStage(visibleExhibits[index - 1]) !== stage;
              return (
                <Fragment key={item.id}>
                  {showStage && <div className="route-group-heading"><span>{stage}</span><small>同一楼层连续逛，整组都可以跳过</small></div>}
                  <article className={`exhibit-row${isDone ? " is-done" : ""}`}>
                    <button className="row-main" onClick={() => openExhibit(item.id)}>
                      <PlaceholderArt exhibit={item} compact />
                      <span className="row-copy">
                        <span className="row-meta">
                          {item.order <= 8 ? "预约前" : item.id === "admonitions-scroll" ? "12:30预约" : CORE_EXHIBIT_IDS.has(item.id) ? "核心路线" : "扩展选择"} · {MUST_SEE_IDS.has(item.id) ? "必看" : "可选"}
                        </span>
                        <strong>{item.title}</strong>
                        <em>{item.englishTitle}</em>
                        <small>{item.era} · {item.duration}</small>
                      </span>
                    </button>
                    <button
                      className={`heart-button${isFavorite ? " is-active" : ""}`}
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={isFavorite ? `取消收藏${item.title}` : `收藏${item.title}`}
                    >
                      {isFavorite ? "♥" : "♡"}
                    </button>
                    {isDone && <span className="done-badge">已看</span>}
                  </article>
                </Fragment>
              );
            })}
          </div>

          {listFilter === "favorites" && visibleExhibits.length === 0 && (
            <div className="empty-state">
              <span>♡</span><h2>还没有收藏</h2><p>点展品右侧的心形，先把最感兴趣的留在这里。</p>
              <button className="secondary-button" onClick={() => setListFilter("all")}>查看全部展品</button>
            </div>
          )}

          <div className="accuracy-note">
            <strong>现场提示</strong>
            <p>藏品可能外借，展厅也可能临时关闭。请以馆内标识和工作人员说明为准。</p>
          </div>
        </div>
      )}

      {view === "detail" && (
        <div className="screen detail-screen">
          <header className="detail-topbar">
            <button className="back-button" onClick={() => setView("list")} aria-label="返回展品列表">←</button>
            <span>第 {selected.order} 站 / 共 {TOTAL_EXHIBITS} 站</span>
            <button
              className={`detail-heart${favorites.includes(selected.id) ? " is-active" : ""}`}
              onClick={() => toggleFavorite(selected.id)}
              aria-label={favorites.includes(selected.id) ? "取消收藏" : "收藏"}
            >
              {favorites.includes(selected.id) ? "♥" : "♡"}
            </button>
          </header>
          <Progress value={selected.order - 1} />

          <div className="detail-layout">
            <div className="detail-content">
              <PlaceholderArt exhibit={selected} />
              {selected.image && (
                <p className="image-credit">
                  照片：<a href={selected.image.sourceUrl} target="_blank" rel="noreferrer">{selected.image.credit}</a>
                  <span> · {selected.image.license} · Wikimedia Commons</span>
                </p>
              )}

              <div className="detail-title">
                <div className="detail-index">{selected.order.toString().padStart(2, "0")}</div>
                <div>
                  <p>{selected.region} · {selected.era}</p>
                  <h1>{selected.title}</h1>
                  <span>{selected.englishTitle}</span>
                </div>
              </div>

              <div className="detail-facts">
                <div><small>位置</small><strong>{selected.room}</strong></div>
                <div><small>楼层</small><strong>{selected.floor}</strong></div>
                <div><small>建议时间</small><strong>{selected.duration}</strong></div>
              </div>

              {selected.id === "admonitions-scroll" && (
                <section className="appointment-detail">
                  <span>12:30 预约</span>
                  <div>
                    <strong>到91号厅加入队列</strong>
                    <p>经90号厅进入，位于Level 4。不要提前排队；馆方提示展厅内不允许 guided tours，建议排队前看完讲稿，出来后再展开讨论。</p>
                  </div>
                </section>
              )}

              <nav className="section-tabs" aria-label="讲解内容">
                <button className={section === "quick" ? "is-active" : ""} onClick={() => setSection("quick")}>30秒版</button>
                <button className={section === "story" ? "is-active" : ""} onClick={() => setSection("story")}>深度版</button>
                <button className={section === "together" ? "is-active" : ""} onClick={() => setSection("together")}>亲子互动</button>
              </nav>

              <section className="narration-card" aria-live="polite">
                {section === "quick" && (
                  <div className="quick-copy">
                    <span className="narration-label"><i /> 人多时，就讲这一段</span>
                    <p>{selected.quick}</p>
                    <button onClick={() => setSection("story")}>还有时间？读深度版 <span aria-hidden="true">→</span></button>
                  </div>
                )}

                {section === "story" && (
                  <div className="story-copy">
                    <span className="narration-label"><i /> 深度讲解 · 约600—800字 · 不用逐字读</span>
                    {selected.story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
                    <aside><strong>讲述提醒</strong>说到孩子开始观察时，就停下来。她们的发现比讲完全文更重要。</aside>
                  </div>
                )}

                {section === "together" && (
                  <div className="interaction-stack">
                    <article className="interaction-card interaction-card--yellow">
                      <span><b>9</b> 问妹妹</span>
                      <h2>{selected.youngerQuestion}</h2>
                      <p>{selected.youngerNudge}</p>
                    </article>
                    <article className="interaction-card interaction-card--blue">
                      <span><b>13</b> 给姐姐的深入问题</span>
                      <h2>多想一步</h2>
                      <p>{selected.olderDeepDive}</p>
                    </article>
                    <article className="interaction-card interaction-card--green">
                      <span><b>◎</b> 全家观察任务</span>
                      <h2>{selected.observation}</h2>
                    </article>
                  </div>
                )}
              </section>

              <section className="next-direction">
                <span className="card-kicker">下一站怎么走</span>
                <p>{selected.nextHint}</p>
              </section>

              <div className="detail-actions">
                <button
                  className={`complete-button${completed.includes(selected.id) ? " is-complete" : ""}`}
                  onClick={() => toggleCompleted(selected.id)}
                >
                  <span aria-hidden="true">{completed.includes(selected.id) ? "✓" : "○"}</span>
                  {completed.includes(selected.id) ? "这一站已完成" : "标记这一站完成"}
                </button>
                {next ? (
                  <button className="primary-button" onClick={() => openExhibit(next.id)}>
                    下一站 <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button className="primary-button" onClick={() => setView("home")}>完成路线 <span aria-hidden="true">→</span></button>
                )}
              </div>

              <p className="source-note">讲解文字为家庭版原创内容；图片来自 Wikimedia Commons，作者与许可见图片下方链接。</p>
            </div>
            <aside className="detail-map-rail">
              <MapPanel
                selected={selected}
                next={next}
                level={mapLevel}
                onLevelChange={setMapLevel}
                onOpenExhibit={openExhibit}
              />
            </aside>
          </div>
        </div>
      )}

      {(view === "detail" || view === "list") && (
        <button className="map-fab" onClick={() => setMapOpen(true)} aria-label="打开展厅导航">
          <span aria-hidden="true">⌖</span> 地图
        </button>
      )}

      {mapOpen && (
        <div className="map-drawer" role="dialog" aria-modal="true" aria-label="展厅导航">
          <button className="map-drawer-backdrop" onClick={() => setMapOpen(false)} aria-label="关闭展厅导航" />
          <div className="map-drawer-card">
            <button className="map-drawer-close" onClick={() => setMapOpen(false)} aria-label="关闭展厅导航">×</button>
            <MapPanel
              selected={selected}
              next={next}
              level={mapLevel}
              onLevelChange={setMapLevel}
              onOpenExhibit={openExhibit}
            />
          </div>
        </div>
      )}
    </main>
  );
}
