// The three scenes and the seven planted differences in each.
// Coordinates are in panel space (560 x 420); radius is the click target.

export const LEVELS = [
  {
    name: "Level 1 · Harbor at Dusk",
    scene: "harbor",
    timeLimit: 180,
    differences: [
      { x: 452, y: 92, r: 42, label: "the sun became a moon" },
      { x: 232, y: 128, r: 30, label: "the boat flag changed colour" },
      { x: 486, y: 196, r: 30, label: "the lighthouse lamp went dark" },
      { x: 118, y: 78, r: 32, label: "an extra bird joined the flock" },
      { x: 248, y: 238, r: 34, label: "a patch appeared on the sail" },
      { x: 82, y: 352, r: 36, label: "the buoy changed its stripes" },
      { x: 322, y: 62, r: 44, label: "a cloud drifted away" },
    ],
  },
  {
    name: "Level 2 · The Cozy Cabin",
    scene: "cabin",
    timeLimit: 165,
    differences: [
      { x: 140, y: 92, r: 34, label: "the moon changed its phase" },
      { x: 238, y: 128, r: 30, label: "one book changed its spine" },
      { x: 270, y: 58, r: 30, label: "the plant grew a flower" },
      { x: 350, y: 110, r: 40, label: "the picture lost its sun" },
      { x: 470, y: 138, r: 32, label: "the clock tells another time" },
      { x: 468, y: 302, r: 42, label: "the fire burns blue" },
      { x: 292, y: 366, r: 38, label: "the cat gained a patch" },
    ],
  },
  {
    name: "Level 3 · Garden Market",
    scene: "market",
    timeLimit: 150,
    differences: [
      { x: 285, y: 104, r: 44, label: "the sign changed its trade" },
      { x: 430, y: 152, r: 46, label: "the awning changed its stripes" },
      { x: 472, y: 72, r: 38, label: "a balloon changed colour" },
      { x: 132, y: 132, r: 36, label: "the kite lost a bow" },
      { x: 140, y: 316, r: 42, label: "the apples turned green" },
      { x: 92, y: 390, r: 40, label: "the flowers changed colour" },
      { x: 292, y: 352, r: 34, label: "the cat got a collar bell" },
    ],
  },
];
