/** Maps destination slugs to their official tourism website URLs. */
export const tourismLinks: Record<string, string> = {
  munich: 'https://www.simply-munich.com',
  nuremberg: 'https://tourismus.nuernberg.de',
  augsburg: 'https://www.augsburg-tourismus.de',
  regensburg: 'https://tourismus.regensburg.de',
  wuerzburg: 'https://www.wuerzburg.de/tourismus',
  bamberg: 'https://www.bamberg.info',
  oberstdorf: 'https://www.oberstdorf.de',
};

/**
 * Additional cities not yet in the destinations table.
 * These will be used once those destinations are added.
 */
export const futureTourismLinks: Record<string, string> = {
  ingolstadt: 'https://www.ingolstadt-tourismus.de',
  fuerth: 'https://tourismus.fuerth.de',
  erlangen: 'https://www.erlangen.info',
  bayreuth: 'https://www.bayreuth-tourismus.de',
  aschaffenburg: 'https://www.aschaffenburg-tourismus.de',
  landshut: 'https://www.landshut-tourismus.bayern',
  rosenheim: 'https://www.rosenheim.de/tourismus',
  passau: 'https://tourismus.passau.de',
  straubing: 'https://tourismus.straubing.de',
  abensberg: 'https://www.abensberg.de/tourismus',
  'bad-toelz': 'https://www.bad-toelz.de',
  'bad-reichenhall': 'https://www.bad-reichenhall.de',
  memmingen: 'https://www.memmingen.de/tourismus',
  kempten: 'https://www.kempten-tourismus.de',
  schweinfurt: 'https://www.schweinfurt-tourismus.de',
  ruhpolding: 'https://www.ruhpolding.de',
};
