# Changelog

Newest first. What you can visit and what looks better, in plain words.

## v13.3.2 — a new promo film (2026-12-09)

The promo (`?film=promo`) is shot again for v13: one journey west across the world in 43 s, eleven settlements from Suzhou by way of Giza and Europe to New York, the day going on as it goes, from daylight to dusk over Machu Picchu, night at Tenochtitlan's braziers and sunset over Manhattan. A new score in five parts follows it (tools/film/promo-score.py); record it with `&season=summer`.

## v13.3.1 — phones hold less between cities (2026-12-01)

On a phone the last city is let go and given a moment to leave memory before the next is built (on a travel, the tour's next city or the map's Go); the build workers are started afresh after every city, and the other cities' modules are no longer fetched and evaluated ahead in the background (each stayed in memory once loaded).

## v13.3 — the tour flies through the whole town, low and smooth (2026-12-01)

The tour no longer circles one ring round the centre: after the arrival view it lifts off and flies through the whole town — beside every landmark (turning toward it) and over the densest quarters, in a short order — for up to a hundred seconds in a large city. It flies lower (4 m over the roofs, was 6) and no longer bobs or nods: its height and gaze are planned and smoothed for the whole line before it sets off (the small jolts came from the height catching on each roof and the gaze re-deciding every frame). The walk at eye height before lift-off is gone.

## v13.2.1 — leaving the tour keeps the hour (2026-12-01)

Ending the tour no longer snaps the sky back to the hour you had before it: the hour shown stays, and time goes on from there if it was running. (Leaving it in the air no longer drops the camera either; that was fixed in v13.2.)

## v13.2 — the tour flies again; steadier on phones (2026-11-30)

The tour's camera flies over the roofs again: since the eased eye height for stairs it stayed at walking height while its line ran over the town, so it skimmed the ground and passed through walls. On phones the tour's caption no longer shows keyboard keys, and a ⏭ button goes on to the next city in place of the fly button. Phones no longer close the page on travelling, the map or the tour: they keep one settlement built at a time and let the old one go before the next is built, build nothing ahead, never go above the medium picture, and draw the map at two pixels a point at most.

## v13.1 — camels, llamas, yaks, buffalo and pigs; rooms and lanes not black at night (2026-11-23)

Camels (one hump and two), llamas and alpacas, yaks, water buffalo and pigs join the moving animals, in sixteen settlements (llamas at Machu Picchu, yaks at Lhasa, camels in the caravanserai yards of Chang'an and at Karakorum). A walk through the far ends of twenty more settlements at night found unlit rooms and lanes plain black: under a roof the eye now adapts a little, and a moonless night has slightly more starlight, so walls and doors can be made out. Light bakes renewed for the settlements changed since v12.75.

## v13.0.1 — the world starts again (2026-11-23)

v13.0 did not start: the page stopped at "the world could not be started" on every load, because the new no-rain-indoors check read a variable before it existed during the warm-up. Fixed. No test loads the real page, which is how it got out; see DESIGN §10.

## v13.0 — the second pass, night, and an acceptance round (2026-11-22)

A release. Since v12.2 every one of the ninety-four settlements has been worked over twice against Suzhou, and every arrival looked at by day and by night.

- **Night.** People leave at dusk and come back at dawn, shopkeepers and court ranks with them; watchmen, guards and those at a fire stay. Every arrival is lit near the visitor by what the place had at its date.
- **Walks.** Shops and houses along the walks can be entered and have keepers and goods; doors that props, benches and household pigs had blocked are open.
- **Animals.** Horses, oxen, zebu, donkeys, sheep and goats walk and graze in forty settlements.
- **Writing.** About a hundred and ninety Chinese characters, each checked against a typeface; real trade words on the shop boards of Kaifeng, Hangzhou, Chang'an and Qufu, and the name boards 午門, 大成殿, 承啟樓, 大享殿 and 萬世師表.
- **Picture and pace.** The low setting draws at the page's full resolution and lowers itself only where the graphics chip cannot keep up; flying pace grows smoothly with height and one rises at the pace one moves at; no rain indoors.
- **In this last step:** lamps along dark streets in Florence, Paris, Rome, Suzhou and Baghdad; fires in the arrival's view at Borgund, Stonehenge, Wutai and Rapa Nui; Paris's opened shutters are brown, not black.

Not in this release: the walks beyond the arrival have been looked at in eight cities only; scripts other than Chinese stay blank; llamas, camels, buffalo and pigs stand still; the sound has not been listened to through.

## v12.81 — the herds move (2026-11-22)

In thirty-one settlements the flocks and herds that stood still now graze and wander: the yards of Giza, Ur, Lalibela, Jerusalem and Conques, Great Zimbabwe's cattle, Petra's goats, Stonehenge's other flocks, Karakorum's camp horses and many more. The farm animals' hind legs are smooth at the hock. Animals in harness, ridden or laden stand as before.

## v12.80 — two more name boards, lit plazas in Mesoamerica; every arrival looked at (2026-11-22)

The Temple of Heaven's hall carries its name of the time, 大享殿, and the Dacheng Hall at Qufu the Kangxi emperor's 萬世師表 inside; the Meridian Gate's board is larger, to be read from its court. Twenty-three more characters are drawn and checked. Chichen Itza, Tenochtitlan and Teotihuacan have braziers and torch stands on their plazas at night. All ninety-four arrivals have now been looked at by day and by night in the author's browser.

## v12.79 — the picture sharpens again after a heavy view (2026-11-22)

Measured on the author's machine: at Beijing's great court the new full-resolution picture lowered itself to three quarters within five seconds, as meant — and then stayed there for the whole visit, in light places too, because with the frames locked to the screen the chip's time says nothing. It now tries the higher resolution again once one has moved a hundred and twenty metres from where it last had to give way.

## v12.78 — a sharper picture at the low setting (2026-11-22)

The low quality setting drew at three quarters of the page's resolution, which on a high-density screen left far buildings blurred. It now draws at the full page resolution and lowers itself a step only where the graphics chip cannot keep up.

## v12.77 — the views over budget brought under; the deploy repaired (2026-11-21)

Seven views that drew too much now sit inside the budget: New York's block at (34,66), London's bridge deck and Bridge Street, two views in Jerusalem, Agra's axis street, Cairo's Bayn al-Qasrayn, Shibam's north street and the pa looking south. Small repeated things (stoop rails, shutters, beams) are merged into their tile there instead of each becoming its own draw; nothing was removed. v12.76 did not deploy: the geometry count still took the night-leaving figures as meshes of their tiles and put Venice, Thebes and Alexandria over 3000; the count now takes them as the street life it draws them as.

## v12.76 — horses, oxen, donkeys and sheep that move; shopkeepers go home; first fixes from the acceptance round (2026-11-21)

Horse, ox and zebu, donkey and sheep are new moving animals: they walk, graze, and lift their heads when one comes near; they replace still animals at Karakorum, Nalanda, Sanchi, Mohenjo-daro, Dogon, Wutai, Borgund, Catalhoyuk and Stonehenge. Shopkeepers and court ranks built into the near tiles now leave at night like the street's people (Seoul's court is empty at night but for its guards). Venice at night: lamps in San Marco's portals and under the arcades, and its eight hundred lane lanterns hang outside the walls, not inside them. Lamps near the arrival at Florence, Isfahan and Kyoto. The arrival at Uji no longer has a brazier before the eye, Angkor's no figure; Lalibela's now stands on the pit's rim. Ye's second lane runs its full length.

## v12.75 — worn ground that shows; doors that were blocked (2026-11-21)

Trodden earth and worn stone are new materials, and the worn ways at Dogon, Wutai, SGang Gwaay and Rapa Nui can now be seen (Kakadu's could not be made to read on its coarse ground and are taken out). Cahokia's five houses and Nan Madol's two that the walker could not enter are open: firewood, benches and household pigs stood in their doorways. Light bakes renewed for the thirty-odd settlements of the last passes.

## v12.74 — the second pass is complete: Cahokia, Kakadu, the pa, Nan Madol, Rapa Nui, SGang Gwaay (2026-11-21)

All ninety-four settlements have now had the second pass. Cahokia: two fires with people before the first stair, nineteen houses on the walk, rubbed bands on the log stairs. Kakadu: firelight spreading round each camp fire, a small fire by the arrival. The pa: two fires on the marae with people and dogs by them, a trodden sill at the chief's house. Nan Madol: twenty-four houses on the walk instead of twelve, people by the lamps and cook fires at night. Rapa Nui: all thirty-nine houses and the long house can be entered, fires at the bark-cloth yard and the shore. SGang Gwaay: two street fires with families by them, six more houses on the walk, paddles leaning on the chief's house.

## v12.73 — second pass: Bauhaus, Stonehenge, Wutai, Bali, Xianyang, Brasilia (2026-11-21)

Dessau: the tenements' lit shop and flat windows, hidden behind their own glass, now show across the town at night; guests before the pubs. Stonehenge: thirteen camp huts can be entered (their doors were too narrow), a night fire at the stone-dressing. Bali: every rising stair showed as one block and now has its treads; a watchman at the kulkul, the gamelan and the priests stay at night. Xianyang: lamp stands before the archers' ranks in the pit gallery, the market's earth altar, patterned brick cheeks on the great stair. Brasilia: low lamps on the apron by the arrival, keepers behind the lit counters, a polished track up the Congress ramp. Wutai: lamp-light spilling from the hall's doors, two monks kneeling inside.

## v12.72 — rising and moving at one pace (2026-11-21)

Aloft one now rises at the same pace one moves at (falling a little slower, as before); rising used to be about half again as fast as moving.

## v12.71 — flying pace grows smoothly with height (2026-11-21)

The pace aloft no longer jumps a few metres off the ground: it is a little over walking pace at take-off (about 4 m/s), 6.5 at four metres, 9.4 at ten, and goes on growing with the height as before.

## v12.70 — second pass: the tulou, Dogon, Catalhoyuk, Borgund, Abu Simbel (2026-11-21)

Hakka tulou: the great gate's board reads 承啟樓, lamps on the hall porch light the court, every opened house can be walked through to its kitchen and back room, a water buffalo grazes by the road. Dogon: an evening fire on the place by the arrival with four people round it, ways to the well, the dyers' yard, the toguna and the forge. Catalhoyuk: cooking fires on one roof in five, a shelf niche and grave goods in each opened house, a trodden way to the ladder. Borgund: cressets at the churchyard gate, a herders' fire in the meadow, ten more buildings on the walk, proper little columns on the church's gallery. Abu Simbel: lamp stands at the terrace's end, watchmen at the fires, tracked-in sand on the way to the door.

## v12.69 — two real name boards; second pass: Yinxu, Khajuraho, Great Zimbabwe, Sanchi, Qufu (2026-11-21)

The Meridian Gate in Beijing carries 午門 and the Dacheng Hall in Qufu 大成殿, in checked characters; Shaolin's gate board, the Temple of Heaven and the Wild Goose Pagoda stay plain because their known wording is later than the date shown. Yinxu: watch fires with their keepers before the arrival, inside the south gate and on the Huan's landings; rammed-earth layers on the hall platforms. Khajuraho: all ninety-three open fronts on the walk can now be entered (twelve were blocked by posts and goods). Great Zimbabwe: a herders' fire by the arrival, fires along the lane of the Great Enclosure, someone at every open house's hearth. Sanchi: lamp pillars up the summit way, the south approach paved to the gateway, a keeper in every open shop. Qufu: watch fires in the great court, ridge beasts on the Dacheng Hall, five lane houses opened.

## v12.68 — second pass: Tikal, Karakorum, Mohenjo-daro, Ur, Conques and five more (2026-11-21)

Tikal: braziers at the arrival, torches along two causeways, the offerings back on the shrine benches, ways into all fifteen craft houses and eight market rooms. Karakorum: the kilns' smoke is lit at night, the Great Hall has butter lamps before its Buddhas and an upper storey one can climb to. Mohenjo-daro: the platform lane, the one view over budget, is a quarter lighter; lamps on the Bath court; workshop masters stand in their shops. Ur: lamps in the Court of Nanna and over each open door, brick cheeks on the terrace stair, eight more upper floors. Conques: light from the west door on the parvis, keepers and goods in fourteen shops. Taos: fires near the arrival, people in the eighteen upper rooms, roof spouts. Ajanta, Benin City, Ye: night fires and lamps near the visitor, more houses opened, worn ways on the landmarks.

## v12.67 — streets empty at night; Lalibela, Nalanda, Kilwa; sixty-two more characters (2026-11-21)

Still figures now go home: three in four leave one by one over dusk and come back over dawn (watchmen with staffs and Baghdad's guards stay), at no cost in draws. Nalanda: lamps in the great temple's lower niches, worn stair treads, booths moved off the doors, forty-four walk routes. Kilwa: watch fires and lamp stands along the dark spine, door leaves, moss and salt bloom on the Great Mosque, a lighter arrival. Lalibela: worn steps and trodden courts. Sixty-two more Chinese characters are drawn and checked (numerals, directions, trade words, 祈 乾 承 廟 萬 長 and others); none is placed on a building yet.

## v12.66 — second pass: Djenne's market at dusk, Han Chang'an's wards (2026-11-21)

Djenne: the market square, black at night from the arrival, has lamps on half its stalls and mats and seven cooking fires, and reads as a market at dusk; the mosque's platform has its six stairs (three were missing); the crier's room stands on the hall's roof and can be reached, up the south-west tower's seven flights; two ways into the prayer hall to its mihrabs; the arrival is lighter than before the first pass (294 to 286 draws). Han Chang'an: the walk now reaches the second ward and the West Market (the forecourt's corridor had shut the axial way to the south gate, and the palace pond lay over a service quarter: both put right); ten courts walked into; an altar of the soil outside each ward; shopkeepers built in; fire baskets at the ramp's head; the ramp's fifty treads worn up the middle; red hangings in the Front Hall's open bays. Shibam: lamps at eleven stalls; the palace front has its lime pilasters, horned parapet and carved cedar portal; benches, jars and sacks along the main street. Dunhuang: stone lamp-posts along the apron before the caves; four more shop signs (米 麵 瓷 金); the camels' legs thickened; worn ways out of the cave doors. Shaolin: paper-lantern posts on the plaza; worn granite doorsteps on the twenty-eight opened houses; an earth-god shrine, a tea stall and a stone mill in the village; every stair's treads polished; the six voices measured and retuned.

Twenty Chinese characters are added to the brush table for other settlements' plaques (少 林 年 清 宮 高 孔 莫 油 客 忠 厚 詩 仞 午 門 肉 魚 紙 雁), so 少林寺, 太和殿, 午門 and 大雁塔 can now be written; none is placed yet.

## v12.65 — second pass: thirteen more (2026-11-21)

Lhasa: the great climb is one walked way, from the south road up the zigzag stairs and ramps, through the gate and the Deyang Shar, up the triple stair into the White Palace and over its roof to the Red Palace's top landing at 117 m; every stone tread worn down its middle; two more mani walls; fifteen shops walked. Alexandria: the Soma street, a bare field with a few animals, has stalls of eight trades, porters with amphorae on a pole, a litter with its bearers, two fountain-houses and six statues of the king; four Rhakotis houses opened; a worn way, hitching rail and mounting block at the Pharos' foot. Delphi: the seven treasuries can be entered; the two maxims on the temple porch are cut large and red and can be read from the terrace; torches at the arrival and along the village road; worn patches down the Sacred Way; the arrival's whole frame went from 466 to 407 draws. Machu Picchu: the opened doors are back to the Inca trapezoid (1.1 m at the foot, 0.86 m at the head) with the walker's way kept wider than what is seen; nine kanchas opened instead of three; a storekeeper with his quipu in each of the five qollqa; worn hollows on every stair. Bagan: lanes between the market shops lead to the owners' houses behind, fourteen of them walked; shopkeepers and households built in; lit shop fronts; rain streaks and moss on the Ananda. Persepolis: the arrival is under budget (443 to 417 draws); braziers at the Apadana's stair and the Gate of All Nations; the stairs of the Apadana, Tachara and Hadish walked to their doors; a polished hollow on every tread of the great double stair. Petra: braziers before the Khazneh; timber door leaves ajar on every house; the Qasr al-Bint and the Great Temple walked; the Khazneh's steps worn pale. Knossos: shops with open fronts, counters and goods; wells with a jar on a rope (the pulley is gone); worn bands on the theatral steps and the Grand Staircase. Madurai: lamps in the four great gateways' passages; worn granite through each gate; no paper lanterns. Mycenae: rubble and lichen at the foot of the Cyclopean walls; three house plans in the lower town instead of one; no hens. Ayutthaya: mildew under the great chedis' cornices; household things in the stilt houses. Borobudur: the relief panels in five compositions placed by position, which also frees forty draws. Chichen Itza: seen in renders for the first time; the serpent balustrades end in rattles.

## v12.64 — second pass: Sydney's Opera House lit, Lisbon walked through (2026-11-21)

Sydney: the Opera House, a black mass at night, is floodlit — the sails from their foot, the glass walls from within; the four ferry wharf sheds, which were solid blocks, are waiting rooms with a ticket office, a newsagent, benches and passengers, and the wharves can be walked to their heads (an awning had stopped the walker); news kiosks, a flower stall and a pie cart on the promenade; shop glass in lit panes; a granite forecourt apron and worn treads on the great stair. Lisbon: a walked way from the plaza round to the Rua Nova and on to the Terreiro, the palace guard hall and the Sé's nave (the plaza had no way out to them); iron lanterns on posts along it; damp and rain streaks on the church wall, worn flags before the portal; eighty-two routes pass (the old ones had passed by luck of where street life fell, and door lanes are now reserved). Moscow: six watch fires on the square, which was black; every house within thirty metres of the walk open and furnished; rubbed treads on St Basil's plank stairs, soot and damp under its cornice. Baghdad: braziers at the camp before the Golden Gate; the guard post, treasury, stable, bookshop, khan and hammam walked; keepers built in; a hollowed sill under the gate, polished marble on the iwan's steps. Babylon: braziers at the foot of the Processional Way; nineteen more opened places routed; Etemenanki's stair gatehouse dressed with pilasters, a lapis band and battlements, tracks worn up its treads.

## v12.63 — second pass: New York's shops peopled, Barcelona, Granada (2026-11-21)

New York: room made at the arrival (408 to 370 draws) by folding rare materials into common ones, then spent on a keeper and customers in every shop room, built in; the rooms are lit at night under their ceiling globes; three brownstone parlours entered up their stoops, a cast-iron loft floor opened; surnames and brands are gone from every board, which now carry trade words. Barcelona: the invented house names are off the fascias (FORN, BODEGA, FARMACIA remain); carriage lamps on the cabs, a stall lantern and gate lanterns at the arrival; shop people built into near plans; thirty-six shops walked into (twelve before), seven stalls moved out of doorways; the three portals of the Nativity front, which were dark holes at the ground, have worn steps and plank doors. Granada: a pool of light before every shop door of the medina and three houses in four; the Great Mosque, the Albaicín mosque and the Alcaicería walked; rugs and seated men in the Alhambra's halls, a garrison in the Alcazaba; slab joints and polished marble along the Court of the Myrtles.

## v12.62 — second pass: seven more (2026-11-21)

London: the Palace's and the Abbey's interiors are built only near the visitor (arrival 421 to 379 draws, the square 453 to 437); the gas lamps' pools are seven metres wide and the roadway is lit; thirty-four more houses and shops walked into; the pubs' generic names are gone (the fascia reads WINES & SPIRITS, the hanging board is plain); worn steps at the Abbey's west door. Uji: a cresset and a lamp on the pier at the visitor's feet, fires along the market lane; all eighty-three opened houses now have a walked way in (forty before; firewood and a brewer's jars had stood in four doorways); the Phoenix Hall's stair and veranda polished, damp at its footing. Seoul: fire baskets in the throne court and watch fires on Jongno; keepers back in the walk-in shops, which go from six to twelve; the bell pavilion opens to the street and can be entered; the officials' lanes of the royal path worn. Nara: twenty lamp stands and torch posts along the walk; shopkeepers and craftsmen built into the near plans; setts at the foot of the hall's and gates' stairs. Fez: brighter and more door and shop lamps in the lanes; the funduq, the quarter mosque, the coppersmiths' square and the Qarawiyyin's west naves walked; worn bands on the madrasa's portal steps and court. Bhaktapur: the four Ganesh shrines on the corners of the Nyatapola's first stage, its stone tap, three gilt umbrellas on the pinnacle; no paper lanterns on the house fronts. Teotihuacan: the Ciudadela's west temples and the Adosada's roof walked; braziers on the arrival plaza.

## v12.61 — second pass: Beijing, Rome, Paris, Venice, Tenochtitlan (2026-11-21)

Beijing: twenty-one standing lanterns in the palace courts (the arrival was black at night), light through the Hall of Supreme Harmony's paper doors, lit shop boards and door spill on the shop street, a pool of light in each yard; the imperial way's slabs polished, eleven gate sills hollowed, every side flight's treads polished, dust at the feet of the red walls; the courtyards on the walk have their household — a water vat, an elder on a stool, a drying rack of corn and chillies, coal balls, a child, a caged bird, a sweeper. Rome: the Pantheon lit — lampstands between the porch columns and before the door, a ring of lamps hung from the oculus rim; statues, benches, stalls and idlers in the forecourt, which was a bare field; cart ruts in the Via Lata; the second floors of the two insulae nearest the arrival walked and furnished, up a second timber flight. Paris: the white corner lanterns are gone (not of 1248); six burghers' doors stand ajar on a furnished hall; clerks, petitioners, friars, a knight with his squire and buyers at the mercers' stalls fill the palace court; cobbles, a flagged way and worn thresholds on the parvis. Venice: the Merceria is a street 5.4 m wide between two rows of houses (it was a 13 m plaza), with nineteen mercers' shops entered and lit windows above; worn sills at San Marco's portals, dished steps at the two columns, rope grooves in the Molo's coping. Tenochtitlan: braziers at the foot of Ehecatl's temple, Moctezuma's palace walked into, paint rubbed to the undercoat up the Templo Mayor's two stairs.

## v12.60 — second pass: Florence paved, doors that stopped the walker (2026-11-21)

Florence: the ground, which read as wet flat grey, is paved — pietraforte slabs with a central gutter in the streets, slabs banded in pietra serena on the cathedral square and the market, brick fields between stone bands on the Piazza della Signoria; the porphyry columns beside the Baptistery's east door; gilding rubbed through to bronze on the Gate of Paradise; a worn lane from the Baptistery to the cathedral door; lanterns at Orsanmichele, the Baptistery and the Medici loggia; eleven more shops walked into. Samarkand: lamp stands and fire baskets on the Registan, three poses brought under the draw budget (470, 469, 484 to 361, 396, 317), the lecture hall, hall of the sciences and mosque walked, stepped marble courses round the minarets; the worn sills of the first pass had faced downward and were invisible, and now show. Jerusalem: ten watch braziers on the Dome's platform and the esplanade, one long walked way from the Dome down both stairs and along the market street to the Cardo, worn treads on the platform's stairs. Kyoto: window light on the pond, moss in the joints of the stone bridge.

The walker stopping short of open doors: at Nalanda a brick bench ran unbroken across the doorway of six houses (cut now, and the houses are walked); at Amsterdam the engine read a stoop's stair as a roof slope (it sampled the stair only at a cell's middle) and one more house is walked. A new tool, `tools/door-probe.mjs`, prints which test refuses a step.

## v12.59 — second pass: seven more, and leaves that go dark at night (2026-11-21)

By night leaves now lose their colour and most of their brightness: a ginkgo's autumn yellow had stood out of a dark street as if lit (seen at Kaifeng). Isfahan: lamps at the market stalls of the square, a lamp hung from the bazaar's vault every second bay, six more arcade shops entered, marble vase pedestals at the foot of the portals' cable mouldings. Hangzhou: stone lamps and lanterns up the pagoda's stair, which was black; the twenty-six tea houses, wine houses and shops nearest the arrival walked into (the routes had been 300 m away); granite balustrades and worn treads on the pagoda's stairs. Thebes: more braziers among the rams of the avenue with light on the paving, foot tracks worn along the avenue and through the gateway. Constantinople: braziers, stall lamps and guards' cressets in the court; a keeper in each of the ten open shops; two street shrines; the church's south door, which was a bare hole, has its portal. Cairo: braziers and torch stands on the Rumayla, a keeper in each of the twenty-six shops, a worn marble way to Sultan Hasan's portal; the arrival is lighter (424 to 392 draws). Amsterdam: the Town Hall, which stood wholly dark on the Dam, has candle-lit windows, a lantern in each of its seven arches and a watch brazier; trodden paving before the arches. Vienna: the Secession's flame bowls glow and light falls through its door onto the steps; a coachman sits on his Fiaker's box; rubbed paving and a worn porch at the Secession.

## v12.58 — second pass: Himeji, Giza and Agra lightened, willows that read as willows (2026-11-21)

Himeji: the castle town is now built near and far (a full form within 260 m, plain plastered masses beyond), which takes the arrival from 322 to 195 draws and the worst street view from 533 to 357; stone lanterns and standing paper lanterns glow, and each open shop hangs a lit lantern over its passage. Giza: the workers' town in 40 m tiles with a near and a far form (arrival 222 to 173 draws); watch-fires by the hauling road and along the gate street; palm-pole stages hung on the pyramid's casing and a porters' ramp in the south court. Agra: house interiors are built only near the visitor, which takes the arrival from 389 to 210 draws, the garden from 560 to 264 and the bazaar street from 520 to 281; clay lamps along the garden channel and by the forecourt cells' doors; dust paths worn into the plinth's steps. Versailles: geometry from 106 to 72 MB; six torchères on the terrace. Baroque Rome: procession torches, stall lanterns and pilgrims' hand lanterns in the oval, a lamp under the vault of every open shop, polished lanes on the sagrato's steps; the obelisk's tablets, written from memory, are plain again, while the frieze of the front and the band of the dome keep their checked wording. Suzhou: the canal willows hang in green curtains with the trunk and boughs showing (they were dense olive-yellow masses); the same willow serves every settlement that plants one. Karakorum: the town wall has a continuous parapet (its merlons stood upright on a sloping face and read as loose slabs) and solid gate piers.

## v12.57 — second pass: Chang'an's market walked, Kaifeng lit (2026-11-21)

Chang'an: the walk the first pass never made — from the Great Wild Goose Pagoda's gate down the street into the West Market, twelve shops entered with their Sogdian keepers behind the counters, a wine shop, houses of the official ward; the night shutters had been shutting every door, by day too, and no longer do; soot and rain streaks on the pagoda. Kaifeng: lantern posts down the monastery approach and both streets, lamps in eight shops in ten: the night market the city was known for. Angkor: four pairs of lamp stands on the causeway, lit from the arrival (they were drawn only from 45 m on), and light under the stilt houses. Beijing: the gate, forecourt and avenue no longer exceed the draw budget. Athens: braziers along the Panathenaic Way, a council house to walk into, worn steps at the Propylaia and the Tholos.

## v12.56 — second pass begun: nine settlements looked at by night (2026-11-21)

The second pass starts by looking at renders, and nearly every arrival turned out dark at night near the visitor; that is what this version mends. Rome: two tripod braziers at the Pantheon's steps and torch-bearers walking ahead of their masters; a trodden strip on the portico steps. Paris: hearth glow at the court lodgings' doors, a watch brazier and cresset in the palace court, two cressets before Notre-Dame, a fire at the back of half the open shops. Venice: the Piazza paved in brick with stone bands both ways (it was flat grey), a chain lantern before every shop under the porticoes, bronze doors in San Marco's four side portals (they were black holes). Florence: torch-holders on the palazzi, the Signoria and the Medici palace, a lit west door on the cathedral, barred windows and side doors on the blank flank walls; homes within 100 m of the arrival opened; the arrival is lighter (266 to 247 draws). Istanbul: the forty arasta shops, which were black at night with their keepers sitting inside, have hanging lamps. Kyoto: two stone lanterns by the arrival, a glow in the shop rooms. Athens: five braziers on the summit. New York: lit shop glass no longer hides the room behind it. London: every invented shopkeeper's name is gone from the fascias, which now carry the trade alone; the square is back near budget (502 to 447 and 454 draws).

The Paris sound test runs in six seconds instead of three minutes.

## v12.55 — every settlement has had its first pass (2026-11-21)

Twenty-four more, which completes the round: all ninety-four settlements now have a walked way in, light at night, placed sound and their animals. Benin City: thirteen compounds on the great street with trading fronts, bronze lamp stands in the courts. Ajanta: three pilgrims' booths, a water-shed, six huts entered, lamps at every cave. Yinxu: pit houses raised so they can be entered, burning woodpiles in the court, bronze casting and oracle-bone cracking heard. Khajuraho: ten shops and four homes, lamps up the temple stairs. Great Zimbabwe: twenty houses and four Valley courts, a covered stairway on the Hill. Sanchi: ten houses with wider doors, lamps on the gateways and in the monks' cells. Qufu: eleven shops on Queli Street, earth-god shrines, fire baskets at the gates, the Drum Tower's drum. The tulou: four shop-houses with their trades (茶 and 酒 on their boards), the ring's lit rooms, forty furnished ground rooms in the second ring. Dogon: nine ginnas, two wells, watch fires on the millet platforms. Çatalhöyük: fourteen houses entered down their roof ladders, hatches glowing at night. Borgund: twelve houses, barns and the smithy, hearths and lit windows, kulning in summer. Abu Simbel: nine shops, two bakeries and nine houses, a gate cut where the way reaches the Small Temple. Wutai: inn, smithy, hostel, tea shed and ten houses (most could not be entered before). Stonehenge: fourteen Durrington houses with a keeper at the hearth, feast fires, pigs and rooks. Xianyang: a three-kilometre walk with every lot on it opened, four sweep wells. Bali: twenty-six houses, torches and lamp rows, gamelan, pigs and Bali cattle. Dessau: twelve shops, a tram at its stop, electric light, trade words in block capitals. Brasília: fourteen shops and classrooms, lit fronts and towers, shop signs. Cahokia: lodges, halls and houses with doors that can be walked, one glow mesh for the whole town. Kakadu: nine shelters, firelight on the painted walls, magpie geese and dingoes. The pā: eleven houses, watch fires, torches on the canoes. Nan Madol: thirteen houses, the store and the chief's hall. Rapa Nui: ten houses and the long house (its door was walled shut), noddies and rats. SG̱ang Gwaay: ten more houses entered, hearths through the smoke holes, ravens.

Put right on the way: hung paper lanterns no longer appear on house fronts at Ajanta and Khajuraho; the pā has no welcome swallows (a 20th-century arrival); Conques' invented PAX plaque is switched off.

## v12.54 — seven more settlements toward the reference (2026-11-20)

Kilwa: thirty-six houses and shops on the walk furnished and entered, niche lamps and the mosque's hanging lamps, fires at the landing places, ngoma, zumari and surf. Karakorum: sixteen ways into the shop bays, every bay's lantern, ger crowns and braziers glowing, each bay sounding its trade, kneeling camels; six gilt Chinese signs and the plaque 大雄寶殿. Mohenjo-daro: eighteen lots opened on a way from the Bath to the market, water-stands and wayside shrines, kiln glow, worn treads on the east stair. Taos: nineteen ways into plaza rooms and yards, hearth glow through doors and smoke holes, drum and flute, turkeys and dogs. Conques: lit windows, forge and oven glow and church lamps, the Office sung at the bell hours, fifty-eight animals. Ur: sixteen houses routed, door lamps and brazier pools, the rites of Nanna and the brickyard, a polished lane up the ziggurat's stair; the arrival went from 401 to 350 draws. Ye: a walk from the Bronze Sparrow terrace down the avenue to the hall, a ward lane and the market, houses in a near and a far form, watch fires at the seven gates, ice cutters in winter.

Hung paper lanterns no longer appear on house fronts at Mohenjo-daro and Nalanda. Light is re-baked for most of v12.52 and v12.53.

## v12.53 — eleven more settlements toward the reference (2026-11-20)

Ayutthaya: shophouses of eight trades and stilt houses entered along the bank road, lanterns, worn stairs, four Chinese shop signs. Borobudur: lodgings, rest halls and the great hall entered (doors and stairs widened), twenty-four resin torches, conch, bell and gamelan. Chichen Itza: house doors widened and fifteen ways in, market torches, turkeys. Shaolin: twenty-eight village houses on the walk, lanterns and lit lattices, chant in the Mahavira Hall and staff drill. Dunhuang: twenty-three shops and homes entered from the main street, two wayside shrines, lamp offerings on the apron, Bactrian camels, shop signs 酒 藥 布 書. Han Chang'an: a walk from the terrace through the service lanes and up the avenue to the East Market, courtyard torches and watch fires, bells and market drums; two offices that stood across streets are gone. Djenne: the eight shops and the court house walked, three wells, lamps in every house. Shibam: sixteen more ways into ground floors, lit tower windows and cressets, oud and drum in the evening. Lalibela: six pilgrims' stalls, twelve houses entered, lamps in the trench niches, kebero and sistrum; a ridge that closed four trench mouths is cut. Tikal: craftsmen's houses with their crafts, the market hall's eight trades, causeways that can be walked onto, pitch-pine torches. Nalanda: four monasteries, five annexes, a library hall and six village houses walked into, lamps in three cells in ten, the wooden gong and debate; two houses that stood on an annex are gone.

Light is re-baked for all of v12.52's sixteen but two; this version's eleven follow.

## v12.52 — sixteen more settlements toward the reference (2026-11-20)

Baghdad: fifty-nine suq bays open with their goods, lamps and braziers at night, thirteen placed sounds, the town's animals. Sydney: gas-coloured quay lamps and lit windows at night, harbour sound, silver gulls. Babylon: fifteen new ways into houses (their doors were blocked by a goat pen and are clear now), lamps, nineteen sounds, soot, salt and dust. Lisbon: fifty-three houses and shops entered from the street, lantern posts, shrines and church candles, fountains and the curfew bell. Moscow: sixty-seven shops of the trading rows open by trade, cressets and lit izba windows, bells and jackdaws. Knossos: a walk from the arrival through the south passage to two lanes with twenty-one houses entered, stone lamps, lyre, pipe and quern, doves and swallows' nests; nothing is written there, since Linear A cannot be read. Giza: the workers' town entered (houses, bakeries, galleries, ration stalls), ovens and watch-fires at night, the harbour's sound. Alexandria: shops, courts, dining rooms and stoa rooms entered, the Pharos fire and braziers with their glow, sixteen sounds, Greek shop signs, decree heads and the Pharos dedication in checked letters. Madurai: its geometry cut from 126 to 75 MB, doors widened and raised so houses and shops can be entered, lamp rows at the shrines, tank and doors, nadaswaram and tavil at the hours of worship. Lhasa: tea houses, trading houses, the printery and the great prayer wheel's chapel entered, 580 lit panes and butter lamps, long horns and chant, mastiffs. Petra: thirty-seven walked ways into shops, houses, the Khazneh hall and the triclinium, fires at the caravan halt and in the Siq, lyre, camel bells and the wind in the gorge. Machu Picchu: houses, storehouses and the great hall entered, hearths and torches, quena and conch, llamas and guinea pigs; nothing is written, since the Inca had no script. Bagan: houses and shops in a near and a far form (the arrival went from 157 to 118 draws), lamps at every door and shrine, bells and Pali chant, polished steps at the Ananda. Mycenae: thirteen houses and workshops on the way up to the megaron, torches and braziers, wheel ruts in the Lion Gate. Delphi: a side gate and a road join the east village to the sanctuary, twenty-three houses entered, the two maxims on the temple porch in checked Greek capitals, worn stairs. Persepolis: nine terrace lodgings and two houses entered, lamps and braziers with their glow, and its birds, which a fault had kept from ever showing.

Light is re-baked for the first five of these; the rest follow in the next version.

## v12.51 — nine more settlements toward the reference (2026-11-20)

Versailles: the arrival made lighter (433 to 374 draws), then lodgings, twelve shops with their keepers, the Hall of Mirrors lit, violins there in the evening and Mass at ten. Bhaktapur: twelve more houses entered, 775 lamps and lit lattices, worn slabs with tika and rice on every step of the Nyatapola, goats. Teotihuacan: ten lodges, three compounds, two temple chambers and the market entered; braziers; turkeys and dogs. Seoul: walk-in shops on Jongno, wells and dismounting stones, fire baskets and Geoncheonggung's electric bulbs, the sound of dadeumi; 香遠亭 on its pavilion. Uji: forty houses entered, fishing fires at the bridge and on moored boats, the nenbutsu at dawn and dusk, cormorants (the paper lantern in the houses, wrong for 1053, is an oil saucer now). Fez: nineteen dukkan and five houses entered, lamps at four hundred doors and in the covered souks, bakers' ovens; lighter at the arrival (417 to 391). Barcelona: twelve shops entered, gas lamps and lit flats, fascias with their trade words. Granada: shops open in five trades, eighteen houses entered, lamps in the palace halls, worn door sills. Nara: 127 houses and shops opened, iron fire baskets and lamp stands in place of the court's later lanterns, 東大寺 over the Middle Gate, swallows under the eaves. Each has its placed sounds and its animals.

## v12.50 — nine more settlements toward the reference (2026-11-20)

Baroque Rome: twenty-one open bottegas, the street shrines that had never appeared (twenty-two Madonnelle with their lamps), lit windows and the Confessio's lamps, shop signs in capitals. Cairo: routes into all its shops, lamps down the covered streets, mashals at the gates, lit lattices; a water-carrier, a school's chorus and the sultan's band. Samarkand: ten shops, the madrasa's classroom and library, the khanqah and ten houses entered; worn sills. Vienna: gas lamps with their pools, lit shop fronts and flats, the Café Museum lettered, trams, Fiaker and the Angelus heard. Himeji: twenty-nine machiya open, lit koshi and shoji, watch fires at the gates, shop boards with their trade's character (油 染 魚 豆 紙 newly written). Jerusalem: shops on the Cardo, houses and the oil, wick and glass lodges entered; worn stair treads. Amsterdam: eight shops with counter, goods and keeper, candle windows, boards reading BROOD, KAES, LAKEN, TABAK. Angkor: routes into eight houses, four workshops, a sala and both libraries; lamps and hearths at night; conch, drum, harp and chant. Hangzhou: fourteen tea houses, wine houses and shops entered, the Imperial Way's lantern strings and the night market's calls, 六和塔 on the temple gate; it was first made lighter (426 to 382 draws at the arrival, 123.5 to 104.7 MB; its tree crowns are a little more faceted for it). Each has its placed sounds and its animals.

## v12.49 — nine more settlements toward the reference (2026-11-19)

Kaifeng: 130 lots open along the walk (112 shops, 5 wine houses, 13 houses), lantern boxes and gardenia lamps at night, flags and signboards in brush characters (the old simplified 药 and 书 are now 藥 and 書). London: gas lamps, lit shop, pub and house windows and costers' flares; fascias lettered in block capitals; pigeons, cats, dogs and caged songbirds. Thebes: shops open to a counter with a keeper, braziers and lamp-lit doors. Agra: thirty-two furnished bazaar cells in the forecourt, mashals at the gates, the naubat at dawn and midnight. Isfahan: routes into eight houses, the coffeehouse, the bazaar and both mosques; pigeons round the towers. Constantinople: ten more shops entered, a lamp in every second portico bay, the dome's ring of windows lit. Chang'an: the night keeps the curfew — ward gates and the West Market shut, temples and pagoda lit, the street drums at dusk and the fifth watch. New York: lit windows by the hundred, shop windows and street lamps, the El and the subway heard. Each has its own placed sounds and animals. Tenochtitlan: twenty-five compounds opened with their hearth rooms, both stairs of the Templo Mayor walked to the summit, braziers and hearth glow at night, the huehuetl and conchs at the watches, turkeys and dogs in the patios (the precinct's hens, which did not exist in 1519, are turkeys now); it was first cut from 2852 to 2187 meshes. New York and Angkor were made lighter first (124.7 to 105.3 MB; 134.8 to 109.0 MB) with nothing visibly changed.

## v12.48 — eight settlements brought toward the reference; Suzhou finished and lightened (2026-11-19)

Beijing, Rome, Athens, Paris, Venice, Florence, Kyoto and Istanbul have been taken through the same six steps as Suzhou: shops open on the visitor's walk with their goods and keepers and enterable (Paris 44, Rome all 160 bays showing open shops with 27 keepers, Venice 33 cut into the Procuratie arcades, Florence every shop within 24 m of the walk, Istanbul all 40 of the arasta, Athens stoas, stalls and the fountain house); the night lit as each place was lit (cressets, braziers, altar candles, shop lamps, mosque lamps, stone lanterns, shrine lamps); each place's own sounds placed where they are made; cats, dogs, hens, cage birds, ducks, pigeons and geese; worn thresholds and steps; and writing only where it could be verified (Latin capitals in Rome and Venice, old Attic letters in Athens, hall plaques in Beijing, temple boards and shop curtains in Kyoto). Suzhou: the character 藥 corrected, seven more boards written, lit windows made deterministic and the lantern wash toned down to pools, banana plants remodelled, camphor and tea now growing, a night watchman with lantern and clapper, lanterns on boats, shops shuttered at night; its geometry cut from 124.5 MB to 98.4 MB with nothing visibly changed. A voice name used by two settlements now fails loudly instead of one silently replacing the other.

## v12.47 — Suzhou's shops open on the street (2026-11-19)

Along the walk from the arrival by the canal streets and bridges to the residence, the temple and the pagoda, forty-five shops now stand open-fronted with their boards taken down, the counter at the street, goods laid out and the keeper behind, and can be entered to the front room; three more houses can be entered and six stand with the door ajar on a screen wall and a court. Of the seventy-nine lots on that walk sixty-six can be entered; in the whole town seventy-four of 794. The interiors are built only near the visitor.

## v12.46 — Suzhou's temple, pagoda and wall (2026-11-19)

In the Bao'en temple the main hall has its three Buddhas on lotus thrones, disciples and eighteen arhats, the altar with the five offerings, banners, canopy, cushions, drum and bell, and monks; the side halls are a sutra store and a refectory, and the guardian kings stand in the gate. The pagoda can be climbed inside, all nine storeys, to the top gallery over the town. The wall's gate tower has its watch-post with guards, drum and water clock, and the wall walk is reached by both ramps; the court has old camphors in railings, stelae on tortoises, a carp pond, worshippers, and beggars and a seller at the gate.

## v12.45 — brush writing in Suzhou (2026-11-19)

The tablets, boards and shop signs of Suzhou are written with a brush: tapered strokes with their press and lift, hooks and teardrop dots, in slight relief, gilt on black lacquer or ink on plain wood within a raised frame; horizontal boards read from right to left. Sixty-eight characters, each checked against its standard form: the garden's halls and pavilions, the five new boards of Wen Zhengming's scenes (槐雨亭, 凈深亭, 嘉實亭, 得真亭, 爾耳軒), the temple gate (報恩寺) and shop boards for twelve trades.

## v12.44 — the garden as Wen Zhengming recorded it (2026-11-19)

Eighteen more of the thirty-one scenes of Wen Zhengming's record of the Humble Administrator's Garden are built, small and plain as the Ming garden was, and four more planted as groves: the Locust Rain pavilion with its banana rail, the fishing rock, the Jade Spring with its kerb, the terrace for the distant view, the Pavilion of Fine Fruit, Dezhen pavilion, the rose path and arches, the bamboo brook and its bridge, the herb plot, seats for the pine wind. Every position is inferred from the order and directions of the record and is marked so in the dossier.

## v12.43 — ten more Suzhou households (2026-11-19)

Ten more houses in Suzhou can be entered and climbed, twenty-six in all, on lots facing any way: a boatman's, a tea house with its storyteller's table, a drawloom weaver's with a half-woven piece, an inn with kitchen and guest rooms, a scholar's, a woodblock printer's, a grocer's, a merchant family's, a jade cutter's and a tinsmith's — each with its stove and water jar, shrine shelf, bed, shoes and bowls, and eleven people at their work inside. Waterside houses have a back door, a deck and steps down to the canal.

## v12.42 — Suzhou by night, and its animals (2026-11-19)

Suzhou's lanterns now throw light: a glow round each flame, a warm pool on the paving beneath, a wash on the wall behind and broken reflections on the canals and the pond; the paper windows of lived-in houses, halls and pavilions are lit from inside, some dark; moored boats carry a stern lantern and open shop fronts spill lamplight over the doorstep. It is done with one added-light material so that it shows at the low preset. Animals live in the garden and the lanes: a pair of mandarin ducks on the pond, a crane on the hall terrace, swallows nesting under the eave, a kingfisher at the shore, magpies and sparrows on the ridges, a cat on a court wall, a dog at the gate, a rooster and hens in a side yard, a caged songbird at the tea shop, cormorants on a fishing punt and a raft of ducks on the south canal.

## v12.41 — the sound of Suzhou (2026-11-19)

Suzhou's sounds are placed where they are made and heard from there: sculling boats passing on the canals, water lapping the quays, eave drips after rain, a bucket in a well; eight vendors' calls by hour and season, a rattle-drum, a loom, a forge, an abacus, the tea house's murmur, footsteps on the bridges; in the garden wind in bamboo, rain on lotus leaves, a qin from Little Canglang, a flute across the water at dusk, cicadas, frogs, crickets and a bird of the season; the evening drum and the morning bell, the watchman's clapper, the temple's bell, drum and chant; every kind of room has its own quiet. All synthesised; none of it has been listened to yet, only measured.

## v12.40 — Suzhou's town, doors that open, dimmer night rain (2026-11-18)

Suzhou's streets: shop boards carry real characters (藥, 書, 麵, a great 當 on the pawnshop wall, and shop names); seven more houses can be climbed (sixteen in all); lane doors have thresholds, hinges, knockers, door gods and couplets; landing steps and bridge treads are worn, moss and weeds grow on the canal walls; moored boats carry their loads, washing hangs at the landings, there are wells; the temple has its incense burner, studded doors, stone lions and lamp posts. In Ur and Babylon the houses with a reed awning over the door can be entered again (about a third of them could not be). Upstairs in Baghdad (eight shops and lodgings on the gate road, with balconies and oriels) and Samarkand (three merchants' houses with a reception room, balcony and loggia, and an upper room on seven craftsmen's roofs). At Knossos the palace's Piano Nobile hall, an East Wing hall with its loggia and two chambers off the Grand Staircase are open and furnished, and eighteen town houses can be climbed to a balcony and the roof. Rain at dusk and at night is lit by the hour instead of falling as white streaks.

## v12.39 — five more upstairs (2026-11-18)

Kilwa: ten houses with a rubble stair to a long upper room, a gallery over the court and the flat roof. Conques: thirty houses by a timber stair to chambers, lofts and dormitories, some with a balcony over the lane. Jerusalem: twelve houses with two chambers, a loggia and a balcony on the roof terrace. Ur: nine houses with a bedchamber, a store or workroom by trade, a street room and a timber gallery over the court. Djenné: twenty-four houses with open windows, rooms by household, a roofed gallery and a banco stair to the roof terrace.

## v12.38 — Suzhou's garden closer to the standard; three more upstairs (2026-11-18)

In Suzhou's garden the Taihu stones are pierced, hollowed and creased, each different; the leaky windows along the walks have ten tracery patterns; the pavilions, the stone boat and the tower have their roof trim, and the boat and tower are furnished; thresholds are worn, steps rounded, moss grows at the north feet of walls and a few terrace slabs have sunk; the tablets carry their real names (拙政園, 遠香堂, 倚玉軒, 玲瓏館, 見山樓); goldfish gather at the bridges; the figures wear cloth colours. Houses can be climbed in Lisbon (ten on the Jerónimos plaza, with stone balconies and roof terraces), Sydney (eight shops and four Rocks terraces, with lace-iron and slab balconies) and Hangzhou (nine shops, an inn, a pawnshop and a silk-weaver's, with loggias over the street).

## v12.37 — Suzhou by lantern light (2026-11-18)

Suzhou has its lamps at night: small lanterns along the garden's covered walks and in its pavilions, palace lanterns under the halls' eaves, a pair at the residence gate, lantern poles at the bridge heads and drum lanterns over the doors of the inn and the tea and wine shops; lit at night, hanging unlit by day. East of the pond stands an orchard and in the west a bamboo hollow and a plum slope, as Wen Zhengming's record gives them.

## v12.36 — the sky and the open country (2026-11-18)

The night has stars and the Milky Way, turning with the planet; the moon has phases, a face and its own orbit, and rises later each day; the sun stands higher and the days are longer in summer; after sunset the horizon glows before the stars come out. Clouds have body in three layers and take the colour of the hour, gold and rose at sunrise and sunset. Thunderstorms break now and then where it rains hard: lightning in the clouds, sometimes a bolt, thunder after its delay; a rainbow stands opposite a low sun after rain. In the open country grass, flowers, ferns, heather and reeds grow near the visitor by climate and season; rivers show their current, gravel bars, rapids and sandbanks at the mouths; there are tors, sea cliffs with stacks, terraces and gorges; along the roads between settlements lie the region's fields, milestones, wayside shrines, wells, farmsteads and hamlets, with fords and bridges where a road meets a river. Herds graze there by climate (deer, horses, camels, zebra, giraffe, elephants, kangaroos, bison, guanaco, reindeer), look up and run off when approached; raptors circle, flocks cross, waterfowl sit on the rivers; walkers, porters, riders and small caravans travel the roads. In Suzhou's garden and residence the halls have eave-tile ends, bracket work and carved door panels, pebble medallions lie in the paving, and every hall and pavilion is furnished, most with someone in it.

## v12.35 — upstairs, smoother stairs, a clearer loading bar (2026-11-18)

Climbing and descending stairs is a glide now: the eye follows the feet smoothly instead of jolting at every tread. The loading bar shows the buildings as a share done (it showed a count of internal build units, such as 65/120, which read like a number of buildings) and its last step is named in Chinese too. More houses can be climbed: the Hakka tulou's second ring (two court stairs, forty rooms), Mohenjo-daro (thirteen houses to the roof terrace and upper rooms), Lhasa (the ladders of every house now work; twelve houses with weaving room, roof and loft), Himeji (twelve machiya by chest-stair, balconies over the street), Athens (ten houses by the court stair to the gallery), Constantinople (seventeen houses laid out upstairs, seven with a roof terrace), Agra (ten houses up to the third storey, the balcony and the roof).

## v12.34 — more upstairs (2026-11-18)

Ten more settlements have houses you can climb. Shibam: seven tower houses up to the roof. Isfahan: ten courtyard houses with a roof room and terrace, and six arcade shops with a room and loggia over the square. Kyoto: nine machiya with a ladder-stair to the low upper room. Barcelona: ten Eixample houses, marble stair round a well to the principal flat and the roof terrace. Bhaktapur: eleven Newar houses by ladder to the kitchen under the roof. Rome: nine Borgo houses and palazzetti with balconies. Istanbul: twelve timber houses with the projecting bay to stand in. Vienna: sixteen houses with flats, a billiard room and the Pawlatschen gallery. New York: eight shop lots and a walk-up tenement with fire escapes and a roof. Fez: ten courtyard houses, tiled stair to the gallery, a cedar balcony and the roof terrace. Cairo, Granada and Babylon arrive lighter (459, 455, 454 draws down to 424, 397, 420); no arrival is over the budget now.

## v12.33 — upstairs (2026-11-18)

In ten settlements the houses nearest the arrival can now be climbed: a real stair or ladder, floors you walk on, rooms furnished by use, and a balcony or gallery to step out on. Amsterdam: eleven canal houses, flight on flight through trap doors to box beds, a loom, and the attic with its hoist hatch. Kaifeng: twelve inns, wine houses and shops, with booths upstairs and balconies over the street. Suzhou: nine shop-houses by trade, each with a gallery over the street. Florence: eleven houses up to the second and third floors, the merchant's sala and camera, the kitchen at the top. Rome: tabernae with a dwelling above, inns, a fuller's drying terrace, three insulae with galleries on the court. Venice: nine houses, the merchant's with an altana on the roof. London: seven terrace houses, four shops and two pubs, up a dogleg stair to drawing room, bedrooms and attic, with cast-iron balconies. Paris: thirteen houses on the palace court, up to the attic, with galleries on corbels. Beijing: twelve courtyard houses opened through — the south row's rooms and the ear rooms — and a two-storey tea house with a balcony over the avenue. Cairo: nine courtyard houses, up a stone flight to the gallery and the upper maq'ad, a room over the lane, and a ladder to the roof with its wind-catcher.

## v12.32 — New York inside the budget; one façade box for every facing (2026-11-18)

New York arrives at 411 draws instead of 624: its 791 lots are built twice in tiles, the far form keeping masses, setbacks, cornices, shop glass, awnings, stoops and water tanks and dropping sign lettering, fire-escape railings and interiors. The façade box shared by Amsterdam, London, Versailles and Vienna was drawn as a different shape for each facing; it is one shape now, which takes Amsterdam from 454 draws to 399, London from 438 to 420 and Versailles from 442 to 433 with nothing changed to the eye. Checked in the browser after v12.31: Samarkand and Madurai arrive lighter (Samarkand's frame from 5.2 M triangles to 3.5 M, Madurai's from 8.3 M to 5.5 M) and look the same.

## v12.31 — seven heavy arrivals brought inside the budget (2026-11-18)

Samarkand (758 to 354 draws), Angkor (576 to 291), Song Hangzhou (595 to 426), Vienna (535 to 417), Fez (498 to 421), Cahokia (492 to 317) and Djenné (473 to 288) now arrive inside the frame budget, with the landmark unchanged. Houses far from the visitor are drawn as a plain form that keeps their outline, openings and roofs, and become the furnished house as you walk up (from 95 m at Fez to 170 m at Angkor); Angkor's ceiling rosettes and Hangzhou's hall images are drawn when you are near them; Vienna's façade pieces and Hangzhou's small carvings are merged instead of drawn one shape at a time.

## v12.30 — sculpture at twenty more landmarks; Madurai and Tenochtitlan lightened (2026-11-18)

Figures modelled as bodies, with detail that comes in as you walk up. Giza: the Sphinx as a lion with a face, Khafre's seated statues with the falcon, a gang hauling a block. Karnak: ram sphinxes, the colossi's faces and fists, the king smiting his enemies cut into the second pylon. Abu Simbel: the Osiride pillars, the Battle of Kadesh along the wall, the four gods of the sanctuary. Babylon: lions, aurochs and dragons moulded in the glaze, real rosettes, the throne-room façade. Madurai: gods with bodies on the near tiers, door guardians, yali pillars, the Nandi — and the arrival dropped from 581 to 444 draws. Khajuraho: twelve different wall figures, a procession frieze, lions, the makara arch. Foguang: the altar's Buddhas, bodhisattvas, mounts and donors, real bracket sets, studded doors. Tōdai-ji: the Great Buddha's face, hands and robe, the Niō, the lantern's musicians. Florence: the Gates of Paradise and both bronze doors in relief, the Marzocco. Rome: sixteen gods and emperors in the Pantheon, forum statues, an equestrian bronze, the rostra's beaks. Tikal: stelae, altars and the great masks. Hagia Sophia: pierced capitals with monograms, bronze doors, Justinian on his column. Qufu: the dragon columns. Chichén Itzá: serpent heads and columns, the chacmool, warriors on the pillars, the ball court's panels. Bagan: the four standing Buddhas, corridor scenes, six hundred plaques, guardian lions. Benin: twelve plaque designs in high relief, altar heads with carved tusks, pythons, birds and leopards (and 82 fewer draws). Venice: the four horses, the lion and St Theodore, the Porta della Carta, the corner groups, the Tetrarchs, gondolas with ferro and felze. Tenochtitlan: serpent heads, the Coyolxauhqui stone, chacmool and standard-bearers, the House of the Eagles — and the arrival dropped from 559 to 370 draws.

## v12.29 — a tour of all ninety-four, and sculpture you can walk up to (2026-11-18)

Every settlement was visited in the browser on the author's machine: all ninety-four load without error and hold 60 fps at the arrival. Abu Simbel's four colossi are whole again. Seven settlements that had had only a light pass were finished: Ur (weep holes, stepped stair parapets, the shrine's glazed doorway, a buttressed temenos wall, life on the nearest roofs), Mycenae (Grave Circle A's double ring and stelae, the megaron's painted hearth, tapering columns, the Treasury's zigzag half-columns, a paved ramp), Lalibela (roof crosses in relief, windows cut as real recesses, monkey-head door frames, a three-step plinth, tombs and a basin), Stonehenge (chalk-white bank, ditch and Avenue, Aubrey holes, the Slaughter Stone standing), Rapa Nui (fitted ahu slabs, cobbles in rows, each pukao its own), Shibam (every tower house its own batter, lime band, horns and teeth; windows as recesses; a new gate and minaret) and the Dogon village (granaries on stone feet under tied thatch, carved toguna posts, a bedded cliff with rope anchors and scree). And a first sculpture pass, with figures as modelled bodies instead of flat layers: both Parthenon pediments, its east metopes and frieze; the Apadana's lion and bull, guards and tribute bearers; Borobudur's panels, Buddhas, kalas and lions by the east stair (and 105 fewer draws); Sanchi's yakshi, capitals and narrative friezes, with the gateways at their true 10.5 m; Notre-Dame's jamb statues, three tympana, archivolts, kings and gargoyles; Angkor's devatas, seven-headed nagas and the pullers of the Churning; the Forbidden City's ramp dragons, bronze lions, chiwen and ridge beasts, throne and screen; Petra's Amazons, Victories, Isis-Tyche, eagles and griffin frieze on the Khazneh, the Siq's channel, pipe and betyl niches, the theatre's seat rows, and the royal tombs with real orders.

## v12.28 — light re-baked; landmarks build the same every time (2026-11-17)

The baked light of every landmark was remade after the second detail wave. Eight landmarks (Ye, Dunhuang, the Forbidden City, Conques, Amsterdam, Lisbon's two, the Bauhaus) built slightly different geometry on each build, because the millimetre variation that keeps repeated pieces merged came from counters that were never reset; the counters now restart with every plan, so their light stays current.

## v12.27 — the landmarks, seen close: the last thirteen (2026-11-17)

Every landmark has now had its close pass. Taos: every ladder can be climbed, so all eighteen upper rooms are reached on foot; rounded corners and parapet rolls. Kakadu: the rock paintings were drawn facing into the rock and never showed — they do now; lobed, bedded rock. Benin City: shingle courses and crest tiles on the palace roofs, dressed turrets, framed plaques. Bali: a split gate in thirteen moulded courses, a tiered kori crown, fringed meru roofs, guardians with clubs and checked skirts. Cahokia: mounds with long uneven slopes and erosion gullies, log stairs, ribbed thatch with carved birds, a lime-washed palisade. Çatalhöyük: rolled mud edges on every roof, modelled bucrania, leopards in soft relief. Dogon: niches with depth on the ginna, a lashed toguna roof with hanging stalks. Kilwa: pointed coral portals, fifty-five latticed windows, wall niches, moulded arches. The wharenui: bargeboard carving that was underground now shows, painted rafters, carved door and window, carved waka prow. Nan Madol: every basalt column its own prism, flaring corners, rubble crowns, a tomb roofed with beams. SGang Gwaay: poles carved in the round, a doorway through a being's mouth, mortuary chests, relief house fronts, canoe prows. Yinxu: a double-eaved thatch roof, taotie lintel boards, a leiwen band, the great ding in relief. Ye: a four-metre bronze bird, a bracketed colonnade, tile rows, stair balustrades, braced skyways.

## v12.26 — the landmarks, seen close: twelve more (2026-11-17)

Conques: lettered bands on the tympanum, jamb shafts and carved archivolts at the portal, blind arcades and corbel tables on the towers, pilaster strips round the chevet. Rapa Nui: moai faces with heavy brows, flared noses and long ears, each statue its own width. Borgund: real pointed shingles on every roof of the stave church and bell tower, turf rolls on the farm roofs. Shibam: a parapet with teeth and horns, palm-trunk spouts with lime runnels, a rubble footing, a carved door on the tower house. Sanchi: all four gateways rebuilt — beast capitals, panelled pillars, architraves with volutes and relief, yakshis under mango trees, spoked wheels — and lens-rail railings. The tulou: cobble footing, tile rows and rafters, hooded windows, a stone gate with studded doors and couplets. Baghdad: the audience chamber under its green dome with a new horseman, the Golden Gate's front, bent passages through the city gates. The Phoenix Hall: tile rows, stacked ridges, gilt rafter ends, three-tier brackets, the round window. Mohenjo-daro: the Great Bath laid brick by brick, timber treads, stepped piers, the granary's air ducts, wedge-brick wells. Karakorum: dragon tile-ends and ridge beasts on the palace, a silver tree with coiling serpents and its angel, a dragon-headed tortoise, roped gers. Qufu: the Apricot Altar rebuilt with its crossed roofs, tile rows and the nine-ridge roof on the Dacheng Hall, carved imperial ways. Nalanda: piers, arched niches and stucco Buddhas on the temple tiers, a staged shrine roof, dressed turrets, votive stupas.

## v12.25 — the landmarks, seen close: ten more (2026-11-17)

West Lake: causeway pavilions with brackets, upturned eaves, rests and a lantern; carved parapets with lions on the five bridges; a bracketed temple gate. Stonehenge: sarsens that swell, twist and carry weathering pits, square-edged lintels with open joints, bluestones each its own shape. Great Zimbabwe: courses that step in and out, a prouder chevron band, the conical tower in thirty courses. Foguang's East Hall: tile rows, tile-ends, a stepped ridge and rebuilt chiwen. Fez: star-inlaid court paving, the prayer hall's front, cedar friezes and muqarnas at the Bou Inania. Ajanta: moulded chaitya arches with seated Buddhas, a timber lattice in Cave 19's window, bracketed pillars, bedding and chisel marks in the rock; the cliff no longer buries the façades. Bhaktapur: sagging tiled roofs with raised corners on the Nyatapola, its colonnade, and all five pairs of guardians modelled anew. Djenné: hand-rounded buttresses with ostrich eggs, toron bundles, a roof parapet with pinnacles, banco vents. Ayutthaya: a corn-cob prang with niches, antefixes and garudas, gabled chedi porches, a two-tier wihan roof. Dunhuang: tiled eaves, framed windows, corbels and a real balustrade on the Nine-Storey building, owl-tail ridge ends.

## v12.24 — the landmarks, seen close: nine more (2026-11-17)

Weiyang Palace: tile-ends with characters, real bracket arms, que towers with two eave tiers, a panelled terrace with lattice railings, a pair of gilt-bronze horses. The terracotta army: the armour was drawn inside out and never showed — it does now; three face moulds, combed topknots and caps, real hands, spoked chariot wheels, round roof logs. The Bauhaus: steel glazing bars and opening lights on the curtain wall, the lettering facing the arrival, tube-railed balconies. Sydney: raised chevron tile bands and ribs on the shells, dressed bridge pylons. Shaolin: bracket sets, a studded gate under its name board, ridge beasts, carved lions, tortoise steles, the great pagodas inscribed. Khajuraho: moulded basements with niches, stair parapets and a lion, balconies as pavilions, a deeper tower. Brasília: curtain walls on the towers, the Alvorada column as a lens, angular Candangos, joints in the cathedral's glass. Belém and the Jerónimos: a projecting loggia, ribbed bartizans, rope mouldings, the rhinoceros, a south portal crowded with canopied saints. Madurai: every gopuram tier is bays of niches with painted gods that fill them, and the arrival got lighter (599 to 581 draws).

## v12.23 — the landmarks, seen close: twelve more (2026-11-17)

Borobudur: relief panels in real depth with layered figures, rebuilt kala and makara gateways, makara spouts. Gyeongbokgung: three-lane platform stairs with the carved royal slab, the twelve zodiac animals on the balustrade posts, rank stones, tile rows, three vaulted ways through Gwanghwamun. Amsterdam: every canal-house window in a real reveal, volutes and urns on the gables, stoops with railings, the Town Hall's windows, dressed bridges. Mycenae: the Lion Gate's lionesses as rounded bodies, wall blocks that swell like boulders. Ur: brick courses on the ziggurat, a dressed gatehouse, battlements. Delphi: the Altar of the Chians, curved joints in the polygonal wall, the Serpent Column carrying its bowl. Lalibela: string course and cornice on Bete Giyorgis, chisel marks and niches in the trench. St Peter's: the dome at its true height with paired columns, ribs and lantern, a real Tuscan colonnade, a giant order on the church's sides. Knossos: the court porticoes now sit against their walls; an upper colonnade, painted beam ends, a new throne. Abu Simbel: modelled faces, nemes, hands and cartouches on the colossi, the second one broken with its head on the terrace, baboons, the Small Temple's six figures. Petra: acanthus capitals, the tholos and urn, dentils, the Dioscuri in their aedicules. Alexandria: Tritons, Zeus and a closed lantern on the Pharos, rigged ships, dressed Library halls.

## v12.22 — the landmarks, seen close: nineteen more (2026-11-17)

Karnak: standing colossi of Ramesses, ram sphinxes with their planters, inscribed obelisks with gilt tips, flag masts with pennants. The Templo Mayor: roof combs, carved balustrades, a new Coyolxauhqui stone. Machu Picchu: fitted ashlar courses, coursed gables and bundled thatch, the Intihuatana. Persepolis: reliefs carved in two levels, each delegation with its own animal, the Gate of All Nations dressed. Babylon: piers, corbelled cornices and arch orders on the Ishtar Gate, buttressed Etemenanki. Cairo: the tomb is now entered from the qibla iwan as it should be; muqarnas portal, ribbed dome, inscription bands. Isfahan: real muqarnas in every iwan, the Shah dome's pointed profile and rosettes. The Potala: window frames standing out of the wall, the twig frieze with gilt mirrors, the wheel and deer, six stupas below. The Alhambra: the Generalife mirador can be reached; the Comares Tower dressed, new capitals, clipped hedges. Samarkand: muqarnas, brick script in relief, corbelled cornice, minaret galleries. The Dome of the Rock: ribbed dome, drum pilasters, mosaic trees, porches. Teotihuacan, Chichen Itza, Tikal: framed tableros, serpent heads and columns, apron mouldings, stelae and masks. St Basil's: every dome its own pattern in relief. The Secession: real lettering, laurel dome, owls. Suzhou: lattice as real bars, tile rows, a stone balustrade. Ananda at Bagan: flame arches, tiered porch roofs, the sikhara. Himeji: tile rows, ridges with onigawara, fitted stones.

## v12.21 — the landmarks, seen close: fourteen more (2026-11-17)

Giza: casing slabs with recessed joints, the Sphinx's face, nemes and paws, causeway reliefs, false doors on the mastabas. Notre-Dame: carved portal figures, the dado with quatrefoils and gables, open flyers, fourteen chapel altars. Angkor Wat: pillars, baluster windows, lintels and pediments, and the bas-relief galleries (the Churning, the battles, the king's procession); the arrival is now inside the budget. Tōdai-ji: bracket sets, tile rows and eave discs. The Parthenon: a new Athena Parthenos, the caryatids, the Promachos, the painted sima with lion spouts and acroteria. The Pantheon: Corinthian capitals, the bronze inscription, the pediment eagle, relieving arches on the drum, the marble floor and wall panels, the forecourt gate. San Marco: five portals with their columns and lunettes, the horses, ogee gables with statues, ribbed domes with lanterns, the Porta della Carta. Westminster: a rebuilt Clock Tower, real window reveals on the river front, the bridge's parapet and lamps. Süleymaniye: lead seams, alem finials, a muqarnas portal. Versailles: mirrors that read as mirrors, silver tubs, the basin bronzes. Kaifeng: round-headed pagoda doors, tile-ends, the bridge's lashings, silk on the wine-shop gates. The Forbidden City: lattice doors on the Hall of Supreme Harmony, carved terraces, dragon ramps, the bronze crane and tortoise. New York: the Empire State entrance with its eagles, the mast, a Chrysler lobby you can enter. Kyoto: the Silver Pavilion's shingles, shoji and bell windows, the sand garden, Ryōan-ji's wall.

## v12.20 — the landmarks, seen close: five (2026-11-17)

A second round, on the landmarks as seen at the arrival and close. Barcelona: the Nativity façade's sculpture groups stand on carved corbels under rock hoods with stalactites, ribs along the gables, lettered bands and stair ribs on the towers, doves in the cypress. Florence: the cathedral's marble walls in relief (pilasters, framed panels, traceried windows), gabled side portals, the dome's pointed profile with eight ribs and herringbone, Arnolfo's west front with its statue niches, the nave floor. Hagia Sophia: capitals with monograms, book-matched revetment, banded buttresses, the dome's forty arched windows, panelled gallery parapets, ornament bands on the gold, the atrium's fountain. Chang'an: the Daci'en halls on balustraded terraces with Tang bracket sets, studded doors and owl-tail ridge ends; the fire temple by the West Market is removed (no source for it) and its six lots restored. The Taj Mahal: muqarnas in the great recesses, bolder inscription bands with inlaid borders, flowering plants carved on the dado, open chhatris, the finial's crescent.

## v12.19 — the last eight; light re-baked (2026-11-17)

The Dogon villages: carved doors with their sliding locks, granaries with tiered straw hats, the toguna's carved posts, every ginna entered, field watch platforms. Cahokia: house walls of clay, mats or banked earth with hide doors, about 150 houses to enter (a potter, a basket maker, a hide worker, a fisher), posts and smoke-hoods on the great hall, handrails on Monks Mound's ramp, middens, sweat lodges, canoes being hollowed. Taos: eighteen furnished rooms on the upper terraces (reached by flying; the ladders are not walked), maize plots in beds. SG̱ang Gwaay: the houses' plates, rafters and wall posts, planked pit tiers, hearths with smoke frames, drying racks, canoe runs, tide rocks. Kakadu: shelter floors with middens, earth ovens, grindstones and ochre, bark shelters with their goods, magpie geese, whistling ducks and waders, sedge in the shallows. Nan Madol: boulder footings under the walls and in the canals, coursed house platforms, thatch in rows, rigged canoes. Rapa Nui: wedged and coped ahu masonry, faceted pukao, coursed chicken houses, walled gardens, 40 houses to enter. The pā: lashed palisades, a framed fighting stage, tukutuku panels, a canoe shed, storehouse and pit dressing. Indirect light was re-baked for every landmark whose geometry the wave changed, and the far views remade.

## v12.18 — twelve more places (2026-11-17)

Djenné: the mosque's qibla towers rebuilt so the mihrabs are real niches, a minbar, small windows and palm beams in the hall, 513 houses to enter, a smith and a dyer. Conques: the refectory and the chapter house entered and furnished, the cloister garth's paths and herb beds, corbel tables under the church's eaves, houses by kind, 95 to enter, a tanner's yard and a water mill. Çatalhöyük: painted vultures, the volcano over the houses, plaster breasts, roof posts, two new house kinds. Great Zimbabwe: the stepped platform by the conical tower, four fronts and four kinds of house, potters' firing places. Stonehenge: packing stones round every upright, antler picks and chalk in the ditch, coursed thatch and five fronts on the builders' houses. The Balinese village: carved scrolls on the split gate, a Bhoma face over the roofed gate, guardians, the padmasana's turtle and serpents, compound fronts by wealth, four interiors. Abu Simbel: reliefs on the pillars and passages, the marriage stele, the workmen's houses with their raised beds and roof stairs, a camp chapel. Dessau: tenement flats and Törten's upper floors entered, daylight in every window, radiators and door leaves in the school. Karakorum: bracket sets and balustrades on the palace and the Great Hall, four courtyard-house fronts, muqarnas and brick bands on the mosques. Shibam: windows with frames, leaves and lattices on every house, carved door lintels, the mosque's arches, mihrab and minaret, thirteen far houses, a brickyard. Brasília: the Salão Verde, canteens, libraries and press rooms in the ministries, an Escola Classe, picnics and football on the lawn. Benin City: plaques in relief, commemorative heads with their tusks, leopards and birds rebuilt, the Oba's stool, compounds by rule with wells. Fixed: the Foguang hall's censers stood in its altar step and Conques' new tables hung over their legs in the collision model (the plan check failed on v12.14 to v12.17).

## v12.17 — eight more places (2026-11-17)

Bhaktapur: 108 carved struts on the Nyatapola, latticed tier windows, the gilt torana, the guardians rebuilt, 138 dwellings entered with a store, a mill or a loom, wayside stones and potters' ware at the crossings. Ajanta: Cave 1's teaching Buddha, attendants and doorway, four pillar forms, Cave 19's Buddha frieze and yakshas, a potter, an oil press, a smithy and a weaver in the village. Ye: balustrades and timber lean-tos on the three terraces, gate-houses, watch-tower rooms, ice wells, the poets' seats. Nalanda: plinths, pilasters, niche frames and corner towers on the temples, Temple 2's panel dado, the monasteries' fronts and shrines, stepped library towers, a village of four house kinds. Mohenjo-daro: the Great Bath's corbelled outlet and covered drain, latrines, wall chutes and settling traps, six house fronts, clay toys. Sanchi: elephants, horses and their riders between the gateways' beams, donors' inscriptions on the railing, 137 houses to enter, merchants' houses of two storeys. Kilwa: the outer houses opened, carved coral panels round the great dome, the ablution court's foot-rubbers and well, plaited mats. Borgund: the south portal, door ironwork, leaf-carved crosses, masks, a bell in the hollow belfry, porches and carved jambs on the farms, a cook-house and a weaving house.

## v12.16 — Lisbon, Yinxu, the tulou, Mycenae (2026-11-17)

Lisbon: the Sé entered (nave, transept, chevet, rose), the Ribeira palace with its loggia and the Casa da Índia's counting-house, São Jorge castle with its wall-walk, six new trades under hanging signs, 50 more houses to enter. Yinxu: bronzes with flanges, eyes and bands, ramming courses on the platforms, the halls' wall posts and rafters, every house of the lineage quarters entered, gates and fronts by rule. The tulou: the square tulou entered and furnished on every floor, real barred windows and gun ports, a pigsty, a buffalo shed, a tea shed and a barn, the ancestral hall's ridge, brackets and offering table. Mycenae: the Treasury of Atreus' spiral slab, door leaves and rosettes in the dome, the Lion Gate's leaves, carved stelae in Grave Circle A, house fronts by rule, threshing floors, ovens and arbours, the megaron's throne.

## v12.15 — Baghdad, Ayutthaya, Sydney (2026-11-17)

Baghdad: al-Mansur's mosque in detail (bays, a real mihrab niche, minbar, strapped composite capitals), four quarter mosques, 23 houses to enter, door forms by wealth. Ayutthaya: pillars, lotus band and porches on the chedi, framed windows, door leaves, gables and chofa on the halls, the Dutch lodge with its wharf, kitchen houses, two royal elephants. Sydney: the Opera House podium's granite panels and parapet, eleven Rocks terraces to enter, a fish-and-chip shop, a hardware store and a bakery, bubblers. Fixed: shop-sign lettering and window goods in the city blocks of Sydney lay in the plane of what stood behind them and flickered.

## v12.14 — eight more places (2026-11-17)

Muscovy: St Basil's side chapels faceted and four of them entered, more furnished izby, street wells, wayside chapels and crosses. Bagan: the Ananda's Buddhas, 80 framed reliefs, plaques, grilles and ribbed sikhara, a palace throne hall, a monastery teaching hall, households by trade. Khajuraho: the temple walls' bands of apsaras, dancers, musicians and deities in niches, a procession frieze on the plinth, the far village entered, cattle sheds, wayside shrines, kilns. Uji: the Phoenix Hall's painted pillars and offering table, 260 houses to enter with fronts by rule, the Ujigami shrine on the far bank. Shaolin: vaulted bell and drum towers, steles under their pavilions, the abbot's hall and the Lixue Pavilion furnished, a stone pilgrim path up Mount Song. Qufu: the Dacheng Hall's coiled dragon columns, caisson ceiling and plaques, courtyard houses by rank, all entered. Foguang: a gate hall, weavers' homes and cave dwellings, a pilgrims' tea shed. Knossos: the Grand Staircase's flights, an ashlar base on the palace wings, houses by distance from the palace, potters, dyers, smiths, a press and a seal-cutter, stalls in the West Court.

## v12.13 — thirteen more places (2026-11-17)

Jerusalem: the Dome of the Rock's great lamp crown, arcade lamps, curtains and carpets, about 40 houses to enter with looms, potters' wheels and dye vats, fronts by class. Granada: every Albaicín patio house has its hall (home, silk weaver, scholar, guests), a quarter of the outer houses entered. Amsterdam: kitchens, counting rooms and open warehouses in the canal houses, the Montelbaanstoren, drawbridges on the outer canals. Vienna: Klinger's Beethoven in the Secession, gilt laurel on its front, a barber, a dairy and a joiner. Fez: the Qarawiyyin's nave, muqarnas cupola, mihrab, minbar and chandeliers, the tannery's vats and galleries, 45 more riads. Hanyang: about 90 hanok entered in three classes, the palace's inner halls furnished. Samarkand: inner domes in the madrasa's halls, a hall of the sciences, every courtyard house furnished with its trade. Madurai: gilded vimanas, flagstaffs with their mounts, pilastered enclosure walls, houses entered to 200 m, water pandals, wayside shrines and wells. Borobudur: mouldings on the terrace walls, stair cheeks, houses by rule, 71 furnished. Qin Xianyang: brackets and doors on the palace hall, the que rebuilt, the terrace's gallery, ward gates, houses by rank. Han Chang'an: the Front Hall's bracket zone and caisson, que, 110 ward houses by standing, lane life. Tikal: roof combs with the enthroned ruler, carved lintels, houses of three kinds, household shrines. Lalibela: Bete Mercoreus and its tunnel, Medhane Alem's cornice and crosses, Maryam's horsemen relief, smiths, potters and a church school.

## v12.12 — twelve more places (2026-11-17)

Teotihuacan: the Pyramid of the Sun in its four terraces (the fifth was a restorer's) with painted bands of paws, stars and rattles, compound gates by wealth, household yards, rooms out to 300 m. Paris: the Grand-Salle entered (pillars, timber vaults, the kings, a feast), the tribune of relics and the apostles in the Sainte-Chapelle, the two Châtelets, 230 houses and workshops to enter. Babylon: bulls and dragons and cedar leaves in the Ishtar Gate's passages, Etemenanki's court with its altar and basin, 137 houses to enter, fronts by rank. Delphi: the Alcmaeonid temple's pediments (Apollo's arrival, the Gigantomachy), true polygonal masonry, a baker and a stone-cutter in the village. Isfahan: the minarets and portal faces in Safavid tile work, 28 courtyard houses, pigeon towers. Dunhuang: the Maitreya seated with legs pendant, the nine-storey front's lifted eaves and brackets, painted cave corridors and doors, a beacon tower with its garrison, the stele of 698. Lin'an: the Liuhe Pagoda's upper storeys, 89 dwellings and workshops to enter. Baroque Rome: the Sistine Chapel entered, the Apostolic Palace with the Cortile di San Damaso. Athens: pastas houses, small houses with a loft, potters' and sculptors' workshops, 44 to enter. Lhasa: rooms in every courtyard house (stable and store below, main room and shrine above), farm yards with yaks threshing, the Fifth Dalai Lama's tomb hall in the Red Palace. Chichén Itzá: the Tzompantli with its skulls, eagles and jaguars on their platform, serpent bodies on the balustrades, houses by rule. Ur: a rampart with three gates, a brickyard with kilns, Shulgi's mausoleum with its vaulted chambers, about 110 houses to enter.

## v12.11 — Kyoto's townhouses, Persepolis furnished, Kaifeng's outer quarters (2026-11-17)

Kyoto: bracket sets under the Silver Pavilion's upper roof, shop signboards (an Edo thing) replaced by noren and goods hung from the eaves, 553 townhouses entered, a third of them dwellings, half built mirrored, a furnished middle room, faceted stones in the rock garden, ink landscapes on the hōjō's screens. Persepolis: niches, windows, a glazed band and hangings in the Hundred-Column Hall with its throne, couches and carpets in the palaces of Darius and Xerxes, reliefs in the Tripylon's doorways, houses of Parsa by standing, a masons' yard on the terrace. Kaifeng: the outer quarters' plain blocks are houses by rule (front shops, lofts, walled courts, cottages with a pen, a granary or a garden), nearly a quarter of them entered and furnished, with their households.

## v12.10 — Sultan Hasan's tomb, the Orangerie, Angkor's villages, the Pharos' hall (2026-11-17)

Cairo: Sultan Hasan's mausoleum is hollow and entered (marble dado, the gilt Throne Verse frieze, mihrab, cenotaphs, lamps on long chains, the wooden corbelled zone under the dome; entered by a door of its own, the iwan's door being drawn shut), bronze work on the portal leaves, wash lines, hawkers and goods mats in the lanes. Versailles: the Orangerie with its vaulted gallery, court and the Hundred Steps, the Colonnade bosquet, four kinds of home. Angkor: the two libraries entered and furnished, houses with a use each (shrine shelf, cradle, nets, rice store, dye pots), nine village shrines, paddies in four stages with their farmers. Alexandria: the Pharos' ground hall (fuel, oil, mules, keepers, a shrine of Isis Pharia) and ramp landings, scholars and Eratosthenes' gnomon in the Museion, roof rooms in Rhakotis, fronts by rule in the Greek quarter.

## v12.9 — Giza, London, Himeji, Barcelona's doorways (2026-11-17)

Giza: the casing's courses show on the pyramids, a granite false door with its offering table stands in the mortuary temple, five houses in six are furnished, with a loom, a fish rack or a potter's wheel in the court. London: the Victoria Tower with the Sovereign's Entrance, niches, tracery and turrets; 30 more houses and 6 shops to enter, with a parlour, a dining room or a lodging; horse troughs, dust bins, a knife-grinder, lamplighters and sweeps. Himeji: round eave tiles along every castle roof, closed gables, and the retainers' rows opened, each unit with its hearth, mats and sword rack. Barcelona: real doorways with tiled vestibules and a stair hall in 19 blocks, gargoyles and trefoils on the Sagrada Família's apse, masons' goods inside it, porters and gas lamps.

## v12.8 — Athens, Istanbul, Tang Chang'an, Machu Picchu, Cairo (2026-11-16)

Athens: the Parthenon's west room is the treasury (chests, gold and silver bowls, a throne, shields, tripods) and its coffers are blue. Istanbul: the Süleymaniye's outer walls have their window frames, pilasters and cornice, the great door its muqarnas arch and open leaves; about 120 houses are entered, with yards of wells, arbors and hen coops. Tang Chang'an: the pagoda's arched doors, carved lintels, the two steles and a gilt finial; house gates by rank, four new rooms (shrine, reception, music, physician), wells and ox carts at the ward crossings, and a fire temple by the West Market (its form inferred). Machu Picchu: the Intihuatana as a carved pyramid with its stairs, houses by rank, interiors by use (spinner, brewer, mason), jars and seats before the gates. Cairo: nine town houses to enter, with the bent entrance, court and maq'ad.

## v12.7 — Beijing's courtyards entered, Barcelona lighter, Petra's water (2026-11-16)

Beijing: 72 courtyard houses are entered (each was one solid block before), with lattices, ridges and walls varied by rule, family, ancestors' and reception halls, kitchens and school rooms, oil lamps, and a footing and corbel course on the palace wall. Barcelona: the arrival view is lighter (counted in Node: 4.08 to 2.91 M triangles, 458 to 379 draws, the shadow cascades a quarter to a third fewer) by hidden faces not built, shared shapes and plainer far blocks, and the Sagrada Família's belfry slots are real openings with their stone louvres. Petra: a stone conduit and nine rock-cut cisterns on the north side, and the triclinium's outcrop collides where it is drawn.

## v12.6 — the detail wave goes on: eight more places (2026-11-16)

New York: the Chrysler Building's body (granite base, portals, setbacks, the hubcap frieze) and 42 shops to enter with five new trades, an automat among them. Rome: the gods in the Pantheon's niches, gilt rosettes in the dome's coffers, fourteen insulae with shops, a court, a stair and furnished rooms. Constantinople: marble portals and a slab floor with green bands in Hagia Sophia, sixteen more houses to enter (a potter, a smith), fronts by rule, stalls, wells and fountains in the outer lanes. Florence: the campanile's reliefs, niches and crown, the dome's oculi and lantern, 35 more houses to enter (a kitchen, an apothecary, a weaver). Tenochtitlan: serpent heads and braziers on the Templo Mayor, the palace's upper rooms, six calpulli temples with their schools, lords' houses and steam baths. Agra: the Taj Mahal's parapet, guldastas and plinth dado, households in the open houses with rooms above. Venice: the Campanile rebuilt (belfry, bells, lion, angel), 82 houses to enter, Gothic and plainer fronts by rule. Kakadu: the rocks and tree trunks collide where they are drawn.

## v12.5 — a detail wave: Nara, Thebes; Petra's rock (2026-11-16)

Nara: ordinary houses follow a trade (weaver, smith, lacquer worker, farmer, potter, straw worker) with its front and furnished room, 150 houses are entered (30 before), workers stand at their work, the halls have a stone dado and tie beams, and the Great Buddha's lotus throne is engraved. Thebes: war reliefs of Seti I and Ramesses II on the hypostyle hall's outer walls, the festival hall with tent-pole columns and a clerestory, the barque shrine with its gilded barque, half the near houses entered, looms, ovens and a brick yard in the streets. Petra: the Siq's rock collides where it is drawn (places where one was stopped by nothing drawn: 759 cells to 78) and the theatre's back wall follows its arc.

## v12.4 — up to the wall (2026-11-16)

The walker now comes right up to a wall under an eave instead of stopping at the edge of the half-metre cell the wall stands in (it stopped up to 0.7 m short): the top field records where in each cell its walls stand (`box`, `src/core/collide.js`). In Suzhou the places where one was stopped by nothing drawn fell from 411 to 257 cells.

## v12.3 — the tour again (2026-11-15)

A visit is the arrival view under its caption (3 s), a slow stroll of a few seconds by whichever way is clear, a lift-off from rest, and one even turn round the town on a ring at about 0.32 R (it was 0.4 R), 6 m over the roofs it passes (it was 8 m). A glide to the landmark's way in and a walk along it were tried and taken out: they did not look natural.

## v12.2 — solid pass (2026-11-14)

Every settlement was scanned with the new `tools/float-check` (geometry hanging in the air, rooms open to the sky, places where the walker is stopped by nothing drawn, walls walked through) and its faults fixed: lanterns, lamps and wash lines hung from nothing now hang from beams, chains and posts; objects scaled after being placed (moss, domes, shop goods) stand where they belong; houses and stairs stand on their ground; missing roofs, gables and wall backs are built; colliders follow what is drawn (house lots, shop fronts, bridges, battered walls, boulders, monuments' steps), and walls, stairs and gates that had none have them. In the engine, a top overhead (an awning, a beam, a single sheet of roof) no longer walls the ground under it; rain and snow fall at six tenths and their haze is thin; a room's light no longer changes at its threshold; a hop keeps the walking pace, and the flying pace comes with height. The baked light and the impostors are current.

Also: plants, street life, detail and shadows are drawn half as far again (`?range=`); arriving by the map or the random city shows the settlement's caption; the tour's walk finds a clear way round what stands before it; the promo film (`?film=promo`, fourteen shots, a score composed to its cuts) and the stills in the README are taken from it.

## v12.1 — the tour (2026-11-13)

The tour (T, or the map's Tour button) still takes a random city each time, but each visit now has three parts: the arrival view under a caption (name, time, one sentence of the settlement's card), a short walk forward at eye height, then the flight over the town. Each city is shown at mid-morning or mid-afternoon, whichever puts the sun behind the arrival view, and the visitor's own hour comes back when the tour ends. Dragging the mouse looks about and the view eases back; Space or a tap pauses; R goes on; a walking key, the stick or Esc hands the place over where the camera is. Other input no longer ends it.

## v12.0 — release pass (2026-11-12)

All 94 settlements stand, each visited in Chrome on the author's machine (an Apple M2), arriving through the map, and fixed where the first view failed; a last pass made ordinary buildings near every arrival enterable and furnished and varied the fronts. The view stays dark after a travel until the settlement, its colliders and the ground are in, nobody spawns beside the arrival, the street life is built in slices and a baked-light leak is closed; the page has a first-visit controls hint, focus rings and keyboard-reachable map, language and sound buttons, link-preview tags and a favicon.

## v11.1 — the browser review: every arrival checked on the target machine (2026-11-12)

Every settlement was visited in Chrome on an Apple M2 (8 GB) and fixed where the first view failed: figures at the lens, landmarks hidden or unreadable, empty squares, over-budget frames (Thebes, Qin) and slow loads (Yinxu, Qufu); birds now fly wherever swallows follow a lane, Beijing loads again, and water reflects less of the horizon's haze.

## v11.0 — every settlement built, and a first deepening pass for all (2026-11-12)

All 94 settlements of the plan now stand on the planet: 39 new ones were built (among them Tang and Han Chang'an, Qin Xianyang with Pit 1, Shang Yinxu, Qufu, Ye, the Hakka tulou, Dunhuang, Shaolin, Muromachi Kyoto, Mohenjo-daro, Ajanta, Nalanda, Bhaktapur, Bagan, Ayutthaya, the Balinese village, Timurid Samarkand, Karakorum, Çatalhöyük, Abbasid Baghdad, Shibam, New Kingdom Thebes, Abu Simbel, Ptolemaic Alexandria, Fez, the Dogon villages, Benin City, Mycenae, Delphi, Manueline Lisbon, Vienna, the Bauhaus at Dessau, Tikal, SG̱ang Gwaay, Brasília, Kakadu and Nan Madol). Then every settlement had a deepening pass toward the Ming Suzhou standard: continuous street fronts, house and shop designs of their own, many furnished rooms to walk into, goods and wear at eye level, life at the water, more people and animals. Nine large cities were brought back inside the geometry budget by larger tiles and shared materials. None of this has been reviewed on screen yet; the visual review and the frame budgets come next.

## A faster start (2026-11-11)

The first start should take a fraction of the time it did: the loading screen compiles the shaders side by side instead of one after another, the merging of a settlement no longer waits at each step, the ground near rivers is built twice as fast, the far views and the open country's plants come in just after arriving instead of during the start, and each material now needs one shader instead of two.

## v10.59 — B1 third pass (2026-11-11)

Kaifeng's river streets become a paved walk by the shops and a willow-lined earth bank with mooring posts, stalls and landing steps; the upper storeys carry balconies with washing, blinds and boards; the main hall has its stone balustrade. Lin'an's trees are rebuilt from leaves and twigs, its city gates are vaulted in brick with granite voussoirs, the pleasure boats are fitted out, the pagoda's lower storeys detailed. Beijing gains proper Qing galleries with the Xiehe and Xihe gates, a closed forecourt with its gate hall, the Temple of Heaven's raised Danbi way between cypresses, and shrines, benches under pagoda trees and coal carts in the hutongs, while its frame drops under budget (2.9 M triangles, 776 draws at the arrival). Foguang's 35 clay figures are painted Tang figures at Liang Sicheng's heights, its village filled and weathered.

## v10.58 — Beijing's streets and a quicker start (2026-11-11)

Beijing's shop street is a narrow Qing street again: an earth carriageway with a stone strip, raised walks, carved and gilt fascia boards, signboards on stone feet and lanterns, goods by trade, a barber, a tea stall, water barrows, Peking carts and camels; the hutongs are rutted earth lanes with door gods, knockers and mounting blocks at the gates, dust-weathered walls, coal, cabbages and bird cages; the Hall of Supreme Harmony's terrace has its bronzes. Shaders are now compiled while the page loads and the arrival waits for merging, so the first minutes after arriving should no longer stutter.

## v10.57 — Ming–Qing Beijing at 520 m (2026-11-11)

Beijing grows to a 520 m city: the Meridian Gate with its full wings over a forecourt, carved imperial ramps and stair balustrades, paved courts with drain covers, the Temple of Heaven's dragon-well caisson, spouts and altar; 368 hutong courtyard houses with their gates by rank, a Qing shop street with booths, a tea house and a pharmacy to walk into, furnished courtyard houses, walkers in Qing dress with carts, donkeys and camels, pigeons, crows and coal smoke.

## v10.56 — Kaifeng, Lin'an and Foguang, second pass (2026-11-11)

Kaifeng's streets are narrower and its fronts continuous, with boarded doors, shutters, signboards and weathered plaster; earth lanes between paved shop streets; a paved monastery court with beds of pines and stele pavilions; colour gates rebuilt after the scroll; hawkers' stalls at the Rainbow Bridge and goods, carts, beasts and porters along every front. Lin'an builds its own Song shop houses, fills the Imperial Way's frontage, paves the canal streets, gives the Liuhe Pagoda a stone stair with lions, steles and old trees, faces the city wall in brick and plants the Su causeway with willow and peach; its streets carry lanterns, tea stoves, hawkers and boatmen's gear. Foguang's village yards and lanes fill with the goods of a mountain village, its courts with pines in raised beds.

## v10.57 — Films without stutter (2026-11-10)

Recorded films no longer repeat a frame every ten or so (the canvas is now presented before the next frame is drawn). Suzhou's film has a new route in late-afternoon light (roofs, the canal, up over the residence to the garden and the pagoda, the stone boat, the lotus and the hall, the crane up) and an original score (`tools/film/suzhou-score.py`).

## v10.56 — Films (2026-11-10)

`?film=ming-suzhou&quality=cinema&capture` flies a scripted 30-second camera route through Suzhou (roofs, the south canal, the stone boat broadside, the pond and the Hall of Distant Fragrance, a crane up over the garden) and records it frame by frame into a 1920×1080 MP4 with fades and a title, downloaded at the end; the shots are in `src/ui/film.js`.

## v10.55 — Kaifeng and Foguang, the first of batch B1 (2026-11-10)

Northern Song Kaifeng grows to a 520 m city of the Qingming scroll: eighteen streets and lanes of varied Song shop houses, wine shops, inns, warehouses and thatched suburbs, wharves and revetments on the Bian, a furnished monastery with bell and drum towers, stalls on the Rainbow Bridge, walkers in Song dress, grain and passenger boats, birds, fish and kitchen smoke. Foguang on Mount Wutai is redrawn at 250 m: the East Hall's doors, windows, painted beams and all 35 statues, a Manjusri hall and bell pavilion, a terraced Shanxi village with furnished houses, monks and villagers on the paths.

## v10.54 — A larger planet (2026-11-10)

The planet's radius is 12 km instead of 8, and all 94 settlements of the set are placed on it (the 38 not built yet keep their room), so none stands crowded; the open country's hills and ranges grew with it.

## v10.53 — A detailed globe (2026-11-10)

The map's globe is painted in the shader from the land map itself: forests and grassland, steppe, deserts with ragged edges, tundra and ice, mountains as ridged crests with rock and snow, relief shading, and the great rivers drawn over it; nothing is baked, so it opens at once.

## v10.52 — A quicker start, a truer loading bar (2026-11-10)

Instanced meshes of one material now share one shader build (three.js built one per mesh: some 650 needless builds, about five seconds at the start); the ground is built while the town is, not after it; three build workers on an eight-core machine. The loading bar moves through the shader stage as the look round goes on instead of standing still for seconds.

## v10.51 — Building ahead only in spare time (2026-11-10)

The next journey's settlement is still built ahead, but now only when the page has time to spare and the frames have been smooth for a while, in small slices; it no longer competes with the city you are in.
## v10.50 — No neighbours built mid-visit (2026-11-10)

While you are inside a settlement, the settlements round it are no longer built in the background; they stay as distant views until you step out of its disc. Building them was one cause of the occasional stutter inside a city.

## v10.47 — A smooth globe (2026-11-10)

The large map's globe is drawn on the GPU from a land texture baked once, every display frame at full sharpness, with a crisp coast at any zoom, relief shading, the sun's glint on the sea and a rim of air; a drag let go keeps the globe turning a moment, the wheel zooms smoothly, and the scene behind the map is drawn at 10 fps.

## v10.45 — The map is the globe alone (2026-11-10)

The list of settlements beside the map is gone: the map is the globe with its cities marked; click one for its card, then Go to travel there.

## v10.49 — Smoother turning, grounded paths (2026-11-10)

Turning on the spot no longer redraws the sun's shadows every few frames, so Suzhou turns at 55–57 fps with far fewer stutters. The garden path up to the Green Ripples pavilion now climbs its mound instead of floating above it, and the boats on the canals keep to their lanes and give way instead of passing through each other.

## v10.48 — Lighter surfaces (2026-11-10)

Every surface's grain, stains and stone pits now come from two small baked noise textures instead of being computed per pixel: with all the new street life, smoke and weathering, Suzhou's garden turns at 58 fps again (it had dropped to 48).

## v10.46 — Building ahead sooner (2026-11-10)

A settlement starts building as soon as its card is opened on the map, and the next one is built ahead 10 s after arriving instead of 30 s.

## v10.47 — Size classes (2026-11-10)

DESIGN.md now sorts every settlement into four size classes (large, medium, small, point) with a density mark. These set the radius each one is brought to when it is next rebuilt. Nothing on the planet moves yet.

## v10.46 — Six settlements taken out (2026-11-10)

Edfu is gone from the planet (its temple form is Thebes's), and five planned ones are struck from the list: Linzi, Southern Tang Jinling, Herculaneum, uMgungundlovu and Budj Bim. The set is now 94. A first visit now starts in Ming Suzhou.

## v10.45 — Quicker travels (2026-11-10)

A travel waits only for the first mesh of each kind of shader (as before v10.22); the other instanced meshes' own builds are done afterwards in idle moments, so a settlement no longer takes 15–30 s to open. The travel notice counts the building from its start rather than appearing only at the end.

## v10.44 — Cinema quality (2026-11-10)

For recording films: `?quality=cinema` (with `?capture`) renders at twice the page's size, with 4096² shadows in four cascades reaching 480 m, full-resolution occlusion, water reflections and air, eight lamps, and plants seen 1.6 times farther. Only when asked for in the address; never chosen or remembered on its own.

## v10.43 — Suzhou alive (2026-11-10)

Boats are sculled along Suzhou's canals and people walk its streets and bridges (porters with shoulder poles, umbrellas in the rain); fish swim in the pond, swallows skim the canals, sparrows hop and fly off, herons stand at the shore; kitchen smoke at mealtimes, incense at the temple, steam at the tea shops, morning mist on the canals. Some 200 shops show their goods with name boards, hanging signs and trade banners that sway in the wind, as does the laundry. Walls carry rising damp, moss, salts and rain streaks, canal walls their waterline; rain wets the paving, fills puddles and rings the water; plum blossom, autumn maples and bare winter trees follow the seasons; the canals, streets, night watch and temple bell and drum are heard.

## v10.42 — Open ways, quicker cruise (2026-11-10)

Cruising (Space twice) now settles within a few metres instead of sliding on, so a double tap near the ground no longer lands one. Suzhou's side gates, the space under its bridges, the garden's sedan-chair hall, main hall and moon gate are open (an arch's underside counted as solid, parapets sealed the arches, an even number of bays put a post in the doorway); halls always have an odd number of bays. The willows by the canals stand taller and a little sparser.

## v10.41 — No freezes on the way (2026-11-10)

A build worker that was busy, or let go of by the browser, no longer sends all building to the page itself (a minute's freeze at each city): the workers are started again and the city is built where it was. The next city is prepared only in idle moments.

## v10.40 — Suzhou smooth (2026-11-10)

Suzhou's garden draws about 430 things a frame instead of 520 and holds 60 fps on an M2: empty plant batches, the sea buried under dry land and far cities' outlines are no longer drawn, small repeated pieces are merged, the next city is prepared only in idle moments, and the picture's resolution drops a little when the machine falls behind. The garden's Mediterranean stand-in plants are now camphors and tea shrubs.

## v10.39 — Suzhou at night, deeper eaves (2026-11-10)

Nights are no longer black: moonlight and starlight fill the town, lanterns throw warm pools on shop fronts and the canal, and only a few rooms glow behind their paper. The pagoda's eaves are deep tiled roofs and the temple halls have long curving eaves instead of a flat slab with a spike.

## v10.38 — Eras in Chinese, the map's hint (2026-11-10)
- Settlement eras read in Chinese on the Chinese site (16 世纪, 公元前 5 世纪); the map's hint describes the cards.

## v10.37 — The next city built later (2026-11-10)
- The next random settlement is built ahead only half a minute after arriving, so the first look round is not slowed by it.

## v10.36 — Fine pieces behind the view left out (2026-11-10)
- The merged copies of fine pieces (stones, brackets, carvings) well behind the view are no longer drawn (their shadows still are): their sets span the whole settlement, so every copy's vertices went to the GPU whichever way one looked.

## v10.35 — Looked round before arriving (2026-11-10)
- Behind the loading screen the view turns once round with the world's updates, so the shadow pass's shaders and the far versions are built then, not in the first turn after arriving.

## v10.34 — Neighbours as far views (2026-11-10)
- Settlements are built in full only within 350 m of their rim (was 700): from one settlement its neighbours show as their far views, and arriving has a third as much to build and compile.

## v10.33 — Faster precompiling (2026-11-10)
- Shaders are compiled ahead in three chains side by side, so a settlement's are ready within its loading rather than minutes after arriving.

## v10.32 — Precompiled shaders actually used; nothing drawn beyond the horizon (2026-11-09)
- Shaders compiled ahead were filed under another key than the frame's (three keys them by the renderer's nesting depth), so every object was built again on first sight — the main cause of the hitches when turning or arriving, and of doubled memory.
- A settlement built ahead for the next journey, beyond the horizon, is no longer drawn (it was, in full, wherever the view faced it).

## v10.31 — Shaders kept across pipeline rebuilds; Suzhou's residence courts; real open-country trees (2026-11-09)
- The scene pass is kept when the picture's pipeline is rebuilt (the air's pass after the first shadows, the first visit's quality measure), so the shaders built before are not all built again on first sight. Suzhou's residence is a true sequence of halls and courts with a brick-carved gate tower; the open country grows the trees of its real biome (camphor, Chinese fir, masson pine and bamboo in Jiangnan; Mediterranean trees only where the climate is Mediterranean).

## v10.30 — No second shader build for merged meshes (2026-11-09)
- Merged meshes were compiled before being told to receive shadows, so each was built again in the frame that first showed it; turning round no longer hitches on them. The garden's arrival view is clear of trees, the shore stones are rounded rubble and the Taihu stones shade smoothly.

## v10.29 — Turning without redrawing the shadows (2026-11-09)
- Looking round no longer redraws the shadow maps every frame; they follow the view every 12° of turning.

## v10.28 — Fewer draw calls (2026-11-09)
- Small things of the street life with few copies are merged by material instead of each costing a draw call (Suzhou: from about 140 to about 50); far trees use two shapes per species instead of four.

## v10.27 — Reflections and light through paper (2026-11-09)
- Water reflects the buildings and trees round it (screen-space, on high; sky by Fresnel everywhere); paper lattices let the daylight and the lamps through, and the halls of Suzhou are baked again with that light, now three to four times brighter inside; the study is a room of its own. Lamps cost nothing by day.

## v10.26 — Building stays off the page (2026-11-09)
- A settlement waiting its turn in the build workers no longer makes the page give up on the workers and build everything itself (which made arriving slow and every frame heavy); the next random city is built ahead only once the one you are in is finished.

## v10.25 — Cheaper shadows (2026-11-09)
- Plants' shadows no longer sway, so the shadow maps are kept between frames instead of being drawn again every frame for the plants; the nearest shadow map is redrawn less often as the sun moves.

## v10.24 — Suzhou's halls, lattices and the map's cards (2026-11-09)
- Suzhou's halls get their real lattice patterns (cracked ice, step-by-step brocade, lantern frame, swastika fret, crab-apple) over glowing paper, solid plaster and board walls where the halls had them, bargeboards with the hanging fish, kerbed platforms with steps, beauty's-rest benches by the water, a rebuilt stone boat and a new arrival view across the pond to the Hall of Distant Fragrance; the halls and the study are furnished inside, with boat-canopy ceilings, screens, lanterns and the residence courts' vats, drums and screen wall.
- On the globe map a click on a settlement opens its card (introduction, main sights, Go); the Taihu stones are lighter on the GPU.

## v10.23 — Suzhou's town and garden water (2026-11-09)
- The canal town is rebuilt with varied houses (one to four bays, courtyard houses and gate towers, horse-head and Guanyin-hood gables, plank shopfronts, verandas over the water, weathered plaster), six trades of open shops, lit windows and lanterns at night, and lanes running on to the edge of the city.
- In the garden: pierced and wrinkled Taihu stones, stone revetments along every shore, denser lotus with flowers and pods, water lilies, pebble-mosaic courts, willows along the canals and moss and mondo grass under the trees.

## v10.22 — Suzhou's north, cards, smoother first sight (2026-11-09)
- Ming Suzhou gains the Bao'en Temple pagoda, its temple court and a stretch of the city wall with land and water gates; settlement cards are written for all 57 built settlements; figures get a proper crossed collar, aprons and the Ming square cap.
- Every instanced mesh's shader is now built before it is shown, instead of in the frame that first draws it (which made hitches of up to half a second when turning or flying).

## v10.21 — Suzhou benchmark (2026-11-09)
- ?bench=suzhou measures Ming Suzhou (by the pond, along the canal street, inside the main hall); every leg first waits for steady frames and reports how long that took.

## v10.20 — Fixed tour order (2026-11-07)
- ?tour=a,b,c sets a fixed tour order (used by the promo recorder); the tour records the current settlement in window.__tourLeg.

## v10.19 — Capture mode (2026-11-07)
- A ?capture mode for making films: every frame advances the world by exactly 1/30 s whatever the machine's real speed, and each drawn frame can be handed to a recorder, so a recording plays back smooth.

## v10.18 — Clean jumps (2026-11-07)
- Jumps no longer leave the Travelling notice behind: travels run one at a time and nothing of a finished one can show it again. The view now goes dark before anything moves, so the next place is never glimpsed first, and the notice appears only if a jump takes a while. The plants round the next settlement's arrival are prepared ahead along with its buildings and ground. The tour no longer slows and turns at the end of each settlement: it flies on at its pace into the jump.

## v10.17 — Level tour (2026-11-07)
- The tour flies level: its line takes the highest roof within about 90 m either side along the way, so it no longer bobs between roofs and lanes, and climbs or descends gently only where the town really rises; the in-flight safety lift now acts only in an emergency.

## v10.16 — Preload fixes (2026-11-07)
- The ground built ahead for the next settlement is no longer thrown away by the tile cache before you get there, and the first settlement of the random order is built ahead from the moment the world opens.

## v10.15 — Ground preloaded too (2026-11-07)
- The jump to the next settlement of the random order is quicker: besides its buildings, the ground round its arrival view is now built ahead in the background (it was the 4-second wait that remained).

## v10.14 — Tour: M and a gentler line (2026-11-07)
- During the tour, M opens and closes the map without ending it (Esc closes the map too). The tour's height glides over the roofs in a gentle line, ignoring their small ups and downs, while still never touching them.

## v10.13 — Random order, preload (2026-11-07)
- Random city and the tour now share one shuffled order of all settlements (no repeats until every one has been visited). R works anywhere, without opening the map; during the tour it skips to the next settlement and the tour carries on. The next settlement in the order is built quietly in the background, so the jump to it is almost instant. The loading screen's controls explain Random city and the Tour, on phones too.

## v10.12 — Smooth tour (2026-11-07)
- Within a settlement the tour never jumps or jerks: its height follows the roofs from a dense survey of the ground and buildings along the loop with clearance, climbing and descending gently and never dipping below them; turns are eased; the gaze lifts if something stands close ahead. Stopping the tour leaves you exactly where you are, floating if you were in the air.

## v10.11 — Buttons, tour, phones (2026-11-07)
- The map's Random city and Tour buttons now look like buttons (filled, with an icon, a pointer and a press). Sound, language, the corner map and its zoom no longer end the tour - only input on the world itself or a key does. On phones a double tap no longer zooms the page.

## v10.10 — Closer tour (2026-11-07)
- The tour flies lower and closer - just over the roofs - and makes one even loop round the landmark in a minute, at about half the earlier speed, looking steadily ahead and a little in toward the landmark.

## v10.9 — Flyover tour (2026-11-07)
- The tour lifts off smoothly from where you stand - straight up at first, then leaning out - and flies low over the whole town along a winding route that passes the landmark, looking ahead and down, about a minute a settlement.

## v10.8 — Aerial tour (2026-11-07)
- The tour is now an aerial overview: at each settlement it stands a moment at the arrival view, rises smoothly over the town and circles once round the landmark so the whole place is seen, about a minute, then flies on to the next in a shuffled order, without end. Nothing is shown while it runs; any key, click or touch stops it.

## v10.7 — Brisker tour (2026-11-07)
- The tour now takes one brisk loop through each whole settlement - past all its viewpoints and around its landmark at a running pace, gliding a little above the ground where a wall bars the way - with no wait on arrival, then moves on. Only Esc stops it; a small pill at the top says so.

## v10.6 — Tour (2026-11-07)
- Every settlement's name now stands fixed beside its dot on the map, in a crisper small type with an outline, the current one in blue. A Tour button (or T) sets off on its own: from the nearest settlement it shows the arrival view, then walks slowly between the place's viewpoints, and after about a minute travels on to the next in a shuffled order, without end; any key, click or touch hands control back.

## v10.5 — Controls, map, random city (2026-11-07)
- The loading screen lists the controls (walk, look, run, fly, cruise, map, random city; touch gestures on phones). The map's labels no longer pile on each other: where settlements crowd, the nearest keep their names and the rest show as dots that name themselves on hover; the list is grouped by region and sorted by date. A Random city button (R with the map open) takes you to a settlement chosen at random.

## v10.4 — Smoother (2026-11-07)
- Fewer stutters and a lighter frame: the buildings' shadows are kept and redrawn only when the sun or the view has moved enough, with only moving things drawn each frame; the picture's resolution steps down a little when the graphics card is behind and back up when it has room; the first visit picks its quality from the frame rate; shaders are prepared before things appear, plants and new buildings are put in over several frames, and a hall's reverberation is worked out off the main thread. Beijing's marble balustrades, posts and dragon spouts are rebuilt lighter. With ?perf, any frame over 50 ms is logged with what took the time (palace.hitches).

## v10.3 — Parallel work written down (2026-11-07)
- How the work runs with many agents in parallel is now written in docs/parallel-work.md and the brief every agent gets in docs/agent-brief.md.

## v10.2 — Arrival views checked (2026-11-07)
- Every settlement's arrival view was looked at and the poor ones moved: Giza now shows the Great Pyramid whole across the plateau, Florence the dome, nave, front, campanile and Baptistery together, Isfahan the dome beside its portal, Conques the west front and tympanum, Khajuraho the Kandariya's cluster of spires, Himeji the whole keep, Sydney the Opera House across open water with the Bridge behind, New York the Empire State whole down Fifth Avenue, Muscovy, the Suleymaniye, Foguang and Tongariki framed whole. Kilwa's mosque columns are dressed coral. An explicit ?weather= now holds every region (the closest state where a region lacks it).

## v10.1 — Lighter shadows, sealed rooms (2026-11-07)
- Smoother again: shadows are cast by size - small things only into the nearest shadow layer, middle-sized into the first two, only big masses into the farthest - and each layer stops just past its own range. Standing in a closed hall (the Sainte-Chapelle's upper chapel, Hagia Sophia, the crossings of Florence and St Peter's), what lies far outside is not drawn. Wrought-iron railings are drawn within 150 m, the simplified versions of things are made off the main thread. The Sainte-Chapelle's upper chapel falls from 3.6 M to 2.3 M triangles a frame, Barcelona from 9.4 M to 5.9 M, Teotihuacan from 9.5 M to 5.3 M.

## v10.0 — Water where it belongs (2026-11-07)
- Water across the planet is right now: the sea meets a settlement's flat ground exactly at its rim, so coasts, rivers and harbours sit at their level and boats float on them. Kilwa's and Rapa Nui's seas no longer sink away from the shore; the Nile at Edfu, the Yamuna at Agra, Tenochtitlan's lake, the cenote at Chichen Itza, Rano Raraku's crater lake, the Maori lake and Borgund's river are drawn at last; the Conques gorge, Jerusalem's valleys and Stonehenge are no longer flooded by the sea; Amsterdam's ships float on the IJ.

## v9.99 — Indoor light, corrected (2026-11-07)
- Every baked interior has been re-baked after a fix in the light baker, which had been taking the wrong surface's colour (and the wrong glass's transmission) at almost every bounce; interiors now take their light from their own walls. New bakes: the Great Pyramid's passages and King's Chamber, San Marco, St Basil's, the Empire State lobby, the Sydney Concert Hall. 44 landmarks are baked, all current.

## v9.98 — Fewer triangles (2026-11-07)
- Smoother in the heaviest places: big merged meshes are cut into 128 m cells so what is out of view is skipped again; fine repeated pieces (balustrade posts, brackets, capitals) are simplified beyond 60 m and cast simpler shadows; thin bars are drawn within 100 m; street life is simplified beyond 50 m. Triangles per frame fall by about a quarter overall (Beijing 14.7 M to 9.0 M, the Maori pa 18.9 M to 4.6 M, the Sainte-Chapelle 4.6 M to 3.6 M).

## v9.97 — Fixes (2026-11-07)
- Venice's canals, basin and lagoon now hold water (they were dry, with boats hanging over their beds). Flames glow yellow to orange instead of pale cream. The dark spikes inside the Sydney Concert Hall are gone. Standing in a gap between a building's rooms no longer switches the indoor haze and exposure off. Kaifeng's signboards read the right way; Beijing's lanes stop at the moat street; Knossos' frescoes no longer flicker. Every part of the scene is now compiled before it shows (some, like the maquis, had silently failed to draw).

## v9.96 — Angkor, Djenne, Lalibela, Granada (2026-11-07)
- Angkor: the eight bas-relief galleries told by subject, the towers' gilded lotus crowns, Zhou Daguan's market of women on mats, an elephant and a palanquin on the moat road, sugar palms with tappers' ladders. Djenne: a year's rain worn into every mud-brick face, clay soaking for the replastering, ladders and baskets at the mosque. Lalibela: the tuff's layers and the masons' ledges in every cut face, drainage channels, the pools in Bete Maryam's court. Granada: star-tile dados and the Nasrid shield in the palaces, the muqarnas niches of the Myrtles, courtiers and envoys; Albaicin patio houses with porticoes and viewing towers, cisterns with women filling jars. Street life keeps clear of each arrival point; guards carry spears, not porters' loads.

## v9.95 — Jerusalem and the modern cities (2026-11-07)
- Jerusalem: the Dome of the Rock's mosaic trees in every spandrel and the gold-on-turquoise inscription band, the Rock remade with its cave beneath, every courtyard house rebuilt with cisterns, ovens and stairs, four houses to enter, pilgrims. New York: the Empire State lobby to walk into, a diner and a walk-up flat, soot on the fronts, people waiting at the corners. Sydney: the Concert Hall opened inside with its stage, rings and stalls, a salt band on the sea wall, passengers on the ferry. Barcelona: the Mercat de la Concepcio of 1888 with its stalls, grime and rain streaks on the Eixample fronts.

## v9.94 — Amsterdam, Muscovy, Borgund, Edo (2026-11-07)
- Amsterdam: canal houses to walk into - marble halls, box beds, Delft tiles, paintings and maps; painted gable stones, door cases, lighters on the canals. Muscovy: St Basil's central church hollow up into its tent, with its iconostasis and candles; furnished izby with their stoves and icon corners; sledges and pedlars; the izby's roofs turned the right way. Borgund: carved masks and beasts on the staves; each farm's stue open, with its hearth, benches, loom and high-seat posts. Edo: machiya shops open with noren and goods, a samurai reception room with armour and scroll, a palanquin, pedlars.

## v9.93 — Venice, Florence, Baroque Rome, Versailles (2026-11-07)
- Venice: San Marco opened inside - five domes on pendentives in gold mosaic, marble walls, the iconostasis of 1394, the Pala d'Oro; stone quay walls with their weed and tide bands along every canal; the timber Rialto bridge of 1458 with its shops and lifting span; the Rialto market; a traghetto. Florence: a painter's and sculptor's bottega to walk into, the dyers' yard on the Arno. Baroque Rome: coaches, sedan chairs, pilgrims and beggars; Bernini's steps worn. Versailles: orange trees in their boxes, gardeners, gilt and hired sedan chairs, coaches.

## v9.92 — Baked light everywhere, later China, the Americas, Islamic cities (2026-11-07)
- Baked indoor light for every landmark with an interior (39 bakes; some to be refreshed after this wave's changes). Beijing: the palace beams painted in hexi caihua with Qing bracket sets, the Temple of Heaven with its three-coloured roofs as c. 1700, a furnished courtyard house, camel strings and Peking carts. Suzhou: a scholar's study after Wen Zhenheng, penjing, inscribed boards. Hangzhou: the Kaihua temple hall furnished, boatmen on every boat. Lhasa: murals and a chapel with a great prayer wheel and butter lamps. Teotihuacan, Tenochtitlan, Chichen Itza: rooms opened and furnished, farmers' houses on the chinampas, the Platform of Venus, a ball game; Machu Picchu: lichen, a chaski post, tree ferns. Isfahan, Istanbul, Cairo, Agra: courtyard houses to walk into, a coffee house, a Mamluk qa'a, caravanserais, enamelled mosque lamps, carpets, bazaar shops by trade.

## v9.91 — Greece, Rome, medieval Europe, early East Asia (2026-11-07)
- Knossos: the Procession Fresco, the Queen's bathroom, a potter's yard. Athens: Simon the shoemaker's house with its andron to walk into, Kimon's plane trees. Rome: the Pantheon's bronze roof truss, an atrium house with a thermopolium, a litter with its bearers. Constantinople: Hagia Sophia's ambo after Paul the Silentiary, a procession with the emperor and the patriarch. Stonehenge: freshly dressed white sarsens with tooling and lichen on the crust, the midwinter feast at Durrington. Conques: carved capitals, the dressed altar and the treasury beside Sainte Foy. Paris: the Sainte-Chapelle's gilt arcade, money-changers on the Grand Pont. London: terrace houses to enter with a Victorian parlour, costermongers, a crossing sweeper; the terraces now back to back as built. Foguang: the Tang mural and the donors' portraits. Byodo-in: Amida's lacquered dais, courtiers across the pond. Nara: the eye-opening ceremony of 752. Kaifeng: a grain boat unloading, the tax office.

## v9.90 — Africa, Mesopotamia, the Levant (2026-11-07)
- Great Zimbabwe: daga houses to walk into, furnished, cattle in kraals, coast trade goods. Kilwa: the Great Mosque's inset porcelain bowls and carved mihrab, coconut palms and baobabs, ivory and dhows on the beach. Edfu: painted reliefs in the inner halls, offering tables, priests censing. Giza: the workers' houses rebuilt and furnished, bakeries and brewers, a block hauled on a sledge, barges and skiffs; the walk reaches the King's Chamber again. Ur and Babylon: houses to enter, furnished room by room, markets, scribes, donkeys and caravans; Nebuchadnezzar's glazed inscription; reed layers in the walls. Persepolis: the bull capitals carved, the Treasury furnished, an archive of tablets. Petra: the garden and pool of Aretas IV with its island pavilion, a triclinium with diners and musicians, a camel caravan.

## v9.89 — Light in the air (2026-11-07)
- Inside, sunbeams now show as shafts of light in dust; stained glass throws coloured shafts down to its pools on the floor; temples hold incense haze by tradition (thick in Buddhist, Hindu, Egyptian and Orthodox halls, light in mosques); the nearest lamps and lanterns light the walls round you and flicker; water shows the moon's glitter path at night.

## v9.88 — Fewer draw calls (2026-11-07)
- Smoother: once a settlement has loaded, its unchanging parts are merged into one mesh per material and per repeated shape, town tiles are batched, and street life uses one mesh per shape; draw calls per frame fall by about a third on average (Barcelona 1530 to 560, New York 1330 to 604). Leaving a settlement now frees its buildings' memory.

## v9.87 — Seoul, c. 1888 (2026-11-07)
- Joseon Seoul is now c. 1888, after Gyeongbokgung's rebuilding: Gyeonghoeru as rebuilt in 1867 on its 48 granite pillars, with its island, balustrade and bridges; the Hyangwonjeong pavilion on its lotus pond with the Chwihyanggyo bridge; Geoncheonggung; Amisan's terraces with their patterned chimneys; the licensed shops of Jongno and the bell pavilion; about 150 people in white coats, black hats and green head-cloaks, porters with A-frames, oxen with brushwood; hanok with papered doors, verandas and jar terraces.

## v9.86 — Weather of each place, seasons (2026-11-07)
- Each place now has its typical weather: monsoon downpours over Angkor, snow at Borgund and in Muscovy that whitens ground and roofs, harmattan dust over Djenne, morning mist on West Lake, fog on the Thames, haze and khamsin at Giza, morning mists at Borobudur, Machu Picchu and Venice. Mist lies low on ground and water; dust and fog veil the sky. The open country follows the season of your visit: straw grass in autumn, russet and bare broadleaf forests, a lower snow line and white northern lowlands in winter. ?weather= and ?season= hold a weather or season.

## v9.85 — South Asia and Java (2026-11-07)
- Khajuraho: Kandariya with all 84 spires, carved porch doorways, lamps, bells and garlands, priests, pilgrims, flower sellers and cows. Sanchi: relief scenes along the gateways' architraves and on their posts, garlands and lamps, planting on the summit. Madurai: the Pudhu Mandapam with its Nayaka kings, four-armed gods on the gopurams, jasmine sellers. Borobudur: the 32 guardian lions, lamps and flowers.

## v9.84 — Life, sound, Oceania and North America (2026-11-07)
- Porters with loads (sacks, bundles, the Korean jige, yokes, carrying poles, head-loads), sweepers, people on stools at their doors, laundry strung across the lanes of Venice, Rome and Cairo, sellers on ground mats, pigeons and turkeys. Each hall now rings with its own reverberation, worked out from its volume and materials; rain sounds on the roof you stand under; birds, insects and animals by place; bells, drums and the call to prayer at their hours. Taos: a furnished room, worn plaster, turkeys. Cahokia: thatch, four furnished houses, chunkey players. Rapa Nui: weathered moai, stone-mulched gardens, a house being rethatched. Maori pa: carved bargeboards, eel pots, kuri.

## v9.83 — Wave 9 finished (2026-11-06)
- Chichen Itza's Temple of the Warriors opened, with its painted procession and Atlantean altar, and offerings at the Sacred Cenote; Lalibela's Bete Medhane Alem and Bete Maryam hollowed, with deacons and pilgrims; the Great Pyramid's interior from the north entrance up the Grand Gallery to the King's Chamber; Amsterdam's Town Hall vestibule, Vierschaar and Burgerzaal; Machu Picchu turned the right way, with its walls, storehouses and people; the Generalife's hedges, jets, stucco and people; Sydney's wharves peopled; market goods, water jars, handcarts and barrows per culture.

## v9.82 — Wave 9 merged (2026-11-06)
- The Generalife on its hill; Djenné facades and the landing; Teotihuacan and Tenochtitlan shrines opened; Falqués bench-lamps, the Sixth Avenue El, Sydney's sea wall; Ivan the Great, the Archangel and Annunciation; Borgund's dragons and portal; dance poses, musicians, cats, ducks, geese, elephants with howdahs; light baked for ten landmarks in their settlements.

## v9.81 — Seam fix (2026-11-06)
- Fixed the line across the middle of the screen with the lower half darker: half-resolution ambient occlusion picked the farthest of four depth texels under the reversed depth buffer.

## v9.80 — No seam across the middle of the screen (2026-11-06)
- The scene pass writes its view normals for the ambient occlusion (one more target in the same draw); GTAO rebuilding them from the reversed depth buffer had left a seam across the middle row of every view, the lower half darker.

## v9.79 — The Lotfollah dome inside; the Taj's screen and bazaars (2026-11-06)
- Sheikh Lotfollah's chamber inside: the bent passage, lapis and marble walls, eight cable-outlined arches with script bands, squinch hoods, the windowed drum and the buff dome with twelve rings of lemon medallions round a sunburst, the muqarnas mihrab; the Qeysarieh portal's Sagittarius tile panel; horses and people on the square; the Taj's octagonal pierced-marble screen with inlaid frames and kanguras round Mumtaz Mahal's cenotaph; the forecourt's bazaar streets of cusped verandahs with gates; goods, keepers, buyers, horses and boats on the Yamuna.

## v9.78 — Athens: the Theatre of Dionysos, the Odeion, the houses (2026-11-06)
- The Theatre of Dionysos of about 410 with its polygonal wooden seating on the slope, the orchestra with its altar and the wooden skene with painted panels, the stoa and the Older Temple behind; the Odeion of Pericles with its ninety columns and hipped roof; on the Acropolis the Brauronion, the bronze Trojan horse, the Chalkotheke with its armour, the Lemnian Athena, stelae and the Mycenaean wall; every house given a court wall, framed door, shuttered windows and plaster gables, those by the ways with a herm at the door and an altar, well-head and jar in the court.

## v9.77 — The Süleymaniye inside; the Partal and the Rauda (2026-11-06)
- The Süleymaniye's square prayer hall: four piers, great arches, pendentives with script roundels, the 32-window drum, the painted dome, semidomes and tympana on red granite columns, domed aisles, the muqarnas mihrab, Iznik panels and coloured-glass windows of the qibla wall, the marble minbar, the sultan's loge, the muezzins' platform, the great low lamp rings and carpets; Granada's Partal with its portico, pool and the Tower of the Ladies, the Rauda's mausoleum and garden of tombs, the Alcazaba's keep and Torre de la Vela with the military quarter, houses of the medina inside the walls.

## v9.76 — The Iron Pagoda's glazed skin; tea houses (2026-11-06)
- The Iron Pagoda clad in moulded glazed bricks (seated Buddhas in niches, rosettes, flying figures with lions, arched framed openings, glazed bracket sets); the Kaibao gate hall's two clay guardians; horizontal name boards over shop fronts in Kaifeng and Hangzhou; tea houses with landscape scrolls, plum vases, braziers, kettles and black bowls, potted pines and customers; Buddhas on hexagonal thrones with altar tables and carved bases in the Liuhe Pagoda's chambers and corridors.

## v9.75 — Angkor's open sanctuary; Borobudur's Buddhas and reliefs (2026-11-06)
- Borobudur's Buddhas in framed niches with kala lintels and mudras by direction, the latticed stupas' Buddhas teaching, relief panels with composed scenes on the walls and the balustrades' inner faces, devotees, monks and pilgrims, the monastery's life; Angkor Wat's central sanctuary opened to the four quarters with the eight-armed Vishnu, naga balustrades on columns rising into nine-headed fans, lions at the causeway, wooden coffered ceilings under the gallery vaults, quarter-vaulted half-galleries, Brahmin priests, dancers and musicians on the Terrace of Honour, devotees with offerings.

## v9.74 — Throne halls of Beijing and Seoul; Gyeonghoeru of 1412 (2026-11-06)
- A shared throne module with carved dragons: the Hall of Supreme Harmony's throne at its published size on its dais before the seven-leaf screen, luduan, enamel elephants, cranes, gilt dragon columns and the dragon caisson; the Halls of Central and Preserving Harmony furnished; Geunjeongjeon's red throne, canopy and three-leaf sun-moon-five-peaks screen; Gyeonghoeru as Taejong's pavilion with its 48 dragon-carved stone pillars; Beijing's courtyard houses with goldfish jars, pomegranates and chrysanthemums; Seoul's court in session at the rank stones, with guards at the gates.

## v9.73 — Esagila and the Euphrates; Persepolis' wall and delegations (2026-11-06)
- Esagila at Koldewey's size with its towered gates, court of altars and Marduk's gold-sheeted cella with the golden throne, table and image; Etemenanki's summit temple in blue glaze with Herodotus's couch and table; the Euphrates bridge on boat-shaped piers; the east-bank quay wall with towers; round hide boats; Babylonians, boatmen, porters and priests; Persepolis' mudbrick fortification with towers along the east edge and up the slope; guards with pomegranate spears at the gates; five delegations with ushers, gifts and animals walking to the Apadana.

## v9.72 — Street dressing turned with New York; seated poses; Māori dress; the kneeling Doge (2026-11-06)
- Generic street dressing reads lots inside turned elements (New York's benches, crates, stalls and figures back, aligned with the 29° grid); distinct ids for generic life plans; new seated poses on steps, on the ground and seiza, used where people sat on chairs that weren't there; a Māori dress kit (flax rāpaki, cloaks, topknots with bone combs); Madurai's temple elephant on the shared model with ash stripes, bell and anklets; Doge Barbarigo kneeling before the lion on the Clock Tower.

## v9.71 — Showroom: game lighting, 68°, any size, site views (2026-11-06)
- The showroom serves its items as JSON (any list size), lights with the game's renderer and climate (metals and gilding read as in game; --light simple for speed), uses the game's 68° field of view, renders real settlement views from a pose or the arrival in 2–4 minutes (--site, --at, --arrival, nearby elements only), and can build the viewer's welded geometry (--weld).

## v9.70 — Nineteen new materials (2026-11-06)
- Tin-mercury mirror glass in the Hall of Mirrors, maroon cloth for Lhasa's monks, africano marble in St Peter's, Prussian blue on Big Ben's dials, green leather on the Commons benches, rough lime plaster and coral rag at Kilwa (and coral_plaster without coursing), carved pietra serena and Elba granite in the Mercato Vecchio, white and yellow sandstone in Petra's bands, chalk at Stonehenge, coral and obsidian eyes on the moai, fibre rope, flax leaves at the pā, dull aluminium on the Empire State Building, light concrete and brush box at the Opera House.

## v9.69 — The Palace of Westminster inside (2026-11-06)
- Westminster Hall's south arch opened to St Stephen's Porch; St Stephen's Hall with its statesmen and stained glass; the Central Lobby under its mosaic vault with the chandelier, sixteen sovereigns and Poynter's St George, the Central Tower over it; the Commons and Lords corridors and lobbies with Ward's paintings and the Brass Gates; the House of Commons (green benches, Speaker's chair, Table and mace, galleries, the Ladies' grille); the House of Lords (red benches, Woolsack, the gilded throne and canopy, barons in niches, frescoes, heraldic ceiling); the Great Clock's opal dials with gilt surrounds and the Latin prayer.

## v9.68 — Versailles: the Hall of Mirrors and the Grand Apartment (2026-11-06)
- The garden block opened inside; the Hall of Mirrors with 17 windows facing 357 mirrors, Rance pilasters with French-order capitals, trophies, the painted barrel vault, chandeliers, parquet and the silver furniture of the 1680s; the Salons de la Guerre (Coysevox's relief) and de la Paix; the King's Grand Apartment in its enfilade (Apollo's silver throne, Mercury's bed, Mars, Diana, Venus with Warin's statue); the Ambassadors' Staircase with its fountain and painted Parts of the World; the Grand Canal ending in a stone landing with steps, quay and boats.

## v9.67 — Constantinople's Chalke and Senate; Jerusalem's walls and Umayyad palace (2026-11-06)
- The Chalke gate with its gilded bronze roof, domed bay, gold mosaic vaults and the mosaics of Justinian, Theodora and Belisarius; the Senate house with its six-column porch and statues; the Augustaion's porticoes opened; the Mese's roofed porticoes with shops; the Forum of Constantine's two-storey ring and arches; 6th-century street life; Jerusalem's Herodian retaining walls with margined blocks and Umayyad courses, the Double, Triple and Golden Gates, al-Walid's palace with its court, reused columns, cistern and bridge to the Haram, the pillared building, people.

## v9.66 — Wutai, Uji and Sanchi, second pass (2026-11-06)
- Foguang's red-lacquered ping'an ceilings and oil lamps before the Buddhas, monks' quarters, pilgrims on the stairs; the Phoenix Hall's mother-of-pearl canopy with its openwork inner canopy and mirror, the 66 ceiling mirrors, raigō paintings on the walls and doors, the Byōdō-in bell tower, fishing weirs and boats on the Uji, travellers and an ox cart on the bridge; Sanchi's Stupa 2 with its carved medallion railing and L-shaped entrances, Temple 40's hall of fifty pillars, monks and pilgrims.

## v9.65 — The Potala as one body; Shöl's courtyard houses (2026-11-06)
- Joint blocks close the V-notches between the Potala's battered masses (46, carrying roof, frieze and coping on to the higher walls); windows skip faces covered by stairs and neighbouring masses; the zigzag stairs bedded into the wall and the ground; Shöl's houses as two-storey courtyard houses with galleries, gates, roof-corner flag bundles and incense urns; the Shöl printing house with its woodblock racks and printers' benches; pilgrims with prayer wheels walking the circuit clockwise, monks in the Deyang Shar and on the roofs.

## v9.64 — Florence: room to build; Palazzo Medici, the Mercato Vecchio, Santa Maria Novella (2026-11-06)
- Florence's houses re-tiled in 150 m tiles (1489 → 875 meshes, half the draw calls); the Palazzo Medici with graded rustication, great cornice, the open corner loggia, shops and the court with tondi, sgraffito and Donatello's David; the Mercato Vecchio with the column of Abundance and the Dovizia, the market hall and its counters; Alberti's front of Santa Maria Novella with avelli, striped pilasters, the Rucellai sails, the rose, the inscription and the left volute only inlaid.

## v9.63 — St Peter's in marble (2026-11-06)
- St Peter's nave in polychrome marble: fluted proconnesian pilasters with gilt capitals, pier faces with Innocent X's medallions held by putti, coloured-marble niches and panels, reclining Virtues on the arches, the inlaid floor with its roundels and porphyry disc, the bronze St Peter, the tombs of Urban VIII and Paul III; the church raised on a travertine socle with three flights of front steps and its sagrato; the transepts opened into coffered apses.

## v9.62 — New York at 29°; arrivals re-checked (2026-11-06)
- New York's grid turned 29° as Manhattan's is (a turned element rotates geometry, instances, lights and obstacles exactly; floors become strips), its arrival with it; every arrival surveyed with a new view-check script (rays over the view cone, nearest hits, the landmark's offset): Borgund, Machu Picchu (now from the saddle to Huayna Picchu), Kilwa, Barcelona, Isfahan and Tenochtitlan re-aimed.

## v9.61 — The Palais de la Cité and the Sainte-Chapelle (2026-11-06)
- The Sainte-Chapelle's flanks with framed upper windows, crocketed gables and pinnacled buttresses, the cornice and openwork balustrade, the lead roof with its fleur-de-lis crest, the archangel and the flèche, spherical-triangle windows below, the stair with arcaded parapets; the king's gallery to the Grand-Salle with its twin naves and roses; Tour Bonbec, Tour César and Tour d'Argent on the quay; the walled Barillerie side with its gate; the stone quay with water stairs and boats; the king's garden with raised beds, arbour, well and orchard; the unsourced east hall removed.

## v9.60 — Figures: dress and poses; elephants (2026-11-06)
- The figure library gains loincloth, shendyt and sheath dresses, bare chests, broad collars and wigs; kneeling, cross-legged, praying, pulling, staff, rowing and punting poses (combinable with arms); a child on the hip; a detailed Asian or African elephant with tusks and caparison; regional dress defaults for Egypt, South and Southeast Asia, the Americas and the Pacific, with Ur, Knossos and Great Zimbabwe overrides; boat crews pole their boats.

## v9.59 — Ur's shrine and harbour; Giza's mastaba streets; Edfu's ceilings; Durrington (2026-11-06)
- Ur: plain stairs in mud brick, the House of Nanna on the summit (towered entrance, cella with the crescent standard), the upper stages set back so the shrine is reached, Sumerian reed boats with horned ends, the harbour quay; Giza: mastabas re-laid on north–south streets with stelae and mud-brick chapels, funerary priests, offering bearers, bakers, painted relief registers and star ceilings in the temples; Edfu: the gate's winged disc at its true span with lintel and jamb reliefs, the granite naos of Nectanebo II, astronomical ceilings in both hypostyles, the Nile quay with barges and porters; Stonehenge: the Southern Circle's five timber rings, the Durrington avenue, long and bowl barrows.

## v9.58 — Florence's Baptistery and Orsanmichele; Venice's Clock Tower; St Peter's (2026-11-06)
- The Baptistery in white and green marble with Ghiberti's gilt Gate of Paradise and the two quatrefoil doors; Orsanmichele with its fourteen guild tabernacles as about 1480; Venice's Clock Tower of 1499 with its dial, Magi doors, lion and giants; the old Procuratie after Bellini; the Piazzetta's lion and St Theodore on their columns; St Peter's front by Maderno with the Loggia of the Blessings and its inscription; St Peter's walkable inside: coffered nave, crossing piers with saints, the dome with its inscription, Bernini's baldacchino and the Cathedra Petri.

## v9.57 — Rapa Nui's walking moai; the pōwhiri (2026-11-06)
- Coral and obsidian eyes on the Tongariki moai; a moai walked upright by three rope teams along its road from the quarry; plank canoes with fishermen; bananas in the manavai; people on the plaza; at the pā a pōwhiri before the chief's house (elders on the paepae, the caller, the visitors at the gate, the challenger with taiaha and dart), a hāngī with an open and a covered oven, weavers and flax, fish racks, a waka being hollowed, warriors on the fighting stages.

## v9.56 — El Castillo's stairs; the Ball Court; the Empire State Building (2026-11-06)
- El Castillo's stairs as solid masses outside the tiers at 45° (no ledges through the treads), platform stairs with real treads; the Great Ball Court's slanted benches with the decapitation reliefs, carved rings and the Temples of the Jaguars; El Caracol; a market of mats south of the Thousand Columns; Knossos' West Magazines with pithoi, the theatral area after Evans, the paved Royal Road, town houses after the Town Mosaic; Conques' bridge over the Dourdou; the Empire State Building with its setbacks, spandrels, entrance and mooring mast; the Sixth Avenue El with stations; Grand Central's 42nd Street front and the Park Avenue viaduct; shop fronts, newsstands and tenement yards; Sydney's Rocks terraces and bond stores, the Harbour Bridge's trusses in true proportion with the 1973 deck, Circular Quay's wharves with gangways, the Opera House's shell undersides and northern foyers.

## v9.55 — Westminster Hall; Versailles' Marble Court (2026-11-06)
- Westminster Hall in its true section with Herland's thirteen hammerbeam trusses, carved angels, traceried windows, the north front and St Stephen's Porch, enterable; hansom cabs, knifeboard omnibuses, gas lamps, paddle steamers, lighters and a floating pier; terrace houses removed from inside the hall and New Palace Yard; Versailles' Marble Court in its U plan with the marble paving, brick-and-stone fronts with busts on consoles and gilded balconies, slate mansards with gilt cresting, the paired red marble columns and the clock pediment with Mars and Hercules, the gilded railings of the Royal Court and forecourt.

## v9.54 — Ming wall gates open; Suzhou's garden (2026-11-06)
- Ming wall copings closed over gates so their passages are walkable (Suzhou, Seoul, Angkor and every wall gate); doorways no longer drawn filled in; plinths stop at gates; leaky-window bars given sides; Suzhou's garden: hanging fretwork under gallery and pavilion beams, gallery frames with leaky windows, zigzag granite bridges with landing slabs and rails, rockery paths among Taihu stones with a grotto, women washing at the public landings; the garden door moved off the back of the women's building.

## v9.53 — Borgund inside, Moscow's Red Square (2026-11-06)
- Borgund's arrival set on the ground; the stave church hollow and walkable (staves, knee-brace arcades, St Andrew's crosses, round openings, open roof, chancel with crucifix beam, apse, altar, font), dry-stone churchyard wall and lychgate, farm life; the Dormition Cathedral's interior with painted piers, the iconostasis tiers and the Monomakh throne; the Spassky and Nikolsky gate passages opened; the moat with its trestle bridges and booksellers; the stone trading rows of 1595, the Lobnoye Mesto, the Tsar Cannon.

## v9.52 — Welded geometry: 28% less memory; Machu Picchu, Taos, Cahokia (2026-11-06)
- Merged meshes welded (identical position and normal only) and indexed, normals packed to 16 bits, 16-bit indices kept 16-bit on the GPU: all sites 1297 → 935 MB with the same picture; Machu Picchu's stone canal and sixteen fountains, the Royal Tomb under the raised Torreón, the Sacred Rock with its wayronas, the Main Temple's niches and great stones; Taos' sunken kivas with pole palisades, the battered wall, log footbridges, mealing bins; Cahokia's charnel house on Fox Mound.

## v9.51 — Fifth wave: every place reachable on foot (2026-11-06)
- plan-check walks as the viewer's walker does; reachability fixed at Djenné (doors, roof stair), Kaifeng (monastery gate hall), Lhasa (ramps, Deyang Shar gate, Great East Hall, stairs to the Red Palace roof), Madurai (gopuram plinths, the Golden Lotus tank dug out), Persepolis (palace stairs, the Tachara and Hadish), Borobudur (stupas spaced off the axes), Isfahan (Ali Qapu's interior and music room), Himeji (a gate to the keep's court, every floor reached), Nara (gate steps), Paris (Sainte-Chapelle's porch eave), Cairo (a market street to Sultan Hasan); new: Djenné's Monday market, Kilwa's second suite and South Court vaults, Great Zimbabwe's Hill Complex and Valley Ruins, Kaifeng's shops, fortune tellers, ox carts and trackers, Liuhe's interior, Madurai's Ashta Shakti Mandapam, temple car and elephants, Khajuraho's platforms and Varaha pavilion, Petra's colonnaded street and Great Temple, Angkor's cruciform cloister, Isfahan's arcade shops, Nara's attendant bodhisattvas, Niō and deer, Himeji's Hishi gate, Uji's pebble shore and island, Notre-Dame hollow and walkable with its jubé, Paris's bridges with houses and mills, the Cairo Citadel's road, walls and mosque; Amsterdam's sledges, no stalls in ceremonial plazas, draw-wells by region.

## v9.50 — Stairs that can be climbed; material swaps (2026-11-06)
- The walker climbs stairs built over solid masses (the mass under a stair is cut back to its sides; roof-top cells lowered to the stair) and steps onto terraces and plinths within a step; Giza's mortuary temple door, causeway on the plateau into the valley temple, the valley temple on the valley floor with its quay; Machu Picchu's plaza banks and temple steps; footbridges into Isfahan's square; a side door and steps at Suzhou; stairs up Borobudur's round terraces; arrivals re-aimed at Lalibela, Granada and Barcelona. Materials applied: breccia, bitumen and red-glazed manes at Babylon, pietra dura stones and water jets at Agra, water jets and a 31.3 m Myrtles pool at Granada, Egyptian blue and fresco green at Athens and Knossos, muqarnas recesses in the Shah Mosque's court arcades.

## v9.49 — Petra's Siq in rock (2026-11-06)
- The Siq's walls as real sandstone: some seventy colour bands matched across both walls, worn grooves and ledges, cracks, inward lean closing overhead, flood-worn foot, fallen blocks; the cliffs joined round the square, the Outer Siq, the theatre and the valley, the Khazneh set in its recess; no stalls in the gorge; the Street of Façades with three crow-step tomb types; the theatre rebuilt with three tiers and a two-storey stage, moved off the walkway; the Palace, Corinthian, Silk and Urn Tombs standing on the valley floor.

## v9.48 — Hagia Sophia, the Pantheon, Sainte-Foy and Sanchi (2026-11-06)
- Hagia Sophia after Paul the Silentiary: the cross at the dome's crown, 80 lamps on the cornice, gilt-moulded marble cornices, porphyry spandrel discs, the silver chancel barrier with three doors, the silver ciborium over a gold altar, the lamp ring of silver discs; the Pantheon's eight aediculae with porphyry columns, the attic band, the bronze doorway with open leaves and lattice transom, the pediment eagle; Sainte-Foy's golden Majesty on its throne and the tribunes' twin arches; Sanchi's harmika railing and three-tiered parasol.

## v9.47 — Amsterdam's Dam (2026-11-06)
- The Dam paved in setts with bluestone kerbs and stone-edged gutters; the Waag with its great balances, porch roofs and city arms; the Damrak harbour with moored boats and quay houses; fish benches, goods sledges with horses and carters (sledges, not carts, as sources record), greengrocers, porters and burghers; the houses round the square turned to face it; house backs everywhere with framed windows, back gables, annexes, yard walls and privies.

## v9.46 — Kilwa: Husuni Kubwa on its headland (2026-11-06)
- Kilwa's ground in terraces with retaining walls and cliffs (the palace no longer runs off the plateau); Husuni Kubwa rebuilt: the audience court with niched walls and verandahs, the pavilion up nine steps, the sunken octagonal pool, private and domestic courts, the double suite, vaulted ranges, the South Court's 48 storerooms, the cliff stair to the beach mosque; coral-stone houses raised over the lanes with sunken courts, pole ceilings, niche walls with porcelain; the Great Mosque's doorways opened; walkable from the arrival (332,000 m², was 2,500).

## v9.45 — Teotihuacan and Tenochtitlan, second pass (2026-11-06)
- Teotihuacan's avenue rising plaza by plaza toward the Moon, the Palace of Quetzalpapalotl with its carved bird pillars and the Jaguars' patio murals, altars, censers and worshippers on the arrival plaza, the Great Goddess in the Moon Plaza; Tenochtitlan's House of the Eagles with its warrior benches and eagle warriors, the calmecac, the blue and ochre coatepantli serpent walls round the Templo Mayor, the precinct's enclosing platform, Ehecatl's round temple with its serpent-mouth door, the Temple of Tezcatlipoca, a causeway bridge.

## v9.44 — Barcelona's Nativity façade in 1910 (2026-11-06)
- The Nativity façade's three parabolic portals with their sculpture (the Charity trumeau, star, Annunciation and Coronation; Hope and Faith scenes), palm columns on turtle and tortoise, four broken-off towers in timber scaffolding; trams on the Passeig de Gràcia and round the cut corners with overhead wires, closed cars and open jardineres; hackney carriages; the Eixample's court gardens; plane trees in rows.

## v9.43 — The Süleymaniye külliye (2026-11-06)
- The four medreses with domed porticoes, chimneyed cells and dershanes, the arasta shops, the darüşşifa with its octagonal pool, the imaret's kitchens and bakery, the hamam with its 3×3 hot room and glass bulbs, the dar'ül-hadis; Iznik tiles in Hürrem Sultan's türbe.

## v9.42 — Third wave: materials, shared styles, tools and follow-ups (2026-11-06)
- New materials (soapstone, carved limestone, spotted dolerite, breccia, bitumen, water jets and foam, pietra dura, Iznik tile, mirror work, pāua, tukutuku, kōwhaiwhai, cast-iron plates, rough banco) used across ten sites; the shared figures, animals, stalls, carts and boats rebuilt with regional dress; vernacular houses with framed windows, real eaves and a Mamluk Cairo house type; ming roofs laid along their hips, scroll ridge ends, leaky windows, Taihu rocks, canal walls and landings; surface-check rewritten (streams, reports failed builds, fits big sites), showroom --inplace/--ground/--timeout, plan-check and walk-check for settlements; Foguang's Tang bracket sets and altar, the Dome of the Rock's walls, the Phoenix Hall's Amida, Sainte-Chapelle's west front; Tenochtitlan's calli houses, tecpan palace, tzompantli and ballcourt; Persepolis' lamassu, throne-hall door reliefs and traces of colour; Babylon's palace against its wall; the Hephaisteion, Agora stoas, Tholos and the Erechtheion's north court; the Taj's closed iwan recesses, garden and riverfront; the Court of the Myrtles, Comares and the halls round the Lions; Joseon white upper walls, dancheong and brackets, Beijing's corner towers and moat wall, the Potala's Deyang Shar, triple stair and banner, Bete Giyorgis' pit re-proportioned; Nara's deep eaves; rare street-life shapes merged indexed.

## v9.41 — Second parallel wave: 29 sites in detail (2026-11-06)
- Persepolis' bull capitals and Apadana stair reliefs, Petra's full Khazneh and sheer Siq, Isfahan's arabesque domes and Ali Qapu talar; Stonehenge's shaped sarsens, curved lintel ring, trilithons, houses and gathering; Jerusalem's Aqsa hypostyle, walls, Cardo and Holy Sepulchre; Kaifeng's woven Rainbow Bridge, lowering-mast boats, colour gates, sedans and camels, Liuhe's bracketed galleries and tide-day stands, Wutai's pillar and Zushi pagoda; Nara's square pagodas, bronze lantern and Rushana, Uji's phoenixes and timber bridge, Himeji's windows, shachi, kara-hafu and loopholes; Amsterdam's gabled canal houses, Westertoren, Town Hall and quays; London's Perpendicular river front, 1862 bridge, embankments and Abbey; Notre-Dame's portals, rose, Gallery of Kings and flying buttresses; Conques' Last Judgement; Versailles' garden front, Latona and canal life; the Signoria, Loggia and Ponte Vecchio; the Doge's Palace and San Marco's horses; Bernini's angels and St Peter's square; the Court of the Lions; the Süleymaniye's court, minarets and Hürrem's tomb; Cairo's minarets, mashrabiya fronts and sabil-kuttabs; Kandariya's clustered śikhara, Sanchi's torana figures and Ashoka capital, Madurai's gopuram crowns, the Taj's inscriptions, inlay and fountains; the Chrysler crown and 1931 streets, the 1910 Sagrada Família, Casa Milà and Batlló, the Eixample, Sydney's glass walls and ferries.

## v9.40 — Athens and Knossos in detail (2026-11-06)
- The Parthenon's two pediments of posed figures, all 92 metopes in high relief, the 160 m frieze procession, painted triglyphs and palmette eaves; the Propylaia rebuilt with Ionic hall, starred ceiling, five doors and Pinakotheke; Ionic temples given a true Ionic entablature; the Nike temple and its Victory parapet; the Erechtheion with its north porch and caryatids; bronze Promachos and a gold-and-ivory Athena Parthenos; Knossos' Throne Room with griffins and lustral basin, the West Bastion's charging bull, the Grand Staircase light well, the Queen's Megaron dolphins and the bull-leaping fresco.

## v9.39 — Mesoamerica in detail (2026-11-06)
- Teotihuacan's Avenue of the Dead as a run of sunken plazas crossed by red talud-tablero platforms with stairs and temples, the Moon Plaza lifted out of the ground, framed tableros, about 300 heads on the Feathered Serpent Pyramid, the Ciudadela's fifteen temples, apartment compounds with patios and porticoes; carved serpent heads and serpent columns, Chaac masks, the chacmool and warrior pillars at Chichen Itza; the Templo Mayor's painted twin shrines, Coyolxauhqui stone, beam bridges, dugout canoes and a market with sellers on mats at Tenochtitlan.

## v9.38 — Mesopotamia, Rome, Byzantium, the North, Beijing and Seoul in detail (2026-11-06)
- Babylon's paved Processional Way, glazed lion walls with rosettes, stepped battlements, Ishtar Gate rows of bulls and dragons, a walkable Southern Palace with the enamelled throne-room facade, Etemenanki's south stair; Ur's houses after Woolley, the cone-studded temenos terrace and gate towers; two-storey arcaded stadium facades, Ostia-type insulae with shops; the Hippodrome's carceres, obelisk, Serpent Column and kathisma, Hagia Eirene as a domed basilica, the columns of Justinian and Constantine and the Milion, the Mese rerouted; Borgund's open svalgang, turret, bell tower and log farm; the Kremlin's swallowtail merlons and tented towers, St Basil's arcade and kokoshniks, izby with horse-head ridges; the Forbidden City's carved balustrades, dragon spouts, lions, terrace bronzes, roof beasts and nailed gates; Gyeongbokgung's japsang, haetae and balustrades.

## v9.37 — Egypt, Angkor, Borobudur, the Pacific and the Potala in detail (2026-11-06)
- Edfu's falcons, pylon smiting reliefs, flagpole clamps and a real birth house; Giza's royal ship, sealed boat pits and bakeries; Angkor's redented lotus-bud towers, porticoes, bas-relief, balustered windows, devatas and libraries; Borobudur's 72 pierced stupas, crowning stupa, kala-makara gates, spouts and pilgrims; sculpted moai, fitted ahu, Rano Raraku quarry and hare paenga; the Māori pā's carved figures, chief's house, pātaka, waka taua and kūmara gardens; the Potala in stepped battered masses with Tibetan windows, pembe friezes, zigzag stairs and banners, Shöl walled with gates and pillars.

## v9.36 — Africa and the Americas in detail (2026-11-06)
- Djenné's arcaded prayer hall, ribbed qibla towers and roof vents; Kilwa's domed and vaulted mosque and sewn mtepe boats; Great Zimbabwe's tower dentelle, Eastern Enclosure birds and hill boulders; Lalibela's Aksumite windows, triple-cross roof and pilgrims; Machu Picchu's battered trapezoid-opening walls, Torreón and Intihuatana; Taos' vigas, roof hatches and racks; Cahokia's daubed palisade with round bastions, summit house and chunkey yards.

## v9.35 — The Shah Mosque's iwan (2026-11-06)
- Isfahan's great iwans (the Shah Mosque's portal and court iwans, Lotfollah's portal) have their muqarnas hoods: eight tiers of tile-faced cells stepping in from the springing to the crown, cream, lapis and turquoise by turns with white edges, a lapis crown panel; below, the iwan's walls lined with a lapis dado and a band of white letters on blue at the springing (tile_white).

## v9.34 — Babylon's lions; slower movement (2026-11-06)
- The lions of Babylon's Processional Way are redrawn: striding, one fore and one hind leg forward, the tail raised with its tuft, the jaws open, the ear; the yellow mane with its edge in tufts; a blue eye. Movement is slower at the owner's word: walking 2.6 → 2.0 m/s, running 6.5 → 5.2; aloft the horizontal speeds 12 + 0.3/m up to 160 → 9 + 0.22/m up to 120, and with Shift 24 + 0.6/m up to 300 → 18 + 0.45/m up to 240.

## v9.33 — Weathered garden walls (2026-11-06)
- Suzhou's long white walls (ming_wall with the white plaster) are weathered on both faces: a ragged band of damp and lichen rising above the plinth, rain streaks under the tiled coping, kept clear of the gates and leaky windows (plaster_damp, plaster_streak).

## v9.32 — A tavern and a joiner's workshop in Paris (2026-11-05)
- The two timber houses nearest Paris' arrival are open on the ground floor (house_timber takes open and use; openTimber): a wide door in the stone front with its leaves open, a step, flags, the beams overhead. The tavern: trestle tables with benches, jugs and cups, the hearth with jambs, hood and pot, casks on a stand, a shelf of jugs. The joiner's workshop: the bench with its vice and shavings, a half-made chest, a trestle, planks stacked, tools on a rail, a tool chest, shavings on the floor. Dossier noted.

## v9.31 — Village houses to enter (2026-11-05)
- The village houses of Tang Wutai, Nara, Heian Uji, Khajuraho, Sanchi and Conques can be entered: the three nearest each arrival are hollow (gabledHouse takes open; openGabled): walls with the door's way cut, the leaf open inside, a step, the floor and a ceiling of boards on beams, furnished by region — China: the kang with its mat and low table, the stove feeding it, glazed water jars, a chest; Japan: the raised board floor, the sunken hearth with its kettle on a hook, mats, a low table, a lacquered chest, a hanging shelf; India: the clay stove, water pots, two string beds, a clay grain bin; the Rouergue: the hearth and its pot, table and bench, chest, a bed of boards with straw. Dossiers noted.

## v9.30 — Houses to enter in six more towns (2026-11-05)
- In Florence, Rome, Venice, Versailles, Granada and Istanbul the three houses nearest the arrival can be entered (openLots in src/settlements/lod.js; house_med takes open and use): a step up from the street, the door leaf standing open inside, a floor of terracotta, flags or brick, the ceiling's beams. The first is an inn in the Christian towns: tables with benches, the counter with jugs, wine barrels behind it, the hearth with its jambs, hood and pot, hams and cheeses hanging. Homes: table and stools, the hearth, a chest, a bed, a cupboard of crockery. In Granada and Istanbul: the divan round the walls with mattresses and cushions, a rug, the brass tray on its stand, a hanging lamp, a painted chest. Dossiers noted.

## v9.29 — Houses to enter in Suzhou (2026-11-05)
- The first enterable houses (DESIGN §4.3): in Suzhou the two shops and two homes nearest the way in are open and furnished. Shops: the counter with a way in at one end, abacus and steelyard, a stool, shelves of glazed jars and bolts of cloth, a paper lantern. Homes: the door leaf folded open; the hall's long table against the back wall with incense burner, vase and a hanging scroll; the square table between two armchairs; a tall cabinet, a washstand with its basin, stools; a canopied bed with curtains half drawn behind a screen; a brick floor and the upper floor's boards and joists overhead. house_jiangnan takes open: true.

## v9.28 — The great rivers (2026-11-05)
- The open country has its great rivers (DESIGN §4.1): the Nile, Tigris, Euphrates, Indus, Ganges, Yangtze, Yellow River, Danube, Rhine, Amazon and Mississippi, each a coarse line of Earth's coordinates from the mouth upstream carried onto the planet through the layout's map (src/planet/rivers.js); densified every 45 m and given meanders; bent round the settlements' discs and blends (the layout moved the sites for room, so a true course may cross a disc not its own: a run inside is laid on the disc's ring, the short way round). The relief cuts the bed below the sea's level, so the sea's surface is the river's water and it cannot be waded; the banks fall to it over 26 m in mud and sand, without trees. 22–60 m wide. tests/rivers.test.mjs: every river laid with water along it, none through a disc.

## v9.27 — Roads between a region's settlements (2026-11-05)
- The open country now carries the roads that join the settlements of one region (DESIGN §4.1): a spanning tree of each region's settlements, shortest links first and none longer than 2.6 km (23 roads: China, Japan, India, Mesopotamia, Persia, the Levant, the Bosphorus, Egypt, the Aegean, Latium, Britain, France, Iberia, Italy, Mexico); each a great-circle arc from centre to centre that wanders a little, 5–8 m of beaten earth, with a strip of fields either side except in the desert, not on steep, high or snowy ground nor on the beach. tests/roads.test.mjs checks they are laid and show on the ground. Life: the landmarks' raised open rooms take their own height directly (no longer by building every landmark's floors), so laying out the life is fast again.

## v9.26 — Conques' west front (2026-11-05)
- Sainte-Foy's west gable is no longer a stack of stepped slabs: a smooth stone triangle with a coping along both slopes, a stone cross at the apex, and a corbel table under a moulding along its foot; two flat buttresses flank the portal up to the windows' sills under sloped caps. New romanesque element: west_gable.

## v9.25 — Kilwa's ground, Ur's skin, the Taj's minarets (2026-11-05)
- Kilwa's ground is no longer snow-white: inland the coral rag weathers to a grey-brown sandy soil under grass, only the beach stays white; round the mosque and palace less paving. Ur's ziggurat: rows of weeper holes through the baked-brick skin every 1.8 m up each stage, between the buttresses (dossier §4, sourced), and low parapets rising with the central stair. The Taj Mahal's minarets: an octagonal base, the shaft tapering, its marble blocks outlined by thin dark joints (rings and verticals), the three balconies on brackets with railings.

## v9.24 — Crafts at the doors (2026-11-05)
- Crafts at about one door in fifteen, by region: a potter squatting among his pots and a big jar (most regions), a basket-maker sitting among her baskets (Asia, Africa, the Americas, the Pacific), a dyer's cloth on lines by a dark vat (the Near East, South Asia, Africa, the Andes, China), a carpenter with timber and a ladder, a cooper among his barrels (Europe, Venice). Goods unloaded on the quays follow the region: sacks, baskets and jars except in Europe (sacks, crates, barrels).

## v9.23 — Work in the fields, goods on the quays (2026-11-05)
- Field work in every settlement with fields: people hoeing or bent over the crop in twos and threes, an ox, buffalo or zebu by region, a basket at the edge (Giza, Angkor and others). By boats moored at the shore, their goods set down on land (sacks, crates, barrels; sacks, baskets and jars in East Asia) with porters. A new figure load: the hoe, held in both hands. Fixed: a figure's own load and height given by the life pass were overwritten by its dress (the porters' poles, the people on raised terraces).

## v9.22 — People in the landmarks' open places (2026-11-05)
- Every landmark's open rooms (precincts, courts, terraces, plazas, gardens) now have people about in them, thinner in gardens and denser in courts; a terrace well above the ground keeps its own height. A building that encloses its court (Sultan Hasan's block, the Alhambra's courts) no longer blocks people from standing in it. Courts are no longer taken for markets, so no stalls in a mosque's or a palace's court. House-front fittings are sparser (a third of plain houses, most shops), the Near East's mostly washing, single lanterns outside East Asia, spaced 3 m apart.

## v9.21 — House fronts and boat crews in every town (2026-11-05)
- The life pass dresses the house fronts of every town by its region: paper or white lanterns under the eaves and cloth banners (East Asia, Japan), white lanterns (the Near East), painted board signs on scrolled iron brackets (medieval and early-modern Europe, Venice, the industrial cities), washing on bamboo poles out of upper windows (the Mediterranean, East Asia, South Asia, Venice, Europe), spaced so neighbours' signs never clash. Boats along the shores now carry their crew: the gondolier or boatman standing at the stern (with the sculling oar on sampans), or someone sitting amidships. Suzhou keeps its own canal-side life.

## v9.20 — Life along Suzhou's canals (2026-11-05)
- Suzhou's canal quarter is lived in: shops with cloth banners on brackets (read along the street), pairs of paper lanterns under the eaves, jars, baskets and sacks on the counters, shopkeepers and customers; tea tables set out in the street with people sitting at them; washing on bamboo poles pushed out of the upper windows over the water; waterside houses with their own steps down to the canal and women washing at the bottom; boats with the boatman standing at the sculling oar, carrying jars, sacks, baskets or a passenger (they replace the empty boats); people along the streets with shoulder poles and baskets, knots talking, dogs, hens, wheelbarrows; benches on the canal side with old men sitting. New shared objects: shop_sign, hang_lantern, laundry_pole, tea_table, drying_tray, oar. Dossier §6 extended, after Qiu Ying's Ming scroll.

## v9.19 — Interiors: Santa Maria del Fiore (2026-11-05)
- Florence's cathedral is hollow as it stood in 1480: the central west door open into the nave of four great bays; composite piers of pietra serena with half-columns and leaf capitals; pointed arcades to the aisles; groin rib vaults (two pointed barrels crossing, ribs of pietra serena); the walkway on corbels at the springing; round stained-glass windows in the clerestory and lancets in the aisles where the outer skin has its windows; a cotto floor; Uccello's 24-hour clock on the inner façade. Under the dome: the octagon's walls with great arches to the nave and the three tribunes, the drum's eight round windows of stained glass, the inner shell white between its ribs, open to the lantern; Brunelleschi's octagonal wooden choir round the high altar. The tribunes have five chapels each, lit by lancets, under ribbed half-domes, joined to the crossing by closed necks. The crossing and the tribunes now turn so that a face, not a corner, looks down each arm. Dossier §4 extended, sourced.

## v9.18 — Interiors: the Taj Mahal's tomb chamber (2026-11-05)
- The Taj Mahal can be entered by the south iwan's door and a vestibule into the tomb chamber: an octagon of 7.3 m sides, each face with two storeys of arched niches, the axial ones glazed with light behind marble lattices (jali); carved dado panels with flower bosses, thin dark frames, inlay of red, green, gold and blue stones in the spandrels; a ring to the inner dome with the sun at its crown; an octagonal floor; at the centre the marble screen of 1643, three pierced panels a side between posts, one open on the south, round the cenotaph of Mumtaz Mahal on its platform (Shah Jahan's came in 1666, so it is not shown). Dossier §4 extended, sourced.

## v9.17 — Interiors: the court and iwans of Sultan Hasan (2026-11-05)
- Sultan Hasan's madrasa can be entered: a corridor from the portal (its bronze doors open) through the north range to the court's corner. Round the court, four iwans cut into the block, the qibla iwan the greatest, each under a pointed barrel vault opening on the court through an arch rimmed in red and black voussoirs, with glass lamps on chains all at one height. The qibla iwan has a dado of white, rose and dark marble panels, the stucco Kufic band at the springing, the marble mihrab (niche, colonnettes, pointed hood), windows in bronze grilles either side and an oculus above, the bronze doors to the tomb, the marble minbar with its stair and domed canopy, and the dikka on eight columns in front. In the court: the octagonal basin, the madrasas' doors in the corners, a cornice round the top. The solid block is now carved by void boxes (carve()). Dossier §4 extended, sourced.

## v9.16 — Interiors: Himeji's main keep (2026-11-05)
- Himeji's main keep is hollow: its stone base a ring round the basement, entered by a door on the west from the courtyard between the keeps; a stone sink and a grid of posts in the basement; every storey with plastered walls between posts, barred windows lit from outside, boarded floors on exposed joists, the warriors' corridor marked by a ring of posts, gun racks between the windows on the three lower storeys; steep open stairs from floor to floor on alternating sides; the two great pillars, east and west, from the basement to the top storey's floor. The lower roofs are now skirts round the storey above (rectRoof takes a hole), and two passages were shortened where they met the keep. Dossier §4 extended, sourced; the Osakabe shrine is left out (moved to the top floor only after 1945).

## v9.15 — Interiors: the Süleymaniye and the Thousand-Pillar Hall (2026-11-05)
- The Süleymaniye's prayer hall is hollow: thick walls with a north door, four piers, the drum closed to the dome, the painted inner dome with its ring of windows and blue medallion, the great iron chandelier ring of 48 lamps, marble floor under red carpet, the tiled mihrab and the marble minbar; windows seen from inside are a new clear-glass material in a grille of round panes, lit by the sky. Madurai's Thousand-Pillar Hall is carved: some 290 Nayaka pillars in square blocks with framed reliefs between octagonal bands under lotus-bud bracket capitals, a widened central aisle lined both sides with rearing yalis, the ceiling beamed and painted with a lotus in every bay, standing brass lamps, and the bronze Nataraja in his ring of fire at the north end (dossier §4 extended, sourced).

## v9.14 — Kilwa's prayer hall (2026-11-05)
- Kilwa: the Great Mosque's prayer hall is furnished — the mihrab in the middle of the north (qibla) wall in a stepped frame of dressed coral, its niche dark under a pointed head and a band of inset blue bowls above, the wooden minbar of three steps beside it, reed mats in rows facing the qibla across the hall, and glass lamps hanging on chains in the bays.

## v9.13 — The Apadana's throne (2026-11-05)
- Persepolis: the Apadana has the king's place inside — a carpet down the aisle from the north door, a dais of two steps, the throne on lion feet with its high back and cushion, the footstool, the canopy on four gilded posts with its fringe, and two incense burners on tall stands; the hall's south wall is closed behind the throne.

## v9.12 — Geunjeongjeon's throne (2026-11-05)
- Seoul: Geunjeongjeon is furnished inside — its inner columns, the throne on a dais of three tiers with a single stair, the screen of the sun, the moon and the five peaks over the waves in its red frame, bronze cranes and incense burners, the coffered ceiling with gilt bosses and the caisson over the throne. (The throne hall builder now takes the dais's size, a screen kind, and leaves out the gilt dragon columns and the elephants where they do not belong.)

## v9.11 — The Hall of Supreme Harmony's throne room (2026-11-05)
- Beijing: the Hall of Supreme Harmony is furnished inside — the inner columns of its grid (the six round the throne gilded, a dragon wound round each), the three-tiered dais in red lacquer edged with gilt and its three stairs, the dragon throne, the seven-leaved gilt screen, bronze cranes and incense burners on the dais, elephants bearing vases before it, the coffered ceiling with gilt bosses, the stepped caisson over the throne with the pearl hanging from it, and a floor of dark polished bricks.

## v9.10 — Arriving at the best view (2026-11-05)
- Travelling to a settlement from the map now sets you down where its landmark is seen best: the Taj Mahal down its water channel, Angkor Wat at the end of its causeway, the Ishtar Gate down the Processional Way, the Opera House across the cove with the Harbour Bridge behind, the Phoenix Hall across its pond — chosen by eye for every one of the 57 settlements, instead of a spot worked out automatically that often stood too close, behind a wall or facing a blank side.

## v9.09 — Borobudur's reliefs and niche Buddhas (2026-11-05)
- Borobudur: the terrace walls carry their narrative reliefs — one or two registers of framed panels along every straight side, figures standing out in each — and the niches in the upper part of the walls hold seated Buddhas instead of standing empty.

## v9.08 — Kaifeng's Iron Pagoda (2026-11-05)
- Kaifeng: the Iron Pagoda's thirteen storeys are skinned in moulded glazed tiles — rows of raised tile panels on every face, clear round the doors and windows — with engaged columns at the corners and a row of brick bracket sets under each eave, instead of plain brown walls.

## v9.07 — St Peter's front (2026-11-05)
- Rome: St Peter's front has its entablature and attic with windows, giant pilasters on the outer bays, the pediment over the middle columns, five doors in marble surrounds, windows over them under alternating triangular and flat pediments, the benediction loggia with its balcony in the middle, and the statues standing on the attic instead of hidden behind it.

## v9.06 — San Marco's west front (2026-11-05)
- Venice: San Marco's west front has its five portals — round arches set deep in three stepped archivolts (the middle ring in pink marble), dark doors under lunettes of gold mosaic, two tiers of coloured colonnettes on the piers between them — the loggia's balustrade with the four gilded horses, and over it five gold lunettes under ogee crowns with crockets and statues at their tips, with pinnacled tabernacles between them.

## v9.05 — The Opera House's shells (2026-11-05)
- Sydney: the Opera House's shells are cut as from one sphere — each half of their section an arc, the two meeting in a sharp ridge along the top, narrowing as they rise to the mouth — instead of smooth round domes; a rib of cream tiles runs along each ridge and lighter ribs fan down the faces.

## v9.04 — Giotto's windows (2026-11-05)
- Florence: Giotto's campanile has its windows — two storeys of paired two-light windows and the tall three-light belfry above, each light dark under a pointed head, the lights parted by slender shafts, each window framed in white marble under a gable with a small rose — instead of three plain slots a face.

## v9.03 — New York's shopfronts and cornices (2026-11-05)
- New York: every block has its ground-floor shops — plate-glass windows between short piers under a cornice, here and there an awning — and its lower buildings a frieze under the cornice and a belt course over the base; the towers have a parapet at each setback and vertical piers standing out on their lowest and top stages, so the streets read less as stacked boxes.

## v9.02 — The Clock Tower's dials and belfry (2026-11-05)
- London: the Palace of Westminster's towers are panelled in storeys of Perpendicular tracery — mullions, string courses, dark windows in alternate storeys — instead of bare slots; the Clock Tower has round white dials in square gilded frames with hour marks and hands, a belfry of louvred openings with pinnacles at its corners, and lucarnes on its spire.

## v9.01 — Knossos' west façade (2026-11-05)
- Knossos: the West Wing's long front breaks into setbacks — blocks standing forward of the line by one to three metres at two and three storeys, some crowned with horns — and the west entrance has its porch with a single red column, so the façade over the West Court is no longer one flat wall.

## v9.0 — Sultan Hasan's façade, Athens' roofs (2026-11-05)
- Cairo: the madrasa's façades stand in bays between pilasters, each bay with tiers of paired windows (the lower square under iron grilles, the upper with pointed heads) and a muqarnas cap stepping out at its top; the portal is two piers with a hood of muqarnas stepping out across the recess, the door at the back under a grilled window — no longer a black slot and a grid of black panes. Athens: the town's courtyard houses keep their tiled roofs at a distance too (they had been dropped in the simple houses). Athens' first view is from the west, above the town, with the Acropolis and its temples in sight.

## v8.99 — Sagrada Família's Nativity portals (2026-11-05)
- Barcelona: the Nativity façade's three portals are tall parabolic arches set deep in three stepped archivolts, dark doorways at the back and a trumeau in the middle one, each under a steep gable fringed with crockets and a finial — instead of three black rectangles. The Cairo portal view is moved out of the house it stood in.

## v8.98 — Borgund's dragons and portal (2026-11-05)
- Borgund: the stave church's dragons are carved heads on curving necks rising from the nave's gable ends, with open jaws and crests curling back; the west portal has broad carved jambs with capitals and a round head; crosses stand on the porch and chancel gables. The Barcelona view is moved out of the wall it stood in.

## v8.97 — Edfu's carved columns (2026-11-05)
- Edfu: the columns of the pronaos and the hypostyle hall are carved in registers — in each a plain line, then the raised outlines of the king and a god facing each other (feet, legs, kilt and robe, body, head and crown) with a column of signs between the scenes — as the Ptolemaic shafts are; the court's colonnade stays plain. Costs about 80k triangles.

## v8.96 — Screenshot tool fix (2026-11-05)
- Tools: shot.mjs no longer adds the old design's per-building views (no settlement carries them, and they crashed the run at its end); interiors are shot with --pose in the settlement's frame.

## v8.95 — Gyeongbokgung's rank stones (2026-11-05)
- Seoul: Geunjeongjeon's court has its royal path in three lanes (the king's in the middle, a little higher) from the gate to the platform's stair, and the two rows of twelve rank stones beside it, the civil ranks east and the military west.

## v8.94 — Angkor's naga rails and gate, Huayna Picchu (2026-11-05)
- Angkor: the causeway's naga balustrades are round serpent bodies ringed with their scales' bands on short posts with moulded caps; the western gate opens at its middle, and the gate's and temple's towers have doorways framed in colonnettes under a lintel; the causeway view now stands on the causeway over the moat. Machu Picchu: the peaks keep their ribs and crags on the flanks but rise to a rounded summit instead of a cluster of spires, and the cloud forest clings to their steep slopes.

## v8.93 — The Potala's windows (2026-11-05)
- Lhasa: the Potala's windows stand in vertical bands with plain wall between them, the bands of varying width, a few missing at random, the top two rows larger (the halls and chapels) — the palace no longer reads as a regular grid of windows.

## v8.92 — Builder import fix (2026-11-05)
- The Persepolis style imports three.js through src/core/three.js, as builders must (they also run in a worker).

## v8.91 — Persepolis' winged bulls, Petra's cliffs (2026-11-05)
- Persepolis: the Gate of All Nations' winged bulls are carved instead of stacked blocks — striding legs, the body and chest, one great curved wing along the outer flank with the ridges of its feathers rising behind the head, the long square beard in curled rows, the tall horned crown. Petra: at the foot of the Siq's cliffs the ground is rock with drifted sand, so the walls stay rose down to the floor instead of fading pale.

## v8.90 — Lalibela's rims lie flush (2026-11-05)
- Lalibela: the ground is cut only inside the rock walls' inner faces, so it stays level right up to the walls and their tops lie flush with it — no more raised slab with a visible edge round each pit; the walls are built in two-metre lengths, each topped at the ground's level, so the trenches climbing out onto the slopes beyond the precinct keep their walls up to the surface.

## v8.89 — Djenné's market and toron (2026-11-05)
- Djenné: the market's stalls are real stalls — poles a little out of true under a sagging mat roof, a low table of sticks with its mat, calabashes, pots, baskets and heaps of grain and kola on it, sacks and a water jar beside — instead of a bare block; the mosque's walls bristle with toron, three palm sticks to a bay in every row, and the three towers carry them on all three outer faces, following their batter. Lalibela's rim view moved to the corner of Bet Giyorgis' pit.

## v8.88 — Nara's doors and windows (2026-11-05)
- Nara: the halls, gates and galleries have the older doors and windows — board doors in two leaves with rows of bronze studs, and windows of upright square bars (renji) before a dark opening — instead of Ming-style lattice; the Great Buddha Hall's front no longer reads as a wall of lattice.

## v8.87 — Foguang's terrace walls (2026-11-05)
- Foguang Monastery: the two terrace walls stand on a footing of dressed stone under a stone coping, with a low brick parapet capped in grey tiles along their fronts (open at the stairs), and stepped stone cheek walls flank both flights of stairs.

## v8.86 — The Alhambra's Court of the Myrtles, Versailles' water parterre (2026-11-04)
- Granada: the Court of the Myrtles' pool now shows (its kerb had covered the water), wider, with a round basin and jet at each end and the myrtle hedges clipped in lengths; both courts' porticoes carry stilted round arches cut in the stucco under a frieze and eaves; the courts' walls have a dado of green glazed tile with a lapis border, and the long sides doors in stucco frames with paired windows above; the Comares Tower has paired arched windows high on every face. Versailles: the parterre by the château is the water parterre of 1690 — two great basins with stone kerbs and bronze figures reclining round their rims; the Latona fountain rises in four marble tiers ringed with bronze frogs to the figure at the top; the Apollo fountain has the god's gilded chariot, four horses plunging and two tritons. Stonehenge's avenue view now looks at the stones.

## v8.85 — Sanchi's gateways, cypresses, Uji's garden (2026-11-04)
- Sanchi: the toranas carved — posts in panels, capitals of four elephants back to back, architraves curving up to triple spiral ends with processions in relief on both faces, bracket figures under trees leaning from the posts, figures between the architraves, a spoked wheel. Spindle crowns (cypress, poplar, arborvitae, sugi, spruce) stand on a leader carried up through them, their clumps spread evenly up the height; the cypress tighter and narrower (no more floating lumps in Agra's garden). Uji: the garden in moss with a gravel beach round the pond and more pines and maples (dossier: gravel and moss, pines and maples).

## v8.84 — Smoother to move through (2026-11-04)
- Turning and walking are smoother: shadows are lighter to draw, small street objects far away no longer cast shadows (draw calls down by about a third), and a still view no longer redraws 60 times a second.
- Memory no longer creeps up while flying: a town you leave while it is still loading is dropped completely, and at most four towns are built at once.

## v8.83 — Mute button, steady eyes, Great Zimbabwe's walls (2026-11-04)
- A sound button top right (muted by default, remembered; muting suspends the audio context). Eye adaptation samples six points round the eye and takes the brightest, treats a near-zero reading as open air, and opens up at most 1.6× outdoors (night 3×) instead of 8×, more slowly (2 s): a probe inside a wall, column or tree, or a GI volume not yet lit, no longer whites out the view. Great Zimbabwe: dry walls as smooth battered curves with rounded ends at the entrances and an uneven top; the chevron band only on the north-east fifth of the outer wall. Plants kept off every landmark's paved ways (lanes, paving, causeways, sacbe, paths); Borobudur's eastern way is clear.

## v8.82 — Nara's Great Buddha and the hall's interior (2026-11-04)
- Nara: the Great Buddha rebuilt in detail (lotus throne of upturned petals, crossed legs with soles up, raised right hand and open left on the knee, robe hem, curls and topknot, long lobes, flame-edged mandorla with haloes and thirteen small Buddhas) with two gilt attendants on a stone dais behind an altar; the hall's inner two rings of posts, a coffered ceiling of great beams and painted panels, silk banners; tall halls (H > 8) now stand on posts that thicken with height and have doors at the foot, a tie beam and plaster above with a band of lattice windows (Tōdai-ji, the gates, the Forbidden City's Hall of Supreme Harmony). Showroom takes --look.

## v8.81 — Edfu's pylon reliefs (2026-11-04)
- Detail: Edfu's pylon carries its reliefs — on each tower the king in the double crown smiting his enemies before the falcon god, and above them two registers of the king before standing and seated gods — and Petra's rock is a deeper rose.

## v8.80 — Giza's pyramidion, Ur's court (2026-11-04)
- Detail: the Great Pyramid's pyramidion is gilded; the Court of Nanna at Ur is paved; people gather at Giza's mortuary temple, along the queens' pyramids and at the valley temple.

## v8.79 — Great Zimbabwe's chevrons and savanna (2026-11-04)
- Detail: the Great Enclosure's wall carries its chevron band — blocks set on edge in a zigzag between plain courses — on both faces; the valley is miombo savanna, long dry grass with open woodland, wild figs and granite boulders.

## v8.78 — Peaks, red rock, coral stone (2026-11-04)
- Detail: Huayna Picchu and Machu Picchu mountain are craggy sugarloaves with ribs, ledges and crags; rock where the ground is red (Petra) is rose and ochre sandstone in wavy bands; Kilwa's Great Mosque has its coral-stone walls with doorways in stone frames, small windows, buttresses and a cresting of merlons, and the stone houses carved doors in their frames, barred windows, mangrove pole ends and parapets.

## v8.77 — The Castillo's panels and busier plazas (2026-11-04)
- Detail: the Castillo's terraces carry their framed panels in rows, the stairs' runs left clear; plazas and courts paved as lanes (Chichén Itzá's Great Plaza, Isfahan's walks, Beijing's lanes) now fill with people too; market stalls held to a sensible number per square.

## v8.76 — People at Angkor (2026-11-04)
- Detail: people walk the causeway to Angkor Wat and the road along its moat, saffron and ochre among them.

## v8.75 — Beijing's approach (2026-11-04)
- Detail: the paved ring before the Forbidden City's walls and the approach to the gate are clear of trees; officials and visitors stand in the approach and in the palace's courts.

## v8.74 — Knossos's walls (2026-11-04)
- Detail: the palace of Knossos shows its timber frame in the plaster — posts between the red-framed windows — and a painted frieze of blue, red and ochre under the roof's edge, below the horns of consecration.

## v8.73 — The Opera House's podium (2026-11-04)
- Detail: the Opera House's monumental stair has granite nosings and sloping cheek walls; the podium's sides are coursed and glazed with the long bands of the foyers and the concourse; Bennelong Point is paved; the arrival view looks along the podium to the shells.

## v8.72 — Lhasa's windows, flags and yaks (2026-11-04)
- Detail: Lhasa and the Potala get their Tibetan windows — black trapezoid surrounds, red frames and lattices, painted lintels and striped cloth awnings — on every storey; the houses of Shöl have doors, windows on their street sides, and strings of prayer flags in the five colours from their poles; yaks, goats and sheep in the lanes, people in Tibetan robes.

## v8.71 — Teotihuacan's avenue and fuller stalls (2026-11-04)
- Detail: the Avenue of the Dead is lined on both sides with platform temples in talud-tablero, their stairs coming down to it, and people walk it; market stalls are laid with cloth and heaped with goods, baskets and sacks beneath and beside them.

## v8.70 — Khajuraho's temples (2026-11-04)
- Detail: Khajuraho's temples get their sculpture — three bands of figures in niches between pilasters round every hall and the sanctum, couples among them, balconied windows on the great hall and the sanctum, moulded plinths with a frieze; the halls' roofs step up in ledged tiers with rows of finials; the tower is clustered with climbing towers in three rings. Carts and cars line up with the streets.

## v8.69 — Jerusalem's esplanade (2026-11-04)
- Detail: people walk and talk on the Haram esplanade round the Dome of the Rock; the esplanade's arrival view no longer faces a wall.

## v8.68 — London's terraces (2026-11-04)
- Detail and a fix: London's terrace windows were hidden behind their stucco surrounds — now sash windows with their bars (taller on the first floor), front doors with fanlights and stone steps, a stucco band and cornice, iron area railings along the fronts; the terraces drawn in two levels of detail.

## v8.67 — Amsterdam's houses and Town Hall (2026-11-04)
- Detail and a fix: Amsterdam's canal-house windows were hidden behind their white frames — now dark sash windows with glazing bars in white frames, windows on the garden side too, stone stoops with iron rails at the doors, white stone copings and scrolls on the gables, an attic window in each gable. The Town Hall has its giant pilasters, its windows on every front (two main floors and their mezzanines), a plinth and cornices. Doors in the Mediterranean and French towns have their leaves, some ajar.

## v8.66 — Knossos loads again; lit windows (2026-11-04)
- Fix: Knossos could not load (a marble missing its colours stopped it); a test now makes every material. Detail: at night about one window in four is lit warm from inside, and by day the dark of a window is a little lighter toward its sill.

## v8.65 — Madurai's gopurams (2026-11-04)
- Detail: Madurai's gopurams are crowded with their painted gods and guardians — a row on every tier between pilasters, arms and gilt crowns, little vaulted shrines with their niches along the cornices — and the granite bases have pilasters, niches and moulded bands.

## v8.64 — Babylon's beasts and gathered people (2026-11-04)
- Detail: Babylon's glazed walls are now glazed brick in their courses with Ishtar's lions striding in white with yellow manes between bands of rosettes, and the Ishtar Gate's towers carry rows of Marduk's dragons and Adad's bulls; people gather in the open places of the landmarks — the Pantheon's forecourt, Chichén Itzá's and Teotihuacan's plazas, Tenochtitlan's precinct, Babylon's, Ur's and the Süleymaniye's courts, Parliament Square — standing on the paving where it is raised.

## v8.63 — Markets and Florentine marble (2026-11-04)
- Detail: the great squares hold markets — rows of stalls with sellers squatting and buyers talking in the Maidan of Isfahan, the Agora, the Rumayla, San Marco, Djenné's market, the Signoria, the parvis of Notre-Dame, Red Square and Cahokia's plaza — and stalls stand here and there in the streets. Florence's cathedral, campanile and Baptistery wear their green, white and pink marble — pilasters, bands, framed panels, tall pointed windows — and the cathedral's front is shown as it stood in 1480, Arnolfo's marble lower third with its portals and niches below the rough wall.

## v8.62 — Town houses and people (2026-11-04)
- Detail: the houses of Florence, Rome, Venice, Granada, Istanbul and Versailles are rebuilt each in its own manner — Tuscan and Roman stuccoes with stone surrounds, green shutters, shop arches and wide eaves; Venetian reds with funnel chimneys and roof loggias; whitewashed Granada with latticed balconies and flat roofs; Ottoman timber upper storeys with their bays; French limestone with slate roofs, dormers and tall chimneys — tower houses here and there. Figures now have shoulders, arms, hands and faces, and stand in knots talking, sit on benches, squat at their pots and by their stalls. Near houses are drawn in full, far ones simply.

## v8.61 — Crops and northern trees (2026-11-04)
- Detail: fields carry their crops — wheat round the Mediterranean, the Near East, Europe and Africa, rice in East, South and Southeast Asia, maize in the Americas; spruce and birch are new species (Norway's slopes are now wooded, Moscow has its birches, the open taiga grows spruce instead of Japanese cedar).

## v8.60 — Life in the streets (2026-11-04)
- Detail: every settlement now has the things of daily life — pots, baskets, firewood, ladders, laundry and lanterns by the doors; carts, barrows, beasts (horses, oxen, buffalo, camels, llamas, goats, dogs, hens…) and a few still figures in local dress in the streets; stalls in the market squares; boats along the shores — chosen by each culture's kit. Walls weather (a darker foot, rain streaks, moss on the north side where the climate is damp), lanterns glow at night, and each place has its sounds: water at the shore, birds by day, crickets at night, a town's murmur and knocks, traffic in the modern cities.

## v8.59 — Modern Sydney (2026-11-04)
- New settlement: Sydney at the Opera House's opening in 1973 — the shells on their granite podium above the harbour, the Harbour Bridge's steel arch, Circular Quay's wharves and the Cahill Expressway, Australia Square's round tower, the city and the Rocks, the Botanic Garden. Every site on the planet now has a settlement of its own.

## v8.58 — Modern New York (2026-11-04)
- New settlement: Midtown Manhattan in 1931 — the Empire State Building at its true 381 m with its setbacks, steel piers and mooring mast, the Chrysler Building's stainless crown and spire, the Chanin and Lincoln towers, Grand Central, the Public Library and Bryant Park, Broadway, the Sixth Avenue El and ~800 buildings with water tanks; towers get windows from a new façade material.

## v8.57 — Mississippian Cahokia (2026-11-04)
- New settlement: Cahokia about 1175 — Monks Mound rising 30 m in its terraces with the great house on its summit and a ramp from the Grand Plaza, the twin mounds, the palisade with its bastions, Woodhenge's circle of cedar posts, smaller mounds, ~1,300 thatched houses, fields and Cahokia Creek.

## v8.56 — Muscovy (2026-11-04)
- New settlement: Moscow about 1600 — the Kremlin's red walls and towers, Cathedral Square with the Dormition, the Archangel, the Annunciation and Ivan the Great's bell tower, Red Square with the Lobnoye Mesto and the trading rows, St Basil's with its tented church and eight onion-domed chapels, the Moskva, the log houses.

## v8.55 — Norse Norway (2026-11-04)
- New settlement: Borgund about 1250 — the stave church with its raised nave, ambulatory, apse tower, stacked shingle roofs, spire and dragon heads; the bell house and churchyard; eight farms of log buildings under sod, lofts on posts; fields and meadows on the floor of Lærdal, the river, the steep wooded sides.

## v8.54 — Baroque Rome (2026-11-04)
- New settlement: Baroque Rome about 1670 — St Peter's with Michelangelo's block, Maderno's front and the ribbed dome, Bernini's oval piazza with its four-deep colonnades and statues, the obelisk and the fountains, the Vatican Palace, the Passetto, Castel Sant'Angelo, the Tiber and its bridge, the Borgo's houses and the Vatican gardens.

## v8.53 — Barcelona (2026-11-03)
- New settlement: Barcelona about 1910 — the Eixample's grid of six-storey blocks with cut corners and iron balconies, plane trees along the streets, the Sagrada Família rising in scaffolding with its Nativity towers and a crane, La Pedrera's waves of stone and the scaled roof of Casa Batlló.

## v8.52 — Victorian London (2026-11-03)
- New settlement: Victorian London about 1870 — the Palace of Westminster's long pinnacled river front, the Clock Tower with its four faces and the great Victoria Tower, Westminster Hall and the Abbey, the bridge across the grey Thames, and rows of brick terraces with slate roofs and chimneys under a smoky sky.

## v8.51 — Versailles (2026-11-03)
- New settlement: Versailles about 1690 — the château's long pale garden front with its wings, the brick-and-stone courts under slate, the water parterre and fountains, the Tapis Vert down to the Apollo fountain and the cross-shaped Grand Canal between dense groves; the town beyond its three avenues.

## v8.50 — Amsterdam (2026-11-03)
- New settlement: Amsterdam about 1670 — the half-rings of canals lined with elms and tall gabled brick houses, the Town Hall on the Dam with its cupola, the Westerkerk's stacked tower, bridges over the canals and ships crowding the IJ.

## v8.49 — Venice (2026-11-03)
- New settlement: Venice about 1500 — the Piazza San Marco with the basilica's five lead domes and golden front, the tall brick campanile, the long arcaded Procuratie, the Piazzetta's two columns at the water, the Doge's Palace on its double arcade; canals and the Grand Canal winding between islands of houses in the lagoon.

## v8.48 — Florence (2026-11-03)
- New settlement: Florence about 1480 — the cathedral with Brunelleschi's great ribbed dome and lantern, Giotto's banded campanile, the octagonal Baptistery, the Palazzo della Signoria's tower over its square and the Loggia, the Ponte Vecchio with its shops over the Arno, and streets of tiled houses.

## v8.47 — Granada (2026-11-03)
- New settlement: Nasrid Granada about 1390 — the Alhambra's red walls and towers along its hill, the Court of the Myrtles with its long pool before the tall Comares Tower, the Court of the Lions with its forest of slender columns and the fountain, the Alcazaba at the west end; the white houses of the Albaicín across the Darro.

## v8.46 — Stonehenge (2026-11-03)
- New settlement: Stonehenge about 2500 BC — the sarsen circle with its lintels and the great trilithons inside, the bluestones, the Heel Stone out on the Avenue toward the midsummer sunrise, the white chalk ditch and bank, barrows on the open down, and the builders' thatched houses.

## v8.45 — Great Zimbabwe (2026-11-03)
- New settlement: Great Zimbabwe about 1350 — the Great Enclosure's towering curved granite wall with its chevron band, the narrow passage and the conical tower inside; walls winding among the boulders of the Hill Complex; smaller enclosures and round clay houses with thatched cones across the valley.

## v8.44 — Kilwa (2026-11-03)
- New settlement: Kilwa Kisiwani about 1330 — the island town of white coral stone: the Great Mosque's hall of pillars under rows of small domes, the sultan's palace on its cliff with its octagonal pool, stone houses round courts, dhows on the beach, palms and the Indian Ocean all round.

## v8.43 — Mamluk Cairo (2026-11-03)
- New settlement: Mamluk Cairo about 1363 — the Madrasa of Sultan Hasan, a cliff of stone with tiers of tall windows, a crenellated crown, the deep portal and the founder's dome between two great minarets; the Citadel walled on its spur across the square; the crowded city of flat-roofed houses.

## v8.42 — Ottoman Istanbul (2026-11-03)
- New settlement: Ottoman Istanbul about 1560 — Sinan's Süleymaniye crowning the third hill, its great lead dome rising over half-domes and cascades of smaller domes, four pencil minarets, the domed courtyard; madrasas round it on the terrace; timber houses tumbling down the slopes.

## v8.41 — Babylon (2026-11-03)
- New settlement: Babylon about 570 BC — the great seven-stage ziggurat Etemenanki in its precinct with Esagila beside it, the blue-glazed Ishtar Gate in the city's double wall, the Processional Way between glazed walls with lions, the Southern Palace, the Euphrates and a city of courtyard houses.

## v8.40 — Khajuraho (2026-11-03)
- New settlement: Khajuraho about 1050 — the Western Group of Chandela temples, each on its high terrace with halls under stepped roofs rising to a sanctum tower clustered with smaller towers like a mountain; the Shivsagar tank; a village among neem and palms.

## v8.39 — Nara (2026-11-03)
- New settlement: Nara in 752 — Tōdai-ji with the vast Great Buddha Hall in its corridored court, the Middle and Great South Gates, two seven-storey pagodas in their own courts, the lecture hall and monks' quarters, Wakakusa's grassy slope behind, and the capital's timber houses to the west.

## v8.38 — Sanchi (2026-11-03)
- Early Buddhist India is now Sanchi in the 1st century: the Great Stupa with its gateways on the flat top of its hill, the path climbing the north slope, a village of mud houses at the foot among neem and palms, fields on the plain.

## v8.37 — Uji (2026-11-03)
- Heian Japan is now Uji in 1053: the Phoenix Hall across its pond in a garden of gravel, pines and maples, the swift Uji River with its long bridge, wooded hills beyond, and a village of timber houses with bark and thatch roofs.

## v8.36 — Mount Wutai (2026-11-03)
- Tang China is now Foguang Monastery in 857 among the hills of Mount Wutai: the Great East Hall high on its terraces against the hill, the old brick pagoda on the slope, a village of earth-walled houses and fields in the valley below, pines on the hills.

## v8.35 — Conques (2026-11-03)
- Conques is now the whole village about 1120: the abbey church of Sainte-Foy on its terrace on the steep hillside, the schist houses with stone-slab roofs above and below it, and the Dourdou far below with its stone bridge, woods all round.

## v8.34 — Paris (2026-11-03)
- Paris is now the Île de la Cité in 1248: the Sainte-Chapelle in the royal palace's court with the great hall and towers on the quay, Notre-Dame and its twin towers at the island's east end, the two arms of the Seine with their bridges, and rows of timber-framed houses on the island and both banks.

## v8.33 — Edfu (2026-11-03)
- Edfu is now the temple and its town in the 1st century BC: the Temple of Horus inside its high mudbrick enclosure, the birth house before the pylon, the sacred lake, a town of mudbrick houses toward the Nile, palms, reeds and green fields.

## v8.32 — Jerusalem (2026-11-03)
- Jerusalem is now the city about 700: the Dome of the Rock on the great esplanade raised on its retaining walls, the al-Aqsa mosque at its south end, the Kidron valley with olive groves below, and the city of stone courtyard houses climbing west to the Church of the Holy Sepulchre.

## v8.31 — Constantinople (2026-11-03)
- Constantinople is now the city's first hill in 562: Hagia Sophia with the Augustaion and Justinian's column before it, Hagia Eirene, the Baths of Zeuxippus, the Hippodrome, the Great Palace stepping down toward the sea, the colonnaded Mese to the Forum of Constantine and its porphyry column, and houses all round.

## v8.30 — Imperial Rome (2026-11-03)
- Rome is now a quarter of the city under Hadrian: the Pantheon over its forecourt, the Baths of Agrippa behind it, the long porticoed Saepta Julia, the Stadium of Domitian with its tiers of seats, the Tiber's bend, and blocks of tall brick apartment houses.

## v8.29 — Athens (2026-11-03)
- Athens is now a whole city of about 410 BC: the Parthenon stands on the Acropolis among the Propylaia, the little Nike temple on its bastion, the Erechtheion with its maidens and the bronze Athena; a ramp climbs the west end; below, the Agora with the Hephaisteion on its hill, the stoas and the round Tholos, the Panathenaic Way, and houses packed all round.

## v8.28 — A pā by Lake Rotorua (2026-11-03)
- New settlement: a Māori pā of the later 18th century — a volcanic hill by the lake cut into terraces, each edged with palisades and fighting stages, carved gateways up the path, the chief's carved house and storehouse on the summit; houses and kūmara pits on the terraces; the open village, gardens and canoes below.

## v8.27 — Firm roofs, steady surfaces (2026-11-04)
- Roofs hold you everywhere: the ones that let you fall through (many tiled roofs, palace walls, bridges) now carry you, and you can no longer walk into a roof's slope from the side.
- No more flickering: faces of two materials in the same plane no longer fight, and distant surfaces stay steady.

## v8.26 — Rapa Nui (2026-11-03)
- New settlement: Rapa Nui about 1500 — Ahu Tongariki on the shore with its fifteen moai facing inland, some crowned with red topknots; Rano Raraku behind with its crater lake and its quarry of half-cut and buried moai; boat-shaped thatched houses, stone chicken houses and garden walls on the grassy plain; the sea all round.

## v8.25 — Knossos (2026-11-03)
- New settlement: Knossos about 1600 BC — the palace of Minos round its Central Court, wings of three and four storeys in ochre plaster over gypsum, porticoes of red columns that widen upward under black capitals, horns of consecration along the roofs, the north entrance under its bastion, the West Court and the stepped theatral area; the town of flat-roofed houses among olive groves.

## v8.24 — Petra (2026-11-03)
- New settlement: Petra about AD 50 — down the narrow Siq between rock walls to the Khazneh's carved façade; the Outer Siq with its tomb façades and the rock-cut theatre; the valley with the Royal Tombs in its cliff, the colonnaded street, the Great Temple, Qasr al-Bint and houses of rose stone.

## v8.23 — Persepolis (2026-11-03)
- New settlement: Persepolis about 480 BC — the great stone terrace against its mountain, the double stair, the Gate of All Nations with its winged bulls, the Apadana's forest of 20 m columns with bull capitals, the Hall of a Hundred Columns, the palaces and the treasury; the mudbrick town of Parsa on the plain.

## v8.22 — The Meenakshi temple (2026-11-03)
- New settlement: Madurai about 1650 — the Meenakshi temple inside its granite wall with four painted gopurams up to 52 m, the inner shrines with their own gopurams and gilded towers, the stepped Golden Lotus tank in its colonnade, the Thousand-Pillar Hall; the city in square rings of streets round it, with verandahed tiled houses among palms.
- Fixes: looking toward the sun no longer washes the view out white; the Foguang terraces no longer flicker.

## v8.21 — The Potala (2026-11-03)
- New settlement: Lhasa in 1694 — the Potala climbing its hill, white palaces either side of the Red Palace and its gilded roofs, walls leaning inward with rows of black-framed windows under dark friezes, stairs up the front; the walled village of Shöl at its foot; the valley ringed by mountains.

## v8.20 — Bianjing (2026-11-03)
- New settlement: Northern Song Bianjing around 1120 — the slender Iron Pagoda of brown glazed brick rising thirteen storeys in its monastery; the Bian River of the Qingming scroll with its arched timber Rainbow Bridge and grain boats; the city's east wall with the water gate and gate tower; streets of shops, inns and houses.

## v8.19 — Gyeongbokgung (2026-11-03)
- New settlement: Hanyang around 1430 — Gyeongbokgung on its axis: Gwanghwamun on its stone base, the inner gates and the bridge over the palace stream, the throne hall on its double terrace in its cloistered court, the inner halls, and Gyeonghoeru standing on 48 stone pillars in its pond; the ministries along the avenue outside the gate; quarters of hanok houses with tiled and thatched roofs in their walled yards.

## v8.18 — Taos Pueblo (2026-11-03)
- New settlement: Taos Pueblo around 1500 — the North and South Houses rising in terraces of adobe rooms to five and four storeys, with ladders, parapets and beam ends; the plaza crossed by Red Willow Creek and its log bridges; round kivas; drying racks; the perimeter wall, with cottonwoods, willows and fields beyond and the land rising toward the mountain.

## v8.17 — Teotihuacan (2026-11-03)
- New settlement: Teotihuacan around 400 — the Avenue of the Dead stepped by its cross walls, the Pyramid of the Sun at its full 225 m and 65 m, the Pyramid of the Moon closing the avenue with the platform temples of its plaza, the Ciudadela with the Feathered Serpent Pyramid, and walled apartment compounds round patios, all in the talud-tablero manner.

## v8.16 — Tenochtitlan (2026-11-03)
- New settlement: Tenochtitlan in 1519 — the Sacred Precinct inside its serpent wall, the Templo Mayor at full size with its twin stairways and the blue and red shrines of Tlaloc and Huitzilopochtli, the round temple of the wind god, smaller pyramids, the ballcourt and the skull rack; Moctezuma's palace; canals with canoes and bridges, white houses round patios, chinampa fields with willows, the lake and the causeway.

## v8.15 — Lalibela (2026-11-03)
- New settlement: Lalibela around 1220 — the churches hewn down into the red rock: Bete Giyorgis, the great cross in its pit; Medhane Alem ringed by pillars, with Maryam and Golgotha; the rock-cut Jordan and the churches beyond it; trenches to walk down into them; a village of round stone houses with conical thatch on the slopes around.

## v8.14 — Ur (2026-11-03)
- New settlement: Ur around 2050 BC — the great ziggurat with its three stages, the three stairways meeting at the gatehouse and the shrine on top, on its terrace before the Court of Nanna; the walled sacred precinct with the Giparu and the palace; a town of courtyard houses on narrow lanes; the harbour with its quay, reeds, date palms and boats.

## v8.13 — Borobudur (2026-11-03)
- New settlement: Java around 825 — Borobudur at its full 123 m: the terraces with their galleries, balustrades and little stupas, the stairs up the four sides, the three round terraces of 72 latticed stupas and the great stupa at the top; a monastery of open pavilions; hamlets of houses on stilts in palm and bamboo groves among the fields.

## v8.12 — Lin'an and the Liuhe Pagoda (2026-11-03)
- New settlement: Southern Song Lin'an around 1200 — the Liuhe Pagoda, seven storeys of red galleries and upturned eaves on its octagonal base above the Qiantang River, with the temple's halls and the wooded hill behind; the stone flood wall and the river road, boats on the river; a quarter of shophouses and tea houses along a canal that meets the river at its lock.

## v8.11 — Himeji (2026-11-03)
- New settlement: Himeji Castle around 1620 — the white keep of five tiers on its stone base atop the hill, its three small keeps and roofed passages, the baileys on curved stone ramparts with walls and turrets, the long gallery, the lord's residence below, the moat with its rampart and gate; the samurai quarter of walled compounds, and across the middle moat a street of merchants' townhouses.

## v8.10 — Isfahan (2026-11-03)
- New settlement: Safavid Isfahan around 1630 — Naqsh-e Jahan Square at its full 560 m with two-storey arcades of shops, the canal and plane trees round the polo field and the stone goalposts; the Shah Mosque with its tiled portal and minarets, a court with four iwans turned toward Mecca and the great turquoise dome (walk in through the portal); the Sheikh Lotfollah Mosque with its cream dome; Ali Qapu with its columned terrace; the Qeysarieh portal and the vaulted bazaar under its little domes; the royal garden; a town of courtyard houses.
- Distant brick and stone walls no longer shimmer.

## v8.9 — The Taj Mahal (2026-11-03)
- New settlement: Mughal Agra in 1653 — the Taj Mahal on its marble plinth with the four minarets, the great dome and chhatris, pointed iwans; the red sandstone mosque and its twin; the four-part garden with its water channels, central pool and cypresses; the walled enclosure, the great gate and its forecourt; the bazaar town of Taj Ganj beside the river.

## v8.8 — Machu Picchu (2026-11-03)
- New settlement: Machu Picchu, Pachacuti's estate — the town on its saddle between Huayna Picchu and Machu Picchu mountain, fifteen rings of terraces with stairs, the Temple of the Sun on its rock, the Sacred Plaza with the Main Temple and the Temple of the Three Windows, the Intihuatana on its terraced hill, the Main Plaza, houses of granite under ichu thatch, the canyon below in cloud forest (dossier: `docs/settlements/machu-picchu.md`). New style `inca`.
- Settlements can stand on a height above the open country (no more sea showing in deep valleys).

## v8.7 — Djenné (2026-11-03)
- New settlement: Djenné in the Mali Empire — the Great Mosque on its high platform, its qibla wall with three towers crowned by ostrich eggs, pilasters and palm-wood toron, the prayer hall's pillars and the court; the market below the qibla wall; the town of two-storey banco houses with their pinnacled facades on an island in the Bani's floodplain (dossier: `docs/settlements/djenne.md`). New style `sahel`.

## v8.6 — Giza (2026-11-03)
- New settlement: Giza in Khufu's reign — the Great Pyramid in its white casing (230.3 m square, 146.6 m high; one can climb its faces), its court and enclosure wall, the mortuary temple with granite pillars round a basalt court, the three queens' pyramids, the covered causeway down to the valley temple and the harbour, the cemeteries of mastabas, the Wall of the Crow and the workers' town of galleries and houses (dossier: `docs/settlements/giza.md`). New style `oldkingdom`.

## v8.5 — Chichén Itzá (2026-11-03)
- New settlement: Chichén Itzá, c. 1000 — the Castillo with its nine terraces, four stairways and serpent heads, the Great Ball Court with its rings and temples, the Temple of the Warriors with its colonnades, the Group of the Thousand Columns, the Platform of Venus, the Tzompantli, the white road to the Sacred Cenote, and the town of walled house lots with oval thatched houses (dossier: `docs/settlements/chichen-itza.md`). New style `maya`.
- Fix: beams, ridges, rails and raised walks (Ming, Qing, Khmer) had their top faces turned inward and could look hollow from above.

## v8.4 — Angkor (2026-11-03)
- New settlement: Angkor Wat, c. 1150 — the three levels of galleries, the quincunx of lotus-bud towers, the steep stairs of the central level, the libraries and basins, the causeway bordered by seven-headed serpents, the laterite enclosure with its western gate, the moat — and a village of houses on stilts among sugar palms, rice fields beyond (dossier: `docs/settlements/angkor.md`). New style `khmer`.

## v8.3 — Ming–Qing Beijing (2026-11-03)
- New settlement: the Forbidden City's Outer Court — the Meridian Gate, the Inner Golden Water River with five marble bridges, the Gate of Supreme Harmony, the great courtyard with its galleries and pavilions, the three-tiered marble terrace with the Halls of Supreme, Central and Preserving Harmony (the first at its true 64 × 37 m), bronze vats, tripods and lions, the red wall with corner towers and the moat — and round it lanes of grey-brick courtyard houses with their gates, screen walls and courtyard trees (dossier: `docs/settlements/qing-beijing.md`). New style `qing`.
- Far views for the settlements of their own (Ming Suzhou, Beijing).
- Latticed doors and windows no longer shimmer from afar.

## v8.2 — Ming Suzhou; one corner card; no arriving inside things (2026-11-03)
- New settlement: Ming Suzhou, c. 1530 — the Humble Administrator's Garden as Wen Zhengming painted it, its owner's residence, and a canal quarter of streets beside canals, whitewashed houses, humpbacked bridges and boats (dossier: `docs/settlements/ming-suzhou.md`). New style `ming`: halls with lattice doors, pavilions with swept roofs, galleries, garden walls with moon gates and leaky windows, Taihu rock, lotus, canal houses.
- The small map, the clock and the speed are one card (top left); the language button is top right. The English period name no longer squeezes the pause button.
- A simpler loading screen; the bar is weighted by this machine's last load and never goes back.
- After travel one is set on the nearest free spot (never inside a building, under a roof or below the ground); the walker cannot sink below the ground; close walls are no longer cut away on high ground.

## v8.1 — A lean interface; night on the maps; standing on roofs (2026-11-03)
- The interface is the small map (top left; click it for the globe), the clock-and-speed card (top right) and a language button. The settings panel is removed; quality is always the highest.
- The globe and the small map shade night; settlements glow on the night side.
- Choosing a settlement on the map (or clicking near it) lands beside its landmark, facing it.
- Roofs and wall tops can be landed on from the air and walked on (a height field of each building's upper surfaces).

## v8.0 — The planet (2026-11-03)

- **The world is now a small planet** — Memory of Civilizations / 文明的记忆. A sphere of 8 km radius with Earth's continents, seas and latitudes: walk out of a settlement into open country — beaches, rolling land, hills, the mountain ranges where Earth has them, deserts, forests, snow toward the poles — and fly over it; the higher you go, the faster, up to 1.5 km, where the ground curves away below.
- **The ten landmarks stand near their true places**, each in its settlement with its houses, plants and ground: Edfu by the Red Sea, the Parthenon in Greece, the Pantheon in Italy, Hagia Sophia by the straits, the Dome of the Rock in the Levant, the Sainte-Chapelle and Conques in France, Foguang in northern China, the Phoenix Hall in Japan, Sanchi in India.
- **One sun for the whole planet:** it stands high over India and low over France; while it is afternoon in Athens it is evening in Uji. The clock shows the hour where you are. Each settlement keeps its own sky and weather; the open country has its own by climate.
- **The globe** is the large map: turn it, come closer, click a settlement or any point of the land to go there. The small map shows the land round you.
- More civilizations — about fifty in all, each a place and a time — come next, each a landmark with the townscape of its people.

## v7.1 — Romanesque: Sainte-Foy de Conques (2026-10-28)

- **A new district, Rouergue,** at the west edge of the city beside Francia: a slope of schist and stone houses under steep stone-slab roofs, lanes, orchards, oaks and walnuts.
- **Sainte-Foy de Conques** (c. 1050–1120), the pilgrimage church on the road to Santiago: enter under the tympanum of the Last Judgment into the tall, dim nave under its barrel vault, between arcades on piers with half-columns and the tribunes above; the crossing opens upward to the octagonal lantern on its squinches; the aisled transept with its two chapels; the choir behind iron grilles with the golden statue of the saint, the ambulatory round it and three chapels under half-domes. Red sandstone below, yellow limestone above. South of the nave, the cloister of Bégon with arcades on paired columns and its green serpentine basin.
- **Music:** chant over the drone of an organistrum, an early organum voice in the choir, bells outside.
- **A square in every district,** where the way to its building leaves the avenue: paved in the district's manner — flags, travertine, marble, pebbles, brick — with a well in the middle.

## v7.0 — One compact city (2026-10-28)

- **The world is now one dense palace-city** instead of a land of separate valleys: nine districts of about 200 × 200 m that touch directly, each with its building and a small surrounding of its own time — streets and lanes, some 1,400 houses of the period (mud-brick tower and courtyard houses round Edfu, tiled houses in Rome, Athens and Constantinople, domed stone houses by the Haram, timber-framed houses in Paris, grey-brick courtyard houses at Foguang, timber houses at Uji, limewashed houses at Sanchi), gardens, its own trees and ground, and the rock, hill or pond it stands on. From Edfu it is a short walk to the Pantheon, up the Acropolis or across to Hagia Sophia.
- **One sky over the whole city:** the same time and weather everywhere; set the hour on the clock, or let the days run.
- **Fly:** hold Space (or the arrow button on a phone) to rise, let go to glide gently down — onto a street, a roof or a wall top. Walking and running keep their true speed; the speed levels and the jump are gone.
- **The corner shows how you are moving:** walking, running or flying, your speed in km/h and, in the air, your height.
- **Quicker arrival:** the city is small, buildings are made a little at a time while the world keeps running, and those you leave are kept ready for when you come back.

## v6.1 — A small map, a clock, speeds and jumping (2026-10-28)

- **Top left: a small map** of the land round you (north up), the buildings and your arrow, with the region's name; click it for the large map, hide it with its button.
- **The clock beside it:** the hour of the day — drag it to any hour, pause the time or let the days run.
- **Getting about faster:** four speeds — walking, striding, riding, galloping (up to about fourteen times a walk) — with the mouse wheel or the keys 1–4; Shift still runs. **Space jumps** about 0.8 m, onto ledges and over low walls.
- **Arriving where you meant:** a click on the large map near a building takes you to its entrance; a click on open land turns you to face the nearest building.

## v6.0 — The world as a patch of land; faster start and travel (2026-10-27)

- **The regions now lie side by side** in a patch of land instead of along one valley: the Nile in the middle, and round it in a spiral by age Rome, Greece, Byzantium, the Levant, Francia, Tang China, Heian Japan and India. New regions will be added on the outside, ring by ring.
- **Mountain ridges between neighbouring regions,** crossed by passes; higher mountains at the world's end. **A river runs down each column of regions,** each as wide as its region needs (the Nile and the Bosphorus wide, the Tiber and the Seine narrower), through gorges in the ridges; **stone bridges** carry the roads over them. The roads join the regions in the spiral's order, and every road has been walked end to end by the new road check.
- **Faster start:** the world opens as soon as the buildings, ground and plants round your feet are ready and what you can see is compiled; the rest comes in as you go. One scene pass instead of two (the ambient occlusion now reads the depth), so about half as many shaders to compile and half the drawing each frame; the ground is computed several times faster; towns are made only when you come near.
- **Faster travel by map:** the view fades out, only the place you arrive at is made ready, and buildings far behind you are taken down so that memory does not grow.
- **Day and night:** days now pass (a day lasts half an hour): the sun climbs and sets on each region's own course for its latitude and season, the sky reddens at dusk, and at night the full moon lights the land, the stars and the Milky Way come out over a deep blue sky, and your eyes adapt to the dark. In the settings the time can also be held at morning, noon, evening or night, or at each place's own hour.
- **Picture quality** starts at "medium" on laptops (8 cores or fewer); "high" can be chosen in the settings.

## v5.9 — India and the Great Stupa at Sanchi (2026-10-27)

- **A new region, India,** north of Heian Japan over the pass of Mount Hira: the plain of Malwa with its red-brown earth, fields and palmyra palms, great banyans, teak and neem on the hills, a village of limewashed houses under clay tiles, and a warm, hazy winter afternoon.
- **The Great Stupa at Sanchi** as completed in the 1st century CE, on its flat-topped hill: climb the road to the south gateway past Ashoka's polished pillar with its lions; walk round the dome between the stone railing and the drum, then up the double stairway to the terrace and round again under the great white dome, with its square railing and triple parasol on top. The four gateways stand at the cardinal points, each of two posts with animal capitals and three architraves with curled ends. Nearby: Stupa 3 with its single gateway and a monastery of cells round a court.
- **Music:** a drone of tonic and fifth, a plucked string in a slow pentatonic mode, chant near the stupa.

## v5.8 — Heian Japan and the Phoenix Hall (2026-10-27)

- **A new region, Heian Japan,** north of Tang China over the pass of Mount Wutai: the green plain of Uji by the river, wooded hills of red pines and cryptomerias, maples in autumn red, bamboo groves, rice fields, a village of timber houses under bark and thatch roofs, and a soft autumn morning with mist on the water.
- **The Phoenix Hall of Byōdō-in** (1053), Amida's palace on earth: seen across its pond on its island, the central hall with its hip-and-gable roof and gilt phoenixes on the ridge, the pent roof lifted at the front so that Amida's face shows from the far bank, the wing corridors of two levels turning forward to their corner towers, the tail corridor behind; cross the arched bridge and walk round to the open doors to see the gilt Amida on his lotus pedestal before his nimbus, under the canopy, with the bodhisattvas on clouds high on the walls.
- **Ponds:** garden water dug into the ground, which you cannot wade; bridges cross it.
- **Music:** court music of the Heian period — a shō cluster, a flute and a koto outside; chant and a small bell inside.

## v5.7 — Tang China and the Foguang East Hall (2026-10-27)

- **A new region, Tang China,** north of Francia over a pass: loess hills with terraced fields, Chinese pines and arborvitae, a valley of elms and poplars, a village of grey-brick houses, and a dry northern sky that sometimes turns yellow with dust.
- **The Great East Hall of Foguang Monastery** (857), the grandest surviving Tang timber building: up three terraces to the hall facing west into the late sun; seven bays by four on red columns with lotus bases, bracket sets of seven ranks with their descending cantilevers on every column, the "seven red, eight white" architraves, the deep eaves and the hipped roof of grey tiles with its chiwei; inside, the latticed ceilings over two rings of columns and the altar with three seated Buddhas, attendants, Manjuśrī on his lion, Samantabhadra on his elephant and the heavenly kings. The Tang stone pillar of 857 and the old hexagonal pagoda stand on the terrace.
- **Music:** a chanted sutra on the pentatonic scale with the wooden fish and the bowl-bell; the pipa and flute outside.

## v5.6 — Francia and the Sainte-Chapelle (2026-10-27)

- **A new region, Francia,** north of the Levant over a pass: the plain of the Seine with Montmartre and Sainte-Geneviève, oaks, elms, poplars and willows, apple orchards and fields in strips, a summer sky that clouds over and showers, and a town of timber-framed houses with jettied storeys and steep gables.
- **The Sainte-Chapelle** as consecrated in 1248: the lower chapel under blue vaults on painted columns; up the stair to the upper porch and into the upper chapel — fifteen windows of stained glass between slender gilded shafts, rib vaults of blue with gold stars, the apse with the tribune of the relics, the apostles on the piers; outside, buttresses with pinnacles, gables over the windows, the rose, the steep lead roof and the spire, and the round towers of the palace.
- **Stained glass that colours the light:** the sun through the windows throws coloured patches; the baked light passes through the glass too.
- **Gothic vocabulary:** pointed arches, quadripartite and apse rib vaults, bar tracery, buttresses, gables, roofs and spires.
- **Music:** organum of the Notre-Dame school (a held tenor and a voice in the long–short rhythmic mode), plainchant below, bells outside.

## v5.5 — Faster start, travel by map (2026-10-27)

- **The world opens by itself** when it is ready — no more Enter button. Click (or press a key) to look around and start the music.
- **A real loading bar:** what is being prepared (renderer, land, buildings, plants, light), the percentage, and about how many seconds are left; from the second visit on, the estimate uses how long the last start took on your machine.
- **Faster start:** only the land, buildings and plants near you are made before the world opens — the distant ones keep arriving while you look around; materials of the same kind now share one shader, and all the plants share theirs, so far fewer shaders are compiled (about 90 pipelines instead of 310).
- **Travel by map:** click anywhere on the land to go there (a crosshair shows where); click a building or its name to go to its entrance. The map now shows the whole world.

## v5.4 — The Levant and the Dome of the Rock (2026-10-27)

- **A new region, the Levant,** north of Byzantium over a pass: Mount Moriah with the esplanade, the Kidron valley and the Mount of Olives, olive groves on the slopes, cypresses, carobs and garrigue, a clear dry sky (sometimes the hot dusty sharav, sometimes a winter shower), and a town of pale stone houses with low domes on their flat roofs.
- **The Dome of the Rock** as completed in 691/92: the octagon of walls with marble below and glass mosaic above, the four porches and doors, 36 arched windows; inside, the octagonal arcade of piers and columns tied by gilded beams, the circular arcade round the Rock, the gold drum with its sixteen windows, the gilded double dome; painted ceilings over the two ambulatories; the Rock itself behind a wooden screen. On its raised platform with four flights of stairs, and the **Dome of the Chain** beside it, with its eleven and six columns and its mihrab.
- **Music:** inside, a single ornamented voice over a drone in a mode with a three-quarter-tone step; outside, the oud, the reed flute and the frame drum.

## v5.3 — Byzantium and Hagia Sophia (2026-10-27)

- **A new region, Byzantium,** north of Greece over a mountain pass: the hills of Constantinople above the water, a grey sea-air climate with drizzle, sea mist and the north-east wind, cypresses and plane trees, and a town of tiled houses with upper storeys jutting over the streets.
- **Hagia Sophia** as rebuilt in 562, at true scale: the great dome floating on its ring of forty windows over four pendentives, the two semidomes and four exedrae with porphyry and green marble columns, the galleries (climb the ramp tower), the tympana full of windows, the apse with the clergy's tiers, the silver chancel and ciborium, the ambo, rings of oil lamps, the two narthexes and the Imperial Door, the atrium with its fountain. Gold mosaic on every vault, walls of book-matched marble.
- **Byzantine chant**: voices over a held drone, ringing for twelve seconds under the dome; the wooden semantron outside.
- Fixes: the sun's glare no longer floods the picture; leaves and grass are no longer black against the light; gentler sand ripples; redder Attic earth.

## v5.2 — Regions, sky and weather (2026-10-26)

Every building now stands in a small world of its own.

- **Three regions along one river**, each a basin between ridges, crossed by roads over passes: **the Nile** (flood plain with fields, palm groves, papyrus and reeds at the water, a desert escarpment and dunes, and the mud-brick town of Edfu on its mound around the temple), **Rome** (a plain among hills with stone pines, cypresses, holm oaks and oleanders, and the Pantheon's forecourt closed by granite porticoes), **Greece** (olive groves in rows, Aleppo pines and maquis on the hills, red earth and dry grass, the Acropolis rising over the plain).
- **Each region has its own sky:** its own time of day (Egyptian late afternoon, a Roman spring morning, an Attic noon), haze and light, and **weather that changes** every few minutes — clouds whose shadows drift over the ground, dust in Egypt, showers in Rome with wet ground and puddles, the meltemi in Greece. Crossing a pass, the sky changes with the land.
- **Lower, more natural exposure**, and baked light in every building matched to its region's sun.
- **Plants that move:** trees, palms, shrubs and grass sway in the wind, harder when it blows.
- **Music fixed** (it could stay silent after entering); rain and wind can now be heard.

## v5.1 — The Parthenon and the Pantheon (2026-10-26)

- **The Pantheon** (Rome, c. AD 114–128) at true scale: the portico of sixteen granite Corinthian columns in three aisles, grey in front and pink behind; the bronze doors; the rotunda, a sphere of 43.3 m with seven niches between giallo antico and pavonazzetto columns, eight aediculae with porphyry columns, the floor of porphyry, granite and marble circles and squares; the dome of 140 coffers, each stepped back four times, and the open oculus throwing its disc of sun across them. Outside, the step rings and the gilt-bronze roof.

- **The Parthenon** (Athens, 447–432 BC) at true scale on a new **Acropolis** rock north of Edfu: 46 Doric columns with their 20 flutes and measured entasis, the corner columns thicker and closer, triglyphs and metopes with the corner triglyphs pushed to the corners, pediments, marble roof tiles and antefixes, the marble-coffered walkway around the cella. Inside: the two-tier colonnade around the gold-and-ivory Athena Parthenos with her shield, spear and Nike, the shallow pool before her, the timber coffered ceiling; behind, the treasury room with its four Ionic columns. The east door between its two windows lights the statue.
- **Hills and cliffs:** the world now has terrain; climb the Acropolis from the west, the cliffs on the other sides cannot be climbed.
- **Music** of the Parthenon: kithara and aulos in the ancient Dorian mode.
- Edfu: the roof stairs and the roof, inner cedar doors, a finer sacred barque and palms.

## v5.0 — A world of architecture begins (2026-10-26)

The project starts again as a walkable, realistic world of buildings from every age and civilization.

- **The Temple of Horus at Edfu, rebuilt at true scale** from a new sourced dossier: a 36 m pylon with flagpoles and granite falcons, the court of 32 columns with every capital different and paired across the axis, the pronaos of 18 columns behind its screen walls, the hall of appearances and its side rooms, the offering hall, the hall of the Ennead, the sanctuary with the granite naos of Nectanebo II and the sacred barque, the corridor of mysteries with nine chapels, and the ambulatory inside the enclosure wall. Each hall a step higher, lower and darker than the last.
- **Realistic light:** sun with soft cascaded shadows, light bounced off the stone and from the sky baked into every room, oil lamps glowing in the inner chapels, ambient occlusion, and eyes that adapt as you walk from the sunlit court into the dark sanctuary.
- **Stone that looks like stone:** sandstone laid in real courses, column drums, paving flags, polished granite, cedar doors — all generated, nothing copied.
- **Music** in the manner of a Ptolemaic temple — harp, sistrum, frame drum, a sung drone — which changes from the open court to the halls to the sanctuary.
- **The river** runs beside the temple, with palms along the forecourt and the enclosure.
- **Walk freely**: no markers, no numbers, no route on screen. A map jumps to any building. English and Chinese.
- The old loci, notes and toy-style models are gone.
