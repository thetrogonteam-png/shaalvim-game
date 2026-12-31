# Shaalvim: The Game

A 3D open-world story game set in Shaalvim and Nof Ayalon. The story and everyone in it are invented. Rav Yammer (Rosh Yeshiva) and Rav Leibowitz (Menahel) are named as themselves and have no part in the story. It is a plain static site: there is nothing to build or install.

## Files

- `index.html`: the page, menus and controls
- `game.js`: the main loop, driving, buildings, roads
- `life.js`: walking, people, quests, jobs, the farm, the week and Shabbos
- `rooms.js`: walk-in rooms, characters, animals and rides
- `sessions.js`: Rabbi Yochai's learning sessions
- `content.js`: sefarim, melachos, shops, jobs and deliveries
- `minigames.js`: the 39 melachos games and workshop games
- `town.js`: the raised courts, campus fence, playgrounds, footpaths, shrubs and building details
- `cars.js`: town traffic, chases, crashes, fires and explosions
- `campus.js`: the campus: the walk to the dorms, the dorm courtyard and the parking lot in front, rebuilt from photos
- `trail.js`: the walk from the dorm parking lot to the Makolet: the red path, the lane, and the Makolet front, rebuilt from photos
- `props.js`: street objects you can knock over, and front yards
- `day.js`: the yeshiva schedule and how people react to your stars
- `story.js`: The Charter, a story with two invented board members
- `war.js`: stars, fights, angry drivers, explosions, the rifle, stolen cars and soldiers
- `gangs.js`: taking sides, ambushes, fights that go indoors, bystanders
- `people.json`: figures and clothes
- `cars.json`: cars and street bins
- `gfx.js`: textures, trees, vehicles, people, terrain
- `data.js`: streets, buildings and land cover
- `dem.json`: terrain heights
- `trees.json`: tree models
- `tex/`: texture images
- `title/`: the title film and its first picture, for tall and wide screens
- `bake.js`: draws things that stand still in a few big pieces, and skips what is out of sight, to keep the game smooth
- `models.js`, `models.json`: scanned chairs, tables and boulders
- `cat.js`, `cat.json`: the cat by the dorm door

## Run it on a computer

Opening `index.html` by double-clicking will not work, because the game loads its files over the web. From this folder run `python3 -m http.server` and open http://localhost:8000.

## Credits

- Streets and buildings: (c) OpenStreetMap contributors, ODbL. https://www.openstreetmap.org/copyright
- Terrain: traced from OpenTopoMap contours, CC-BY-SA 3.0; heights from SRTM and Sonny. https://opentopomap.org
- Leaf, bark and soil textures and tree generator: EZ-Tree by Daniel Greenheck, MIT (see `LICENSE-ez-tree.txt`)
- Figures, skin, hair and clothes: MakeHuman community assets, CC0. http://www.makehumancommunity.org
- Photo textures for stone, plaster, concrete, grass, soil, asphalt, roof tiles, floors, wood and palm bark, and the scanned furniture and boulders: Poly Haven and ambientCG, CC0. https://polyhaven.com, https://ambientcg.com
- Cars and street bins: Gazebo model library by Nate Koenig, Ian Chen and Cole Biesemeyer (Open Robotics), CC BY 3.0, badges removed and sizes changed. https://github.com/osrf/gazebo_models
- Brick, paver, hexagon, stone, step and turf textures on the campus: made from the owner’s own photos of Shaalvim
- 3D engine: three.js, MIT, loaded from jsDelivr
