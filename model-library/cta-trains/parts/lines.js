/*
 * CTA's eight 'L' lines. color is CTA's published line color (its branding page for developers); sign is that color as its lit
 * LED destination sign shows it, by eye from photos for Green, Purple and Red and assumed for the others. ink is the sign's
 * lettering. signs are what the sign says, the usual one first ("Loop", "95th" and "Ashland/63" are in photos; the rest are
 * assumed short forms of the terminals' names). cars is the usual train and carsMax the longest, from Wikipedia's page on each
 * line: CTA's own pages searched didn't give them, so treat them as assumed. run is a made-up run number, except 007, 117,
 * 515 and 809, which are in photos. marker is the pair of marker lamps lit at the front.
 */
const TEAL = 0x38e0cf, WHITE = 0xfff6e0;
export const CTA_LINES = {
  Red:    { name: "Red Line",    color: "#c60c30", sign: "#e0152f", ink: "#ffffff", terminals: ["Howard", "95th/Dan Ryan"],                    signs: ["95th", "Howard"],                           cars: 8, carsMax: 8, run: "809", marker: TEAL },
  Blue:   { name: "Blue Line",   color: "#00a1de", sign: "#00a1de", ink: "#ffffff", terminals: ["O'Hare", "Forest Park"],                     signs: ["O'Hare", "Forest Park"],                    cars: 8, carsMax: 8, run: "117", marker: TEAL },
  Brown:  { name: "Brown Line",  color: "#62361b", sign: "#7a4420", ink: "#ffffff", terminals: ["Kimball", "Loop"],                           signs: ["Loop", "Kimball"],                          cars: 8, carsMax: 8, run: "409", marker: TEAL },
  Green:  { name: "Green Line",  color: "#009b3a", sign: "#00a04a", ink: "#ffffff", terminals: ["Harlem/Lake", "Ashland/63rd", "Cottage Grove"], signs: ["Harlem/Lake", "Ashland/63", "Cottage Grove"], cars: 6, carsMax: 8, run: "007", marker: TEAL },
  Orange: { name: "Orange Line", color: "#f9461c", sign: "#f9461c", ink: "#ffffff", terminals: ["Midway", "Loop"],                            signs: ["Loop", "Midway"],                           cars: 8, carsMax: 8, run: "709", marker: TEAL },
  Pink:   { name: "Pink Line",   color: "#e27ea6", sign: "#e86a9f", ink: "#ffffff", terminals: ["54th/Cermak", "Loop"],                       signs: ["Loop", "54th/Cermak"],                      cars: 4, carsMax: 8, run: "311", marker: TEAL },
  Purple: { name: "Purple Line", color: "#522398", sign: "#6a25d0", ink: "#ffffff", terminals: ["Linden", "Howard", "Loop"],                   signs: ["Loop", "Linden", "Howard"],                 cars: 6, carsMax: 6, run: "515", marker: WHITE },
  Yellow: { name: "Yellow Line", color: "#f9e300", sign: "#f9e300", ink: "#1a1a1a", terminals: ["Dempster-Skokie", "Howard"],                 signs: ["Dempster-Skokie", "Howard"],                cars: 2, carsMax: 4, run: "509", marker: TEAL },
};
export const lineOf = (line) => { const L = CTA_LINES[line]; if (!L) throw new Error("cta-trains: line must be one of " + Object.keys(CTA_LINES).join(", ")); return L; };
