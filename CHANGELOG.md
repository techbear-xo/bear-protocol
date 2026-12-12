## v1.4.4 – THE DANCING PIXEL (2026-12-12)
- Outdoor performance layout: distance full width; fixed Pace/km/h switch above two aligned, equal-width inputs (pace/speed left, elevation right); conversion hint on its own stable row. Applies to live summary, manual entry and historical edit. Switching does not move controls or following section, or alter canonical speed. Other device layouts and all calculation/reward rules unchanged.
- App, backup/export version and service-worker cache updated; backup format and storage key unchanged.
- QA: 59 previous targeted Chromium assertions rerun and 13 new checks passed, including geometry comparisons in all three entry paths at 320/390/680px with filled/empty inputs, and treadmill/rowing switching. No observed page JavaScript errors. Mocked storage/service worker; native iPhone and real offline behavior not tested. No reset.

## v1.4.3 – THE MORNING AUDIT (2026-12-12)
- Nine approved refinements: aerobic corrections accessed via Historical Pawprints and existing activity dates; empty correction days have no save action. Vital history spacing, German date and aggregation labels; Data & Privacy now selects the actual storage/privacy section rather than the profile form; settings intro spacing. Roots displays exact non-overlapping date ranges, documented counts and coverage bars (not fitness scores), including separately marked unconfirmed aerobic minutes. Formula v2 unchanged.
- Training Intensity: rounded whole-minute display only; unknown RPE category shown only when at least one entry has unknown RPE, including entries without duration. Percentages use unrounded underlying minutes.
- Outdoor Engine: optional MM:SS min/km or km/h input on live summary, manual activity entry and historical edit. Pace converts to existing speed field (3600 / seconds per km), no extra metric or rounding on save; switching units does not change underlying speed. Rowing pace remains seconds/500 m. Main-part performance rule unchanged. Invalid pace blocks saving while that input is active.
- The Mastery Guide replaces the long inline explanation and per-attribute duplicate links. Seven accordion sections, existing thresholds, reward limits and mechanics; session navigation restores Mastery card/scroll state. No changes to XP/AP, rank, maintenance, decay, progression or Evergreen formula.
- Additional bug fix found during verification: backup validator previously capped accepted app version at 1.4.0 despite newer exports. It now accepts 1.4.3 and older, rejects newer versions. Same storage key and backup format. Cache/version metadata updated.
- QA: 59 targeted Chromium assertions passed with synthetic data and mocked localStorage/service worker; no page JavaScript errors observed. Tested manual/live/edit pace conversion, accordion/return, privacy wipe and synthetic v1.4.2 restore, version gate, layout at 320/390/680px and key formula invariants. Core Roots, VO2/Compass, Mastery ledger and XP rule source blocks identical to v1.4.2. Native iPhone, actual personal backups, actual service worker/offline and all legacy workflows not tested. No reset.

## v1.4.2 – THE EVERGREEN SIMPLIFICATION (2026-12-11)
- Roots formula v2: 150 documented aerobic minutes/week as a B/P orientation value, not WHO guideline compliance. Equal weighting of all minutes; RPE is not a multiplier. Strength, sleep, 80% per-factor coverage, non-overlapping 30/90 completed-day windows and directional thresholds unchanged. Engine, Into the Wild and Rolling Bear count by recorded duration automatically (unless an explicitly linked duplicate adventure); optional duration overrides for brisk Forest Walk and mixed activities, or actual moving-time correction. Ordinary strength, yoga/mobility and unclassified mixed activities do not count as aerobic time. Historical original logs are read directly, including those before release. Missing RPE does not discard minutes.
- Historical Pawprints: optional independent aerobic completeness start date, with unknown days kept separate from confirmed zero days. Logged aerobic minutes visible even before the 80% requirement. Optional full-day/period aerobic totals in Vital Signs replace all corresponding logged minutes, never add to them; no prorating overlapping sums. Older moderate/intensive records and per-session assignments preserved for detail/history/export only; no automatic conversion to full aerobic totals. New optional override map is backward-compatible and validated, included in backups and existing Living Coverage export. Formula v2 recomputes historic derived views; raw training/health records preserved. No additional intensity prompt at quest completion.
- The Living Engine: duration and session count by whole-session RPE 1–3, 4–6, 7–8, 9–10 and unknown. Duration share of recorded sessions, not time in heart-rate zones. Uses selected date range. No progression, XP or AP changes. Remove duplicated Calculation & Reference buttons on pillar detail pages; central Science Behind It updated.
- QA: 67 adapted regression, 39 UI and 28 targeted checks passed in simulated Chromium; valid XLSX checked with openpyxl, no runtime errors in these runs. Native iPhone/PWA, actual personal data and actual offline/service worker operation remain unverified. Cache/version metadata updated. No reset.

## v1.4.1 – THE LITTLE REFINEMENTS (2026-12-11)
- The Bear Remembers: session-only route snapshots for scroll positions, filters, searches and supported disclosure state; native details and custom accordion groups harmonized, independent active/editor forms protected. Parent returns for Living Bear and calendar detail navigation. Clamp scroll when content changes; no new persisted UI data.
- The Nerdy Potato: combined real + virtual elevation tile (separate originals and detail/export values retained, missing totals remain unavailable); Mood, Energy and Motivation grouped in Base Camp order with collapsible distributions; five calendar modes in existing month/quarter/year layouts, neutral missing values, direct daily Chronicle and return to origin.
- Evergreen: compact age and compass overview, integrated pillar links, separate Science Behind It reference page, compact settings and statistics. Historical Pawprints uses original training history without release-date cutoff; explicit strength coverage date; optional historical/after-completion activity intensity entry. Partial classifications visible but only explicitly confirmed whole-day coverage affects Roots. Existing formula v1, XP/AP, training records and backup schema retained. See LIVING_BEAR.md.
- QA: 67 regression + 41 targeted UI checks passed in simulated Chromium with mocked localStorage and synthetic data; no JavaScript runtime errors in these runs; XLSX parsed with openpyxl; checked 320/390/680px and sample mobile layouts. No new multi-decade simulation, no native iPhone/PWA, actual user backup or offline service-worker verification. Not all legacy navigation combinations tested. Updated cache and app-version metadata. No reset.

## v1.4.0 – THE LIVING BEAR (2026-12-11)
- The Vital Signs: four core and optional health metrics, custom metrics, individual/combined manual entry, source/method/device and time coverage, history, charts, editing/deletion and privacy controls. No extra XP/AP or medical score.
- The Bear Assessment: 33 trial templates, five categories, eight suggested personal trials, optional timers, multi-field custom definitions and protocol versions, voluntary check intervals, original training links (compatible strength, engine, outdoor, academy and challenge fields). Stable set identity for explicitly linked sets; invalidated links unavailable, not fabricated.
- Evergreen Bear: three separately derived pillars, Compass states including Crossing Winds and Finding North, age estimate with FRIEND 2022 Table 3 medians and bounded linear interpolation, month-end reconstructed views, contextual notes. Evidence of Growth uses three observations and two improvements. See LIVING_BEAR.md for formula v1, coverage, assumptions, source, data handling and limitations.
- Interior Design: Essential Bear button renamed Einheit anpassen; real and virtual elevation combined in one symmetric Engine tile; average HF rounded to bpm; Chronicles/Stats icons differentiated. Existing XP, AP, templates and history preserved; same storage key. New optional health data uses existing persistence, backup and XLSX export (5 new sheets); fixed version check to accept 1.4.0 and prior releases. Updated cache and offline asset list.
- QA: 69 targeted plus 13 additional simulated Chromium checks passed; no JS runtime errors. Valid XLSX parsed using openpyxl; synthetic old/new JSON restored through app with mocked storage. 50-year weekly (600 months) and 30-year daily (360 months) in-memory calculations exercised; calendar coverage intentionally conservative. Local storage quota, native iPhone/PWA and actual backup/offline behavior not verified; no claim of multi-decade persistent capacity. No photo or Yoga Flow in this release. See LIVING_BEAR.md.

## v1.3.2 – THE REBELLIOUS PIXEL (2026-12-11)
- Base Camp: consistent external labels for Today's Mission, Today's Side Quests and Quest in Progress (gold); existing start/resume actions and completion comments retained. Weekly Quest Log: reduce excess bottom padding without changing schedule or controls.
- Mastery: compact Current/Peak/Lifetime AP tiles, condition and maintenance rows, grace and decay information; shared expandable system explanation, individual recovery notice retained. New read-only five-axis SVG radar with actual ledger values, optional Peak outline, fixed full 0–100 rank-equivalent scale and automatic detail scale (minimum 5, rounded up in increments of 5; same scale for all axes). Fractional position uses 1 + AP/50, capped at 100. Scale is labelled; no fitness score or changes to AP/XP mechanics.
- Northern Star: compact menu-style personal cards with shorter prompts; saved texts and editing preserved. Short italic Why Training Matters introduction, existing health information unchanged.
- Wise Engine: readable before/after recommendation with units, resulting session duration and explicit apply button for duration, intervals and intensity. Existing recommendation/advance rules unchanged. Cool-down renamed The Quiet Trail; old phase name still recognized for active drafts, same phase colour and time classification. Existing achievement name/ID retained.
- Same storage key/schema; update version metadata and service-worker cache. No fitness measurement or photo feature in this patch. Verification: 54 targeted Chromium assertions using inlined resources, mocked localStorage and service worker, synthetic data and mocked ready recommendation; no runtime errors. Native navigation was blocked by the browser environment. Native iPhone/PWA, actual backups and offline cache not verified. No reset required.

## v1.3.1 – THE CABIN POLISH (2026-12-11)
- Base Camp: replace floating Cabin overlay with integrated entry below the unchanged exterior photograph; photograph remains clickable. Check-In and Woodland Mentor use ordinary borderless cards and external headings, with restored Mentor avatar tile.
- Cabin: section spacing, no redundant seasonal caption, compact Northern Star and knowledge cards (original information retained), separate expandable Promise Library with editable adoption. Adventure Jar actions and menus aligned. Jar, treasure and campfire redrawn as gold outline symbols; the original colourful jar remains in the v1.3.0 archive. Seasonal interiors unchanged.
- Training: show Gentle Return only when active, as a compact status link. Settings: eight consistently collapsible panels in four groups, Journey settings directly after Identity, one expanded at a time; original controls, backup functions and About retained. Gentle Return and Mentor controls integrated into their respective panels.
- Chronicles: remove historical Energy provenance labels from day view and editor, keep underlying provenance and all historical values. No XP/AP, training logic, content-library or storage schema changes. Photo functionality remains deferred. Backup appVersion/guard and service-worker cache updated to 1.3.1.
- Verification: 67 targeted Chromium assertions with simulated localStorage and inlined app resources, including Check-In persistence, promise adoption, jar lifecycle, settings and mode transitions, backup version validation, historical Energy display, and viewport overflow checks at 320/390/680px. Visual review at 390px. Native iPhone/PWA, actual user data, native offline behavior and real backup import not tested. No reset required.

## v1.3.0 – THE HEART OF THE WILD (2026-12-11)
- The Cabin: accessible from Base Camp, five personal areas, four locally bundled seasonal SVG interiors with the same room and perspective, synchronized with the existing exterior setting. No additional permanent Base Camp feature cards.
- Northern Star: four editable personal fields, plus fixed strength/endurance/general-health information and WHO guidance. Bear's Promise: editable personal if–then plans with optional triggers, 25 templates. New personal areas start empty.
- Daily Check-In 2.0: existing Bear energy values/appearance retained, separate optional mood and motivation, collapsible multi-select reasons and conscious rest. Legacy energy provenance retained; missing historical answers are not invented. Historical editing and rhythm statistics extended.
- Woodland Mentor: moved between Check-In and rituals; daily stable, event-aware messages, priority for Hibernation and necessary recovery, 280 authored quotes, individual reminder switches, shared one-proactive-reminder-per-day limit. Missed-quest detection uses plan snapshots from the new version onwards, not inferred historic plans. Evidence of Growth uses comparable historical records (not assumed current ability), 30-day initial gate, seven-day frequency, 30-day identical-item cooldown, archive in Chronicles. Personal compass, promises, forgotten treasures, weekly intentions and Sunday invitations integrated.
- The Little Pawprint: First, Essential, Gentle and Quiet paths. One-off Force and Engine adjustments, optional Core/Support/Optional exercise priorities, supersets and warm-ups preserved as applicable, template unchanged. Valid completed sessions use existing rewards. Adjusted sessions excluded from automatic regular progression; warm-up alone is not a completed quest.
- Gentle Return: manual, no fixed duration, mutually exclusive with Hibernation; return activity logged, ordinary XP/AP and genuine PRs preserved outside Hibernation. No automatic progression during return; choose a fresh starting point or use latest return weights for subsequent strength orientation. Engine parameters remain manually reviewed/adjusted; optional one-off simpler Academy skill stage. No automatic plan changes.
- Adventure Jar: 204 authored seasonal/category-aware adventures, one active at a time, no day/week restriction or deadline, unlimited redraw, custom entries and filters, optional link to Treasure Chest. Treasure Chest: editable dated text memories, categories, filters, manual rediscovery, optional automatic reminder and per-memory hiding. No reward or obligation for personal features.
- Sunday Campfire: Monday–Sunday periods, accessible at any time, neutral activity recap, optional weekly feeling and four reflections, 60 stable rotating questions, stories, optional intention reminder, editable archive. No deadlines or completion pressure.
- Photo support intentionally deferred under the agreed safety gate: native IndexedDB/restore could not be verified in the restricted browser environment. The released runtime contains no photo import; text memories are included in existing JSON backup/restore. Do not treat this release as a photo archive.
- Same storage key; additive personal fields, backup version guard/validation extended. Service worker cache bear-v1300 includes all new runtime assets. Keep an original backup; no reset required.
- Verification: 72 main + 7 additional targeted Chromium checks passed using an inline app test harness with mocked localStorage and service worker. Includes legacy XP/AP/peak/logs/energy comparison on synthetic data, navigation, personal features, adapted strength/engine sessions, return/hibernation, backup roundtrip/validation, mocked storage failure, comparable growth records, cooldowns and PR mentor priority. Actual user data, native persistent storage, installed iPhone PWA and real offline service-worker behavior remain unverified. Academy one-off return stage not separately end-to-end tested. Deployment manual.

## v1.2.0 – THE ART OF LITTLE THINGS
- Base Camp: compact Quest in Progress with type icon and existing resume action; Mission and Side Quests before Daily Check-In; stable daily, category-aware completion quips for completed Side Quests (including Academy and scheduled Boss quests).
- Weekly Quest Log: one shared week card, date range, day/date stamps, today marker, main-quest completion count and subdued rest days. Existing start, side quest, completion and swap actions retained.
- Strength: optional 0–10 warm-up sets per template exercise, editable live warm-up rows with independent numbering; logged but excluded from working-set count, volume, progression and PRs. At least one real working set required to finish strength training. No automatic rest timer after warm-ups.
- Supersets: pair two adjacent populated exercises with equal working-set counts in the Strength Template Builder or during live training; unlink on demand. Individual exercise data remain independent. The second completed working set of each round starts the rest timer using the last exercise's pause setting, then opens the first exercise for the next round. Adding a working set adds a round to both; unlink before individual removal/reordering. A swap discarding completed working sets unlinks the live pair; stored template grouping is preserved. No tri-sets or automatic grouping. Existing free-workout favorite saving carries warm-up count and valid pairs. Old saves need no schema migration.
- Exercise picker: reuse searchable, filterable, favorite-aware library in Strength and Challenge builders, and retain live strength add/swap picker. Challenge preview adopts consistent inner spacing. Chronicles and Nerdy Potato menu cards use the Hall-of-Fame/tool-card design; Hidden Grove is last. Settings section surfaces and interaction colors aligned with established app palette; About is separate subpage with approved story, visible motto and version footer.
- Mastery: all five attributes use rolling 10 active days for Maintenance and Condition. Existing AP amounts, thresholds, grace periods, decay rates, Hibernation and ritual-cycle rules unchanged. Deterministic ledger is replayed with new window length; historical calculated mastery/maintenance can consequently change. Roots card moved to the end of ritual management with external section heading.
- Backup metadata and version guard updated to 1.2.0 (including acceptance of 1.1.1 backups); validate new warm-up and pair metadata. Storage key and original artwork unchanged; service worker cache bear-v1200. No reset.
- Verification: 41 + 17 targeted Chromium assertions with simulated localStorage, including actual navigation, template/challenge search, superset transitions/rest, warm-up logging, backup validation, 10-day boundaries and layout at 320/390/680px. JavaScript and ZIP syntax/integrity verified. Real iPhone/PWA, actual user backup import and offline/service-worker acceptance pending. Deployment remains manual.

## v1.1.1 – THE POTATO POLISH
- Move the Roots of Mastery progress card from Base Camp into the Daily Rituals management overview (existing gear button). Individual ritual editor and library unchanged.
- Hibernation now uses the same native button-based `timerswitch` markup and styles as Celebration Settings, with accessible `aria-checked`; remove the redundant checkbox-specific switch CSS.
- Attribute Condition now reads regular, capped AP within each rolling active-day window, including recorded pre-migration activities still within that window. Flourishing thresholds: STR/END 20 in 7 days, AGI 14 in 7 days, DIS/VIT 15 in 10 days. Maintained thresholds remain 10/10/7/5/5 respectively. Maintenance contributions are not consumed by the display calculation; recovery bonuses do not count. Hibernating, Recovering and Rusting retain their existing priority. Expanded details show the current Flourishing progress. The initial grace, AP awards, actual maintenance, decay and persisted schema are unchanged.
- Version metadata and service-worker cache bear-v1101 updated; no data migration or reset needed.
- Verification: 38 targeted Chromium assertions with simulated localStorage passed, including historic status, exact window boundaries, same-day caps, Hibernation, comparison of numerical ledgers against v1.1.0, actual ritual gear navigation, matching computed switch styles and on/off persistence, Mastery cards and layout at 320/390/680px. JS and service-worker syntax checked. Actual iPhone/PWA and offline cache acceptance remain pending.

## v1.1.0 – THE MASTERY REBALANCE
- Rebalanced AP awards into 5/10/15 tiers. Force and Engine retain 10 STR/END + 5 DIS. Academy gives 7 AGI + 3 DIS/VIT, regular Challenges 5 AP, boss encounters have a separate best-encounter-per-day AP cap (5/10/15; actual performance on a loss 5, no performance 0). Daily Adventures share a 10 AP cap, with higher awards first. Into the Wild gives 10 AP at 60+ recorded movement minutes, otherwise 5. Existing partial custom Challenge allocations fall back to their category; new custom allocations must total 5. XP rules otherwise unchanged, except Hibernation and explicitly linked duplicate activities; empty boss attempts earn no reward.
- Roots of Mastery: historical ritual schedules from migration onwards; separate DIS/VIT normalized daily completion shares, max one per attribute/day, 7 points in 10 active days give 5 AP, FIFO consumption with original-dated remainder, no individual AP, separate lifetime counts and milestone markers (7/25/50/100/365/1000). Built-in ritual classifications are editable; custom rituals default to tracking only. Schedule/attribute changes take effect next calendar day for AP calculations. Legacy completion records have no historical denominators: retain lifetime statistics, do not invent retroactive ritual AP before migration.
- Rusty Bear: STR/END/AGI 14 active days grace, thresholds 10/10/7 within 7 active days, weekly decay 5%; DIS/VIT 21 active days grace, 5 within 10 active days, weekly decay 2.5%. Maintenance contributions are consumed once; recovery points do not count. First debit at the close of day 21/28 since maintenance, then every 7 active days; same-day maintenance takes precedence. Rest & Roam grants 5 VIT only on an otherwise eligible planned rest day outside Hibernation, while at least one of STR/END remains within grace. Recorded main training, conditioning challenges and boss encounters disqualify the rest bonus.
- Mastery Chronicle: Current/Peak/Lifetime AP, hard cap 4,950 current/peak, unlimited regular lifetime AP. +50% Muscle Memory/Deep Roots recovery bonus, limited to prior peak after normal awards and caps. Rank progression 50 AP. Historical rank achievements are preserved under their original valid pre-migration rules and revalidated against corrected data.
- Hibernation: Settings On/Off switch, unlimited manual pause, persisted timestamp/local-date history, no new XP/AP or automatic rest rewards; full paused days excluded from all active-day windows. Partial switch days count as active, but no automatic rest reward; logged rewards before activation/after deactivation are retained. Voluntary rituals during pause count only in lifetime statistics. Training records, mood, PRs and existing achievement mechanisms remain available. Historical backdated records on a mixed day without a time are treated as active, since the original data format cannot establish time of activity.
- UI: existing Mastery paths, titles, icon colors, card backgrounds and progress bars retained; right-aligned chevron, closed by default, one expanded card, subtle status, Mastery Echo within the same rank, expandable Chronicle and maintenance details. Ritual Builder adds attribute field and individual milestones, Base Camp adds Roots status and unobtrusive Hibernation state. Quest Complete separates recovery AP. No changes to unrelated workout designs or artwork.
- Duplicate Engine/Adventure: explicit same-day link field in live and historical Adventure editors avoids double XP/AP; distinct activities are not guessed to be duplicates. Boss AP mappings (STR/END, tiers I/II/III): Potato 2/3, 3/7, 5/10; Golem and Ember 3/2, 7/3, 10/5; Burpee 0/5, 0/10, 0/15. Short Into the Wild: 3 END + 2 VIT. These are implementation defaults for previously unspecified distributions. Larger 10-AP Playground workouts remain a future classification, not a new builder feature.
- Migration: retain existing localStorage key and JSON backup format; recalculate recorded historical activity AP, known past rest records, and starting mastery; no retroactive decay, full initial grace. Hibernation and schedule history are included in backup/restore. Old single historical undo slot is cleared at migration; training/ritual/mood data remain. Original artwork and manifest unchanged; cache bear-v1100.
- Verification: 45 focused ledger assertions plus 49 browser integration assertions passed in Chromium with injected HTML and simulated localStorage (320/390/680px); no page errors. Includes migration from a synthetic v1.0.3 save, new awards, caps, boss tiers, fractional ritual days, rolling windows, decay, maintenance precedence, recovery, Hibernation, actual switch/quest UI, duplicate linking, historical plan changes, backup/restore, undo, reopened replay and Mastery chevron/layout. JavaScript and service-worker syntax checked. Direct local HTTP navigation is blocked in this environment, so native Service Worker/offline reload, actual iPhone PWA and the user's real backup have not been verified. Deployment remains manual.

## v1.0.3 – INTO THE WILD (Strength spacing)
- Reduced the top inset of live strength cards by 6 CSS pixels at all screen widths; existing bottom inset, header content, touch targets, set table and Engine preview unchanged.
- Only scoped CSS and release metadata changed. 35 targeted Chromium checks with simulated localStorage passed; JavaScript syntax checked. Installed iPhone PWA still requires visual acceptance.

## v1.0.2 – INTO THE WILD (Workout UI polish)
- Live strength workout cards use compact bold exercise headings, aligned set columns, reduced vertical spacing and consistent target information (sets, rep/time/distance range, target RPE, rest). No letter markers or Essential/Wild Slot labels added. Exercise swaps, Wise Potato, prefills, set actions and automatic next-exercise behavior retained.
- Engine preview follows the Engine Template Builder with color-coded, read-only phase cards, actual phase durations, target RPE, interval work/recovery or custom segment details, a proportional timeline and total duration. The Wise Engine remains expandable, including its existing progression action. Start Quest, Edit Template and favorites retained.
- Scoped styling and render-only changes; training calculations, storage key, backup format, artwork and touch hotfix remain unchanged. Version metadata and service-worker cache updated to 1.0.2 / bear-v1002.
- Verification: 35 focused Chromium assertions and 6 supplementary checks passed using injected HTML and simulated localStorage (320/390/680px); includes old/new card heights, actual set confirmation and rest timer, adding/removing sets and reordering exercises, swap picker, auto-advance, previous values/Wise Potato, Engine totals for continuous/interval/legacy segments, progression button and simulated persistence. JavaScript and service-worker syntax checked. Actual iPhone/PWA and offline acceptance remain pending; direct navigation blocked in test environment.

## v1.0.1 – INTO THE WILD (Touch hotfix)
- Disable accidental double-tap zoom throughout the app using CSS `touch-action: manipulation`. Normal panning and deliberate pinch zoom remain permitted; no touch-event cancellation or double-tap debounce is used, so rapid taps still reach app controls. Native iPhone/PWA gesture acceptance pending.
- Update app version, backup/XLSX metadata and service-worker cache `bear-v1001`. Storage key, backup format, assets and gameplay unchanged.

## v1.0 – INTO THE WILD
- Final feature-freeze corrections: expanded Summit Collection details use a compact title/location header, close control, evenly spaced description and progress, and a separate aligned expedition-data group. All summit calculations remain unchanged.
- Sticky back headers retain the v0.9.1 lower padding (10px) and restore the v0.9.0 upper padding (6px for standard/Chronicles headers, 8px for historical editor). Safe-area handling remains separate.
- Boss resurrection is tied to the exact conquest record, not just zero HP. A successful encounter never creates a resurrection event. A defeated boss remains at 0 HP until explicit manual confirmation; the next cycle preserves previous wins and achievements. Old events are migrated on startup/restore according to their existing replay: effective events are bound to their conquest, ineffective events are retained but cannot activate on an unrelated later conquest. Historical undo is retained when valid. Ambiguous future-dated history blocks a new encounter or completion without discarding the draft. Existing already-effective events are not automatically deleted; the exact cause in the user's data could not be established without their backup. Damage, workout standards, scoring and rewards are unchanged.
- Release metadata, backup/XLSX version and service-worker cache bear-v100 updated. The existing storage key, backup format, artwork and manifest are retained; v0.9.1 backups remain accepted. No new gameplay features.
- Verification: 149 passed Chromium assertions (42 focused prior polish, 48 prior UI/functional, 23 supplementary, 36 new release assertions), using injected app HTML and simulated localStorage. New tests include actual final-blow UI through celebration and return to Base Camp, manual reset/cancel, second conquest, persisted snapshot, old-event migration and correction/undo, backup restore, future-date guard, summit expansion and 320/390/680px overflow. JavaScript and service-worker syntax checked. Direct local HTTP navigation is blocked in this environment; native iPhone/PWA reload, offline cache, sound, actual user data and deployment still require acceptance.

## v0.9.1 – THE FINAL POTATO POLISH
- Boss resurrection: replay is checked before saving; same-day events and subsequent encounters are ordered monotonically even after a clock shift. The selected boss card refreshes immediately. Unrelated drafts no longer block resurrection or get discarded; a draft for the same boss still blocks it. Future-dated boss history is reported rather than silently changed. Storage failure leaves the prior state intact. No changes to damage, HP targets, scoring or encounter definitions.
- Engine summary: total and main duration use the same editable HH:MM:SS field with numeric keyboard and in-place digit replacement. An unmeasured main duration shows editable zeros without silently saving a duration. Existing duration validation remains active.
- Boss live workout and confirmed-entry protocol are separate inner cards, with continuous entry numbering, actual EMOM minute/AMRAP round, repetitions and time in aligned rows. Existing recorded data is unchanged.
- The Big Picture uses a shared statistics-only classifier for count and duration, recognizing explicit legacy boss, challenge, adventure and template markers. Unclassified entries are listed by activity/date/duration and the empty category is hidden. XP/AP and achievement classification are unchanged; actual user data was not available to identify the specific screenshot entry.
- Base Camp Journey Level vertically centered; equal visual top/bottom padding for Daily Adventures in Base Camp and Training. Seasons: full-width Automatic and 2×2 season grid, separate explanatory text. Signal volume UI now 0–100%, mapping to the unchanged internal 0–200 range (existing saved values and maximum gain preserved).
- Grand Expedition: compact current card, equal-height summit cards, consistent gaps and corrected ongoing/singular log text. All three sticky back-header variants share symmetrical padding, with safe area separate.
- Version metadata and cache bear-v0901 updated; existing localStorage key, backup format, artwork and manifest unchanged. No new gameplay features.
- Verification: 42 focused Chromium assertions plus 48 previous UI/functional and 23 supplementary assertions passed (390px, injected HTML, simulated localStorage). Includes two resurrection cycles, a post-revival encounter, storage rollback, duration edit/validation, statistics, season/volume, expedition and sticky layout. JavaScript and service-worker syntax checked. Actual user backup, native iPhone Safari, native reload persistence, offline/PWA and sound playback still require acceptance; direct local HTTP navigation is blocked in this environment. No claim of production deployment.

## v0.9.0 – THE GREAT POTATO TRIAL
- Feature freeze, first polish package (Base Camp BC-01–BC-10 and Training TR-01–TR-11). Release name/version moved from shared header to Settings; no cabin overlay or duplicated season details. Automatic and manual seasonal artwork retained. Prominent Journey level, consistent hero/card colors, compact check-in, matched mission and side-quest rows, common activity icons and compact start/check controls. Woodland Mentor uses a compact card.
- Ritual management uses a full-page overview/editor and grouped fields. Deactivate/reactivate, duplicate, and remove permanently from the active catalog/management UI. Deleted definitions remain as hidden historical metadata; existing ritual history, names and rewards are not removed. Save failure rolls back the definition change.
- Weekly Quest Log: remove repeated Side Quests label, retain dividers, compact swap control. Lightning icon for challenges in schedules/workshop and the shared Chronicle category. Reorder training tools and separate Prepare for the Wild from Into the Wild. Common Daily Adventure tile layout.
- Strength template editor: collapsible slots with summary, grouped training volume and intensity/recovery fields, existing inputs and slot controls retained. Exercise Library: matched filter sizes, chevron detail navigation, archive/restore, duplicate and guarded permanent deletion. Deletion is blocked while referenced by a current or archived template, challenge, Academy course or draft; historical workout snapshots are retained. Historical metadata for deleted exercises is kept outside the active library when needed. The backup validator accepts the optional historical metadata map.
- Challenge preview: compact equipment/time overview and aligned exercise rows; timed duration is derived from existing phase builder, excluding preparation. Quest Planner: full-width rest-day tile; redundant Academy notice removed. Strength exercise swap icon enlarged.
- Boss live interface: Engine-style ring, phase progress, elapsed/remaining totals, separate current task, compact target/actual-reps display and collapsible protocol. EMOM ring shows remaining seconds in current minute; other formats show remaining encounter time. No pause/skip controls added; timing and scoring rules retained. Expiry display refreshes even if the last EMOM minute is a rest minute.
- Verification: 48 Chromium UI/functional assertions and 23 supplementary assertions passed, using injected HTML and simulated localStorage at 390px. Includes exercise/ritual management, history preservation, template editing, backup version acceptance, all 12 boss success/failure definitions and ring calculations, and actual simulated Potato encounter with 100 HP damage. Compared 12 central calculation/encounter functions against v0.8.6.2: unchanged. JavaScript and service-worker syntax checked. Actual native Safari, storage persistence across real reloads, PWA offline behavior and complete cross-feature regression remain open. No new gameplay or balance features. Cache bear-v0900; same localStorage key and all four original cabin assets retained.

## v0.8.6.2 – THE GREAT THAW · Artwork hotfix
- Corrected the spring, summer and autumn image assignment against the approved source artwork; preserved the original winter image byte-for-byte. Removed leftover seasonal CSS color filters. Updated release metadata and cache `bear-v0862`. Existing settings and training logic unchanged.

## v0.8.6.1 – THE GREAT THAW
- Replaced the seasonal Base Camp color-filter approach with **real season-specific cabin artwork**. Winter keeps the original snowy image; spring, summer and autumn now use their own dedicated images with the same cabin, perspective and cozy style.
- Existing season logic and manual override remain unchanged: Base Camp still follows meteorological seasons automatically, and Settings still allow locking Spring, Summer, Autumn or Winter by hand.
- Updated Base Camp rendering to swap the actual image file per season instead of tinting the winter scene. Offline cache now includes `cabin_spring.jpg`, `cabin_summer.jpg` and `cabin_autumn.jpg`.
- No gameplay or balance changes. XP, AP, achievements, quests, backups and training history remain unchanged. Backup validation continues to accept the optional `cabinSeason` field.
- Verification: JavaScript syntax checked. Browser-style regression verified season-to-file mapping, manual switching, return to automatic mode, and cache asset update. Cache `bear-v0861`.

## v0.8.6 – THE EVERCHANGING WOODS
- Base Camp now follows the meteorological seasons automatically: spring (Mar–May), summer (Jun–Aug), autumn (Sep–Nov) and winter (Dec–Feb). The same cabin remains in place, while the atmosphere changes with season-specific visual treatment, labels and flavor text.
- New settings section: **The Seasons of the Wilderness**. Users can keep automatic seasonal changes or manually lock Base Camp to Spring, Summer, Autumn or Winter. Manual choice only affects the Base Camp presentation and can be changed any time.
- No gameplay or balance changes. XP, AP, achievements, quests, offline behavior and stored training data are unchanged. Backup validation now accepts the optional `cabinSeason` field. Export metadata and in-app version labels updated to 0.8.6.
- Verification: JavaScript syntax checked. 16 Chromium assertions passed with injected HTML and simulated save behavior, covering season mapping, automatic winter detection in December, settings UI, manual autumn override, return to automatic mode, and backup validation. Cache `bear-v086`.

## v0.8.5.1 – THE FORGOTTEN SUMMIT
- Wrap actual Engine/Challenge completion (finishSpecial) in the shared celebration transaction; previously its captured oldFinish bypassed the wrapper. Summit rewards now include the summit height. No replay of already earned summits on update.
- 17 Chromium assertions passed with simulated storage, including successive summits via finishSpecial, no replay, and existing reward flows. JS syntax checked. Native Safari/PWA not tested. Cache bear-v0851.

## v0.8.5 – THE GLORIOUS POTATO
- Shared, spoiler-safe Celebration System: newly earned achievements, level/chapter changes, exclusive titles, summits with their silhouette and Summit Story, Mastery Checks and course graduation, and boss conquests (including subsequent encounter cycles). Rarity controls the intensity of the presentation. Multiple events are presented in one scrollable reward dialog with one acknowledgment/skip action. Personal records remain in Quest Complete; when combined with other new rewards, they also appear in the shared summary.
- Original animated pixel bear on successful Quest Complete screens, including Daily Adventures and Academy. The existing failure indicator is retained for unsuccessful boss encounters (no victory animation). The bear dances for a short period and then rests; there is no blocking delay.
- Celebration Settings: achievement motion, sound, dancing bear, reduced motion; the OS reduced-motion preference also applies. Achievement animation and bear toggles are independent. Sounds default on, are generated locally, honor existing signal volume, and are only attempted on new user-triggered celebrations, not startup/restore. No additional audio asset or network dependency.
- Added mystery/secret achievements and exclusive titles without documenting their names or conditions. All awards are derived from existing historical metrics; no bonus XP/AP, streaks, grind penalties, or changes to the level curve. Locked secrets remain hidden, and titles are revoked if their underlying achievement is no longer earned after a correction.
- The queue is stored with the activity in the same localStorage save. An unacknowledged queue reappears after a fresh script launch; acknowledgment or skip durably clears it. Existing data on update and backup restore do not produce old celebrations. Historical additions can celebrate newly earned rewards; historical corrections/deletion/undo recalculate silently. Time-based rest achievements are available in Hall of Fame without unsolicited startup celebrations. After restarting with a pending queue, the reward dialog opens over the normal startup screen, not an unsaved historical completion view.
- JSON backup retains settings, validates new fields, and deliberately suppresses queued playback on restore (including emergency restore). Older supported backup versions remain accepted. Existing workout schemas and Excel export are unchanged. Existing Academy finish, mastery confirmation and ritual storage now roll back their mutation on storage failure.
- Version 0.8.5 / service-worker cache bear-v085. Existing localStorage key unchanged. All UI/assets remain local.
- Verification: JavaScript syntax; 45 new Chromium checks (390px, injected HTML, simulated localStorage) including saved queue, skip, simulated fresh launch, no replay, settings, reduced motion, strength/adventure/academy/boss completion, historical entry, ritual, PR, level, summit, mastery, title revocation, storage failure, repeat conquest, backup validation and XLSX. Also reran 28 previous boss UI assertions and 44 boss logic assertions. Checks overlap across suites; all passed with no uncaught JavaScript errors. ZIP integrity and unchanged artwork/manifest verified. Direct local HTTP navigation is blocked in this environment, so actual native localStorage reload, service worker/offline mode, iPhone Safari and physical sound playback are not verified; full cross-feature regression and real-device acceptance remain for v0.9.

## v0.8.4.1 – THE BÄRSERKER · UI & Chronicles Hotfix
- Boss encounters now use the same full-page historical editor and guarded deletion routine as other Chronicle activities. Deletion recalculates HP, achievements, titles, PRs and resurrection cycles; existing historical undo is available.
- Victory and failure use one shared Quest Complete card with the normal tiles and a compact encounter result group, rather than a second standalone result card.
- Compact boss cards with line icons, rounded health meters, shared chevrons, consistent inner cards, seven-column weekday buttons and German-formatted encounter dates. Tier changes preserve the open inner folds and scroll position where possible.
- Chronicles identify boss battles with their own icons, difficulty and victory/failure label; compact result inline with normal activity details. Challenge classification for statistics and filters remains unchanged.
- Boss Arena button now lives inside the existing Training tool group, with identical card spacing.
- Historical boss editor uses the shared activity layout, HH:MM:SS inputs, compact repetition/time pairs, collapsible round groups, notes and the standard delete control. Unchanged displayed times retain original subsecond precision; edited times use whole seconds. Moving an encounter to another date clears the old quest-date assignment.
- No change to boss definitions, difficulty, HP, XP/AP rules, local storage key, or backup schema. Cache updated to bear-v0841.
- Verification: JavaScript syntax; 27 Chromium assertions at 390px (injected app HTML, simulated localStorage) including all twelve tier previews, planning, completion success/failure, edit, unchanged exact timestamps, delete, undo, invalidated resurrection/conquest/title, cancel, base camp and no JS runtime errors. Native iPhone Safari, actual localStorage reload and PWA/offline deployment remain to be tested.

## v0.8.4 – THE BÄRSERKER
- Boss Arena: four bosses, twelve independent variants, historical definition snapshots and persistent HP (1,000 per cycle; 100/200/350 damage on victory).
- Reuses Challenge phases, timestamp-based timing, challenge reward ledgers and existing navigation. Dedicated encounter screen prevents pause/skip and records actual confirmations; EMOM confirms work within each minute, AMRAP checks full rounds at duration, Chipper checks ordered completion before cap.
- Optional weekly side quests, encounter history and per-tier personal bests; failed saved encounters retain confirmed performance. Explicit abort discards the draft with no reward or damage.
- 16 regular boss achievements and four selectable titles; no additional XP/AP. Bosses use existing WOD & Conditioning AP allocation.
- Voluntary resurrection stores separate events. Chronological replay applies resurrection only when HP is zero at that event. If correction invalidates a prior win, the event remains in the history but is ineffective; subsequent encounters are replayed in the resulting valid cycle. Damage is capped by remaining HP. Correctly earned achievements survive valid resurrection.
- Historical correction/deletion replays boss damage, PRs and awards. Backup validation accepts legacy and current versions; XLSX includes Boss Encounters and Boss Resurrections sheets.
- Ember Goblin assistance and box height are provisional without limits; actual values can be noted. Golem weight references are provisionally retained as agreed. Standards are manually attested at completion.
- Cache version bear-v084; original storage key retained.
- Verification: JavaScript syntax, 44 automated logic assertions, Chromium DOM tests (390px viewport, injected HTML, simulated localStorage), successful Chipper and time-simulated EMOM/AMRAP flows, failed attempt, abort, weekly planning, historical edit/delete, draft recovery, legacy/current restore, XLSX generation and core screen smoke tests. Real navigation blocked by environment policy: actual service worker/offline, real storage reload, GitHub Pages deployment, iPhone Safari and complete regression suite remain unverified.

## v0.8.3.1 – THE ELEGANT MOUNTAINEER
- Full-width inline summit details, compact independent cards, rounded progress bars and consistent spacing. Expedition logic unchanged.

## v0.8.3 – THE SUMMIT BEAR
- Grand Expedition: eleven sequential summits, derived history, shared treadmill elevation, inline SVG artwork.

## v0.8.2.3 – THE DISCREET POTATO
- Spoiler-free thematic mystery groups. Corrected catalog argument alignment; metrics and targets unchanged.

## v0.8.2.2 – THE MYSTERIOUS POTATO
- Expanded mystery and hidden collection; no spoilers.
- Inline achievement details, preserved expanded groups and mystery label after unlock.
- Existing achievement definitions unchanged.

## v0.8.2.1 – THE POLISHED TREASURE
- Hall of Fame: spaced rounded progress bars, monochrome category icons, transparent badge cards, aligned group headers with chevrons.
- Locked Mystery badges show a purple question mark and Undiscovered; no progress bar in their details.
- No changes to achievement rules or stored training data.

## v0.6.2 – THE RESILIENT POTATO
- Backup validation, preview, confirmation and local recovery snapshot.
- Reject unsupported newer formats; normalize legacy XP and side quests.

## v0.6.1 – THE SAFE POTATO
- Full JSON export with backward-compatible top-level data, format/version metadata and timestamped filename. Local export initiation status and seven-day reminder.
- Remove redundant Chronicles placeholders; retain all statistics and PR logic.
- Restore validation unchanged; browser/device testing pending.

## v0.5.2.5.2 – THE TIMEKEEPING POTATO
- Responsive 90-day heatmap and clickable monthly overview for longer periods. Exclude pre-recording days from rhythm statistics.

## v0.5.2.5.1 – THE ORDERLY BEAR
- Add missing calendar, heatmap, legend and rhythm bar styles. No changes to data or calculations.

## v0.5.2.5 – THE RHYTHM OF THE BEAR
- Rhythm calendar, moods, rituals and Big Picture count/duration switch.

## v0.5.2.4 – INTO THE WILD
- Adventure overview, distribution, trends, filtered analytics, best adventures and paginated history. Academy icons corrected.

## v0.5.2.2 – THE LIVING ENGINE
- Cardio overview, duration bars, device/format analytics and collapsed history.
- Rounded volume display and removed bar labels; stored data unchanged.

## v0.5.2.1.1 – THE POLISHED ACCOUNTANT
- Consistent KPI icons and number formatting, scoped card spacing, compact e1RM display.
- Volume bars with zero baseline and adaptive day/week/month/year buckets; single-point line labels.
- Collapsed history and individual sessions.

## v0.5.2.0.1 – THE STYLISH NERD
- Big Picture: responsive KPI grid, spaced labels, existing performance/trophy icons, German date display, compact ring and aligned color legend with percentages. Statistics and storage logic unchanged.

## v0.5.1.2.2 – THE ACCOUNTING POTATO
- Unified XP ledger, historical migration, daily caps, consistent completion display. Legacy Playground counts as Challenge. Unknown activity types earn zero. Previous undo snapshot cleared on migration/import.
- Historical challenge rounds use shared performance row styles and separate cards.

## v0.5.1.2.1 – THE FORGIVING POTATO
- Recalculate daily XP after undo.
- Compact retrospective challenge rows and single chevron.
- Sage keyboard focus outline. Existing empty-day rules retained.

## v0.5.1.0.14 – THE ROAMING POTATO
- Shared Adventure stopwatch, pause/resume, frozen summary duration, optional outdoor metrics and movement inspiration.
- Existing history and storage key retained.

## v0.5.1.0.8 – THE HARMONIOUS POTATO
- Engine Summary: disabled hidden placeholder, distinct performance and heart icons, consistent scoped spacing.

## v0.5.1.0.7 – The Summary Potato
- Compact Engine Summary groups, live progression criteria, readable notes and back label.

## v0.5.1.0.1 – THE POLISHED TIME TRAVELER
- Full-screen historical editors, compact collapsed exercise cards, HH:MM:SS durations, active rituals plus historical completions, explicit date focus.

## v0.5.0.1 – THE TIDY ARCHIVIST
- Collapsible daily cards; today open by default, past days closed.
- Consistent Zurück labels and corrected release header.
- No persisted data changes.

## v0.5.0 – THE ARCHIVIST POTATO
- Chronicles navigation and read-only daily history, activity and date filters, exercise details, recorded moods and completed rituals.
- Statistics, progress, records and trail journal are placeholders. Historical editing and deletion deferred to v0.5.1.
- No storage schema change. Browser/device verification pending.

## v0.4.4.1 – THE ORGANIZED POTATO
- Collapsed Wild Card settings and alphabetical, collapsible challenge categories in both modes.
- Uncategorized fallback, no empty categories, natural alphabetical name sorting.
- Fold state retained during editing and filter changes, reset on fresh workshop entry.
- No changes to training or persisted data schema.

## v0.4.3 – The Chaotic Potato
- Chipper, Free Movement, bilateral side expansion and mixed EMOM intervals.
- Wild Card metadata and opt-in random pool flag.
- Strength timer icons and Academy delete icon.
- Random selection and 21 presets reserved for v0.4.4. Device testing pending.

## v0.4.2.1 – The Polished Potato
- Academy icon timer controls, contrasting borderless exercise cards, primary Start Practice action.
- Separate active quest resume card and management mode reset on navigation.
- Device verification pending.

## v0.4.1.1 – The Tidy Potato
- Hide empty Academy groups, compact course cards, distinguish skill and mobility icons.
- Seven-column schedule, direct stage selector, MM:SS preview durations.
- Collapsible course sections and exercise editors; compact numeric fields. Existing course data and practice availability unchanged.

## v0.4.1 – The Scholarly Potato
- Academy course collection, editable routines and stages, enrollment, pause, archive, individual scheduling and Side Quest integration. Practice execution and mastery recording follow in v0.4.2.

## v0.4.0 – The Playful Potato · Side Quest Foundation
- Rename Today’s Challenges to Today’s Side Quests; label weekly side quests.
- Retire Playground from active template and planning menus; migrate legacy plan slots to Rest Day while retaining templates, logs and drafts.
- Challenges award 10 XP once per actual day; Academy reward category reserved for later implementation. Historical rewards unchanged.
- Academy and Wild Cards follow in subsequent releases.

## v0.3.6.1 – The Punctual Potato
- HH:MM:SS for logged durations and duration PRs; legacy MM:SS input accepted. Date/duration alignment and duplicate PR subtitle corrected. Storage and PR logic unchanged.

## v0.3.4.1 – The Well-Groomed Bunny
- Distinct Free Training icon, inline exercise stars and filters, favorite naming dialog, favorite-only workout list, template header stars and workshop indicators. Corrected release label and cache version. Device testing pending.

## v0.3.4 – The Unsupervised Bunny
- Daily Rituals section aligned and moved above Daily Adventures.
- Free strength and endurance sessions; exercise and workout favorites; free sessions do not complete planned quests. Existing storage key retained. Device testing pending.

## v0.3.3 – The Ritual Potato
- 18 ritual presets, editable standard and custom rituals, weekday scheduling, icon selection, activation and deactivation. Existing ritual IDs and history retained. Device testing pending.

## v0.3.2.3 – The Polished Potato
- Compact editable cardio segments with minutes/seconds; remove duplicate segment editor.
- Activity-specific completion summaries, readable metrics, optional average/max heart rate.
- Completed daily mission messages, compact add-set button, alphabetical exercise selection.
- New regular workouts award 50 XP; historical rewards unchanged.
- Existing storage key retained; device testing pending.

# Changelog
## v0.2.2 – The Potato Polish
- Align date and duration inputs; compact rest timer panel.
- Explicit completion view state; guard against repeated finish and retain draft on failed save.
- Ritual management toggle; custom edit/archive/add hidden during daily use. Standard rituals unchanged.
- Preserve storage key and existing data; update offline cache.
- iOS keyboard behavior still requires device testing.
## v0.2.1 – The Potato Refinement
- Equal navigation tabs, inline SVG icons, original cabin artwork.
- Ritual cards and custom rituals (edit/archive); existing dated mood and ritual data retained.
- Weekly plan swaps, temporary or permanent; shared adventure tiles.
- Sticky workout header, adjustable rest timer, editable duration, collapsed exercise cards and automatic next card; full Wild Slot sets.
- Existing storage key retained.
## v0.2 – The Potato Evolves
- Base Camp, weekly plan, workout timers, quest summary.

## v0.3.0 – The Training Potato
- Exercise Library with equipment variants, search, filters, custom exercises, edit and archive/restore.
- Strength templates, editable slots and targets, preview, duplication and archive.
- Persistent weekly planner; existing week and temporary swaps retained on upgrade.
- Exercise snapshots and equipment in history/export. Existing storage key retained.
- Deferred: progression, prior-performance autofill, cardio overhaul, anti-farming, unilateral side-specific logging. Timed/distance entries use the existing numeric reps field with a different displayed unit.

## v0.3.0.1 – The Fancy Potato
- Group exercise editor fields; consistent sizing and conditional progression section.
- Align preview cards, equipment and targets; group essentials and wild slots.
- Replace tool buttons with individual left-aligned cards and dedicated icons.
- Preserve storage key and workout logic; refresh offline cache.

## v0.3.0.2 – The Inner Monk
- Shared responsive form sizing and stacked labels; settings backup actions use a hidden native file picker.
- Library filter grid, live result count and reset.
- Template workshop management mode with archive/restore and compact preview cards.
- Weekly planner aligned fields and live strength/cardio/rest counts.
- Existing storage key and training logic retained; offline cache refreshed.

## v0.3.1 – The Bear Remembers
- Typed template registry with existing strength templates preserved; Engine and Playground visible, editing deferred.
- Weekly overview includes Playground.
- Previous work sets by exercise ID, muted prefill, RPE left blank, explicit set confirmation.
- Progression advice with library step, target range and RPE; one or two sessions configurable globally; explicit acceptance.
- New session PR snapshots in Quest Complete and Chronicles; baseline is not a PR. No retroactive PR generation.

## v0.3.1.1 – The Wise Little Monk
- Compact typed template cards and read-only Engine/Playground previews.
- Collapsible history and advice, aligned bear icon, dynamic chevron, German date, contextual colors.
- Existing training, progression, PR and storage logic retained.

## v0.3.2.1 – The Engine Monk
- Separate live and summary screens, compact timer controls and challenge round groups.
- Challenge management mode, preview, weekday buttons and weekly quest rows.
- Editable subtitles for strength, endurance and challenges; responsive date fields.
- Pending: live segment timing, audio, pace/power PRs, playground editor and device testing.

## v0.3.2.2 – The Horizontal Potato
- Stack weekly challenges below main quests; align fields and filter segment inputs by device.
- Optional live segment timing with pause and phase boundaries, editable summary segments.
- Pending: device testing, audio, circular countdown, pace/power PRs.

## v0.3.2.4 – The Even More Polished Potato
- Session and actual main-part duration in minutes:seconds; numeric minutes retained in storage and CSV.
- Align work-set controls; sticky back navigation and template type selection.
- Daily reward cap per training kind; existing rewards retained.
- Engine qualification feedback and comparison by training parameters rather than raw configuration serialization.
- Native ritual prompts and confirmation dialogs retained pending ritual update and device testing.

## v0.3.2.5 – The Unchained Potato
- Unified round checkboxes; removed redundant navigation buttons.
- Searchable exercise picker, in-app replacement confirmation, session-only exercise additions and removals.
- Existing history, PR evaluation and storage key retained. Device testing pending.

## v0.3.2.6 – The Immortal Checkbox
- Unified native checkbox styling, equal workout action buttons and trash icon.
- Reset targets on tracking-type changes; allow permanent swaps across tracking types.
- Compare history by exercise and target, without merging duplicate slots.

## v0.3.2.7 – The Minimalist Potato
- Simplified duration labels; mission-style daily challenges in Base Camp only.
- Uniform 44px play and swap icon buttons with accessible labels.
- Training logic and storage unchanged; device testing pending.


## v0.3.2.8 – The Final Polish
- Date-specific completed status for scheduled workouts and challenges; noninteractive round checkmarks.
- Calendar week derived from local Monday; overview refreshes after date change when idle. Historical logs and XP unchanged.
- Remove redundant main-phase duration unit label.
- Existing storage key retained; iOS device testing pending.

## v0.3.2.9 – The Potato Beetle
- Scope noninteractive completion styling to status icons, not the Quest Complete screen.
- Preserve selected weekly quest date separately from actual training date; legacy logs use actual date.
- Device verification pending.

## v0.3.5 – The Ticking Potato
- Timer sounds, circular cardio/challenge countdowns, configurable preparation and circuit transitions, optional screen wake lock. Cardio PRs deferred.

## v0.3.5.1 – The Polite Potato
- Compact timer settings, switches, themed volume slider and segmented challenge settings.
- Request ambient audio session where supported; discard interrupted or expired tones. iOS music coexistence requires device testing.

## v0.3.5.2 – The Loud Potato
- Extend signal gain to 200% (twice previous maximum amplitude); higher cue frequencies for music audibility. Preserve saved volume and ambient audio mode. Device testing pending.

## v0.3.6 – THE SPEEDY POTATO
- Main-part cardio records, dynamic Pareto comparisons, outdoor adventure metrics, phase-tagged segments. Legacy ambiguous metrics excluded from new performance comparisons.

## v0.4.2 – THE PRACTICING POTATO
- Academy practice with manual countdowns, attempts, rest timers, unilateral steps, XP, mastery and graduation.
- Academy history and scheduled completion; remove nested exercise frame.

## v0.4.4 – THE WILD POTATO
- 21 Wild Cards, random pool filters, weekday scheduling and reroll.
- Collapsible challenge exercise cards and movement inspiration heading.

## v0.5.1 – THE TIME TRAVELING POTATO
- Historical activity editor, notes, date and recorded metrics; daily mood and ritual editor.
- Sticky Chronicles navigation; guarded local undo; chronological PR recalculation and date-change reward recalculation.
- Achievement revalidation and permanent template deletion planned; preserve historical records.

## v0.5.1.0.2 — THE STUBBORN POTATO
- Compact live strength tracker, historical strength editor, completed sets only, summary correction.
- Engine, Challenge and Academy editors remain pending.

## v0.5.1.0.3 – THE TIDY POTATO
- Larger workout notes, standalone historical exercise picker, compact Chronicle edit controls and return scroll restoration.

## v0.5.1.0.4
- Engine template simplification, phase timing and interval summary.

## v0.5.1.0.5 – The Polished Engine
- Engine template phase cards, live duration preview, localized progression controls and two-column timer totals.
- Recovery RPE stored as guidance; existing overall RPE progression rule retained.

## v0.5.1.0.6 – The Spacious Potato
- Add missing scoped Engine layout CSS; no training logic changes.

## v0.5.1.0.9 – THE TIDY POTATO
- Compact template workshop, top create action, separate archive, template management and permanent deletion preserving logs.
- Strength details card and compact slot trash icons.

## v0.5.1.0.10 – THE TIDY POTATO (polish)
- Right-align template edit icons, equalize slot controls and management typography, add spacing after create action.
- Presentation only; no training or storage logic changes.

## v0.5.1.0.11 – THE CONSISTENT POTATO
- Compact challenge workshop management, archive and permanent deletion (historical logs retained).
- Shared Engine timer totals and challenge-specific phase labels and colors.
- Challenge summary with Training and Performance icons, visible confirmation controls and collapsible round cards.
- Browser/device validation pending; JavaScript syntax checked.

## v0.5.1.0.12 – THE ELEGANT SCHOLAR
- Academy management, compact builder, course detail cards and circular practice timer.
- Manual transitions and existing mastery logic retained.

## v0.5.1.0.13 – THE REFINED SCHOLAR
- Academy archive, skill window layout, manual arrow navigation, Force-style rest controls, frozen completion duration, compact completion cards and consistent timer formatting.

## v0.5.1.1 — The Time Travelling Potato
- Historical activity entry from Daily Chronicle, template selection including archived templates, no live timers.
- Strength editor reuse, category-specific historical forms, chronological PR and daily XP recalculation.
- Chronicle settings icon aligned right.
- Historical interval segment details and full UI regression testing remain open.

## v0.5.1.1.1 – THE ELEGANT TIME TRAVELLER
- Historical activity entry uses full-page forms with compact Engine Summary groups and paired fields. Existing save logic retained.

## v0.5.1.2 – THE RESPONSIBLE POTATO
- Shared historical entry/edit forms, deletion with confirmation, round cards, historical mood/ritual entry and mastery reconciliation.
- Browser regression tests pending; detailed interval editing and future achievements not implemented.

## v0.5.2.0 – The Nerdy Potato
- Statistics navigation and Big Picture with date filters, recorded duration, work volume, PR count and activity distribution.
- Explicit notice when historical editing is blocked by an active workout.
- Other analytics sections reserved for subsequent releases.

## v0.5.2.1 – THE IRON ACCOUNTANT
- Strength statistics, exercise history, adaptive chart axes, Epley estimated 1RM and repetition bests.
- Separate ISO date keys and German display dates.
- Volume retains recorded weight convention; no historical guessing.

## v0.5.2.3 – THE CURIOUS BEAR
- Academy statistics, course and stage analytics, paginated history, cardio icons.

## v0.5.2.5 – THE RHYTHM OF THE BEAR
- Rhythm statistics: calendar, moods, rituals and activity days.
- Big Picture: count/duration distribution.

## v0.6.3 – THE SPREADSHEET POTATO
- Offline XLSX export with 11 sheets, typed dates and durations, filters and frozen headers. JSON backup unchanged.

## v0.7.1 – The Awakening
- Derived attribute ledger, Mastery page, Base Camp and completion AP, challenge allocation. Planned rest recorded prospectively only.

## v0.7.1.1 – THE COMPACT POTATO
- Scoped attribute grid, icon sizes, Mastery cards and reward layout; distinct wind and tree icons. AP logic unchanged.

## v0.7.1.2 — THE ACTUALLY COMPACT POTATO
- Insert missing AP CSS in actual style element; compact grid, cards, rewards and editor. No AP logic changes.

## v0.7.1.3 – THE REFINED POTATO
- Mastery: icons without dark backgrounds, sticky back button, distinct branch icon. AP logic unchanged.

## v0.8.1 – THE COLLECTOR
- Hall of Fame in Base Camp, nine categories, reusable rarity-colored badge grid and detail view.
- Nine initial count-based achievements derived from dated historical evidence; corrections revoke unsupported awards. No XP/AP bonuses.
- Hidden Grove placeholder; full catalog, secret achievements, mountains, bosses and animations follow. Skill nodes removed from roadmap; Mastery retained.
- Syntax and synthetic ledger tests passed; iPhone UI testing pending.

## v0.8.1.1 – THE FANCY COLLECTOR
Hall of Fame in Chronicles; responsive badge grid, rarity colors, compact details and category progress. Achievement calculation unchanged.

## v0.8.2 – THE TREASURE KEEPER
Expanded achievement collection, grouped badges, discovery visibility and category icon styling. Spoiler-free.
