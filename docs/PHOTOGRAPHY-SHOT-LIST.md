# Photography shot list: Carrington RUFC

The redesign uses only genuine club photography: 11 images in total. That is enough to launch, but several photos have to appear on more than one page, a few are low resolution, and there are gaps for training, the clubhouse and new players. This list targets those gaps, in priority order.

## What exists now

| Image | Size | Quality | Used for |
|---|---|---|---|
| Team huddle (`team-huddle.jpg`) | 1920 × 984 | Good, but soft when shown full-screen | Homepage hero, Teams, Membership |
| Squad photo (`squad-photo.jpg`) | 1920 × 858 | Fair: World Rugby banners in frame | Our Club, Sponsors, archive |
| Match: maul and tackle (`match-maul`, `match-tackle`) | 1402 × 640 | Fair | Teams, Fixtures, news |
| Evening training portraits (`training-dusk-*`) | 2000 px tall | Excellent | Training, About, Volunteer |
| Socials (`blog-3`, `social-summer`) | 1020 and 734 wide | Low resolution | More than rugby, Community |
| Lineout and squad line (`blog-2`, `blog-4`) | 1020 × 574 | Low resolution | History, news |

## Priority shots

### 1. A new hero image (the single most important shot)
- **Wide, landscape (3:2 or 16:9), at least 3000 px wide**, red and gold shirts clearly visible.
- Options: the squad running out, a scrum or lineout from a low angle on a home matchday, or the huddle repeated from behind the circle so faces are visible.
- Leave negative space on the left third for the headline. Shoot both golden hour and floodlit versions.

### 2. Wednesday training (for Training, Membership and the homepage strip)
- Mixed-ability drills: a newcomer being coached through a pass or tackle technique (with consent).
- A coach briefing the group: faces, cones, floodlights.
- Close details: boots on artificial grass, a ball in hands, a gum shield, cones in a line.
- Two or three portrait-orientation (4:5) shots to match the existing dusk series.

### 3. First-night welcome (for Join the club)
- Someone being greeted and introduced on arrival.
- A small group chatting after the session.

### 4. Matchday (for Fixtures and match reports)
- The team photo, re-shot cleanly in club kit **without third-party banners**, at 3000 px or wider.
- Action from a home game: carries, tackles, tries, the kicking tee.
- Touchline supporters and families.
- The scoreboard or team sheet, for match report headers.

### 5. Club life (for Community and More than rugby)
- The Windmill, or the current clubhouse: exterior, and the team inside after a game.
- Unders v Overs, the Christmas night out, or any end-of-season presentation.
- A volunteer at work: running the line, setting up, the bar or kit.

### 6. Place (for History and local SEO)
- The Manchester Road pitch, or the current home ground, wide and empty at dusk.
- Partington Sports Village signage and pitches.
- Any archive photos of Shell Carrington RUFC (scan prints at 600 dpi).

### 7. Sponsors (for Sponsors and partners)
- Sponsor logos clearly visible on shirts in close detail.
- A sponsor representative with the squad, if the relationship allows.

## v3 art direction (what new photography should look like)

The v3 site frames every photograph with the crest's 17° slant and grades it to sit on midnight navy and warm paper. New shots should suit that:

- **Documentary, not posed.** Real moments at training and matchdays: laces being tied, cones going out, the walk off the pitch, the clubhouse after. Avoid staged "thumbs up" groups.
- **Evening light.** The two dusk training portraits are the best images the club has. Wednesday sessions at sunset are the house look.
- **Room on one side.** Slanted windows cut a corner, so keep faces away from the frame edges.
- **Club kit.** Red and gold shirts wherever possible. The current evening player portrait shows a Japan shirt and should be replaced first.
- **Details.** Close-ups (boots, ball, tape, the crest on a shirt) are used as texture beside text. Shoot plenty.
- **Graded in the pipeline.** Supply ungraded JPEGs. `scripts/grade-photos.py` applies the house grade (tamed greens, navy shadows, warm highlights) and makes monochrome variants for heritage use.

## Video, later

Video is not needed to launch, and the site does not use placeholder footage. When the club has real material, it should be used like this:

1. **A 6–10 second silent loop** of Wednesday training at dusk for the homepage hero, behind the same diagonal split. Shot horizontally, steady, with no faces close to the split line. Under 2MB (H.264 and WebM), with a still photograph as its poster. It will not play for visitors who ask for reduced motion.
2. **A 60–90 second "first night" film**, from arriving at the car park to the post-session drink, for Join the club and social channels. Captions are required.
3. **Short vertical clips** (tries, lineouts, socials) for Instagram, linked from Stories rather than embedded.

Host the larger films on YouTube or Vimeo, and load them only after a click so the site stays fast.

## Technical guidance

- Deliver JPEGs at full resolution in sRGB. The site generates responsive AVIF and WebP versions automatically.
- Shoot landscape for heroes and section backgrounds, and 4:5 portrait for side panels.
- Leave room around faces: images are cropped responsively from 16:9 down to 4:5 on mobile.
- Get consent from everyone identifiable. Take extra care with anyone under 18 at mixed events, in line with RFU safeguarding guidance.
- Name files descriptively (`training-newcomer-passing.jpg`) and add them to `content/photos.ts` with alt text and a focal point.
