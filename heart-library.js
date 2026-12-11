/* Private offline content collections – no network required. */
const HEART_PROMISES=[
['lazy','Wenn ich einfach keine Lust auf Training habe …','… beginne ich mit meinem Warm-up und entscheide dann, wie ich weitermache.'],
['time','Wenn ich wenig Zeit habe …','… konzentriere ich mich auf die wichtigsten Übungen.'],
['missed','Wenn ich eine Einheit verpasse …','… setze ich meinen Plan mit der nächsten Einheit fort, ohne Nachholzwang.'],
['plateau','Wenn mein Fortschritt stagniert …','… prüfe ich meine Routine und bleibe geduldig.'],
['sick','Wenn ich krank bin …','… gönne ich mir die nötige Erholung und kehre erst zurück, wenn es sinnvoll ist.'],
['why','Wenn ich mein Ziel aus den Augen verliere …','… besuche ich meinen Northern Star.'],
['return','Wenn ich längere Zeit pausiert habe …','… beginne ich unterhalb meiner früheren Leistungsgrenze.'],
['energy','Wenn ich wenig Energie habe …','… prüfe ich, ob eine sanfte Einheit oder Ruhe heute sinnvoller ist.'],
['sleep','Wenn ich schlecht geschlafen habe …','… erwarte ich keine Bestleistung und passe meine Belastung an.'],
['stress','Wenn mich der Alltag überfordert …','… wähle ich einen einzigen machbaren Schritt.'],
['mood','Wenn meine Stimmung schlecht ist …','… gebe ich mir die Möglichkeit, etwas zu tun, das mir guttut.'],
['pain','Wenn mir eine Bewegung Schmerzen bereitet …','… erzwinge ich sie nicht und lasse bei anhaltenden Beschwerden die Ursache abklären.'],
['lazy','Wenn die Couch besonders bequem ist …','… lege ich meine Trainingssachen bereit und entscheide dann bewusst.'],
['time','Wenn mein Zeitplan durcheinandergerät …','… passe ich den Plan an mein Leben an, nicht umgekehrt.'],
['plateau','Wenn ich mich mit früheren Bestleistungen vergleiche …','… respektiere ich meinen heutigen Ausgangspunkt.'],
['missed','Wenn meine Woche anders verläuft als geplant …','… suche ich die nächste passende Gelegenheit statt alles aufzugeben.'],
['stress','Wenn ich zu viele Aufgaben im Kopf habe …','… mache ich mir eine kleine, überschaubare Liste.'],
['why','Wenn Zahlen zu wichtig werden …','… denke ich an das Leben, für das ich trainiere.'],
['energy','Wenn sich eine Einheit ungewöhnlich anstrengend anfühlt …','… reduziere ich die Belastung, statt blind am Plan festzuhalten.'],
['','Wenn ich einen Rest Day habe …','… genieße ich ihn ohne schlechtes Gewissen.'],
['','Wenn ich einen Erfolg erlebe …','… nehme ich mir einen Moment, um ihn bewusst wahrzunehmen.'],
['return','Wenn ich aus einer Auszeit zurückkehre …','… konzentriere ich mich auf eine nachhaltige Routine, nicht auf Rekorde.'],
['','Wenn mir mein Training langweilig wird …','… suche ich eine kleine Veränderung, die mir Freude macht.'],
['','Wenn ein Tag überraschend schön ist …','… darf ich ihn genießen, ohne daraus eine Aufgabe zu machen.'],
['','Wenn ich mich mit anderen vergleiche …','… erinnere ich mich daran, dass meine Reise mir gehört.']
].map(([trigger,when,then])=>({trigger,when,then}));
const HEART_QUESTIONS=`Was hat dich diese Woche zum Lachen gebracht?
Welche kleine Sache hat dich überrascht?
Was möchtest du häufiger erleben?
Was hast du zum ersten Mal gemacht?
Wann hast du dich besonders lebendig gefühlt?
Was darf nächste Woche weniger wichtig sein?
Was würdest du deinem vergangenen Ich erzählen?
Welcher Moment hat sich wie Zuhause angefühlt?
Wann hast du die Zeit vergessen?
Was hat dir Ruhe geschenkt?
Welche Entscheidung war gut für dich?
Was hast du bewusst nicht getan?
Was möchtest du dir selbst verzeihen?
Welche Begegnung ist dir in Erinnerung geblieben?
Was hat dich neugierig gemacht?
Welches Geräusch möchtest du in Erinnerung behalten?
Welchen Duft verbindest du mit dieser Woche?
Was hat dich zum Staunen gebracht?
Wann hast du dich stark gefühlt, ganz ohne Gewichte?
Welche kleine Schwierigkeit hast du bewältigt?
Was hat deine Perspektive verändert?
Was war einfacher als erwartet?
Was war schwieriger als erwartet?
Welche Gewohnheit hat dir geholfen?
Wann hast du dir selbst gut zugehört?
Was würdest du gern noch einmal erleben?
Was war dein gemütlichster Moment?
Wo hast du etwas Neues entdeckt?
Wofür bist du jemandem dankbar?
Was hast du für jemanden getan?
Wer oder was hat dich inspiriert?
Woran hast du gemerkt, dass du eine Pause brauchst?
Was hast du ganz ohne Ziel getan?
Welche Erinnerung würdest du auf einen Zettel schreiben?
Was hat dich wieder in Bewegung gebracht?
Was hast du absichtlich langsam gemacht?
Welcher Ort hat dir besonders gutgetan?
Was hat dir ein Gefühl von Freiheit gegeben?
Wobei hast du Mut gezeigt?
Was hat dich an deine Kindheit erinnert?
Was würdest du gern vereinfachen?
Was hat dir geholfen, bei dir zu bleiben?
Welche Erwartung darfst du loslassen?
Was war unerwartet lustig?
Welche Farbe hatte deine Woche?
Welcher Song würde zu deiner Woche passen?
Was hat dein zukünftiges Ich heute schon bekommen?
Was hat dich angenehm aus deiner Routine geholt?
Wann hast du bewusst Nein gesagt?
Wann hat ein Ja deinen Tag schöner gemacht?
Was möchtest du nicht als selbstverständlich betrachten?
Welche kleine Geste hat dich gefreut?
Was hast du über deinen Alltag gelernt?
Was hat dich getragen, als es schwierig wurde?
Was war eine gute Überraschung in der Natur?
Was hat dir geholfen, dich verbunden zu fühlen?
Was hast du einfach aus Spaß gemacht?
Was hat dir gezeigt, dass du dich entwickelst?
Welches Abenteuer möchtest du bald erleben?
Welchen Satz möchtest du mit in die nächste Woche nehmen?`.split('\n');
// Hand-written, distinct entries grouped by situation. IDs remain stable across versions.
const HEART_QUOTES={
 daily:`Somewhere in the forest, a potato is preparing for greatness.
The bear has arrived. Nobody panic.
Paws on the ground, head in the clouds.
A suspiciously ambitious potato has entered the wilderness.
The forest accepts all shapes of bear, including round ones.
Today is a fine day to be unnecessarily curious.
The bear's official agenda includes existing magnificently.
Little paws, questionable navigation, excellent enthusiasm.
A potato with a plan is still a potato. An impressive one.
The forest does not require business casual.
Your presence has been noted by several highly opinionated squirrels.
The trees are conducting a very slow meeting.
A bear walks into the forest. The forest is pleased.
There is no dress code for becoming a legend.
The woodland council has approved snacks.
Beware: the potato is developing opinions.
The moss has no deadlines. It is doing rather well.
The bear has remembered to be a bear today.
Gravity has been informed of your arrival.
A little adventure never hurt a perfectly good afternoon.
The forest has room for a pleasantly confused potato.
Several pinecones are deeply invested in your journey.
The potato is not lost. It is exploring alternative routes.
You are not behind. The trees are simply tall.
Woodland weather report: a chance of shenanigans.
The bear is currently accepting adventures and snacks.
No one in the forest has ever filed a performance review.
The squirrels have formed a committee. Ignore it.
Today's official bear forecast: paws with a chance of nonsense.
A potato in hiking boots is an excellent scientific mystery.
The forest has submitted a formal invitation to be curious.
The bear has escaped the spreadsheet. Briefly.
A mossy log is a very respectable seat of government.
There is no wrong way to admire a pinecone.
The woodland orchestra consists mainly of leaves.
The bear has been appointed Minister of Small Adventures.
Some days are for mountains. Some days are for extremely good socks.
The path is open, the trees are tall, the potato is round.
The forest has no opinion on your inbox.
You have reached the part of the day where being a bear is enough.
A potato cannot be underestimated twice.
The squirrels suspect athletic activity. Remain calm.
The trees would like to remind you that they are trees.
The bear has brought a suspicious amount of determination.
An excellent day for a tiny bit of mischief.
The forest is not a spreadsheet. Fortunately.
The potato has submitted its application for woodland citizenship.
The moss welcomes all levels of competence.
The bear is equipped with paws and questionable jokes.
A modest amount of nonsense is highly recommended.
The woodland parliament is currently on a snack break.
The trees do not care if your socks match.
Please proceed with entirely reasonable amounts of bear.
The potato's natural habitat includes both mountains and blankets.
The forest has excellent listening skills.
Every adventure starts somewhere, frequently with shoes.
The bear is neither late nor early. The bear is here.
A squirrel has observed your ambition and remains unimpressed.
The potato is ready for whatever the path may bring.
The wilderness has approved one more lovely little day.`,
 wisdom:`Even the tallest trees once struggled to reach the sunlight.
The path is made by walking it.
Quiet consistency can grow surprisingly deep roots.
Small things become large things, given enough seasons.
The mountain does not need to be climbed all at once.
A bend in the trail is still part of the trail.
Nothing in the forest grows every minute.
A little patience is a very strong root.
The destination is not the only lovely thing about the journey.
There is room on this path for both effort and ease.
Not every beautiful change is visible from the outside.
A tree can grow slowly and still grow tall.
You can choose your direction without knowing every step.
A single day is only one page of a long story.
A gentle river can shape a great valley.
The forest does not compare the oak to the fern.
A quiet effort is still an effort.
The path belongs to the paws that walk it.
Make room for the person you are becoming.
Some things are worth doing even before they are easy.
The journey changes as the bear changes.
You do not need to earn the right to enjoy the view.
Look at the forest, not just the next hill.
Being capable is more useful than looking capable.
Every season has its own kind of progress.
A little courage is often enough for the next step.
A strong root is built out of many ordinary days.
Good things grow when they are given time.
The important thing is not always the measurable thing.
Your path can change without losing its meaning.
The smallest deliberate choice may shape tomorrow.
A day lived well is not always a day filled with tasks.
Learn from the trail rather than judging the footprints.
You can be both a beginner and a determined bear.
The view changes when you keep walking.
Take the lesson, leave the unnecessary weight.
The forest is a good place to practice patience.
The future is built with things you can do today.
You may choose a new route to the same mountain.
It is possible to be content and still be growing.`,
 training:`The potato must leave the couch.
Gravity is about to receive a strongly worded letter.
The bear has chosen a friendly disagreement with iron.
One rep at a time, little paws.
The engine runs on patience as well as effort.
Training shoes: the official uniform of suspicious potatoes.
Start where you are, with what you have.
The first pawprint is often the hardest one.
No dramatic soundtrack required. But it might help.
A warm-up is an entirely respectable beginning.
The forest approves sensible effort.
Your future paws will appreciate today's practice.
The iron has no knowledge of the weather.
The bear is allowed to be a beginner.
Let today's work fit today's bear.
The next set is enough to think about.
A little movement can be a lovely part of a day.
Practice makes a slightly less confused potato.
The wilderness does not require perfection.
The weights are not a personality test.
Technique first; woodland theatrics optional.
The bear has an appointment with gravity.
Warm paws, steady breaths, sensible choices.
The first step need not be impressive.
A routine is built by showing up in many different moods.
The engine enjoys a sensible pace.
Save some enthusiasm for tomorrow.
The little paws are ready to try.
A small session may fit a busy day beautifully.
The potato is preparing a measured display of strength.
You can enjoy the training without chasing a record.
Today's work is one small part of a much longer story.
A mountain is built of ordinary stones.
Let the plan serve the paws, not the other way around.
One thoughtful set is a good beginning.
The bear can practice without conquering anything.
Make the first move and see how the day feels.
An honest effort beats an imaginary perfect workout.
The path ahead starts with the next sensible choice.
The barbell is unlikely to file a complaint.`,
 rest:`The mountains can wait, little bear.
Even the forest has quiet days.
A resting bear is still a bear.
The roots grow in the quiet, too.
A blanket is an excellent piece of woodland equipment.
The bear has permission to have an ordinary day.
Rest is part of the journey, not a detour from it.
The forest will still be here tomorrow.
There is no medal for ignoring your body's needs.
The little paws deserve a little kindness.
Today need not contain a mountain.
Let the day be as gentle as it needs to be.
The woodland council supports a sensible pause.
The bear may be professionally horizontal.
A quiet day can be a good day.
Nothing here needs to be proved today.
Listen to the paws that carry you.
There is wisdom in changing the plan.
A slow afternoon is not a wasted afternoon.
The trail is not going anywhere.
Even an ambitious potato needs time to recharge.
The bear can put the heavy things down.
Let tomorrow take care of tomorrow.
The forest welcomes you without conditions.
A pause can be the kindest decision.
You need not fill every moment with effort.
The fire is warm and the door is open.
The quiet parts of the story matter, too.
There is room for a softer kind of day.
The bear's wellbeing is worth protecting.
A gentle choice is still a deliberate choice.
The mountain has agreed to reschedule.
The moss is demonstrating an advanced resting technique.
The blanket expedition has been authorized.
The forest will not keep score of your quiet moments.
A little space to breathe is a useful thing.
Let the paws recover at their own pace.
Even the most determined bear can take a day off.
The world is allowed to wait while you rest.
The trail will welcome you when you are ready.`,
 success:`The potato has officially exceeded previous potato specifications.
Gravity has requested a meeting.
The woodland council is quietly impressed.
Look at those little paws go.
A small celebration is thoroughly in order.
The iron has learned a new fact about bears.
The forest has witnessed an excellent little moment.
This seems like a very good time to smile.
A new chapter in the potato's improbable career.
The bear's determination is producing evidence.
The trail has gained another excellent pawprint.
An achievement worthy of a warm cup of something lovely.
The squirrels are reviewing the new evidence.
A little victory is still a real victory.
That was worth remembering.
The bear has acquired a new story to tell.
Look how those ordinary days add up.
The forest is making a very quiet round of applause.
The potato has been upgraded without warning.
Another reason to appreciate the journey.
Your paws have written a new line in the story.
That was a fine display of bear.
The effort has left a rather splendid footprint.
A good moment to enjoy what you've done.
The mountain is taking notes.
Progress looks rather good on a potato.
Something once difficult has become a little more possible.
The bear has made the day its own.
Let that little victory sit with you for a while.
The forest salutes a very determined potato.
Today the paws had something to celebrate.
Somewhere, an oak is nodding approvingly.
This belongs in the book of little victories.
The bear has added another stone to the path.
A respectable amount of woodland excellence.
You did something worth being proud of.
The potato's legend grows one pawprint at a time.
The squirrels will be discussing this for weeks.
Enjoy the view from this little milestone.
Another lovely piece of your very own story.`,
 return:`Welcome home, little bear. The forest is still here.
A missed step is not a lost journey.
The path may be overgrown. It is still your path.
You are starting from experience, not from nothing.
The first pawprint back is enough for now.
The forest never locked its door.
There is no need to outrun your past self.
Start with the bear you are today.
The path is ready whenever you are.
The roots remember, even when the branches have rested.
The forest does not issue late penalties.
A return can be a quiet little victory.
The next page is yours to write.
Leave the missed steps where they belong, in the past.
There is no hurry to prove anything.
You can begin again without erasing what came before.
The bear has found the trail again.
Let the routine grow back at a sensible pace.
A familiar path can feel new after a while.
Today's starting point is a perfectly valid one.
The moss has saved your seat.
A new beginning need not be a grand beginning.
A gentle return can become a strong routine.
The forest welcomes paws of all speeds.
You do not owe the path any extra miles.
The little bear is finding its rhythm again.
Welcome back to the place you left.
The next step matters more than the last missed one.
You can choose a smaller adventure first.
The woodland door is open, as always.`,
 nature:`The forest is wearing today's light rather beautifully.
Every season brings its own kind of adventure.
The trees are excellent at being present.
Somewhere a pinecone has an extremely important appointment.
A little fresh air can be its own adventure.
The sky has not asked you to be productive.
The forest is full of things worth noticing.
There is a whole world outside the training log.
The cabin is a good place to come home to.
A tiny discovery can make a very ordinary day special.
The hills have been practicing patience for a long time.
Even the quietest trail has a story.
The wind is making up its own little song.
The moss has mastered the art of not rushing.
A beautiful view does not need a personal record.
The forest's favorite metric is none at all.
The seasons turn without asking permission.
Take a little curiosity into the wild.
A leaf can be a very small masterpiece.
The woodland calendar includes time for wonder.
Let the rain be rain and the sun be sun.
A cup of something warm can be an adventure in itself.
The horizon is an invitation, not an assignment.
Not every journey needs a destination.
The little forest is different every day.
The sky is doing something interesting again.
The trees are very good company.
Somewhere in the wild is a lovely ordinary moment.
The cabin has room for both adventures and naps.
There is always something small to discover.`
};
for(let k of Object.keys(HEART_QUOTES))HEART_QUOTES[k]=HEART_QUOTES[k].split('\n');
// A real library of independent ideas; seasonal tags only for weather-specific items.
const HEART_ADVENTURE_TEXT=[
`Erkunde einen Waldweg, den du noch nie gegangen bist.
Suche bei einem Spaziergang fünf ungewöhnliche Blätter.
Besuche einen ruhigen Aussichtspunkt und bleibe ein paar Minuten dort.
Finde einen Baum, den du besonders schön findest.
Mach ein kleines Picknick an einem geeigneten Ort im Grünen.
Gehe an einem Bach entlang und höre bewusst auf das Wasser.
Entdecke drei verschiedene Vogelstimmen.
Mache eine kleine Runde ohne Kopfhörer.
Besuche einen öffentlichen Garten oder Park.
Fotografiere die Struktur von drei Baumrinden.
Beobachte Wolken von einem ruhigen Platz aus.
Finde einen besonders moosigen Stein, ohne ihn mitzunehmen.
Erkunde einen Weg in deiner Umgebung aus der Gegenrichtung.
Mache einen Spaziergang bei leichtem Nebel, wenn die Bedingungen sicher sind.
Besuche einen Ort in der Natur, den du lange nicht besucht hast.
Beobachte einen Sonnenaufgang von einem gut erreichbaren Platz aus.
Gehe in einem Park auf die Suche nach kleinen Details.
Lerne den Namen eines Baumes, den du unterwegs siehst.
Suche dir eine schöne Bank und lies dort ein paar Seiten.
Entdecke eine neue kurze Rundstrecke in deiner Umgebung.
Fotografiere fünf verschiedene Grüntöne.
Verbringe zehn Minuten ganz still an einem sicheren Ort im Freien.
Mache eine kleine Expedition zu einem Feldweg mit schöner Aussicht.
Zeichne eine kleine Karte eines vertrauten Spazierwegs.
Beobachte Insekten auf einer Wiese, ohne sie zu stören.
Suche einen schönen Platz zum Beobachten der Abendsonne.
[ spring ] Entdecke die ersten Frühlingsblüten, ohne sie zu pflücken.
[ spring ] Fotografiere frische Knospen an drei verschiedenen Bäumen.
[ summer ] Genieße einen Spaziergang im kühlen Morgenwald.
[ summer ] Nimm dir an einem warmen Tag Zeit für eine schattige Pause im Grünen.
[ autumn ] Fotografiere die schönsten Herbstfarben, die du findest.
[ autumn ] Suche die vielfältigsten Formen gefallener Blätter.
[ winter ] Entdecke frostige Muster an einem sicheren Wintermorgen.
[ winter ] Mache einen gemütlichen Winterspaziergang bei sicheren Wegen.`,
`Besuche einen Ort in deiner Umgebung, den du noch nicht kennst.
Entdecke einen neuen Buchladen oder eine Bibliothek.
Probiere ein neues Frühstücksrezept aus.
Lerne fünf Wörter einer Sprache, die dich interessiert.
Besuche ein kleines Museum oder eine Ausstellung.
Wähle ein Buch allein nach dem Titel aus und lies die erste Seite.
Lerne eine kleine praktische Fertigkeit, die dich neugierig macht.
Suche einen Aussichtspunkt auf einer Karte und besuche ihn, wenn es passt.
Probiere eine neue Teesorte oder ein neues alkoholfreies Getränk.
Entdecke ein Lied aus einem Musikgenre, das du selten hörst.
Lies über ein Tier, über das du fast nichts weißt.
Besuche einen lokalen Markt und entdecke etwas Unbekanntes.
Erkunde einen kleinen Ort in deiner Nähe zu Fuß.
Finde heraus, warum eine Straße oder ein Ort so heißt.
Probiere eine neue Zubereitung für dein Lieblingsgemüse.
Besuche eine öffentliche historische Sehenswürdigkeit.
Suche eine neue kleine Route für deinen Alltag.
Lerne eine interessante Redewendung in einer anderen Sprache.
Schau dir eine kurze Dokumentation über ein völlig neues Thema an.
Besuche einen Laden, den du sonst immer nur im Vorbeigehen siehst.
Probiere ein neues Puzzle oder Rätsel aus.
Lies eine Kurzgeschichte aus einem ungewohnten Genre.
Entdecke die Geschichte eines Gebäudes in deiner Umgebung.
Suche nach drei interessanten Fakten über die Sterne.
Wähle spontan ein neues Rezept aus einem Kochbuch.
Lerne etwas über ein heimisches Tier.
Suche ein kleines kulturelles Angebot in deiner Nähe.
Probiere eine neue Art, deinen Kaffee zuzubereiten.
Entdecke ein Stück regionale Geschichte.
Lerne einen einfachen Papierfalt-Trick.
Besuche einen frei zugänglichen schönen Innenhof oder Garten.
Schau dir ein Kunstwerk genauer an als gewöhnlich.
Finde einen neuen Lieblingsplatz für eine kleine Pause.
Probiere eine neue Freizeitbeschäftigung für zwanzig Minuten aus.`,
`Verbringe einen Abend mit einem Buch, einer Decke und deinem Lieblingsgetränk.
Bereite ein besonders schönes Frühstück zu.
Mach einen gemütlichen Filmabend ohne nebenbei am Handy zu sein.
Gönne dir eine ruhige Tasse Kaffee am Fenster.
Koche dein Lieblingsessen aus der Kindheit.
Richte dir einen kleinen gemütlichen Leseplatz ein.
Höre ein ganzes Album von Anfang bis Ende.
Verbringe eine Weile mit einem alten Lieblingsspiel.
Backe etwas, auf das du einfach Lust hast.
Schau dir alte Urlaubsfotos an.
Mache einen ruhigen Abend mit Kerzen oder warmem Licht.
Ziehe deine gemütlichsten Socken an und genieße einen ruhigen Moment.
Bereite einen kleinen Snack liebevoll auf einem Teller an.
Mach eine persönliche Playlist für langsame Morgen.
Gönne dir eine warme Dusche oder ein Bad, wenn es für dich passt.
Lies ein Kapitel eines alten Lieblingsbuchs.
Mache einen gemütlichen Bastelabend.
Trinke dein Lieblingsgetränk aus deiner schönsten Tasse.
Verbringe eine halbe Stunde mit einem Puzzle.
Höre den Regen am Fenster, falls es regnet.
Gestalte einen kleinen Bereich deiner Wohnung besonders gemütlich.
Mach es dir mit einem Hörbuch bequem.
Schreibe einen freundlichen Satz an dein zukünftiges Ich.
Plane einen Abend, an dem du bewusst nichts erledigen musst.
Genieße ein Frühstück ohne Eile.
Suche eine schöne Geschichte zum Vorlesen oder Anhören aus.
[ spring ] Stelle einen kleinen Strauß aus gekauften oder eigenen Gartenblumen auf.
[ spring ] Genieße die erste Tasse Kaffee an einem sonnigen Fenster.
[ summer ] Genieße ein erfrischendes Getränk an einem schattigen Platz.
[ summer ] Verbringe einen ruhigen Abend bei offenem Fenster, wenn es angenehm ist.
[ autumn ] Bereite einen warmen saisonalen Snack zu.
[ autumn ] Genieße einen gemütlichen Abend mit einer weichen Decke.
[ winter ] Bereite einen warmen Kakao oder Tee zu und beobachte den Winter draußen.
[ winter ] Backe ein kleines winterliches Lieblingsgebäck.`,
`Fotografiere fünf Gegenstände, die aussehen, als hätten sie ein Gesicht.
Erfinde einen völlig übertriebenen Namen für dein Frühstück.
Zeichne einen Bären, ohne den Stift abzusetzen.
Erstelle eine Mini-Playlist für einen dramatischen Kartoffelauftritt.
Schreibe eine absurde Wettervorhersage für deine Wohnung.
Baue aus Kissen eine kleine gemütliche Festung.
Erfinde eine Geschichte über einen verlorenen Tannenzapfen.
Spiele eine Runde eines alten Lieblingsspiels.
Male ein kleines Bild nur mit drei Farben.
Gib einem gewöhnlichen Gegenstand einen königlichen Titel.
Fotografiere drei Dinge aus einer ungewöhnlichen Perspektive.
Erfinde eine neue lustige Bärenbegrüßung.
Gestalte eine Mini-Postkarte für dein zukünftiges Ich.
Mache eine kleine Collage aus alten Papierstücken.
Schreibe einen völlig unnötig epischen Titel für deinen Tag.
Zeichne eine Schatzkarte deiner Wohnung.
Erfinde eine kleine Fantasiewelt für einen Stein oder ein Stofftier.
Tanze zu einem Lied, das du lange nicht gehört hast.
Baue eine kleine Papierfigur.
Erstelle eine Sammlung lustiger Wortkombinationen.
Spiele eine Runde Stadt-Land-Fluss mit ungewöhnlichen Kategorien.
Male einen Baum mit deiner nicht dominanten Hand.
Schreibe einen Mini-Dialog zwischen einer Kartoffel und einem Bären.
Gestalte ein Fantasiewappen für deine Bärenhütte.
Mache eine kleine Foto-Schnitzeljagd mit drei Farben.
Erfinde eine absurd feierliche Zeremonie für den ersten Kaffee.
Schau dir ein altes Kinderbuch an und zeichne eine Figur daraus.
Gestalte ein Lesezeichen mit einem albernen Spruch.
Veranstalte eine Mini-Ausstellung deiner lustigsten Zeichnungen.
Erfinde eine erfundene Schlagzeile aus dem Wald.
Mache ein Foto von etwas winzig Kleinem, als wäre es ein Monument.
Schreibe drei Sätze einer Geschichte mit unerwartetem Ende.
Erfinde ein Maskottchen für einen gewöhnlichen Haushaltsgegenstand.
Wähle einen Gegenstand und erzähle seine erfundene Lebensgeschichte.`,
`Überrasche einen lieben Menschen mit einer kleinen Aufmerksamkeit.
Schreibe jemandem eine freundliche Nachricht ohne besonderen Anlass.
Bereite gemeinsam mit jemandem ein schönes Essen zu.
Unternimm mit einem lieben Menschen einen kleinen Spaziergang.
Frage jemanden nach einer schönen Erinnerung aus seiner Kindheit.
Teile ein Lied, das dich an jemanden erinnert.
Verabrede dich zu einem gemütlichen Kaffee.
Schreibe einen kurzen Dank für etwas, das du oft selbstverständlich findest.
Rufe jemanden an, mit dem du lange nicht gesprochen hast, wenn es passt.
Plane einen kleinen gemeinsamen Ausflug ohne großen Aufwand.
Schenke jemandem einen aufrichtigen kleinen Moment der Aufmerksamkeit.
Schlage einen gemeinsamen Spieleabend vor.
Erinnert euch zusammen an einen besonders lustigen Moment.
Teile ein Lieblingsrezept mit jemandem.
Mach einem Menschen ein ehrliches Kompliment.
Hilf jemandem bei einer kleinen Sache, wenn es willkommen ist.
Schlage eine gemeinsame kleine Entdeckung vor.
Schicke jemandem ein Foto von etwas Schönem, das dich an ihn erinnert.
Lass einen lieben Menschen das gemeinsame Abendessen aussuchen.
Stelle jemandem eine Frage und höre ganz aufmerksam zu.
Bereite eine kleine gemeinsame Pause vor.
Verschenke etwas, das du gern teilst und nicht mehr brauchst.
Schreibe einen freundlichen Zettel für jemanden.
Lerne eine kleine Geschichte aus deiner Familiengeschichte kennen.
Plane gemeinsam eine Wunschliste für zukünftige Ausflüge.
Verbringe Zeit mit einem Tier, das du kennst, wenn es das mag.
Teile einen lustigen kleinen Alltagsmoment.
Lade jemanden ein, mit dir einen Sonnenuntergang anzuschauen.
Wähle mit jemandem abwechselnd Lieblingslieder aus.
Mache einen Spaziergang mit einem Menschen, der gerne mitkommt.
Frage jemanden nach einem persönlichen Geheimtipp für einen schönen Ort.
Schreibe einem lieben Menschen, worauf du dich mit ihm freust.
Koche gemeinsam ein neues kleines Rezept.
Erinnere dich gemeinsam mit jemandem an einen vergangenen Ausflug.`,
`Beobachte einen Sonnenuntergang ohne nebenbei aufs Handy zu schauen.
Setze dich fünf Minuten ans Fenster und beobachte die Welt draußen.
Gehe einen vertrauten Weg bewusst langsam.
Genieße eine Mahlzeit ohne Bildschirm.
Höre ein Lieblingslied mit geschlossenen Augen an einem sicheren Ort.
Schreibe drei Dinge auf, die heute schön waren.
Verbringe ein paar Minuten mit dem Beobachten von Wolken.
Lies eine Seite eines Buches ganz in Ruhe.
Nimm die Geräusche um dich herum bewusst wahr.
Setze dich an einen ruhigen Platz und lasse die Gedanken wandern.
Mache einen Spaziergang ohne bestimmtes Ziel, auf vertrauten sicheren Wegen.
Beobachte, wie sich das Licht im Laufe des Abends verändert.
Genieße den Duft eines frisch zubereiteten Getränks.
Schreibe eine kleine Beobachtung über deinen Tag auf.
Lasse eine kleine Aufgabe bewusst bis morgen liegen, wenn sie nicht dringend ist.
Verbringe zehn Minuten ohne Bildschirm an einem gemütlichen Ort.
Schau dir einen vertrauten Gegenstand ganz genau an.
Entdecke drei schöne Geräusche in deinem Alltag.
Nimm dir Zeit, eine schöne Erinnerung aufzuschreiben.
Genieße einen Moment, ohne ihn fotografieren zu müssen.
Schreibe auf, was für dich heute genug ist.
Beobachte das Spiel von Schatten und Licht.
Lies einen kurzen Text, der dir Freude macht.
Mache eine kleine Pause im Tageslicht, wenn es angenehm ist.
Schließe eine Sache in Ruhe ab, ohne parallel etwas Neues anzufangen.
Nimm dir einen Moment, um deine Umgebung bewusst wahrzunehmen.
Wähle einen Ort für eine kleine stille Auszeit.
Schau dir einen alten Erinnerungsgegenstand an.
Schreibe einen Satz, den du heute gerne hören würdest.
Genieße einen kleinen Moment ohne ihn zu bewerten.
Schau in den Abendhimmel und bemerke seine Farben.
Lass dir für eine gewöhnliche Tätigkeit bewusst etwas mehr Zeit.
Mache eine ruhige Tasse Tee zu einem kleinen Ritual.
Verbringe einen kurzen Moment damit, dich einfach auf etwas Schönes zu freuen.`
];
const HEART_ADVENTURES=HEART_ADVENTURE_TEXT.flatMap((s,cat)=>s.split('\n').map((raw,i)=>{let season=raw.match(/^\[ (spring|summer|autumn|winter) \] /)?.[1]||'',text=raw.replace(/^\[ (spring|summer|autumn|winter) \] /,'');return {id:`a${cat}-${i}`,category:heartAdventureCats[cat],title:['Into the Woods','A Little Discovery','Cozy Little Adventure','Wonderful Nonsense','A Little Kindness','A Quiet Moment'][cat],text,season}}));
