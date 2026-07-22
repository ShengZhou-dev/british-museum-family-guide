"use client";

import { useEffect, useMemo, useState } from "react";
import { exhibits, type Exhibit } from "../data/exhibits";

type View = "home" | "list" | "detail";
type DetailSection = "quick" | "story" | "together";
type ListFilter = "all" | "before" | "must" | "favorites";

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
]);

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

function PlaceholderArt({ exhibit, compact = false }: { exhibit: Exhibit; compact?: boolean }) {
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

  const selected = exhibits.find((item) => item.id === selectedId) ?? exhibits[0];
  const next = exhibits[selected.order] ?? null;
  const visibleExhibits = useMemo(
    () => exhibits.filter((item) => {
      if (listFilter === "before") return item.order <= 8;
      if (listFilter === "must") return MUST_SEE_IDS.has(item.id);
      if (listFilter === "favorites") return favorites.includes(item.id);
      return true;
    }),
    [favorites, listFilter],
  );

  useEffect(() => {
    setCompleted(readStoredList(STORAGE_KEYS.completed));
    setFavorites(readStoredList(STORAGE_KEYS.favorites));
    setHydrated(true);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("./sw.js", { scope: "./" })
        .then((registration) => {
          if (registration.active) setOfflineReady(true);
          navigator.serviceWorker.addEventListener("controllerchange", () => setOfflineReady(true));
        })
        .catch(() => setOfflineReady(false));
    }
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
    setSection("quick");
    setView("detail");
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
              <p className="eyebrow">30件代表展品 · 按时间自由取舍 · 中文亲子路线</p>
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
              <div><b>11:05—12:05</b><span>预约前路线</span><p>优先1—5站；6—7站按时间取舍</p></div>
              <div className="is-alert"><b>12:10</b><span>最迟转场</span><p>北楼梯 / 北电梯上到Level 4</p></div>
              <div className="is-anchor"><b>12:30</b><span>加入队列</span><p>按预约要求，不要提前排队</p></div>
            </div>
            <div className="appointment-rule">
              <strong>现场判断</strong>
              <p>若11:50还没结束第5站，跳过6—7站，直接去Level 4。进入展厅前先读好讲稿；馆方提示展厅内不允许 guided tours，进去后以安静观察为主。</p>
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
                <h2>三十件代表作，按兴趣自由组合</h2>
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
            <p>资料状态：30件原创讲解示例 · 展厅与展出状态请以现场为准</p>
            <button onClick={() => setView("list")}>打开路线</button>
          </footer>
        </div>
      )}

      {view === "list" && (
        <div className="screen list-screen">
          <header className="subpage-header">
            <button className="back-button" onClick={() => setView("home")} aria-label="返回首页">←</button>
            <div><span className="card-kicker">FAMILY ROUTE</span><h1>三十件展品</h1></div>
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
            <button className={listFilter === "all" ? "is-active" : ""} onClick={() => setListFilter("all")}>全部 30</button>
            <button className={listFilter === "before" ? "is-active" : ""} onClick={() => setListFilter("before")}>预约前 8</button>
            <button className={listFilter === "must" ? "is-active" : ""} onClick={() => setListFilter("must")}>必看 10</button>
            <button className={listFilter === "favorites" ? "is-active" : ""} onClick={() => setListFilter("favorites")}>我的收藏</button>
          </nav>

          <div className="exhibit-list">
            {visibleExhibits.map((item) => {
              const isDone = completed.includes(item.id);
              const isFavorite = favorites.includes(item.id);
              return (
                <article className={`exhibit-row${isDone ? " is-done" : ""}`} key={item.id}>
                  <button className="row-main" onClick={() => openExhibit(item.id)}>
                    <PlaceholderArt exhibit={item} compact />
                    <span className="row-copy">
                      <span className="row-meta">
                        {item.order < 8 ? "预约前" : item.order === 8 ? "12:30预约" : "预约后"} · {MUST_SEE_IDS.has(item.id) ? "必看" : "可选"}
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

          <PlaceholderArt exhibit={selected} />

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
            <button className={section === "story" ? "is-active" : ""} onClick={() => setSection("story")}>2分钟版</button>
            <button className={section === "together" ? "is-active" : ""} onClick={() => setSection("together")}>亲子互动</button>
          </nav>

          <section className="narration-card" aria-live="polite">
            {section === "quick" && (
              <div className="quick-copy">
                <span className="narration-label"><i /> 人多时，就讲这一段</span>
                <p>{selected.quick}</p>
                <button onClick={() => setSection("story")}>还有时间？读2分钟版 <span aria-hidden="true">→</span></button>
              </div>
            )}

            {section === "story" && (
              <div className="story-copy">
                <span className="narration-label"><i /> 爸爸讲解稿 · 不用逐字读</span>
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

          <p className="source-note">内容为第一版原创讲解示例，后续可按展品 ID 接入官方公开资料与授权图片。</p>
        </div>
      )}
    </main>
  );
}
