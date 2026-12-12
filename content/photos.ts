/**
 * Central registry of genuine club photography. Every image on the site comes
 * from here, so alt text and crops are written once.
 *
 * All images are Carrington RUFC players, matches or socials, recovered from
 * the v1 site and the photographer's local archive. Template stock imagery
 * from v1 has not been carried over.
 */
export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position, to keep faces in frame when cropped. */
  focus?: string;
}

export const photos = {
  huddle: { src: "/images/club/team-huddle.jpg", width: 1920, height: 984, alt: "Carrington players in red and gold shirts, arms linked in a team huddle on an open pitch", focus: "50% 45%" },
  squad: { src: "/images/club/squad-photo.jpg", width: 1920, height: 858, alt: "The Carrington squad lined up for a team photo in red and gold kit, one player lying across the front row", focus: "50% 50%" },
  maul: { src: "/images/club/match-maul.jpg", width: 1402, height: 640, alt: "Carrington forwards driving into a tackle during a sunny home match, spectators along the rail", focus: "40% 50%" },
  tackle: { src: "/images/club/match-tackle.jpg", width: 1402, height: 640, alt: "A Carrington player in red and gold carries into contact against a side in black and white hoops", focus: "45% 40%" },
  carry: { src: "/images/club/match-carry.jpg", width: 1368, height: 1369, alt: "A Carrington defender in red and gold lines up a tackle on a ball carrier in black and white hoops", focus: "45% 40%" },
  lineout: { src: "/images/club/blog-2.jpg", width: 1020, height: 574, alt: "A Carrington jumper lifted high to win a lineout against a blue winter sky", focus: "50% 30%" },
  socialGroup: { src: "/images/club/blog-3.jpg", width: 1020, height: 574, alt: "Carrington players and supporters together on a sunny afternoon after a match", focus: "50% 40%" },
  squadLine: { src: "/images/club/blog-4.jpg", width: 1020, height: 574, alt: "Carrington players arm in arm in a line after a match", focus: "50% 40%" },
  summerSocial: { src: "/images/club/social-summer.jpg", width: 734, height: 488, alt: "Club members dressed up for a summer social, one wearing a red and gold Carrington shirt", focus: "50% 40%" },
  duskPlayer: { src: "/images/club/training-dusk-player.jpg", width: 1333, height: 2000, alt: "A Carrington player at evening training under a dusk sky", focus: "50% 35%" },
  duskCoach: { src: "/images/club/training-dusk-coach.jpg", width: 1317, height: 2000, alt: "A Carrington coach in club training kit walks a line of cones at dusk, ball in hand", focus: "50% 45%" },
} as const satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
