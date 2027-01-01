// Operator's-eye ride along the whole Clinton-Roosevelt Connector: north on
// the Metra Electric as it pulls out of McCormick Place, calling at
// 18th (Soldier Field), then down a ramp and through the portal,
// west to Roosevelt, north under Clinton Street calling at Taylor/Clinton,
// Union Station and Randolph/Clinton, then up a ramp and out onto the
// surface to Chicago/Halsted, an open-air station beside the Halsted St and
// Chicago Ave viaducts, and on round onto Metra's UP North tracks to
// Division/Elston and Clybourn.
//
// Three times the film leaves the cab: above the south portal as the train goes
// in, in the tunnel ahead of the train looking back at its cab, and above the
// north portal as it comes out and calls at Chicago/Halsted, from where the
// camera pulls back over the city before the film returns to the cab (see SHOTS).
//
// Everything drawn is a pure function of t (seconds), so frames can be
// rendered in any order. `city` is assets/city.js (real buildings, water,
// parks, the route and its stations, in local metres: x east, z south, y up).
//
// What is real and what is assumed:
//   real     the station positions, the four straight legs of the alignment,
//            every building footprint and height, the river, lake and parks
//   assumed  the curves between the legs (single circular arcs; the drawn
//            alignment wobbles), the whole vertical profile (both ramps, both
//            portals, the depth, and that the line surfaces at its north
//            end), the tunnel and station design, the neighbouring tracks,
//            everything about Chicago/Halsted, 18th, Division/Elston and Clybourn stations but
//            their positions, the curve onto the UP North, and that its tracks are at grade there
//
// Hyde Park to Rogers Park: the plan now starts on the Metra Electric south of 59th (University of Chicago) and runs
// on along the UP North past Rogers Park, on OpenStreetMap's track (assets/tracks.js, from tools/build-tracks.mjs).
// From 59th through McCormick Place and 18th the line is on the real Metra Electric (the main film's straight chord
// there missed the curve between them); past 18th it eases onto the main film's straight JOIN_SIGMA metres from that
// film's first frame (planStart), and from there to LOW_LINE's end it is the main film's line. D0 in createCabRide
// is where planStart would be along the plan, so a point s metres along the straight is D0 + s.
import { ME_LINE, JOIN_SIGMA, ME_SIDES, UPN_LINE, BROWN_LINE, BROWN_ADDISON } from "./tracks.js";
import { buildRiverBridge } from "./webster-bridge.js";
import { ELSTON_DIP, ELSTON_WALLS, buildElstonStreets, elstonRaised, lerpAt } from "./elston-area.js";
import { buildCrossTowner, TRAIN_LENGTH, FLIRT_CAB, CONSIST } from "../model-library/crosstowner-train/crosstowner-train.js";
import { BEMU_CONSIST } from "../model-library/flirt-powerpack/flirt-powerpack.js";
import { cloudAt, CLOUD_LIT, CLOUD_SHADE } from "./clouds.js";
import { createMotionBlur } from "./motion-blur.js";
import { createSurfaces } from "./surfaces.js";
import { buildCasinoLot, CASINO_LOT_SITES } from "./casino-lot.js";
import { buildKiss, KISS_LENGTH } from "../model-library/kiss-train/kiss-train.js";
import { buildBallysResort, ballysPlan } from "../model-library/ballys-resort/ballys-resort.js";
import { peopleKit } from "../model-library/_lib/people.js";
import { buildObamaCenter, obamaSite } from "../model-library/obama-center/obama-center.js";
import { buildGriffinMsi, griffinMsiBuildingFootprints } from "../model-library/griffin-msi/griffin-msi.js";
import { buildGriffinMsiSouthEntrance } from "../model-library/griffin-msi-south-entrance/griffin-msi-south-entrance.js";
import { buildSouthPortal, southPortalSite } from "../model-library/south-portal/south-portal.js";
import { LAKE_SHORE } from "./lake.js";
import { buildMuseumPark, museumParkSite } from "../model-library/museum-park/museum-park.js";
import { buildHalstedPointe, halstedPointeSite } from "../model-library/halsted-pointe/halsted-pointe.js";
import { buildFoundryPark, foundryParkSite } from "../model-library/foundry-park/foundry-park.js";
import { buildSoldierField, soldierFieldSite } from "../model-library/soldier-field/soldier-field.js";
import { buildWillisTower, willisTowerSite } from "../model-library/willis-tower/willis-tower.js";
import { buildPrairieMaterial, prairieMaterialSite } from "../model-library/prairie-material/prairie-material.js";
import { buildTargetDivision, targetDivisionSite } from "../model-library/target-division/target-division.js";
import { buildSolstice, solsticeSite } from "../model-library/solstice-on-the-park/solstice-on-the-park.js";
import { buildNorthMichigan875, northMichigan875Site } from "../model-library/875-north-michigan/875-north-michigan.js";
import { buildElizabeth410, elizabeth410Site } from "../model-library/elizabeth-410/elizabeth-410.js";
import { buildMarcey1840, marcey1840Site } from "../model-library/marcey-1840/marcey-1840.js";
import { buildSaltShed, saltShedSite } from "../model-library/salt-shed/salt-shed.js";
import { buildChicago700w, chicago700wSite } from "../model-library/chicago-700w/chicago-700w.js";
import STREETS from "./streets-named.js";
import { buildNorthAveYard, northAveYardSite } from "../model-library/north-ave-yard/north-ave-yard.js";
import { buildNewCity, newCitySite } from "../model-library/new-city/new-city.js";
import { buildChicagoBlueEntrance, chicagoBlueEntranceSite, buildBlueLineKiosks, blueLineKiosksSite } from "../model-library/chicago-blue-entrance/chicago-blue-entrance.js";
import { buildHowardClark, howardClarkSite, HOWARD_CLARK_CENTRE } from "../model-library/howard-clark/howard-clark.js";
import { buildStation63rd, station63rdSite } from "../model-library/station-63rd/station-63rd.js";
import { buildApostolicChurchOfGod } from "../model-library/apostolic-church-of-god/apostolic-church-of-god.js";
import { buildWoodlawnCentral, woodlawnCentralSite, WOODLAWN_CENTRAL_CENTRE } from "../model-library/woodlawn-central/woodlawn-central.js";
import { LOW_LINE_FREIGHT, LOW_LINE_ROUTE } from "./low-line-route.js";
import { buildLowLine, lowLineSite } from "../model-library/low-line/low-line.js";
import { buildOhioFeeder, ohioFeederMilwaukeeSite, ohioFeederSite } from "../model-library/ohio-feeder/ohio-feeder.js";
import { buildNorthPortal, northPortalSite } from "../model-library/north-portal/north-portal.js";
import { buildProject1901, project1901Site } from "../model-library/project-1901/project-1901.js";
import { buildDamenGreenLine, damenGreenLineSite } from "../model-library/damen-green-line/damen-green-line.js";
import { buildMalcolmXCollege, malcolmXCollegeSite } from "../model-library/malcolm-x-college/malcolm-x-college.js";
import { buildFifthThirdArena, fifthThirdArenaSite } from "../model-library/fifth-third-arena/fifth-third-arena.js";
import { buildFireStadium78, fireStadium78Site, FIRE_STADIUM_78_CENTRE } from "../model-library/fire-stadium-78/fire-stadium-78.js";
import { buildWells1010, wells1010Site, WELLS_1010_CENTRE } from "../model-library/wells-1010/wells-1010.js";
import { buildRooseveltCollection, rooseveltCollectionSite, ROOSEVELT_COLLECTION_CENTRE } from "../model-library/roosevelt-collection/roosevelt-collection.js";
import { buildRiverCity, riverCitySite, RIVER_CITY_CENTRE } from "../model-library/river-city/river-city.js";
import { buildTargetClark, targetClarkSite } from "../model-library/target-clark/target-clark.js";
import { buildUnionStationPowerPlant, unionStationPowerPlantSite } from "../model-library/union-station-power-plant/union-station-power-plant.js";
import { buildRooseveltYards, rooseveltYardsSite } from "../model-library/roosevelt-yards/roosevelt-yards.js";
import { buildRooseveltRoadBridge, rooseveltRoadBridgeSite } from "../model-library/roosevelt-road-bridge/roosevelt-road-bridge.js";
import { buildMetraUpTrain, placeMetraTrain } from "../model-library/metra-up-train/metra-up-train.js";
import { buildRockIslandLine, rockIslandLineSite, rockIslandTrack, buildMetraTrain } from "../model-library/rock-island-line/rock-island-line.js";
import { buildOldPostOffice, oldPostOfficeSite } from "../model-library/old-post-office/old-post-office.js";
import { buildMccormickPlace, mccormickPlaceSite } from "../model-library/mccormick-place/mccormick-place.js";
import { buildUnionStationChicago, unionStationChicagoSite } from "../model-library/union-station-chicago/union-station-chicago.js";
import { buildMccormickSquare, mccormickSquareSite } from "../model-library/mccormick-square/mccormick-square.js";
import { buildOgilvie500WestMadison, ogilvie500WestMadisonSite } from "../model-library/ogilvie-500-west-madison/ogilvie-500-west-madison.js";
import { buildOgilvieEmbankment, ogilvieEmbankmentSite } from "../model-library/ogilvie-embankment/ogilvie-embankment.js";
import { buildHowardClarkArea, howardClarkAreaSite } from "../model-library/howard-clark-area/howard-clark-area.js";
import { buildChicagoHalstedViaducts, chicagoHalstedViaductsSite, chicagoHalstedEastEdge } from "../model-library/chicago-halsted-viaducts/chicago-halsted-viaducts.js";
import { buildChicagoHalstedArea, chicagoHalstedAreaSite } from "../model-library/chicago-halsted-area/chicago-halsted-area.js";
import { buildCortlandStreetBridge, cortlandStreetBridgeSite } from "../model-library/cortland-street-bridge/cortland-street-bridge.js";
import { buildClybournStationHouse, clybournStationHouseSite } from "../model-library/clybourn-station-house/clybourn-station-house.js";
import { buildDivisionOrleans, divisionOrleansSite } from "../model-library/division-orleans/division-orleans.js";
import { buildDivisionOrleansArea, divisionOrleansAreaSite } from "../model-library/division-orleans-area/division-orleans-area.js";
import { buildPickensKane, pickensKaneSite, pickensKaneFootprints } from "../model-library/pickens-kane/pickens-kane.js";
import { buildFieldMuseum, fieldMuseumSite, fieldMuseumBuildingFootprints } from "../model-library/field-museum/field-museum.js";
import { buildThousandM, thousandMSite, thousandMBuildingFootprints } from "../model-library/1000m-thousand-m/1000m-thousand-m.js";
import { buildSpokeMorgan, spokeMorganSite, spokeMorganBuildingFootprints } from "../model-library/spoke-morgan/spoke-morgan.js";
import { buildAvenir730, avenir730Site, avenir730BuildingFootprints } from "../model-library/avenir-730-n-milwaukee/avenir-730-n-milwaukee.js";
import { buildWesterly740, westerly740Site, westerly740BuildingFootprints } from "../model-library/westerly-740-n-aberdeen/westerly-740-n-aberdeen.js";
import { buildMichiganAvenue, michiganAvenueSite, michiganAvenueBuildingFootprints } from "../model-library/michigan-avenue/michigan-avenue.js";
import { buildPremierFlagStadium, premierFlagStadiumSite, premierFlagStadiumBuildingFootprints } from "../model-library/premier-flag-stadium/premier-flag-stadium.js";
import { buildLathrop1c, lathrop1cSite, lathrop1cBuildingFootprints } from "../model-library/lathrop-1c/lathrop-1c.js";
import { buildLathropNeighbors, lathropNeighborsSite, lathropNeighborsBuildingFootprints } from "../model-library/lathrop-neighbors/lathrop-neighbors.js";
import { buildConcord1229, concord1229Site, concord1229BuildingFootprints } from "../model-library/concord-1229/concord-1229.js";
import { buildSheddAquarium, sheddAquariumSite, sheddAquariumBuildingFootprints } from "../model-library/shedd-aquarium/shedd-aquarium.js";
import { buildJwMarriott, jwMarriottSite, jwMarriottBuildingFootprints } from "../model-library/jw-marriott/jw-marriott.js";
import { buildSouthbridge1c, southbridge1cSite, southbridge1cBuildingFootprints } from "../model-library/southbridge-1c/southbridge-1c.js";
import { buildDaleyCenter, daleyCenterSite, daleyCenterBuildingFootprints } from "../model-library/daley-center/daley-center.js";
import { buildCookCountyAdmin, cookCountyAdminSite, cookCountyAdminBuildingFootprints } from "../model-library/cook-county-admin-69-w-washington/cook-county-admin-69-w-washington.js";
import { buildFederalPlaza, federalPlazaSite, federalPlazaBuildingFootprints } from "../model-library/federal-plaza/federal-plaza.js";
import { buildAdlerPlanetarium, adlerPlanetariumSite, adlerPlanetariumBuildingFootprints } from "../model-library/adler-planetarium/adler-planetarium.js";
import { buildUchicagoCancerPavilion, uchicagoCancerPavilionSite, uchicagoCancerPavilionBuildingFootprints } from "../model-library/uchicago-cancer-pavilion/uchicago-cancer-pavilion.js";
import { buildMichigan150N, michigan150NSite, michigan150NBuildingFootprints } from "../model-library/michigan-150-n/michigan-150-n.js";
import { buildMillenniumPark, millenniumParkSite, millenniumParkBuildingFootprints } from "../model-library/millennium-park/millennium-park.js";
import { buildMaggieDaleyPark, maggieDaleyParkSite, maggieDaleyParkBuildingFootprints } from "../model-library/maggie-daley-park/maggie-daley-park.js";
import { buildRandolphEast, randolphEastSite, randolphEastBuildingFootprints } from "../model-library/randolph-east/randolph-east.js";
import { buildOldTownCanvas, oldTownCanvasSite, oldTownCanvasBuildingFootprints } from "../model-library/old-town-canvas/old-town-canvas.js";
import { buildLakeShore400, lakeShore400Site, lakeShore400BuildingFootprints } from "../model-library/lake-shore-400/lake-shore-400.js";
import { buildSheridan2800, sheridan2800Site, sheridan2800BuildingFootprints } from "../model-library/sheridan-2800/sheridan-2800.js";
import { buildLegacy60EMonroe, legacy60EMonroeSite, legacy60EMonroeBuildingFootprints } from "../model-library/legacy-60-e-monroe/legacy-60-e-monroe.js";
import { buildStCharlesAirLine, stCharlesAirLineSite } from "../model-library/st-charles-air-line/st-charles-air-line.js";
import { buildHeritage130NGarland, heritage130NGarlandSite, heritage130NGarlandBuildingFootprints } from "../model-library/heritage-130-n-garland/heritage-130-n-garland.js";
import { buildDesplaines135, desplaines135Site, desplaines135BuildingFootprints } from "../model-library/135-n-desplaines/135-n-desplaines.js";
import { buildHuron310, huron310Site, huron310BuildingFootprints } from "../model-library/310-w-huron/310-w-huron.js";
import { buildMorgan370, morgan370Site, morgan370BuildingFootprints } from "../model-library/370-n-morgan/370-n-morgan.js";
import { buildVanBuren566, vanBuren566Site, vanBuren566BuildingFootprints } from "../model-library/566-w-van-buren/566-w-van-buren.js";
import { buildWMadison727, wMadison727Site, wMadison727BuildingFootprints } from "../model-library/727-w-madison/727-w-madison.js";
import { buildArkadiaTower, arkadiaTowerSite, arkadiaTowerBuildingFootprints } from "../model-library/arkadia-tower/arkadia-tower.js";
import { buildClementeHighSchool, clementeHighSchoolSite, clementeHighSchoolBuildingFootprints } from "../model-library/clemente-high-school/clemente-high-school.js";
import { buildCrownePlazaWestLoop, crownePlazaWestLoopSite, crownePlazaWestLoopBuildingFootprints } from "../model-library/crowne-plaza-west-loop/crowne-plaza-west-loop.js";
import { buildEastBankStorage, eastBankSite, eastBankBuildingFootprints } from "../model-library/east-bank-storage/east-bank-storage.js";
import { buildGreektownMuseumAndLofts, greektownMuseumAndLoftsSite, greektownMuseumAndLoftsBuildingFootprints } from "../model-library/greektown-museum-and-lofts/greektown-museum-and-lofts.js";
import { buildHaberdasherAndEdge, haberdasherAndEdgeSite, haberdasherAndEdgeBuildingFootprints } from "../model-library/haberdasher-and-edge/haberdasher-and-edge.js";
import { buildLakeFultonEast, lakeFultonEastSite, lakeFultonEastBuildingFootprints } from "../model-library/lake-fulton-east/lake-fulton-east.js";
import { buildLakeStreetLKennedy, lakeStreetLKennedySite, lakeStreetLKennedyBuildingFootprints } from "../model-library/lake-street-l-kennedy/lake-street-l-kennedy.js";
import { buildLurieChildrensHospital, lurieChildrensHospitalSite, lurieChildrensHospitalBuildingFootprints } from "../model-library/lurie-childrens-hospital/lurie-childrens-hospital.js";
import { buildMadisonWashingtonEast, madisonWashingtonEastSite, madisonWashingtonEastBuildingFootprints } from "../model-library/madison-washington-east/madison-washington-east.js";
import { buildOldStPatricks, oldStPatricksSite, oldStPatricksBuildingFootprints } from "../model-library/old-st-patricks/old-st-patricks.js";
import { buildRandolphLakeWest, randolphLakeWestSite, randolphLakeWestBuildingFootprints } from "../model-library/randolph-lake-west/randolph-lake-west.js";
import { buildRd659WRandolph, rd659WRandolphSite, rd659WRandolphBuildingFootprints } from "../model-library/rd659-w-randolph/rd659-w-randolph.js";
import { buildSkybridge, skybridgeSite, skybridgeBuildingFootprints } from "../model-library/skybridge/skybridge.js";
import { buildStMarysDivision, stMarysDivisionSite, stMarysDivisionBuildingFootprints } from "../model-library/st-marys-division/st-marys-division.js";
import { buildUnionParkEastSouth, unionParkEastSouthSite, unionParkEastSouthBuildingFootprints } from "../model-library/union-park-east-south/union-park-east-south.js";
import { buildUnionParkNorth, unionParkNorthSite, unionParkNorthBuildingFootprints } from "../model-library/union-park-north/union-park-north.js";
import { buildUnionParkWest, unionParkWestSite, unionParkWestBuildingFootprints } from "../model-library/union-park-west/union-park-west.js";
import { buildVanBurenJacksonEast, vanBurenJacksonEastSite, vanBurenJacksonEastBuildingFootprints } from "../model-library/van-buren-jackson-east/van-buren-jackson-east.js";
import { buildBullsTrainingCenter, bullsTrainingCenterSite, bullsTrainingCenterBuildingFootprints } from "../model-library/bulls-training-center/bulls-training-center.js";
import { buildUnionStationTransitCenter, unionStationTransitCenterSite, unionStationTransitCenterBuildingFootprints } from "../model-library/union-station-transit-center/union-station-transit-center.js";
import { buildPresidentialTowers, presidentialTowersSite, presidentialTowersBuildingFootprints } from "../model-library/presidential-towers/presidential-towers.js";
import { buildSHalsted111, sHalsted111Site, sHalsted111BuildingFootprints } from "../model-library/111-s-halsted/111-s-halsted.js";
import { buildNHalsted105, nHalsted105Site, nHalsted105BuildingFootprints } from "../model-library/105-n-halsted/105-n-halsted.js";
import { buildUnionTower, unionTowerSite, unionTowerBuildingFootprints } from "../model-library/union-tower/union-tower.js";
import { buildRandolphLakeEast, randolphLakeEastSite, randolphLakeEastBuildingFootprints } from "../model-library/randolph-lake-east/randolph-lake-east.js";
import { buildFulton651, fulton651Site, fulton651BuildingFootprints } from "../model-library/fulton-651-665-w/fulton-651-665-w.js";
import { buildClintonLakeStation, clintonLakeStationBuildingFootprints } from "../model-library/clinton-lake-station/clinton-lake-station.js";
import { buildCnwPowerHouse, cnwPowerHouseSite, cnwPowerHouseBuildingFootprints } from "../model-library/cnw-power-house/cnw-power-house.js";
import { buildBlommerChocolate, blommerChocolateSite, blommerChocolateBuildingFootprints } from "../model-library/blommer-chocolate/blommer-chocolate.js";
import { buildNorthDesplaines465, northDesplaines465Site, northDesplaines465BuildingFootprints } from "../model-library/465-n-desplaines/465-n-desplaines.js";
import { buildSeven10West, seven10WestSite, seven10WestBuildingFootprints } from "../model-library/seven-10-west/seven-10-west.js";
import { buildWrigleyLodge, wrigleyLodgeSite, wrigleyLodgeBuildingFootprints } from "../model-library/wrigley-lodge/wrigley-lodge.js";
import { buildNorthwestTowerErie, northwestTowerErieSite, northwestTowerErieBuildingFootprints } from "../model-library/northwest-tower-erie/northwest-tower-erie.js";
import { buildInspireWestTown, inspireWestTownSite, inspireWestTownBuildingFootprints } from "../model-library/inspire-west-town/inspire-west-town.js";
import { buildRiverTourBoats } from "../model-library/river-tour-boats/river-tour-boats.js";
import { buildHarrisonStreetBridge } from "../model-library/harrison-street-bridge/harrison-street-bridge.js";
import { buildStationWalls, buildStationBenches, benchSpots, KIT_ACCENTS } from "../model-library/underground-station-kit/underground-station-kit.js";
import { buildCta3200Train, placeCtaTrain } from "../model-library/cta-trains/cta-trains.js";
import { verge } from "./verge.js";
/*
 * Buildings from the model library that stand in the film's distance, seen only from its aerials. Each row: slug, builder,
 * its ground (no street trees there), the city layer's boxes it replaces, and options. One table, so a new one is one line.
 */
const DISTANT = [
  ["pickens-kane", buildPickensKane, pickensKaneSite, pickensKaneFootprints],
  ["field-museum", buildFieldMuseum, fieldMuseumSite, fieldMuseumBuildingFootprints],
  ["1000m-thousand-m", buildThousandM, thousandMSite, thousandMBuildingFootprints],
  ["spoke-morgan", buildSpokeMorgan, spokeMorganSite, spokeMorganBuildingFootprints],
  ["avenir-730-n-milwaukee", buildAvenir730, avenir730Site, avenir730BuildingFootprints],
  ["westerly-740-n-aberdeen", buildWesterly740, westerly740Site, westerly740BuildingFootprints],
  ["michigan-avenue", buildMichiganAvenue, michiganAvenueSite, michiganAvenueBuildingFootprints],
  ["premier-flag-stadium", buildPremierFlagStadium, premierFlagStadiumSite, premierFlagStadiumBuildingFootprints],
  ["lathrop-1c", buildLathrop1c, lathrop1cSite, lathrop1cBuildingFootprints, { parking: false }],
  ["lathrop-neighbors", buildLathropNeighbors, lathropNeighborsSite, lathropNeighborsBuildingFootprints, { parking: false }],
  ["concord-1229", buildConcord1229, concord1229Site, concord1229BuildingFootprints],
  ["shedd-aquarium", buildSheddAquarium, sheddAquariumSite, sheddAquariumBuildingFootprints],
  ["jw-marriott", buildJwMarriott, jwMarriottSite, jwMarriottBuildingFootprints],
  ["southbridge-1c", buildSouthbridge1c, southbridge1cSite, southbridge1cBuildingFootprints],
  ["daley-center", buildDaleyCenter, daleyCenterSite, daleyCenterBuildingFootprints],
  ["cook-county-admin-69-w-washington", buildCookCountyAdmin, cookCountyAdminSite, cookCountyAdminBuildingFootprints],
  ["federal-plaza", buildFederalPlaza, federalPlazaSite, federalPlazaBuildingFootprints],
  ["adler-planetarium", buildAdlerPlanetarium, adlerPlanetariumSite, adlerPlanetariumBuildingFootprints],
  ["uchicago-cancer-pavilion", buildUchicagoCancerPavilion, uchicagoCancerPavilionSite, uchicagoCancerPavilionBuildingFootprints],
  ["michigan-150-n", buildMichigan150N, michigan150NSite, michigan150NBuildingFootprints],
  ["millennium-park", buildMillenniumPark, millenniumParkSite, millenniumParkBuildingFootprints],
  ["maggie-daley-park", buildMaggieDaleyPark, maggieDaleyParkSite, maggieDaleyParkBuildingFootprints],
  ["randolph-east", buildRandolphEast, randolphEastSite, randolphEastBuildingFootprints],
  ["old-town-canvas", buildOldTownCanvas, oldTownCanvasSite, oldTownCanvasBuildingFootprints],
  ["lake-shore-400", buildLakeShore400, lakeShore400Site, lakeShore400BuildingFootprints],
  ["sheridan-2800", buildSheridan2800, sheridan2800Site, sheridan2800BuildingFootprints],
  ["legacy-60-e-monroe", buildLegacy60EMonroe, legacy60EMonroeSite, legacy60EMonroeBuildingFootprints],
  ["st-charles-air-line", buildStCharlesAirLine, stCharlesAirLineSite, stCharlesAirLineSite],
  ["heritage-130-n-garland", buildHeritage130NGarland, heritage130NGarlandSite, heritage130NGarlandBuildingFootprints],
  ["bulls-training-center", buildBullsTrainingCenter, bullsTrainingCenterSite, bullsTrainingCenterBuildingFootprints],
  ["135-n-desplaines", buildDesplaines135, desplaines135Site, desplaines135BuildingFootprints],
  ["310-w-huron", buildHuron310, huron310Site, huron310BuildingFootprints],
  ["370-n-morgan", buildMorgan370, morgan370Site, morgan370BuildingFootprints],
  ["566-w-van-buren", buildVanBuren566, vanBuren566Site, vanBuren566BuildingFootprints],
  ["727-w-madison", buildWMadison727, wMadison727Site, wMadison727BuildingFootprints],
  ["arkadia-tower", buildArkadiaTower, arkadiaTowerSite, arkadiaTowerBuildingFootprints],
  ["clemente-high-school", buildClementeHighSchool, clementeHighSchoolSite, clementeHighSchoolBuildingFootprints],
  ["crowne-plaza-west-loop", buildCrownePlazaWestLoop, crownePlazaWestLoopSite, crownePlazaWestLoopBuildingFootprints],
  ["east-bank-storage", buildEastBankStorage, eastBankSite, eastBankBuildingFootprints],
  ["greektown-museum-and-lofts", buildGreektownMuseumAndLofts, greektownMuseumAndLoftsSite, greektownMuseumAndLoftsBuildingFootprints],
  ["haberdasher-and-edge", buildHaberdasherAndEdge, haberdasherAndEdgeSite, haberdasherAndEdgeBuildingFootprints],
  ["lake-fulton-east", buildLakeFultonEast, lakeFultonEastSite, lakeFultonEastBuildingFootprints],
  ["lake-street-l-kennedy", buildLakeStreetLKennedy, lakeStreetLKennedySite, lakeStreetLKennedyBuildingFootprints],
  ["lurie-childrens-hospital", buildLurieChildrensHospital, lurieChildrensHospitalSite, lurieChildrensHospitalBuildingFootprints],
  ["madison-washington-east", buildMadisonWashingtonEast, madisonWashingtonEastSite, madisonWashingtonEastBuildingFootprints],
  ["old-st-patricks", buildOldStPatricks, oldStPatricksSite, oldStPatricksBuildingFootprints],
  ["randolph-lake-west", buildRandolphLakeWest, randolphLakeWestSite, randolphLakeWestBuildingFootprints],
  ["rd659-w-randolph", buildRd659WRandolph, rd659WRandolphSite, rd659WRandolphBuildingFootprints],
  ["skybridge", buildSkybridge, skybridgeSite, skybridgeBuildingFootprints],
  ["st-marys-division", buildStMarysDivision, stMarysDivisionSite, stMarysDivisionBuildingFootprints],
  ["union-park-east-south", buildUnionParkEastSouth, unionParkEastSouthSite, unionParkEastSouthBuildingFootprints],
  ["union-park-north", buildUnionParkNorth, unionParkNorthSite, unionParkNorthBuildingFootprints],
  ["union-park-west", buildUnionParkWest, unionParkWestSite, unionParkWestBuildingFootprints],
  ["van-buren-jackson-east", buildVanBurenJacksonEast, vanBurenJacksonEastSite, vanBurenJacksonEastBuildingFootprints],
  ["union-station-transit-center", buildUnionStationTransitCenter, unionStationTransitCenterSite, unionStationTransitCenterBuildingFootprints],   // (and The Green at 320; the BMO Tower beside it stays the city layer's)
  // the rest of the library's buildings along the Kennedy (Steven, 2026-12-28; not the cap, a concept, nor the casino's 2024 lots)
  ["presidential-towers", buildPresidentialTowers, presidentialTowersSite, presidentialTowersBuildingFootprints],
  ["111-s-halsted", buildSHalsted111, sHalsted111Site, sHalsted111BuildingFootprints],
  ["105-n-halsted", buildNHalsted105, nHalsted105Site, nHalsted105BuildingFootprints],
  ["union-tower", buildUnionTower, unionTowerSite, unionTowerBuildingFootprints],
  ["randolph-lake-east", buildRandolphLakeEast, randolphLakeEastSite, randolphLakeEastBuildingFootprints],
  ["fulton-651-665-w", buildFulton651, fulton651Site, fulton651BuildingFootprints],
  ["clinton-lake-station", buildClintonLakeStation, clintonLakeStationBuildingFootprints, clintonLakeStationBuildingFootprints],
  ["cnw-power-house", buildCnwPowerHouse, cnwPowerHouseSite, cnwPowerHouseBuildingFootprints],
  ["blommer-chocolate", buildBlommerChocolate, blommerChocolateSite, blommerChocolateBuildingFootprints],
  ["465-n-desplaines", buildNorthDesplaines465, northDesplaines465Site, northDesplaines465BuildingFootprints],
  ["seven-10-west", buildSeven10West, seven10WestSite, seven10WestBuildingFootprints],
  ["wrigley-lodge", buildWrigleyLodge, wrigleyLodgeSite, wrigleyLodgeBuildingFootprints],
  ["northwest-tower-erie", buildNorthwestTowerErie, northwestTowerErieSite, northwestTowerErieBuildingFootprints, { parking: false }],
  ["inspire-west-town", buildInspireWestTown, inspireWestTownSite, inspireWestTownBuildingFootprints],
];
// metres of Metra Electric before the route's own start: back to just north of McCormick Place station,
// which the film's first frame has just left (MED_LINE, carried straight on south, passes within ~20 m of it).
const LEAD_IN = 1400;
// The start at 63rd (Steven, 2026-11-28: "start at 63rd so we can see the Woodlawn Central model"): the line carried on
// south of ME_LINE's start, ~950 m, past 63rd St to about 64th, every 10 m. Measured from the opening's own rails
// (city.introArea's OSM ways): 1.8 m east of the inner west track (ME_SIDES[0]'s offset, which meSide holds south of
// ME_LINE), so the train runs on that OSM track, the western island at 63rd on its left (assets/station-63rd.js). The
// film still draws its own tracks only from ME_LINE's start (S0 in createCabRide); south of it, the opening's OSM rails.
const ME_SOUTH = [[-87.591222,41.777316],[-87.591202,41.777405],[-87.591182,41.777494],[-87.591162,41.777583],[-87.591142,41.777672],[-87.591122,41.77776],[-87.591102,41.777849],[-87.591081,41.777938],[-87.59106,41.778027],[-87.59104,41.778115],[-87.59102,41.778204],[-87.591,41.778293],[-87.59098,41.778382],[-87.590959,41.77847],[-87.590939,41.778559],[-87.590919,41.778648],[-87.590899,41.778737],[-87.590878,41.778825],[-87.590858,41.778914],[-87.590837,41.779003],[-87.590817,41.779092],[-87.590797,41.77918],[-87.590776,41.779269],[-87.590756,41.779358],[-87.590735,41.779446],[-87.590715,41.779535],[-87.590694,41.779624],[-87.590674,41.779713],[-87.590654,41.779802],[-87.590633,41.77989],[-87.590613,41.779979],[-87.590593,41.780068],[-87.590572,41.780156],[-87.590552,41.780245],[-87.59053,41.780334],[-87.59051,41.780423],[-87.59049,41.780511],[-87.590469,41.7806],[-87.590449,41.780689],[-87.590427,41.780777],[-87.590407,41.780866],[-87.590387,41.780955],[-87.590366,41.781044],[-87.590346,41.781132],[-87.590326,41.781221],[-87.590305,41.78131],[-87.590285,41.781399],[-87.590265,41.781487],[-87.590245,41.781576],[-87.590225,41.781665],[-87.590205,41.781754],[-87.590184,41.781842],[-87.590164,41.781931],[-87.590144,41.78202],[-87.590124,41.782109],[-87.590104,41.782197],[-87.590084,41.782286],[-87.590063,41.782375],[-87.590043,41.782464],[-87.590023,41.782553],[-87.590003,41.782641],[-87.589983,41.78273],[-87.589962,41.782819],[-87.589942,41.782908],[-87.589922,41.782996],[-87.589902,41.783085],[-87.589882,41.783174],[-87.589861,41.783263],[-87.589841,41.783351],[-87.589821,41.78344],[-87.589801,41.783529],[-87.589781,41.783618],[-87.589761,41.783706],[-87.58974,41.783795],[-87.58972,41.783884],[-87.5897,41.783973],[-87.58968,41.784062],[-87.58966,41.78415],[-87.589639,41.784239],[-87.589619,41.784328],[-87.589599,41.784417],[-87.589579,41.784505],[-87.589558,41.784594],[-87.589538,41.784683],[-87.589518,41.784772],[-87.589498,41.78486],[-87.589478,41.784949],[-87.589457,41.785038],[-87.589437,41.785127],[-87.589417,41.785215],[-87.589397,41.785304],[-87.589377,41.785393],[-87.589356,41.785482],[-87.589336,41.78557],[-87.589316,41.785659]];
// North of the route's end (just short of Chicago/Halsted) the X1 carries on to Division/Elston and Clybourn on
// Metra's existing Union Pacific North tracks. The film's line goes straight on under the Halsted St and Chicago Ave
// viaducts for JOIN_AFTER_CH metres past the station, then curves west (assumed: one smooth curve, as the CrossTowner
// GTFS's coarse shape does) onto the UP North's track (LOW_LINE, [lon, lat], OpenStreetMap relation 3117572, from
// where it joins to about 1 km past Clybourn) and follows it, smoothed of the kinks between OSM's nodes.
const JOIN_AFTER_CH = 100;
// OSM's UP North track (LOW_LINE, UPN_LINE) is its northbound one, the west track: the UP North runs on the left, as the
// Chicago & North Western did. The line is UPN_SHIFT metres east of it, between the two tracks, and there the train runs
// on the left-hand one (see sideAt in createCabRide), on that real track, as it keeps to the left the whole way.
const UPN_SHIFT = 2.15;
export const CLYBOURN = [-87.668152, 41.917096];   // the CrossTowner GTFS's Clybourn stop
export const ROGERS_PARK = [-87.675533, 42.008999];   // and its Rogers Park stop, the film's last
export const MAP_PAST_END = 1300;                  // how far past Rogers Park the minimap's plate goes (tools/export-route.mjs): on past Howard/Clark's platforms (about 1,150 m on), where the film ends
const LOW_LINE = [[-87.651300, 41.897030], [-87.651600, 41.897292], [-87.651881, 41.897507], [-87.652158, 41.897685], [-87.652511, 41.897879],
  [-87.652784, 41.898003], [-87.653160, 41.898151], [-87.653554, 41.898271], [-87.653840, 41.898341], [-87.654482, 41.898476], [-87.655161, 41.898616], [-87.655518, 41.898700], [-87.655794, 41.898772], [-87.656034, 41.898845],
  [-87.656498, 41.899007], [-87.656751, 41.899108], [-87.656997, 41.899214], [-87.657216, 41.899316], [-87.657510, 41.899470], [-87.657769, 41.899619],
  [-87.658034, 41.899785], [-87.658273, 41.899956], [-87.658475, 41.900113], [-87.658738, 41.900343], [-87.658950, 41.900556], [-87.659171, 41.900801],
  [-87.659357, 41.901033], [-87.659545, 41.901292], [-87.659682, 41.901496], [-87.659817, 41.901714], [-87.659969, 41.901992], [-87.660069, 41.902204],
  [-87.660152, 41.902396], [-87.660210, 41.902568], [-87.660254, 41.902737], [-87.660287, 41.902899], [-87.660312, 41.903092], [-87.660330, 41.903319],
  [-87.660343, 41.903608], [-87.660370, 41.904078], [-87.660391, 41.904487], [-87.660415, 41.904920], [-87.660432, 41.905165], [-87.660454, 41.905404],
  [-87.660494, 41.905657], [-87.660536, 41.905834], [-87.660584, 41.906012], [-87.660646, 41.906205], [-87.660728, 41.906420], [-87.660816, 41.906623],
  [-87.660967, 41.906921], [-87.661068, 41.907095], [-87.661188, 41.907280], [-87.661299, 41.907438], [-87.661439, 41.907616], [-87.661585, 41.907788],
  [-87.661763, 41.907977], [-87.661971, 41.908185], [-87.662241, 41.908446], [-87.662520, 41.908715], [-87.662796, 41.908986], [-87.662964, 41.909154],
  [-87.663140, 41.909344], [-87.663336, 41.909572], [-87.663460, 41.909734], [-87.663677, 41.910052], [-87.664030, 41.910598], [-87.664159, 41.910794],
  [-87.664425, 41.911214], [-87.664660, 41.911576], [-87.665131, 41.912307], [-87.665328, 41.912613], [-87.665487, 41.912866], [-87.665605, 41.913048],
  [-87.665921, 41.913528], [-87.666061, 41.913752], [-87.666474, 41.914389], [-87.666682, 41.914719], [-87.666906, 41.915075], [-87.667228, 41.915609],
  [-87.667509, 41.916100], [-87.667613, 41.916283], [-87.667744, 41.916511], [-87.667866, 41.916739], [-87.667952, 41.916894], [-87.668076, 41.917092],
  [-87.668225, 41.917375], [-87.668374, 41.917706], [-87.668530, 41.918035], [-87.668835, 41.918727], [-87.668977, 41.919034], [-87.669153, 41.919423],
  [-87.669427, 41.920069], [-87.669728, 41.920724], [-87.670068, 41.921447], [-87.670154, 41.921636], [-87.670366, 41.922118], [-87.670605, 41.922646],
  [-87.670864, 41.923200], [-87.671005, 41.923526], [-87.671151, 41.923895], [-87.671353, 41.924368], [-87.671624, 41.924999], [-87.671735, 41.925226],
  [-87.672067, 41.925977], [-87.672230, 41.926337]];
// The route's straight legs, as stretches of the drawn alignment (metres from its start),
// and the radius of the curve joining each to the next.
// (The first span is replaced by the Metra Electric's own line, MED_LINE: see buildPlan.)
// At the south end the line does not turn straight from the Metra Electric onto Roosevelt Rd: the
// towers on the inside of that corner (One Museum Park, The Grant, NEMA) stand on deep foundations.
// As drawn (and as in the flyover) it bows out round them: it leaves the Metra Electric heading due
// north, swings west only once it is north of Roosevelt Rd, under Grant Park, and comes back onto
// Roosevelt Rd in a reverse curve. Spans 2 and 3 are those two short tangents.
const LEG_SPANS = [[0, 183], [0, 200], [510, 570], [700, 1800], [2250, 4100], [4700, 5080]];
// The middle of the Metra Electric's main tracks at about 18th St and just north of Roosevelt Rd
// ([lon, lat], read off OpenStreetMap's "University Park Sub District" tracks). The film runs along
// this line, among those tracks, until its own curve west under Roosevelt Rd; crcl_geo.json's line
// starts 16 m west of it and heads due north instead, which leaves the real tracks.
const MED_LINE = [[-87.618507, 41.859466], [-87.620690, 41.866669]];
const CURVES = [500, 190, 400, 175, 1000];
// From the Ohio St feeder to Chicago Ave the straight would run 4-11 m east of the railroad's land, across the Bally's
// site and its new Jefferson St. The line keeps instead to the middle of that railroad strip (Cook County's 2025 parcels
// of class RR, 25-40 m wide between the site and Halsted St; read against the county's 2025 orthophoto and OSM), so the
// north ramp, its trench and Chicago/Halsted's platforms stand on it; at the platforms' north end, where the strip
// narrows under the Halsted St viaduct, it comes back toward the straight to keep clear of 734 N Halsted (7 storeys,
// on the corner of Chicago Ave). RR_STRIP: [metres along the line from abreast of
// the Chicago/Halsted stop, metres to its left], eased in and out (a cubic through them) over 430 m in the bore south
// of the feeder, and back along the curve onto the UP North (so neither eases the curves there much).
// (From 200 m before the stop to 100 m past it the points lie on one smoothstep, -25 m to -4.5 m: a reverse curve of
// about 730 m radius at its tightest, through the platforms.)
// Past the stop, the curve onto the UP North keeps to the industrial spur it follows (OSM way 927810930), which runs up
// to 14.7 m inside the plain curve: the plain curve put the track through the silos of Prairie Material's Yard 32
// (assets/prairie-material.js), which stand 6-16 m off the real spur. (Offsets measured from the plain curve every 30 m,
// November 2026.)
const RR_STRIP = [[-1000, 0], [-566, -15.5], [-466, -17], [-366, -21], [-266, -24.5], [-200, -25], [-150, -23.5],
  [-100, -19.7], [-50, -14.75], [0, -9.8], [50, -6], [100, -6.5], [130, -7.1], [160, -9.5], [190, -12.4], [220, -14.3],
  [250, -14.7], [280, -13.9], [310, -12.5], [340, -10.6], [370, -8.0], [400, -4.9], [430, -1.1], [480, 0]];

// (Since 2026-12-25 the line from Grand Ave to where it joins the UP North is LOW_LINE_ROUTE instead, assets/low-line-route.js:
// RR_STRIP still shapes the bore south of there, and its ends.)

// The alignment in plan: straight legs joined by circular arcs, as 2D points
// (x east, z south) every ~2.5 m. Also used by tools/export-route.mjs, so the
// minimap is drawn along exactly the line the train follows.
export function buildPlan(THREE, city, curves = CURVES) {
  const V2 = (x, y) => new THREE.Vector2(x, y);
  const rt = city.route, rd = [0];
  for (let i = 1; i < rt.length; i++) rd.push(rd[i - 1] + Math.hypot(rt[i][0] - rt[i - 1][0], rt[i][1] - rt[i - 1][1]));
  const rtAt = (d) => { let i = 0; while (i < rd.length - 1 && rd[i] < d) i++; return V2(rt[i][0], rt[i][1]); };
  const LEGS = LEG_SPANS.map(([d0, d1]) => { const p = rtAt(d0), q = rtAt(d1); return { p, dir: q.clone().sub(p).normalize() }; });
  const meet = (A, B) => {                                        // where two legs' lines cross
    const det = A.dir.x * (-B.dir.y) - (-B.dir.x) * A.dir.y, w = B.p.clone().sub(A.p);
    return A.p.clone().addScaledVector(A.dir, (w.x * (-B.dir.y) - (-B.dir.x) * w.y) / det);
  };
  const KX = 111320 * Math.cos(city.origin[1] * Math.PI / 180), KY = 111070;
  const local = ([lon, lat]) => V2((lon - city.origin[0]) * KX, (city.origin[1] - lat) * KY);
  {
    const a = local(MED_LINE[0]), dir = local(MED_LINE[1]).sub(a).normalize();
    LEGS[0] = { p: a.clone().addScaledVector(dir, rtAt(0).sub(a).dot(dir)), dir };   // p: abreast of the route's start
  }
  const dir1 = LEGS[0].dir, dirN = LEGS[LEGS.length - 1].dir;
  const plan = [];                                                // 2D points every ~2.5 m
  const lineTo = (from, to) => {
    const n = Math.max(1, Math.ceil(from.distanceTo(to) / 2.5));
    for (let i = plan.length ? 1 : 0; i <= n; i++) plan.push(from.clone().lerp(to, i / n));
  };
  // a polyline every 2.5 m, smoothed (two passes of a 50 m moving average) so its curvature is continuous; `ease(i)`
  // is how far point i may move (0 holds it where it is, as where the line has to join another exactly)
  const fine = (pts) => {
    const o = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const m = Math.max(1, Math.round(pts[i].distanceTo(pts[i - 1]) / 2.5));
      for (let k = 1; k <= m; k++) o.push(pts[i - 1].clone().lerp(pts[i], k / m));
    }
    return o;
  };
  const smoothed = (pts, ease) => {
    let sm = pts;
    for (let pass = 0; pass < 2; pass++) {
      const W = 10, o = [];
      for (let i = 0; i < sm.length; i++) {
        const acc = V2(0, 0); let c = 0;
        for (let j = Math.max(0, i - W); j <= Math.min(sm.length - 1, i + W); j++) { acc.add(sm[j]); c++; }
        o.push(sm[i].clone().lerp(acc.multiplyScalar(1 / c), ease(i, sm.length, W)));
      }
      sm = o;
    }
    return sm;
  };
  const planStart = LEGS[0].p.clone().addScaledVector(dir1, -LEAD_IN);
  // From south of 59th along the Metra Electric to the straight, held fixed (with the straight's heading) at its end
  const joinPt = planStart.clone().addScaledVector(dir1, JOIN_SIGMA);
  {
    const me = fine([...ME_SOUTH, ...ME_LINE].map(local));       // (from about 64th: ME_SOUTH, above)
    me[me.length - 1] = joinPt.clone();
    for (const p of smoothed(me, (i, n, W) => (i < n - W ? Math.min(1, (n - 1 - i) / 40) : 0))) plan.push(p);
  }
  const meStart = (() => { const a = local(ME_LINE[0]); let best = Infinity, k = 0; plan.forEach((p, i) => { const q = p.distanceTo(a); if (q < best) { best = q; k = i; } }); return k; })();   // ME_LINE's start
  const joinIndex = plan.length - 1;                            // where the Metra Electric meets the straight
  let cursor = joinPt;
  curves.forEach((Rc, i) => {
    const A = LEGS[i], B = LEGS[i + 1], pi = meet(A, B);
    const turn = Math.acos(Math.min(1, A.dir.dot(B.dir))), T = Rc * Math.tan(turn / 2);
    const ts = pi.clone().addScaledVector(A.dir, -T), st = pi.clone().addScaledVector(B.dir, T);
    lineTo(cursor, ts);
    const perp = V2(A.dir.y, -A.dir.x);
    const c1 = ts.clone().addScaledVector(perp, Rc), c2 = ts.clone().addScaledVector(perp, -Rc);
    const centre = Math.abs(c1.distanceTo(st) - Rc) < Math.abs(c2.distanceTo(st) - Rc) ? c1 : c2;
    const from = ts.clone().sub(centre), n = Math.ceil(Rc * turn / 2.5);
    const end = (sg) => from.clone().rotateAround(V2(0, 0), sg * turn).add(centre).distanceTo(st);
    const sg = end(1) < end(-1) ? 1 : -1;                          // rotate the way that ends at st
    for (let k = 1; k <= n; k++) plan.push(from.clone().rotateAround(V2(0, 0), sg * turn * k / n).add(centre));
    cursor = st;
  });
  let routeEnd, join;
  {
    const L = LEGS[LEGS.length - 1], endOfRoute = rtAt(Infinity).sub(L.p).dot(dirN), endPt = L.p.clone().addScaledVector(dirN, endOfRoute);
    lineTo(cursor, endPt);
    routeEnd = plan.length - 1;
    // on under the viaducts, then one curve onto the UP North (a cubic Hermite, its tangents as long as its chord)
    const s0 = L.p.clone().addScaledVector(dirN, local([-87.647364, 41.895754]).sub(L.p).dot(dirN) + JOIN_AFTER_CH);
    lineTo(endPt, s0);
    // joining it where the chord makes the same angle with the straight as with the UP North, so the curve is nearly a circular arc
    // LOW_LINE as far as UPN_LINE's first point (just north of Clybourn), then UPN_LINE, straightened
    const cut = LOW_LINE.reduce((k, q, i) => (Math.hypot(q[0] - UPN_LINE[0][0], q[1] - UPN_LINE[0][1]) < Math.hypot(LOW_LINE[k][0] - UPN_LINE[0][0], LOW_LINE[k][1] - UPN_LINE[0][1]) ? i : k), 0);
    const osm = LOW_LINE.slice(0, cut).concat(UPN_LINE).map(local), ang = (a, b) => Math.atan2(a.x * b.y - a.y * b.x, a.dot(b));
    const all = osm.map((p, k) => {                               // UPN_SHIFT to the right (east, northbound) of OSM's track
      const t = osm[Math.min(k + 3, osm.length - 1)].clone().sub(osm[Math.max(k - 3, 0)]).normalize();
      return p.clone().add(V2(-t.y, t.x).multiplyScalar(UPN_SHIFT));
    });
    const dirAt = (k) => all[k + 3].clone().sub(all[k]).normalize();
    const miss = (k) => { const c = all[k].clone().sub(s0); return Math.abs(ang(dirN, c) - ang(c, dirAt(k))); };
    let kj = 0;
    for (let k = 1; k < 40; k++) if (miss(k) < miss(kj)) kj = k;
    const low = all.slice(kj), j1 = dirAt(kj);
    join = low[0];
    const tail = [], chord = s0.distanceTo(low[0]), n = Math.ceil(chord * 1.1 / 2.5);
    for (let k = 1; k <= n; k++) {
      const u = k / n, u2 = u * u, u3 = u2 * u;
      tail.push(s0.clone().multiplyScalar(2 * u3 - 3 * u2 + 1).addScaledVector(dirN, chord * (u3 - 2 * u2 + u))
        .addScaledVector(low[0], -2 * u3 + 3 * u2).addScaledVector(j1, chord * (u3 - u2)));
    }
    tail.push(...fine(low).slice(1));                             // the UP North, every 2.5 m
    // smoothed, easing in from the straight so the join stays put
    const sm = smoothed(tail, (i, n, W) => Math.min(1, i / 40) * (i < n - W ? 1 : 0));
    for (let i = 0; i < sm.length; i++) if (sm[i].distanceTo(plan[plan.length - 1]) > 1.5) plan.push(sm[i]);
  }
  {                                                               // over onto the railroad's strip by Bally's (RR_STRIP)
    const ch = local([-87.647364, 41.895754]), cum = [0];
    for (let i = 1; i < plan.length; i++) cum.push(cum[i - 1] + plan[i].distanceTo(plan[i - 1]));
    let ich = 0;
    plan.forEach((p, i) => { if (p.distanceTo(ch) < plan[ich].distanceTo(ch)) ich = i; });
    const off = (s) => {                                          // a cubic Hermite through RR_STRIP, its slopes from the neighbours
      const R = RR_STRIP, k = R.findIndex((q, j) => j < R.length - 1 && s >= q[0] && s <= R[j + 1][0]);
      if (k < 0) return 0;
      const slope = (j) => (j <= 0 || j >= R.length - 1 ? 0 : (R[j + 1][1] - R[j - 1][1]) / (R[j + 1][0] - R[j - 1][0]));
      const h = R[k + 1][0] - R[k][0], u = (s - R[k][0]) / h, u2 = u * u, u3 = u2 * u;
      return (2 * u3 - 3 * u2 + 1) * R[k][1] + (u3 - 2 * u2 + u) * h * slope(k) + (-2 * u3 + 3 * u2) * R[k + 1][1] + (u3 - u2) * h * slope(k + 1);
    };
    const right = plan.map((p, i) => { const t = plan[Math.min(i + 2, plan.length - 1)].clone().sub(plan[Math.max(i - 2, 0)]).normalize(); return V2(-t.y, t.x); });
    plan.forEach((p, i) => { const o = off(cum[i] - cum[ich]); if (o) p.addScaledVector(right[i], o); });
  }
  // Every curve eased in and out: the arcs above meet their straights with a step in curvature (no transition), which
  // made the train lurch where the camera watches it at 4x (by the south portal, at the UP North join). The same
  // smoothing as the rest (two passes of a 50 m moving average) turns each step into a ramp about 100 m long and moves
  // the line by under a metre; the two ends stay where they are.
  {
    const sm = smoothed(plan, (i, n, W) => Math.min(1, i / 40, (n - 1 - i) / 40));
    for (let i = 0; i < plan.length; i++) plan[i].copy(sm[i]);
  }
  // The Low Line: the approved route (assets/low-line-route.js) in place of the plan between its two ends, which lie on it
  {
    const Q = LOW_LINE_ROUTE.map(([lon, lat]) => local([lon, lat])), end = plan[routeEnd].clone();
    const near = (q, L) => { let k = 0, b = Infinity; L.forEach((p, i) => { const e = p.distanceTo(q); if (e < b) { b = e; k = i; } }); return k; };
    const a = near(Q[0], plan), b = near(Q[Q.length - 1], plan), dirA = plan[a + 2].clone().sub(plan[a - 2]), dirB = plan[b + 2].clone().sub(plan[b - 2]);
    let i0 = a, i1 = b;                                           // the last point before it and the first after it, not on top of its ends
    while (plan[i0].clone().sub(Q[0]).dot(dirA) > -1.5 * dirA.length()  / 2) i0--;
    while (plan[i1].clone().sub(Q[Q.length - 1]).dot(dirB) < 1.5 * dirB.length() / 2) i1++;
    const c = new THREE.CatmullRomCurve3(Q.map((q) => new THREE.Vector3(q.x, 0, q.y)), false, "centripetal"), n = Math.round(c.getLength() / 2.5);
    plan.splice(i0 + 1, i1 - i0 - 1, ...Array.from({ length: n + 1 }, (_, i) => { const q = c.getPointAt(i / n); return V2(q.x, q.z); }));
    routeEnd = near(end, plan);
  }
  return { plan, planStart, joinIndex, dir1, dirN, routeEnd, join, meStart };
}

// `captions`: [{ start, end, text }] in film seconds (assets/captions.js, written by tools/place-audio.mjs)
// `humans`: no longer used. The people are assets/people.js; the Quaternius Universal Base Characters that index.html
// can still load (USE_HUMANS, off) were too slow to render, and their posing code is in the git history.
// `art`: the Art Institute of Chicago's paintings for the station walls (assets/art.js), each with its loaded `img`.
// `opts`: which overlays the picture carries. `cards` (the story cards, and the dimming under the ending's), `minimap`
// and `captions` (the announcements'), all on by default; `web: true` turns all three off, for the cut on the web page
// (explore.buildthetunnelchicago.org/cabride/), which shows them beside the video.
export function createCabRide(THREE, city, out, width, height, mini = null, logos = null, captions = null, humans = null, art = null, opts = {}) {
  const WEB = !!opts.web, CARDS = opts.cards ?? !WEB, MINIMAP = opts.minimap ?? !WEB, JOINED = !!opts.joined, CAPTIONS = opts.captions ?? !WEB;
  // JOINED (index.html?joined, 2026-12-26): this film as the middle of the joined ride, 93rd St to Davis St
  // (brag-output/2026-12-26-cab-ride-joined): the X1 half an hour later, Howard/Clark a stop like the others, no ending or credits, and the
  // newer films' dashboard, map, station plates, card places and colors. Without it nothing here changes: the published film.
  // The high-quality look (index.html?hq, tools/direct-render.mjs --hq): opts.hq is three's addons for it (Sky, EffectComposer,
  // RenderPass, GTAOPass, OutputPass), which index.html loads only then. With it: a sky that lights the scene and is
  // reflected (the environment map), shadows from everything near the camera, and ambient occlusion. Without it the film
  // looks exactly as it always has.
  const HQ = opts.hq || null;
  // Battery running north of the wire (Steven, 2026-12-13; on unless opts.battery is false, index.html?nobattery): our
  // CrossTowners are Metra's battery FLIRT, the PowerPack between the intermediate cars (BEMU_CONSIST, 84.1 m), and our
  // overhead line ends just short of the Webster Ave bridge past Clybourn (WIRE_END), where the PowerPack's pantograph
  // folds down, seen from above in the bridge shot (3), and the cab's status screen turns "Pantograph" to "Battery".
  // The double-deckers (KISS) are left as they are. Off: the wire runs on to Howard/Clark and the train has four cars.
  const BATTERY = opts.battery ?? true;
  const CLOUDS = opts.clouds ?? true;                               // fair-weather clouds painted into the sky dome (assets/clouds.js; Steven, 2026-12-13: on, still, scattered); index.html?noclouds turns them off
  // Lake Michigan out to the horizon: the map tiles' water stops at the edges of the areas they cover, which left a
  // straight edge in the lake with bare ground beyond. One more piece of water, OSM's shore (assets/lake.js) closed
  // LAKE_OUT metres out in the lake; where it overlaps the tiles' water the two are the same colour at the same level.
  {
    const LAKE_OUT = 40000, kx = 111320 * Math.cos(city.origin[1] * Math.PI / 180), ky = 111070;
    const shore = LAKE_SHORE.map(([lon, lat]) => [(lon - city.origin[0]) * kx, (city.origin[1] - lat) * ky]);
    const s0 = shore[0], s1 = shore[shore.length - 1];
    const ring = [...shore, [s1[0] + LAKE_OUT, s1[1]], [s0[0] + LAKE_OUT, s0[1]], s0].flat();
    city = { ...city, water: [...city.water, ring] };
  }
  const FPS = 30, SUBFRAMES = 8, SHUTTER = 0.6, DRAFT_SAMPLES = 2;   // motion blur: 8 samples over 60% of a frame (2 in a draft)
  const RES = Math.max(1, Math.round(height / 1080));   // drawn textures (facades, signs, the cab's screens) get this many times the pixels: 2 at 4K
  // A canvas `w` x `h` in drawing units, RES times as many pixels, its context scaled to match.
  const hiCanvas = (w, h) => { const cv = document.createElement("canvas"); cv.width = w * RES; cv.height = h * RES; const c = cv.getContext("2d"); c.scale(RES, RES); return [cv, c]; };
  const RAMP_FROM = -130, RAMP_LEN = 300, DEPTH = 11.5;   // ramps and tunnel depth (assumed); the south ramp is underground before the line leaves the Metra Electric's tracks
  const OFF = 2.15;                          // each track's centre from the alignment centreline
  const R = 5.3, CY = 2.7;                   // bore radius, bore centre above the rail (one bore, two tracks)
  const TRENCH = 5.65;                       // half-width between a ramp's retaining walls
  const BED = 4.45;                          // half-width of the track bed inside the bore
  const LIGHT_EVERY = 9, RIB_EVERY = 4.5, TIE_EVERY = 0.65;
  const NOSE = 1.2;                                               // the nose is this far ahead of the operator's eye
  const TRAIN_CONSIST = BATTERY ? BEMU_CONSIST : CONSIST;          // (see BATTERY)
  const TRAIN_LONG = BATTERY ? TRAIN_CONSIST.reduce((s, c) => s + c.len, 0) : TRAIN_LENGTH;   // nose to tail: 84.1 m with the PowerPack, 74.8 m without (assets/crosstowner-train.js)
  const PLAT_LONG = 105.7;                                         // the platforms are sized for a longer train than ours, with room to spare
  const PLAT_IN = 3.65, PLAT_OUT = 8.6, PLAT_UP = 1.1, CEIL = 6.0;   // station box, relative to centreline / rail
  const EXIT_TO = ["Roosevelt Rd", "Taylor St", "Union Station", "Randolph St"];
  // Union Station and Randolph/Clinton are tall vaulted halls instead of boxes, after the atrium of Wuhan Railway
  // Station (all assumed): galleries along both sides at concourse level (GAL), joined by a bridge over the tracks
  // ahead of the cab, under a scalloped vault of panels on white arch ribs whose crown is just under the street.
  // The line drops a further DEEP metres between them to make room.
  const HALLS = [2, 3], DEEP = 7, DEEP_RUN = 300;
  const GAL = 6.8, HALL = 13, SPRING = 11, CROWN = 17, SAG = 1.2;

  /* ---- renderer: WebGL offscreen, accumulated into the visible 2D canvas ---- */
  const gl = document.createElement("canvas");
  gl.width = width; gl.height = height;
  const renderer = new THREE.WebGLRenderer({ canvas: gl, antialias: true, preserveDrawingBuffer: true, logarithmicDepthBuffer: true, stencil: true });   // stencil: the river cuts the ground (see below)
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  out.width = width; out.height = height;
  const ctx = out.getContext("2d");

  const scene = new THREE.Scene();
  // opts.light (index.html, unless ?nolight or ?hq): sun shadows round whichever camera is in use, falling on lit ground, a stronger sun against
  // cooler shade, clearer air and a deeper sky (Steven approved it 2026-12-22). (hq is the older, slower way; not both)
  const LIGHT = !!opts.light && !HQ, SHADOWS = LIGHT || !!HQ;
  const HAZE = new THREE.Color(LIGHT ? 0xbdd0e2 : 0xc4d3e0), DARK = new THREE.Color(0x030506), HAZE_DENSITY = LIGHT ? 0.00017 : 0.00026;
  const SUN_LIGHT = LIGHT ? 2.75 : 2.2, SKY_TOP = LIGHT ? 0x3c7dcb : 0x4f8fd6, SKY_MID = LIGHT ? 0x9cc1e6 : 0xa9c8e6;
  // the ground's materials: lit in LIGHT, so shadows fall on them (the sun and the sky together come to about the flat colour)
  const flatMat = (o) => (LIGHT ? new THREE.MeshStandardMaterial({ roughness: 1, ...o }) : new THREE.MeshBasicMaterial(o));
  const asGround = (mesh) => { mesh.userData.ground = true; if (LIGHT && !mesh.geometry.attributes.normal) mesh.geometry.computeVertexNormals(); return mesh; };
  scene.background = HAZE.clone();
  scene.fog = new THREE.FogExp2(HAZE.getHex(), HAZE_DENSITY);

  // opts.look (index.html, unless ?nolook): textured ground, ballast, grass, roads and concrete, and leafy trees
  // (assets/surfaces.js; Steven approved it 2026-12-22).
  const LOOK = opts.look ? createSurfaces({ THREE, moreTrees: JOINED, anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()) }) : null;
  const grain = (material, kind) => (LOOK ? LOOK.grain(material, kind) : material);

  /* ---- the alignment: straight legs joined by circular arcs ---- */
  const smooth = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * (3 - 2 * x); };
  const V2 = (x, y) => new THREE.Vector2(x, y);
  const { plan, planStart, joinIndex, dir1, dirN, routeEnd, join, meStart } = buildPlan(THREE, city);
  let planLen = 0;
  const pd = plan.map((p, i) => (planLen += i ? p.distanceTo(plan[i - 1]) : 0));
  const D0 = pd[joinIndex] - JOIN_SIGMA;                          // where the main film's first frame would be: d = D0 + s, s metres along the straight
  const S0 = pd[meStart];                                         // where ME_LINE starts (d = 0 before the start at 63rd): the film's own tracks begin here, the opening's OSM rails south of it
  // Down at the south end, up again at the north end.
  const RAMP1 = D0 + LEAD_IN + RAMP_FROM, RAMP2 = pd[routeEnd] - 20 - RAMP_LEN;
  // the halls' stations along the plan (their boxes run from about 121 m behind to 40 m beyond)
  const planD = (s) => { let best = Infinity, k = 0; plan.forEach((p, i) => { const q = Math.hypot(p.x - s.x, p.y - s.z); if (q < best) { best = q; k = i; } }); return pd[k]; };
  const DEEP0 = planD(city.stations[HALLS[0]]) - 126, DEEP1 = planD(city.stations[HALLS[1]]) + 46;
  // The embankments: the track bed's height above the streets that pass under it, from Cook County's 2022 LiDAR (see
  // NOTES.md). On the Metra Electric 5.3 m from 59th to 47th (the streets under it are 4.5-6.3 m down), easing down to
  // the surface by about 43rd (Oakwood and 27th are at grade). On the UP North it rises from Chicago/Halsted (at grade,
  // under the Chicago Ave and Halsted St viaducts) to 4.4 m at Division/Elston (Division St 4.4 m down, North Ave 4.2 m) and 5.0 m from
  // Clybourn to Rogers Park (Ashland 5.5 m; Sunnyside, Wilson, Leland, Lawrence and Winnemac 4.4-5.7 m). Except north of
  // Clybourn: from Armitage to Webster the 2017 LiDAR has the fill only 2.4-3.9 m above the ground beside it (lowest, 2.4 m,
  // between Elston and Webster), so there the bed sags EMB_SAG (2 m) below 5.0, to 3.0 m midway, easing down from the end of
  // Clybourn's platforms and back up before the Deering Bridge, at no more than 1% (which keeps Armitage and Webster at
  // 4.7 m, as measured: the streets 4.65 and 4.5 m under the rail). Elston, 5.2 m under the rail, dips under its bridge (DIPS).
  const pdLL = (lon, lat) => planD({ x: (lon - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), z: (city.origin[1] - lat) * 111070 });
  const E47 = pdLL(-87.591333, 41.80974), ECH = pdLL(-87.647364, 41.895754), EDIV = pdLL(-87.660335, 41.903426), ECLY = pdLL(...CLYBOURN);
  const EMB_ME = 5.3, EMB_DIV = 4.4, EMB_NORTH = 5.0;
  // Where the UP's fill north from Ogilvie (assets/ogilvie-embankment.js) ends, near Fry and Sangamon: its bed is 5.73 m up
  // there (2022 LiDAR), so north of Chicago/Halsted the line climbs to meet it at a steady grade (about 1.7%), then eases
  // down to Division/Elston's 4.4 m (Steven, 2026-12-08: raise the film's fill rather than ramp the module's end down)
  const OGE = pdLL(-87.65228, 41.89778), EMB_OGE = 5.73;
  const ESAG0 = ECLY + 30, ESAG1 = ECLY + 580, ESAGM = (ESAG0 + ESAG1) / 2, EMB_SAG = 2.0;   // (the platforms end 24 m past ECLY; the Deering Bridge starts 591 m past)
  // 0 to 1 at a steady grade, easing in and out over the first and last quarter (its steepest: 4/3 of the average)
  const graded = (x) => { x = Math.min(Math.max(x, 0), 1); return x < 0.25 ? 8 / 3 * x * x : x > 0.75 ? 1 - 8 / 3 * (1 - x) ** 2 : 4 / 3 * (x - 0.125); };
  // From the river on (Steven, 2026-12-23): the fill itself, not the streets' depth under the rail, from the 2022 LiDAR (the
  // bed less the bare earth 32-70 m to each side, every 90 m): 3.4 m from Fullerton to Cornelia, 4.2 m at Addison, 3.5-3.6 m
  // on to Lawrence, 3.7-4.0 m to about Bryn Mawr, and 5.0 m (as before) from Hollywood to Howard. [lon, lat, height] where each
  // grade starts and ends, none steeper than 1%; the streets under it dip the rest of the way (DIPS).
  const FILL = [[-87.671062, 41.9237, 5.0], [-87.672044, 41.926, 3.4], [-87.673740, 41.944, 3.4], [-87.673800, 41.9462, 4.2], [-87.673855, 41.948, 4.2], [-87.673972, 41.95, 3.6], [-87.674409, 41.966, 3.5], [-87.674467, 41.9682, 3.7], [-87.674607, 41.9735, 3.7], [-87.674672, 41.976, 4.0], [-87.674799, 41.9808, 4.0], [-87.674897, 41.9845, 5.0]].map(([lon, lat, h]) => [pdLL(lon, lat), h]);
  const lowered = (d) => {
    if (d <= FILL[0][0] || d >= FILL[FILL.length - 1][0]) return 0;
    const i = FILL.findIndex(([e]) => e > d), [a, ha] = FILL[i - 1], [b, hb] = FILL[i];
    return EMB_NORTH - ha - (hb - ha) * smooth((d - a) / (b - a));
  };
  const EHC = pdLL(...HOWARD_CLARK_CENTRE);
  const EMB = (d) => d < (E47 + ECH) / 2
    ? EMB_ME * (1 - smooth((d - (E47 + 150)) / 750))
    : EMB_OGE * graded((d - (ECH + 130)) / (OGE - (ECH + 130))) + (EMB_DIV - EMB_OGE) * smooth((d - OGE) / (EDIV - 120 - OGE)) + (EMB_NORTH - EMB_DIV) * smooth((d - (EDIV + 300)) / (ECLY - 150 - (EDIV + 300)))
      - EMB_SAG * (graded((d - ESAG0) / (ESAGM - ESAG0)) - graded((d - ESAGM) / (ESAG1 - ESAGM))) - lowered(d)
      + (JOINED ? 0.8 * graded((d - EHC + 700) / 550) : 0);         // (joined: at Howard/Clark 5.80 m, the 2022 LiDAR's, as in the Evanston film)
  const profile = (d) => -DEPTH * smooth((d - RAMP1) / RAMP_LEN) * (1 - smooth((d - RAMP2) / RAMP_LEN))
    - DEEP * smooth((d - DEEP0 + DEEP_RUN) / DEEP_RUN) * (1 - smooth((d - DEEP1) / DEEP_RUN)) + EMB(d);
  const path = new THREE.CatmullRomCurve3(plan.map((p, i) => new THREE.Vector3(p.x, profile(pd[i]), p.y)), false, "centripetal");
  path.arcLengthDivisions = Math.ceil(planLen / 0.6);
  const LENGTH = path.getLength();
  const UP = new THREE.Vector3(0, 1, 0);
  // Point d metres along the alignment, shifted `side` metres to the right and `up` metres up.
  function at(d, side = 0, up = 0) {
    const u = Math.min(Math.max(d / LENGTH, 0), 1);
    const p = path.getPointAt(u), tan = path.getTangentAt(u);
    const right = new THREE.Vector3().crossVectors(tan, UP).normalize();
    const b = bankAt(d);
    if (!b) return { p: p.addScaledVector(right, side).addScaledVector(UP, up), tan, right };
    // in a curve the track is canted: the cross-section leans into the turn about the centreline
    const c = Math.cos(b), sn = Math.sin(b);
    const r2 = right.clone().multiplyScalar(c).addScaledVector(UP, sn), u2 = UP.clone().multiplyScalar(c).addScaledVector(right, -sn);
    return { p: p.addScaledVector(r2, side).addScaledVector(u2, up), tan, right: r2 };
  }
  // the same beyond the alignment's ends (at() stops at them), carried on straight: for the opening's camera, south of
  // where the plan begins
  function atFar(d, side = 0, up = 0) {
    if (d >= 0 && d <= LENGTH) return at(d, side, up);
    const end = at(d < 0 ? 0 : LENGTH), k = d < 0 ? d : d - LENGTH;
    return { p: end.p.clone().addScaledVector(end.tan, k).addScaledVector(end.right, side).addScaledVector(UP, up), tan: end.tan, right: end.right };
  }
  // Bank (radians, positive in a left-hand curve) from the alignment's curvature,
  // eased in and out over a train length or so. Assumed: about 1.5 degrees per 1/1000 m of curvature, 5.5 degrees at most.
  const BANK_STEP = 2, BANK_GAIN = 27, BANK_MAX = 0.095;
  const bankTable = (() => {
    const n = Math.ceil(LENGTH / BANK_STEP) + 1, k = new Float32Array(n);
    let t0 = path.getTangentAt(0);
    for (let i = 1; i < n; i++) {
      const t1 = path.getTangentAt(Math.min((i * BANK_STEP) / LENGTH, 1));
      k[i] = Math.asin(Math.max(-1, Math.min(1, t0.z * t1.x - t0.x * t1.z))) / BANK_STEP;   // signed curvature, + to the left
      t0 = t1;
    }
    let a = k;
    for (let pass = 0; pass < 2; pass++) {                        // two box blurs: a smooth run-in and run-out
      const o = new Float32Array(n), W = 14;
      for (let i = 0; i < n; i++) { let sum = 0; for (let j = -W; j <= W; j++) sum += a[Math.min(Math.max(i + j, 0), n - 1)]; o[i] = sum / (2 * W + 1); }
      a = o;
    }
    // none through Chicago/Halsted (GTFS position, as CH below): its platforms, stairs and mezzanine are level, so the
    // mezzanine meets Halsted's sidewalk flush all along (canted, it stood 10 cm proud of it at one end and 12 cm short at the
    // other: Steven, 2026-12-08 "stop putting a step here!"); the cant runs out over 60 m each side
    const chx = (-87.647364 - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), chz = (city.origin[1] - 41.895754) * 111070;
    let ci = 0, best = Infinity;
    for (let i = 0; i < n; i++) { const q = path.getPointAt(Math.min((i * BANK_STEP) / LENGTH, 1)), e = (q.x - chx) ** 2 + (q.z - chz) ** 2; if (e < best) { best = e; ci = i; } }
    const flat = (i) => { const x = Math.abs(i - ci) * BANK_STEP; return x < 150 ? 0 : x > 210 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * (x - 150) / 60); };
    return a.map((v, i) => Math.max(-BANK_MAX, Math.min(BANK_MAX, v * BANK_GAIN)) * flat(i));
  })();
  function bankAt(d) {
    const f = Math.min(Math.max(d / BANK_STEP, 0), bankTable.length - 1.001), i = Math.floor(f);
    return bankTable[i] + (bankTable[i + 1] - bankTable[i]) * (f - i);
  }
  // Landmarks along the alignment, found by sampling it.
  let PORTAL = 0, PORTAL2 = 0, RAMP_START = 0, RAMP_END = 0;
  // the repo's data calls it "Union Station (West)"; signs and the map say just "Union Station"
  const STN = city.stations.map((s, i) => ({ name: s.name.replace(" (West)", ""), exitTo: EXIT_TO[i] || "Street", x: s.x, z: s.z, d: 0, best: Infinity }));
  // Chicago/Halsted: the X1's next stop, in the open beyond the north portal (its position is the CrossTowner GTFS's)
  const CH = { name: "Chicago/Halsted", exitTo: "Chicago Ave & Halsted St", outdoor: true, d: 0, best: Infinity,
    x: (-87.647364 - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), z: (city.origin[1] - 41.895754) * 111070 };
  // 18th (Soldier Field): the X1's stop on the Metra Electric before the tunnel, open-air. Found first from the
  // CrossTowner GTFS's position, then moved to where Metra's platform really is: just south of the East 18th St
  // footbridge, whose stair comes down onto its north end (see FOOTBRIDGE).
  const M18 = { name: "18th (Soldier Field)", exitTo: "18th St & Soldier Field", outdoor: true, d: 0, best: Infinity,
    x: (-87.618198 - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), z: (city.origin[1] - 41.858502) * 111070 };
  // Division/Elston and Clybourn: the X1's next two stops, on the UP North (positions from the CrossTowner GTFS). Open-air,
  // each with stairs down from its platforms to the street under the line (all assumed).
  const lonLat = (lon, lat) => ({ x: (lon - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), z: (city.origin[1] - lat) * 111070 });
  const DIV = { name: "Division/Elston", exitTo: "Division St & Elston Ave", outdoor: true, d: 0, best: Infinity, ...lonLat(-87.660335, 41.903426) };
  const CLY = { name: "Clybourn", exitTo: "Ashland Ave & Cortland St", outdoor: true, d: 0, best: Infinity, ...lonLat(...CLYBOURN) };
  const ALL = [M18, ...STN, CH, DIV, CLY];                          // STN: the four underground; ALL: the stops with platforms (this film's new ones join it below)
  // Hyde Park to Rogers Park: the X1's other stops in this film (positions from the CrossTowner GTFS). Open-air. On the
  // Metra Electric each is an island platform (see ISLANDS); on the UP North, side platforms like Division/Elston's.
  const stopAt = (name, lon, lat, exitTo) => ({ name, exitTo, outdoor: true, d: 0, best: Infinity, ...lonLat(lon, lat) });
  const SOUTH_STOPS = [
    stopAt("59th (University of Chicago)", -87.58863, 41.788049, "59th St & the Midway Plaisance"),
    stopAt("55th-56th-57th", -87.587643, 41.79336, "55th, 56th & 57th Sts"),
    stopAt("51st/53rd", -87.586784, 41.800015, "51st & 53rd Sts"),
    stopAt("47th (Kenwood)", -87.591333, 41.80974, "47th St"),
    stopAt("Oakwood Blvd", -87.602285, 41.824736, "Oakwood Blvd"),
    stopAt("27th", -87.61322, 41.844182, "27th St"),
    stopAt("McCormick Place", -87.61631, 41.851534, "McCormick Place"),
  ];
  const NORTH_STOPS = [
    stopAt("Addison/Lincoln", -87.673744, 41.946957, "Addison St & Lincoln Ave"),
    stopAt("Ravenswood", -87.674332, 41.968808, "Lawrence Ave"),
    stopAt("Peterson/Ridge", -87.675032, 41.991487, "Peterson & Ridge Aves"),
    stopAt("Rogers Park", ...ROGERS_PARK, "Lunt Ave"),
  ];
  const FIRST = SOUTH_STOPS[0], LAST = NORTH_STOPS[NORTH_STOPS.length - 1];
  // Howard/Clark, after Rogers Park: where the film ends, the train braking in and standing with its doors open
  // (Steven, 2026-11-28). Not in NORTH_STOPS or ALL: assets/howard-clark.js draws its platforms, stairs and elevators,
  // so it gets no generic ones and no crowd. Position from the CrossTowner GTFS; where it stops, below.
  const HC = stopAt("Howard/Clark", -87.676962, 42.019245, "Howard St");
  // 63rd, before 59th: where the film opens, the train standing at the western island (Steven, 2026-11-28). Like
  // Howard/Clark, not in SOUTH_STOPS or ALL (assets/station-63rd.js draws its platforms; no generic ones, no crowd), so
  // SOUTH_STOPS[0] is still 59th. Position from the CrossTowner GTFS (crosstownerstation-63rd-street); where it stops, below.
  const S63 = stopAt("63rd", -87.590475, 41.780241, "63rd St");
  const CALLS = [S63, ...SOUTH_STOPS, ...ALL, ...NORTH_STOPS, HC]; // every stop in the film, in order
  // the ones shown in full: 59th, Union Station, Rogers Park, and Chicago/Halsted, where the train stands while the
  // camera climbs away from it (shot 2). (63rd, where the film opens, stands OPEN_STAND under the opening chase: see phases.)
  const FULL_STOPS = [FIRST, STN[2], CH, LAST];
  let JOIN_D = 0, joinBest = Infinity;                            // where the line meets the UP North's track
  for (let d = 0; d < LENGTH; d += 0.5) {
    const p = path.getPointAt(d / LENGTH);
    { const k = Math.hypot(p.x - join.x, p.z - join.y); if (k < joinBest) { joinBest = k; JOIN_D = d; } }
    if (p.y < -0.02) { if (!RAMP_START) RAMP_START = d; RAMP_END = d; }
    if (p.y + CY + R < -0.7) { if (!PORTAL) PORTAL = d; PORTAL2 = d; }   // bore roof safely below the ground
    for (const S of CALLS) { const k = Math.hypot(p.x - S.x, p.z - S.z); if (k < S.best) { S.best = k; S.d = d; } }
  }
  for (const S of STN) {
    S.stop = S.d - 6;                                             // where the cab stops
    // The platform runs from a little behind the tail of a stopped 105.7 m train (PLAT_LONG) to 40 m ahead of the cab.
    // The crowd keeps to the stretch it stood on before the platforms were lengthened to the train (crowdFrom).
    S.platFrom = S.stop + NOSE - PLAT_LONG - 4; S.platTo = S.d + 34; S.crowdFrom = S.d + 34 - 95;
    S.boxFrom = S.platFrom - 6; S.boxTo = S.platTo + 6;
    if (HALLS.includes(STN.indexOf(S))) {
      S.hall = true; S.exitTop = GAL; S.stairRun = 14;
      S.bay = (S.boxTo - S.boxFrom) / Math.round((S.boxTo - S.boxFrom) / 13);   // the vault's bays, a whole number in the hall
      S.bridge = [S.d + 28, S.d + 34];                                             // the bridge over the tracks, ahead of the cab
    }
  }
  // Height of a hall's vault above the rail, `x` metres from the centreline: an ogee from the crown down to the
  // springing at the back of the galleries, sagging between the ribs (one at each end of every bay).
  const vaultY = (S, x, d) => {
    const a = Math.min(Math.abs(x) / HALL, 1), s = Math.sin(Math.PI * (d - S.boxFrom) / S.bay);
    return SPRING + (CROWN - SPRING) * (1 - smooth(a)) - SAG * s * s * (1 - a * a);
  };
  // The East 18th Street Footbridge (OpenStreetMap way 56180317), [lon, lat]: up a switchback ramp on the west side,
  // across the Metra Electric on a span (points 3 to 5), and down a long ramp north beside Lake Shore Drive. (OSM's
  // ramp turns back west over the outer track; here it is moved east, to run down just clear of it: points 6 and 7.)
  const FOOTBRIDGE = [[-87.618197, 41.857672], [-87.618519, 41.858227], [-87.61844, 41.858253], [-87.618271, 41.857947],
    [-87.617965, 41.858018], [-87.617771, 41.858065], [-87.6177, 41.858553], [-87.6177, 41.859035]]
    .map(([lon, lat]) => V2((lon - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), (city.origin[1] - lat) * 111070));
  const BRIDGE_W = 4.0, BRIDGE_DECK = 8.4;                        // deck width and its top above the rail (assumed), over the Metra Electric's wires
  // where a line `side` metres from the centreline crosses the span's centreline
  const bridgeCross = (side) => {
    const A = FOOTBRIDGE[3], B = FOOTBRIDGE[5], f = (d) => { const p = at(d, side).p; return (B.x - A.x) * (p.z - A.y) - (B.y - A.y) * (p.x - A.x); };
    let d = M18.d - 200; const s0 = Math.sign(f(d));
    while (d < M18.d + 200 && Math.sign(f(d)) === s0) d += 0.25;
    return d;
  };
  const D_BRIDGE = bridgeCross(0);
  // The cab stops 24 m short of the bridge, so the stairs up to it rise just ahead; the platforms end under it.
  M18.d = D_BRIDGE - 18; M18.stop = M18.d - 6; M18.platFrom = M18.stop + NOSE - PLAT_LONG - 4; M18.platTo = D_BRIDGE + 6; M18.crowdFrom = M18.platTo - 95;
  CH.stop = CH.d - 6; CH.platFrom = CH.stop + NOSE - PLAT_LONG - 4; CH.platTo = CH.d + 62; CH.crowdFrom = CH.d - 48;   // its platforms run on under the Halsted St viaduct
  for (const S of [DIV, CLY]) {                                     // the cab stops 24 m short of the footbridge (Clybourn: its tunnel), as at 18th
    S.bridge = S.d + 18; S.stop = S.d - 6; S.platFrom = S.stop + NOSE - PLAT_LONG - 4; S.platTo = S.bridge + 6; S.crowdFrom = S.platTo - 95;
  }
  // The new stops: the train stands centred on the GTFS's position (its cab ~50 m past it), the platform running from just
  // behind where a 105.7 m train's tail would be to 30 m ahead of the cab. They join ALL (after the main film's, so its crowds keep their seeds).
  for (const S of [...SOUTH_STOPS, ...NORTH_STOPS]) {
    S.stop = S.d + 50; S.platFrom = S.stop + NOSE - PLAT_LONG - 4;
    S.bridge = S.stop + 24; S.platTo = S.bridge + 6; S.crowdFrom = S.platTo - 95;
  }
  ALL.push(...NORTH_STOPS, ...SOUTH_STOPS);
  // Howard/Clark's side platforms (assets/howard-clark.js) are 106 m long and end at the south abutment of the bridge over
  // Howard St, 9.1 m short of its centreline (HOWARD_CLARK_CENTRE). The train stops with its nose a car length (the cab
  // car, 21.6 m) and 3 m short of that end, so the canopy, the station sign and the riders frame the last shot (Steven,
  // 2026-11-28: "Yes"); its 74.8 m still stand on the platform, 6.6 m from its south end, so every door is on it.
  HC.platTo = pdLL(...HOWARD_CLARK_CENTRE) - 9.1; HC.platFrom = HC.platTo - 106; HC.stop = HC.platTo - 3 - CONSIST[0].len - NOSE;
  // 63rd's western island (assets/station-63rd.js) runs from 128.5 to 3.6 m south of the GTFS stop; the train stops with
  // its nose 3 m short of the north end, under the island's north stairs, the 63rd St bridge just ahead.
  S63.platTo = S63.d - 3.6; S63.platFrom = S63.d - 128.5; S63.stop = S63.platTo - 3 - NOSE;
  const MAP_END = LENGTH;                                          // the minimap's line goes on to the end, off the map's top edge
  // standing at 63rd to standing at Howard/Clark, the film's end (the HUD's progress bar runs between them)
  const START = S63.stop, END = HC.stop;
  // The UP North's bridge over the North Branch at Webster Ave, just past Clybourn: where the line crosses the river
  // (city.water), and 8 m either side for the banks. assets/webster-bridge.js draws it (its design assumed).
  const BRIDGE = (() => {
    const polys = city.water.map((p) => {
      let b = [Infinity, Infinity, -Infinity, -Infinity];
      for (let i = 0; i < p.length; i += 2) b = [Math.min(b[0], p[i]), Math.min(b[1], p[i + 1]), Math.max(b[2], p[i]), Math.max(b[3], p[i + 1])];
      return { p, b };
    });
    const wet = (x, z) => polys.some(({ p, b }) => {
      if (x < b[0] || x > b[2] || z < b[1] || z > b[3]) return false;
      let hit = false;
      for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > z) !== (p[j + 1] > z) && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) hit = !hit;
      return hit;
    });
    let d0 = null;
    for (let d = CLY.d; d < CLY.d + 1500; d += 1) {
      const p = at(d).p, w = wet(p.x, p.z);
      if (w && d0 === null) d0 = d;
      if (!w && d0 !== null) return { d0: d0 - 8, d1: d + 8 };
    }
    throw new Error("no river crossing found past Clybourn");
  })();
  // Where our overhead line ends with BATTERY (else the end of the line): at the first of its frames (every 30 m from
  // PORTAL2 + 12; see "our own overhead line") past the Webster Ave bridge, the wire running on over the bridge (no frames
  // there), so the pantograph folds down mid-picture as the train crosses in the bridge shot (3) (Steven, 2026-12-13:
  // "wire across the bridge"; a fold before the bridge fell at the picture's edge). Its last span climbs WIRE_RISE to an
  // anchor on that frame's beam, after the pantograph is down. PAN_DOWN: where the fold starts and finishes, as metres
  // of the pantograph's own travel: over the bridge's middle, done before the wire starts to climb.
  // (joined: just past Division/Elston's platforms instead, the pantograph folding as the train pulls out; Star:Line, 2026-12-27)
  const WIRE_END = BATTERY ? PORTAL2 + 12 + 30 * Math.ceil(((JOINED ? DIV.platTo + 30 : BRIDGE.d1 + 3) - (PORTAL2 + 12)) / 30 + 1e-9) : LENGTH;
  const WIRE_RISE = 0.7, PAN_DOWN = (() => { const b = Math.min(BRIDGE.d1 - 10, WIRE_END - 31); return [b - 28, b]; })();
  // The Metra Electric's four tracks, d metres along. The line was laid OFF metres west of the one OSM's route relation
  // follows (the eastern of the middle two), which is our right-hand track (+OFF): the trains the other way's. meSide(k, d)
  // gives the other three (k: 0 the outer west track, 1 the inner west, 2 the east one): where they really are
  // (ME_SIDES), to the footbridge at 18th; then, as the line eases onto the main film's straight, the outer two settle at
  // -11 and 11, where the main film had them. The inner west track is the X1's own, our left-hand one: it leaves the real
  // one where that starts to swing away west, 75 m short of the footbridge (by the north end of 18th's island), and
  // closes in to -OFF by the join (assumed). All three are smoothed, two passes of an 80 m moving average: read straight
  // between OSM's points every 10 m, the X1's path had a small kink at each, and the western tracks' swing between
  // McCormick Place and 18th had bends of about 330 m radius.
  const D_JOIN = pd[joinIndex];
  const meSide = (() => {
    const ds = [S0];                                              // (ME_SIDES[0] held south of ME_LINE's start)
    for (let i = 1; i < ME_SIDES.length; i++) {
      const a = lonLat(...ME_LINE[i - 1]), b = lonLat(...ME_LINE[i]);
      ds.push(ds[i - 1] + Math.hypot(b.x - a.x, b.z - a.z));
    }
    const dReal = ds[ds.length - 1], target = [-11, -OFF, 11];
    const real = (k, d) => {
      let lo = 0, hi = ds.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (ds[m] <= d) lo = m; else hi = m; }
      const f = Math.min(Math.max((d - ds[lo]) / (ds[hi] - ds[lo]), 0), 1);
      return ME_SIDES[lo][k] + (ME_SIDES[hi][k] - ME_SIDES[lo][k]) * f;
    };
    // each eases over from where it leaves the real track to EASE_TO, and holds there, so that after the smoothing it is
    // exactly at its place by the join
    const D_W2 = D_BRIDGE - 75, EASE_TO = D_JOIN - 100;
    const raw = (k, d) => {
      const from = k === 1 ? D_W2 : dReal, v = real(k, from);
      return d < from ? real(k, d) : v + (target[k] - v) * smooth((d - from) / (EASE_TO - from));
    };
    const STEP = 2.5, W = 16, n = Math.ceil(D_JOIN / STEP) + 2;
    const table = [0, 1, 2].map((k) => {
      let a = Float64Array.from({ length: n }, (_, i) => raw(k, i * STEP));
      for (let pass = 0; pass < 2; pass++) {
        const o = new Float64Array(n);
        for (let i = 0; i < n; i++) { let s = 0; for (let j = -W; j <= W; j++) s += a[Math.min(Math.max(i + j, 0), n - 1)]; o[i] = s / (2 * W + 1); }
        a = o;
      }
      return a;
    });
    return (k, d) => {
      if (d >= D_JOIN) return target[k];
      const f = Math.max(d, 0) / STEP, i = Math.min(Math.floor(f), n - 2);
      return table[k][i] + (table[k][i + 1] - table[k][i]) * (f - i);
    };
  })();
  // Every train keeps to the left-hand track, the whole way (Steven, 2026-11-27: on the Metra Electric, to match the UP
  // North and UP Northwest, which run on the left as the Chicago & North Western did; and so in the tunnel too). Our two
  // tracks stay parallel, both under the wires, the whole way: railAt(0) the west one, the X1's (on the Metra Electric
  // the inner west track, meSide(1), until it closes in to -OFF by the join), and railAt(1) the east one, at +OFF, for
  // the trains the other way, on their own left.
  // Round Chicago/Halsted they spread, CH_SPREAD each, for the island platform between them (Steven's to-do list, 2026-12-22:
  // an island instead of two side platforms; assumed), over the 127 m from the foot of the ramp and the 130 m past the platform.
  const CH_SPREAD = 3.3, quint = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * x * (x * (6 * x - 15) + 10); };
  const spread = (d) => (d < RAMP_END || d > CH.platTo + 130 ? 0 : CH_SPREAD * quint((d - RAMP_END) / (CH.platFrom - RAMP_END)) * (1 - quint((d - CH.platTo) / 130)));
  const railAt = (k, d) => (k ? OFF + spread(d) : d < D_JOIN ? meSide(1, d) : -OFF - spread(d));
  // the wires' frames (every 30 m): how far out their posts stand (between our tracks and the freight tracks where ours spread),
  // and one moved off Chicago/Halsted's elevator
  // (framePost: where they stand to each side, [left, right]; along the Low Line LOW.posts, past the freight track on the right
  // where there is no room for a post between it and our east track)
  const framePost = (d) => (d < PORTAL2 ? [-TRENCH - 0.25, TRENCH + 0.25] : LOW.posts(d)), frameD = (d) => (Math.abs(d - (CH.d - 6)) < 3.5 ? CH.d - 2.2 : d);
  const sideAt = (d) => railAt(0, d), otherAt = (d) => railAt(1, d);   // the X1's path, and the trains' the other way
  for (const S of CALLS) S.our = Math.sign(sideAt(S.stop));       // the side of the line the train stands on at each stop (the left, at every one)
  // The Metra Electric's island platforms (OpenStreetMap's; Oakwood Blvd's assumed): at 59th, 55th-56th-57th and
  // 51st/53rd the western pair's own, to our left (with the eastern pair's across the tracks, for the trains the other
  // way); from 47th to 18th one between the middle two tracks, to our right. An island `side` of track `near`, out to
  // track `far`: its edges d metres along, 1.7 m from each track's centre, and no more than 7.5 m wide.
  const islandEdges = (side, near, far) => side < 0
    ? (d) => { const hi = near(d) - 1.7; return [Math.max(far(d) + 1.7, hi - 7.5), hi]; }
    : (d) => { const lo = near(d) + 1.7; return [lo, Math.min(far(d) - 1.7, lo + 7.5)]; };
  const ISLANDS = [[SOUTH_STOPS[0], -1], [SOUTH_STOPS[1], -1], [SOUTH_STOPS[2], -1], [SOUTH_STOPS[3], 1], [SOUTH_STOPS[4], 1],
    [SOUTH_STOPS[5], 1], [SOUTH_STOPS[6], 1], [M18, 1], [CH, 1]];
  for (const [S, side] of ISLANDS) {
    // its far edge's track: at the Hyde Park stops the outer west one, whose trains run north like ours (farDir 1); from
    // 47th, the trains' the other way (assumed: the western pair northbound, the eastern southbound)
    const far = side < 0 ? (d) => meSide(0, d) : otherAt;
    S.island = { side, far, farDir: side < 0 ? 1 : -1, edges: islandEdges(side, sideAt, far) };
  }
  // the side the doors open on at each stop (the cab's display says it; build.py's announcements must match): the
  // platform's, or the island's
  for (const S of CALLS) S.doors = (S.island ? S.island.side : S.our) > 0 ? "right" : "left";
  // Where someone stands on a platform: x metres back from its edge beside the track they are waiting for. sg is the
  // platform's side for side platforms; on an island, sg === S.our is the edge by our track, the other its far edge.
  const platAt = (S, sg, x, d) => {
    if (!S.island) return sg * (PLAT_IN + x);
    const [lo, hi] = S.island.edges(d), ours = S.island.side < 0 ? hi : lo, far = S.island.side < 0 ? lo : hi, dir = Math.sign(far - ours);
    const w = Math.abs(hi - lo), k = Math.min(x, w - 0.6);
    return sg === S.our ? ours + dir * k : far - dir * k;
  };
  // the track the people on platform sg wait for
  const trackFor = (S, sg, d) => (sg === S.our ? sideAt(d) : S.island ? S.island.far(d) : otherAt(d));
  const sideFn = (side) => (typeof side === "function" ? side : () => side);   // a side: metres, or a function of d
  const subCurve = (d0, d1, side, up, step = 2) => {
    const c = [], sd = sideFn(side);
    for (let d = d0; d < d1; d += step) c.push(at(d, sd(d), up).p);
    c.push(at(d1, sd(d1), up).p);
    return new THREE.CatmullRomCurve3(c);
  };
  // A railway corridor on the surface that follows the alignment, from d0 to d1, between two edges. latRAt(s), if given, narrows
  // or widens its right-hand edge along the way (latR is then its widest).
  // latLAt(s): the same for its left-hand edge (latL is then its widest)
  const curvedCorridor = (d0, d1, latL, latR, latRAt = () => latR, latLAt = () => latL) => {
    const len = d1 - d0, STEP = 5, cs = [];                       // centreline samples, for finding the nearest
    for (let s = 0; s <= len; s += STEP) { const q = at(d0 + s); cs.push([q.p.x, q.p.z, q.tan.x, q.tan.z, s]); }
    const xs = cs.map((c) => c[0]), zs = cs.map((c) => c[1]), box = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)];
    // the samples by GRID-metre square, so `has` looks only at those near the point (the corridors run for miles)
    const GRID = 50, cells = new Map(), key = (i, j) => i * 100003 + j;
    for (const c of cs) { const k = key(Math.floor(c[0] / GRID), Math.floor(c[1] / GRID)); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(c); }
    return {
      d0, len, latL, latR, latRAt, latLAt,
      pt: (s, lat, up = 0) => at(d0 + s, lat).p.setY(up + EMB(d0 + s)),     // (up from the top of any embankment)
      dirAt: (s) => { const t = at(d0 + s).tan; return new THREE.Vector3(t.x, 0, t.z).normalize(); },
      has: (x, z, m) => {
        const pad = Math.max(latR, -latL) + m + 20;
        if (x < box[0] - pad || x > box[2] + pad || z < box[1] - pad || z > box[3] + pad) return false;
        let best = null, bd = Infinity;
        const r = Math.ceil(pad / GRID), ci = Math.floor(x / GRID), cj = Math.floor(z / GRID);
        for (let i = ci - r; i <= ci + r; i++) for (let j = cj - r; j <= cj + r; j++) {
          for (const c of cells.get(key(i, j)) || []) { const dd = (x - c[0]) ** 2 + (z - c[1]) ** 2; if (dd < bd) { bd = dd; best = c; } }
        }
        if (!best) return false;                                    // no part of the line within reach
        const tl = Math.hypot(best[2], best[3]), rx = x - best[0], rz = z - best[1];
        const s = best[4] + (rx * best[2] + rz * best[3]) / tl, lat = (-rx * best[3] + rz * best[2]) / tl;
        return s > -20 && s < len + 20 && lat > latLAt(s) - m && lat < latRAt(s) + m && { d: d0 + s, lat };
      },
      outline() {
        const c = [];
        for (let s = 0; s <= len; s += 10) { const p = this.pt(s, latLAt(s)); c.push(V2(p.x, -p.z)); }
        for (let s = Math.floor(len / 10) * 10; s >= 0; s -= 10) { const p = this.pt(s, latRAt(s)); c.push(V2(p.x, -p.z)); }
        return c;
      },
    };
  };
  // South: the Metra Electric, from south of 59th on past the first curve. North: the tracks the line runs on, out of the
  // north ramp, past Chicago/Halsted and on round onto the UP North to Clybourn.
  const SOUTH = curvedCorridor(S0, D0 + LEAD_IN + 740, -20, 19.5);   // following the line, from south of 59th
  // On the UP North the line's two tracks are the UP North's own, and the only other railway (the UP Northwest, as far
  // as Clybourn) is to the west, so there the corridor's east side narrows to just past the platforms, and the buildings
  // beside it stay.
  const northFrom = PORTAL2 - 40;
  // The Low Line (assets/low-line-route.js), beside our line: LOW.freight(d), how far right of it the one freight track is
  // (null before it reaches northFrom and after it joins our east track); LOW.left(d) and LOW.right(d), the ballast's edges,
  // on the lots' edges where they are nearer than the 15 m it otherwise has, but never closer to a track than its trains and
  // the wires' posts need; LOW.posts(d), where the wires' frames stand. North of where it ends, all as on the rest of the UP North.
  const LOW = (() => {
    // a table [d, value] for points given as [lon, lat, ...]: where each lies along the line, and how far to its right
    const cs = []; for (let d = northFrom - 60; d < JOIN_D + 700; d += 2.5) { const q = at(d); const l = Math.hypot(q.tan.x, q.tan.z); cs.push([d, q.p.x, q.p.z, q.tan.x / l, q.tan.z / l]); }
    const onLine = ([lon, lat]) => {
      const p = lonLat(lon, lat); let b = null, bd = 900;
      for (const c of cs) { const e = (p.x - c[1]) ** 2 + (p.z - c[2]) ** 2; if (e < bd) { bd = e; b = c; } }
      return b && [b[0] + (p.x - b[1]) * b[3] + (p.z - b[2]) * b[4], -(p.x - b[1]) * b[4] + (p.z - b[2]) * b[3]];
    };
    const table = (T) => (d) => {                                 // straight between its rows
      if (d <= T[0][0]) return T[0][1];
      let lo = 0, hi = T.length - 1; if (d >= T[hi][0]) return T[hi][1];
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m][0] <= d) lo = m; else hi = m; }
      return T[lo][1] + (T[hi][1] - T[lo][1]) * (d - T[lo][0]) / (T[hi][0] - T[lo][0]);
    };
    const F = LOW_LINE_FREIGHT.map(onLine).filter(Boolean), at0 = table(F);
    let END = JOIN_D; while (END < F[F.length - 1][0] && at0(END) - otherAt(END) > 0.15) END += 1;   // (where its rails have met our east track's)
    const lots = LOW_LINE_ROUTE.map((q) => [onLine(q), q[2], q[3]]).filter(([p]) => p);
    // (the nearest the lot comes within 10 m, then evened out over 20 m, so that no edge jogs)
    const edge = (k) => {
      const near = lots.map(([p]) => [p[0], Math.min(...lots.filter(([q]) => Math.abs(q[0] - p[0]) < 10).map((q) => q[k]))]);
      return table(near.map(([d]) => { const w = near.filter(([e]) => Math.abs(e - d) < 20); return [d, w.reduce((s, [, v]) => s + Math.min(v, 15), 0) / w.length]; }));
    };
    const lotL = edge(1), lotR = edge(2);
    const freight = (d) => (d < northFrom - 1 || d > END ? null : at0(d));
    const old = (d) => 15 - 5 * smooth((d - JOIN_D) / 60), POST = 2.8;   // (a post's middle, 9 ft and a little from a track's: Illinois's rule)
    const base = (d) => TRENCH + 0.25 + spread(d) / CH_SPREAD * 2.07;
    const posts = (d) => {
      const f = freight(d), ours = otherAt(d) + POST;
      if (f === null || d <= RAMP_END) return [-base(d), base(d)];
      const right = f - POST >= Math.max(base(d), ours) ? Math.max(base(d), ours) : Math.max(f, otherAt(d)) + POST;   // (between the tracks only where both are clear of it)
      return [d < JOIN_D ? -Math.max(ours, Math.min(base(d), lotL(d) - 0.3)) : -base(d), right];
    };
    const ends = smooth;                                          // (the lots' edges are followed as far as the join)
    return {
      freight, posts, END,
      // the fill's top edges (the embankments): past the posts and the freight track, and as before from the join on
      topL: (d) => Math.min(NORTH_A.latLAt(d - northFrom) + 0.9 * EMB(d), posts(d)[0] - 0.2, -10.2 * ends((d - (JOIN_D - 90)) / 60)),
      topR: (d) => { const f = freight(d), R = NORTH_A.latRAt(d - northFrom); return Math.max(R - 0.9 * EMB(d), Math.min(R, Math.max(f === null ? 0 : Math.max(f, otherAt(d)) + 2.95, 10.2 * ends((d - (JOIN_D - 140)) / 60)))); },
      left: (d) => { const w = ends((d - (JOIN_D - 90)) / 60); return -((1 - w) * Math.max(Math.min(lotL(d), 15), otherAt(d) + 3.0) + w * 15); },
      right: (d) => {
        const f = freight(d), w = ends((d - (JOIN_D - 140)) / 60), need = f === null ? 0 : Math.max(f, otherAt(d)) + 3.0;
        return Math.max(need, (1 - w) * Math.min(lotR(d), 15) + w * old(d));
      },
    };
  })();
  // (in two, either side of the Webster Ave bridge, so the river runs on under it)
  const NORTH_A = curvedCorridor(northFrom, BRIDGE.d0, -15, 25, (s) => LOW.right(northFrom + s), (s) => LOW.left(northFrom + s));   // (its edges on the Low Line: LOW)
  const NORTH_B = curvedCorridor(BRIDGE.d1, LENGTH, -15, 10);
  const NORTH = { has: (x, z, m) => NORTH_A.has(x, z, m) || NORTH_B.has(x, z, m) };
  const nearRailway = (x, z, m) => SOUTH.has(x, z, m) || NORTH.has(x, z, m);
  // Where the line is on an embankment, a bridge over each street that crosses it (not the service roads), as [d0, d1, k]:
  // the street's width at its angle to the line plus a sidewalk each side, on the line's centre; k is the skew, how many
  // metres further along the street crosses for each metre to the right, so that the bridge is cut square to the street.
  const EMB_GAP = 2.5;                                            // lower than this the streets are taken to cross at grade
  let casinoLot = null;                                           // its outline and its trees, planted with the city's (assets/casino-lot.js)
  let plainNear = () => [];
  const lineAt = (x, z, m) => SOUTH.has(x, z, m) || NORTH_A.has(x, z, m) || NORTH_B.has(x, z, m);
  const GAPS = (() => {
    const g = [];
    for (const rd of city.roads || []) {
      if (rd.w <= 5 && rd.w !== 4.8) continue;                     // service roads (5, or 3 one-way) and living streets
      for (let i = 0; i + 3 < rd.p.length; i += 2) {
        const a = lineAt(rd.p[i], rd.p[i + 1], 150), b = lineAt(rd.p[i + 2], rd.p[i + 3], 150);
        if (!a || !b || Math.sign(a.lat) === Math.sign(b.lat) || Math.abs(a.d - b.d) > 120) continue;
        const d = a.d + (b.d - a.d) * a.lat / (a.lat - b.lat);
        if (EMB(d) < EMB_GAP) continue;
        const k = Math.max(-2.5, Math.min(2.5, (b.d - a.d) / (b.lat - a.lat))), half = rd.w / 2 * Math.hypot(1, k) + 2.5;
        g.push([d - half, d + half, k]);
      }
    }
    g.sort((p, q) => p[0] - q[0]);
    return g.reduce((m, q) => { const l = m[m.length - 1]; if (l && q[0] <= l[1] + 3) l[1] = Math.max(l[1], q[1]); else m.push([...q]); return m; }, []);
  })();
  // The streets that dip under the UP North north of Clybourn, as the real ones do: where the bed (EMB) is lower than the
  // 2017 LiDAR's depth of the street under the rail ([lon, lat] where it crosses, metres under the rail), the street drops
  // the difference, level for DIP_FLAT metres from the middle of its bridge (past the fill's feet) and easing back up over
  // DIP_RUN, with a sidewalk each side and a low wall beyond; the ground and the railway's floor are cut away above it (the
  // stencil, as for the river: see the streets). Armitage (4.65 m) and Webster (4.5 m) need none: the bed is 4.7 m there.
  const DIP_FLAT = 33, DIP_RUN = 45, DIP_WALK = 2.5;
  // North of the river each street's depth is the 2022 LiDAR's (tools: the cook-county-lidar skill, along the UP North).
  const DIPS = [[-87.668469, 41.91794, 4.65], [-87.669036, 41.919225, 5.21], [-87.670075, 41.92154, 4.52],
    [-87.67169, 41.92516, 4.6], [-87.67269, 41.92753, 4.4], [-87.67305, 41.92874, 4.0], [-87.67339, 41.93229, 4.4], [-87.67351, 41.93601, 4.3], [-87.67357, 41.93780, 4.2], [-87.67362, 41.93969, 4.8], [-87.67365, 41.94060, 3.7], [-87.67367, 41.94147, 4.1], [-87.67372, 41.94336, 4.3], [-87.67377, 41.94503, 4.5], [-87.67382, 41.94698, 5.6], [-87.67400, 41.95059, 3.9], [-87.67410, 41.95432, 5.4], [-87.67420, 41.95788, 4.8], [-87.67429, 41.96156, 5.5], [-87.67434, 41.96339, 4.7], [-87.67439, 41.96512, 4.8], [-87.67444, 41.96701, 4.4], [-87.67448, 41.96885, 5.7], [-87.67460, 41.97339, 4.9], [-87.67468, 41.97614, 5.7], [-87.67477, 41.97970, 4.9], [-87.67487, 41.98332, 4.6]].map(([lon, lat, under]) => {
    const q = lonLat(lon, lat), u = lineAt(q.x, q.z, 40), g = u && GAPS.find(([a, b]) => u.d > a - 20 && u.d < b + 20);
    if (!g) return null;
    const d = (g[0] + g[1]) / 2, c = at(d).p;
    return { x: c.x, z: c.z, depth: Math.max(0, under - EMB(d)), elston: JOINED && under === 5.21 };   // (elston: its measured slopes, assets/elston-area.js)
  }).filter((o) => o && o.depth > 0.05);
  const streetDip = (x, z) => {
    let m = 0;
    for (const o of DIPS) { const r = Math.hypot(x - o.x, z - o.z); if (o.elston) m = Math.max(m, o.depth * lerpAt(ELSTON_DIP, r)); else if (r < DIP_FLAT + DIP_RUN) m = Math.max(m, o.depth * (1 - smooth((r - DIP_FLAT) / DIP_RUN))); }
    return m;
  };
  // Over the Metra Electric between 47th and 27th (OpenStreetMap ways, [lon, lat]): the 43rd St and 41st St footbridges,
  // each with blue masts and stays, the 35th St footbridge, and the Oakwood Blvd and 31st St road bridges (the bridge
  // sections only: their approaches are assumed walled ramps). d: where each crosses the line.
  const OVERS = [
    { name: "43rd St", foot: true, blue: true, ll: [[-87.597106,41.816684],[-87.597058,41.816645],[-87.596987,41.816619],[-87.596887,41.816609],[-87.596807,41.816624],[-87.596723,41.816669],[-87.596524,41.816827],[-87.59646,41.816883],[-87.596378,41.816954],[-87.596262,41.817027],[-87.596156,41.817081],[-87.596058,41.817121],[-87.595946,41.817155],[-87.595823,41.817191],[-87.595604,41.817252],[-87.595457,41.817308],[-87.595321,41.817383],[-87.595194,41.817466],[-87.595127,41.81752],[-87.595068,41.817569],[-87.595002,41.817603],[-87.59494,41.81762],[-87.594847,41.817624],[-87.594762,41.817601],[-87.594701,41.817572],[-87.594656,41.817533],[-87.594622,41.817487],[-87.594574,41.817392]] },
    { name: "41st St", foot: true, blue: true, ll: [[-87.597837,41.821635],[-87.597808,41.82157],[-87.59779,41.821499],[-87.597789,41.821427],[-87.597797,41.821373],[-87.597821,41.821313],[-87.597871,41.82124],[-87.597927,41.821178],[-87.597991,41.821123],[-87.598082,41.821065],[-87.598167,41.82102],[-87.598279,41.820971],[-87.598406,41.820927],[-87.598583,41.820882],[-87.598824,41.820809],[-87.598924,41.820774],[-87.598985,41.82075],[-87.599073,41.820709],[-87.599136,41.820677],[-87.599176,41.820654],[-87.599226,41.820622],[-87.599278,41.82058],[-87.5993,41.820558],[-87.59933,41.820519],[-87.599359,41.820468],[-87.599374,41.820399],[-87.599371,41.820323],[-87.59935,41.820259],[-87.599311,41.820195]] },
    { name: "35th St", foot: true, ll: [[-87.605366,41.831549],[-87.605474,41.831547],[-87.605636,41.831546],[-87.605845,41.831536],[-87.605994,41.831517],[-87.606154,41.831489],[-87.606312,41.831455],[-87.606542,41.831385],[-87.606678,41.831344],[-87.606792,41.83132],[-87.606894,41.8313],[-87.607011,41.831285],[-87.607139,41.831269],[-87.60728,41.831257],[-87.607596,41.831252]] },
    { name: "Oakwood Blvd", ll: [[-87.601661,41.82499],[-87.602417,41.824671]] },
    { name: "31st St", ll: [[-87.610242,41.838546],[-87.611248,41.83852]] },
    // 27th's (OSM way 822860196): from the west side over the two western tracks, then south along the middle of the island,
    // ending where its steps climb from the island (now our stair: see ISLAND_UP); on the west, a ramp down 60 m (assumed:
    // OSM has steps). It never crosses the line's centre, so its d is where it ends, over the island.
    { name: "27th St", foot: true, endsOver: true, ll: [[-87.614499,41.844571],[-87.6137752,41.8445713],[-87.6137783,41.84458],[-87.6135669,41.8446079],[-87.6135228,41.8445212]] },
  ].map((o) => {
    const pts = o.ll.map(([lon, lat]) => lonLat(lon, lat));
    let d = null;
    for (let i = 1; i < pts.length && d === null; i++) {
      const a = lineAt(pts[i - 1].x, pts[i - 1].z, 200), b = lineAt(pts[i].x, pts[i].z, 200);
      if (a && b && Math.sign(a.lat) !== Math.sign(b.lat)) d = a.d + (b.d - a.d) * a.lat / (a.lat - b.lat);
    }
    const end = lineAt(pts[pts.length - 1].x, pts[pts.length - 1].z, 200);
    if (d === null && o.endsOver && end) d = end.d;
    return { ...o, pts, d, endD: end && end.d };
  });
  const OVER_DECK = 8.8;                                          // their deck above the rail (assumed): clear of the wires
  const OVER_W = (o) => o.foot ? 2.3 : 7.5;                       // each side of its centre line
  // Where a line `side` metres from ours meets the south edge of bridge o, `w` from its centre line
  const overEdge = (o, side, w = OVER_W(o)) => {
    const A = o.pts[0], B = o.pts[o.pts.length - 1], L = Math.hypot(B.x - A.x, B.z - A.z);
    const f = (d) => { const p = at(d, side).p; return ((B.x - A.x) * (p.z - A.z) - (B.z - A.z) * (p.x - A.x)) / L; };
    const sg = Math.sign(f(o.d - 40));
    let lo = o.d - 40, hi = o.d + 5;
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (sg * f(m) > w) lo = m; else hi = m; }
    return lo;
  };
  // Oakwood Blvd and 27th are at grade (Steven, 2026-11-27): their stairs climb from the island to the bridge over it, as at
  // 18th: at Oakwood to the road bridge's south edge, through an opening in its parapet (gaps), the canopy over the platform
  // north of it, where the front of the train stands; at 27th to the end of the footbridge
  const ISLAND_UP = new Map();
  // McCormick Place's undercroft ceiling (see OVER_TRACKS): low, just above the Metra Electric's Highliners (4.8 m) and
  // their wire (Steven, 2026-11-27, with a photo). Its stair climbs from the island through an opening in it to the
  // concourse floor a metre above (assumed); no canopy roof under the ceiling, the posts running up to it. Raised a metre
  // (Steven, 2026-11-27: it was 6.1) to make room for its coffered, lit ceiling (see MCC_BAY) over the wires
  const COVER_UP = 7.1;
  {
    const OAK = OVERS.find((o) => o.name === "Oakwood Blvd"), F27 = OVERS.find((o) => o.name === "27th St");
    const SO = SOUTH_STOPS[4], S27 = SOUTH_STOPS[5], midOf = (S) => { const [a, b] = S.island.edges(S.platTo); return (a + b) / 2; };
    ISLAND_UP.set(SO, { top: OVER_DECK, reach: (side) => overEdge(OAK, side), canopy: [OAK.d + OVER_W(OAK) + 1.5, SO.stop + 13] });
    OAK.gaps = [(() => { const q = at(overEdge(OAK, midOf(SO)), midOf(SO)).p; return [q.x, q.z]; })()];
    ISLAND_UP.set(S27, { top: OVER_DECK, reach: () => F27.endD });
    // McCormick Place's as the real one is (Steven's photo, refs/mccormick-place-station/), drawn simply: one steep flight
    // (MCC_RUN), teal treads, a solid wall on the side toward our track and a handrail on the other, an ochre post each side
    // of its foot, and a blue mosaic column beside it (style "mcc"; the white name band the posts carry, left out for now)
    const MP = SOUTH_STOPS[6], MCC_RUN = 11.7;                       // (11.7 m and 40 steps since the ceiling went up: 10.5 and 36 before)
    ISLAND_UP.set(MP, { top: COVER_UP + 1.0, reach: () => MP.stop + 8 + MCC_RUN + 0.6, run: MCC_RUN, steps: 40, ceiling: COVER_UP, hole: true, style: "mcc" });
    // McCormick Place as a transfer station (Scott's CrossTowner plan: here, not at 18th, which hasn't the room, riders
    // change between the X trains and the Metra Electric's own and the South Shore's). The X trains keep today's island
    // between the middle two tracks; the outer two are only 4.8 m from the inner ones (OSM), no room for islands between,
    // so each gets a side platform on its outer face (assumed), 6 m wide, backed by a wall up to the ceiling: the outer
    // west track's for the Metra Electric and South Shore trains to Millennium Station, the outer east's for those leaving
    // it (each keeping left, as ours do). Each has a stair as the island's, in line with it (its wall toward the track),
    // and a lift behind it. back: the side (-1 lo, 1 hi) that is the wall.
    const MCC_SIDE_W = 6.0, mccSide = (k, back, dest) => {
      const edges = (d) => { const e = meSide(k, d) + back * 1.7; return back < 0 ? [e - MCC_SIDE_W, e] : [e, e + MCC_SIDE_W]; };
      return { edges, track: (d) => meSide(k, d), dir: back < 0 ? 1 : -1, back,
        stair: { top: COVER_UP + 1.0, reach: () => MP.stop + 8 + MCC_RUN + 0.6, run: MCC_RUN, steps: 40, ceiling: COVER_UP, hole: true, style: "mcc", back, dest } };
    };
    MP.sidePlats = [mccSide(0, -1, "to Millennium Station"), mccSide(2, 1, "to University Park · Dyer · South Bend")];
    // the stairs' openings in the ceiling: the island's and the side platforms'
    const midOfEdges = (edges) => (d) => { const [a, b] = edges(d); return (a + b) / 2; };
    MP.upStairs = [MP.island.edges, ...MP.sidePlats.map((P) => P.edges)].map((e) => ({ from: MP.stop + 8, run: MCC_RUN, mid: midOfEdges(e) }));
  }
  const nearOver = (d, m) => OVERS.some((o) => o.d !== null && Math.abs(d - o.d) < m);
  const inGap = (d, lat = 0) => GAPS.some(([a, b, k]) => d > a + k * lat - 1 && d < b + k * lat + 1);

  /* ---- sky (the dome is kept centred on whichever camera is in use: see drawScene) ---- */
  let sky;
  {
    const g = new THREE.SphereGeometry(7000, 24, 12);
    const c = new Float32Array(g.attributes.position.count * 3);
    const top = new THREE.Color(SKY_TOP), midc = new THREE.Color(SKY_MID), col = new THREE.Color();
    for (let i = 0; i < g.attributes.position.count; i++) {
      const h = Math.max(0, g.attributes.position.getY(i) / 7000);
      col.copy(HAZE).lerp(midc, smooth(h * 6)).lerp(top, smooth(h * 1.4));
      c[i * 3] = col.r; c[i * 3 + 1] = col.g; c[i * 3 + 2] = col.b;
    }
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    sky = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    scene.add(sky);
  }

  /* ---- ground: each railway corridor is cut out and filled with ballast a
          little lower, so the track sits on it; the ballast is slotted for the ramp ---- */
  // The river and the lake lie below the streets. Their outlines are first drawn at street level into the
  // stencil buffer only (renderOrder -1, no colour); the ground and the parks are then not drawn where it is set,
  // which leaves a hole down to the water and its banks. The streets ignore it, so the bridges carry on across.
  // (the streets' dips under the UP North set 2 the same way: the ground is drawn only where neither is set)
  const BELOW_RIVER = { stencilWrite: true, stencilRef: 0, stencilFunc: THREE.EqualStencilFunc };
  const BALLAST = 0xb0aaa0;                                       // dry crushed stone: every trackbed here, and the models' too (Steven 2026-12-24)
  const flatShape = (outline, y, color, holes = [], extra = {}, kind = "ballast") => {
    const s = new THREE.Shape(outline);
    holes.forEach((h) => s.holes.push(new THREE.Path(h)));
    const g = new THREE.ShapeGeometry(s);
    g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
    // (in hq the ground is lit, so the shadows of the buildings and the viaducts fall on it: about half the colour,
    // since the sun and the sky together light it about twice as bright as the flat colour)
    if (HQ) { const m = new THREE.Mesh(g, grain(new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.5), roughness: 1, ...extra }), kind)); m.receiveShadow = true; scene.add(m); return; }
    scene.add(asGround(new THREE.Mesh(g, grain(flatMat({ color, ...extra }), kind))));
  };
  const trenchOutline = (d0, d1) => {
    const c = [];
    for (let d = d0; d <= d1; d += 4) { const p = at(d, -TRENCH).p; c.push(V2(p.x, -p.z)); }
    for (let d = d1; d >= d0; d -= 4) { const p = at(d, TRENCH).p; c.push(V2(p.x, -p.z)); }
    return c;
  };
  const TRENCH1 = [RAMP_START - 2, PORTAL], TRENCH2 = [PORTAL2, RAMP_END + 2];
  {
    // the ground: at least the main film's rectangle, and out past every point of the plan (its holes must lie inside it)
    let x0 = -12000, x1 = 9000, y0 = -9000, y1 = 12000;            // shape coordinates: x, -z
    for (const p of plan) { x0 = Math.min(x0, p.x - 3000); x1 = Math.max(x1, p.x + 3000); y0 = Math.min(y0, -p.y - 3000); y1 = Math.max(y1, -p.y + 3000); }
    flatShape([V2(x0, y0), V2(x1, y0), V2(x1, y1), V2(x0, y1)], 0, JOINED ? 0x8d9577 : 0x8d928c, [SOUTH.outline(), NORTH_A.outline(), NORTH_B.outline()], BELOW_RIVER, JOINED ? "grass" : "ground");
  }
  flatShape(SOUTH.outline(), -0.16, BALLAST, [trenchOutline(...TRENCH1)]);
  flatShape(NORTH_A.outline(), -0.16, BALLAST, [trenchOutline(...TRENCH2)], { stencilWrite: true, stencilRef: 2, stencilFunc: THREE.NotEqualStencilFunc });   // (not over a street's dip)
  flatShape(NORTH_B.outline(), -0.16, BALLAST, [], { stencilWrite: true, stencilRef: 2, stencilFunc: THREE.NotEqualStencilFunc });

  /* ---- water and parks: flat polygons, kept clear of the railway ---- */
  // (the water is kept off the railway too, except under the Webster Ave bridge, where it runs on beneath the line:
  // its polygons there are big triangles, and dropping those took out half the river)
  const BRIDGE_MID = at((BRIDGE.d0 + BRIDGE.d1) / 2).p, BRIDGE_REACH = (BRIDGE.d1 - BRIDGE.d0) / 2 + 60;
  const offRailway = (x, z, m) => nearRailway(x, z, m) && Math.hypot(x - BRIDGE_MID.x, z - BRIDGE_MID.z) > BRIDGE_REACH;
  const flatPolys = (list, y, color, material = null, near = nearRailway) => {
    const pos = [];
    for (const p of list) {
      const contour = [];
      for (let i = 0; i < p.length - 2; i += 2) contour.push(V2(p[i], p[i + 1]));   // drop the closing point
      if (contour.length < 3) continue;
      for (const t of THREE.ShapeUtils.triangulateShape(contour, [])) {
        const v = t.map((k) => contour[k]);
        if (v.some((q) => near(q.x, q.y, 2)) || near((v[0].x + v[1].x + v[2].x) / 3, (v[0].y + v[1].y + v[2].y) / 3, 2)) continue;
        for (const q of v) pos.push(q.x, y, q.y);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    const m = asGround(new THREE.Mesh(g, material || new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })));
    scene.add(m); return m;
  };
  flatPolys(city.parks, 0.02, 0, grain(flatMat({ color: JOINED ? 0x74905a : 0x7fa56a, side: THREE.DoubleSide, ...BELOW_RIVER }), "grass"));
  // The water, 8 ft (2.44 m) below the street, with a wall down to it along every bank
  const RIVER_DOWN = 2.44;
  // opts.water (index.html, unless ?nowater): rippled water that mirrors the sky and takes shadows (assets/surfaces.js;
  // Steven approved it 2026-12-22). It needs LOOK and LIGHT; without either the water is flat blue.
  const waterMat = opts.water && LOOK && LIGHT ? LOOK.water({ color: 0x477085, sun: new THREE.Vector3(0.42, 0.78, 0.46).normalize(),
    sky: { haze: HAZE.clone(), mid: new THREE.Color(SKY_MID), top: new THREE.Color(SKY_TOP) },
    // the river is olive, the lake blue (Steven's photos of both); the line between runs just inside the lakefront, about 23 degrees west of north
    river: { color: 0x4c5a3a, edge: [(-87.6165 - city.origin[0]) * 82900, (city.origin[1] - 41.888) * 111070, 0.42] } }) : null;
  const waterMesh = flatPolys(city.water, -RIVER_DOWN, 0x5d8fc0, waterMat, offRailway);
  // In the river shot the water mirrors its banks, bridges and boats: the scene is drawn once more, from the camera's mirror
  // image below the water, with everything under the water cut off (as three.js's Reflector does it)
  const riverMirror = waterMat ? { on: false, busy: false, target: null, cam: new THREE.PerspectiveCamera() } : null;
  if (riverMirror) waterMesh.onBeforeRender = (r, sc, cam) => {
    const R = riverMirror, M = waterMat.userData.mirror; if (R.busy) return; M.on.value = 0; if (!R.on || !cam.isPerspectiveCamera) return;
    const size = r.getDrawingBufferSize(new THREE.Vector2()); R.target ||= new THREE.WebGLRenderTarget(Math.round(size.x / 2), Math.round(size.y / 2), { type: THREE.HalfFloatType, stencilBuffer: true, samples: 4 });
    const flip = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, -2 * RIVER_DOWN, 0, 0, 1, 0, 0, 0, 0, 1), v = R.cam, at = new THREE.Vector3().setFromMatrixPosition(cam.matrixWorld);
    const ahead = new THREE.Vector3(0, 0, -1).transformDirection(cam.matrixWorld).add(at), up = new THREE.Vector3(0, 1, 0).transformDirection(cam.matrixWorld);
    v.position.copy(at).applyMatrix4(flip); v.up.set(up.x, -up.y, up.z); v.lookAt(ahead.applyMatrix4(flip)); v.near = cam.near; v.far = cam.far; v.updateMatrixWorld(); v.matrixWorldInverse.copy(v.matrixWorld).invert(); v.projectionMatrix.copy(cam.projectionMatrix);
    M.matrix.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    const cut = new THREE.Plane(new THREE.Vector3(0, 1, 0), RIVER_DOWN - 0.03).applyMatrix4(v.matrixWorldInverse), c = new THREE.Vector4(cut.normal.x, cut.normal.y, cut.normal.z, cut.constant), P = v.projectionMatrix.elements;   // (the near plane, laid on the water)
    const q = new THREE.Vector4((Math.sign(c.x) + P[8]) / P[0], (Math.sign(c.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); c.multiplyScalar(2 / c.dot(q)); P[2] = c.x; P[6] = c.y; P[10] = c.z + 1; P[14] = c.w; v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    const was = r.getRenderTarget(), shadows = r.shadowMap.autoUpdate, clear = r.autoClear; R.busy = true; waterMesh.visible = false; r.shadowMap.autoUpdate = false; r.autoClear = true;
    r.setRenderTarget(R.target); r.state.buffers.depth.setMask(true); r.clear(); r.render(sc, v);
    r.setRenderTarget(was); r.autoClear = clear; r.shadowMap.autoUpdate = shadows; waterMesh.visible = true; R.busy = false; M.map.value = R.target.texture; M.on.value = 1;
  };
  flatPolys(city.water, 0, 0, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false, depthWrite: false,
    stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }), offRailway).renderOrder = -1;
  {
    // The water comes in pieces, cut at map-tile edges and overlapping a little there. A bank is an edge with
    // land beyond it: a point just outside the edge that is in no piece of water, and not at the edge of the
    // map (where the water was simply cut off).
    const polys = city.water.map((p) => {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); }
      return { p, box: [x0, z0, x1, z1] };
    });
    const all = polys.reduce((b, q) => [Math.min(b[0], q.box[0]), Math.min(b[1], q.box[1]), Math.max(b[2], q.box[2]), Math.max(b[3], q.box[3])], [Infinity, Infinity, -Infinity, -Infinity]);
    const inPoly = (x, z, q) => {
      if (x < q.box[0] || x > q.box[2] || z < q.box[1] || z > q.box[3]) return false;
      let hit = false;
      for (let i = 0, j = q.p.length - 2; i < q.p.length; j = i, i += 2) {
        const ax = q.p[i], az = q.p[i + 1], bx = q.p[j], bz = q.p[j + 1];
        if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit;
      }
      return hit;
    };
    const wet = (x, z) => polys.some((q) => inPoly(x, z, q));
    const pos = [];
    for (const q of polys) for (let i = 0; i + 3 < q.p.length; i += 2) {
      const ax = q.p[i], az = q.p[i + 1], bx = q.p[i + 2], bz = q.p[i + 3], len = Math.hypot(bx - ax, bz - az);
      if (len < 0.05) continue;
      const mx = (ax + bx) / 2, mz = (az + bz) / 2, nx = (bz - az) / len, nz = -(bx - ax) / len;
      const sg = inPoly(mx + nx * 0.5, mz + nz * 0.5, q) ? -1 : 1;  // which way is out of this piece
      const ox = mx + sg * nx * 1.5, oz = mz + sg * nz * 1.5;
      if (wet(ox, oz) || ox < all[0] + 5 || ox > all[2] - 5 || oz < all[1] + 5 || oz > all[3] - 5 || offRailway(mx, mz, 2)) continue;
      pos.push(ax, -RIVER_DOWN - 0.1, az, bx, -RIVER_DOWN - 0.1, bz, bx, 0, bz, ax, -RIVER_DOWN - 0.1, az, bx, 0, bz, ax, 0, az);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x77786f, side: THREE.DoubleSide })));
  }

  /* ---- streets: flat ribbons, as wide as their class ---- */
  {
    const pos = [], sides = [];
    // where a street dips under the UP North (DIPS): the dip's outline at street level into the stencil (2), and its
    // sidewalks and walls; the street itself is cut into 3 m pieces there, each end at its own depth
    const hole = [], walks = [], walls = [];
    const R_DIP = DIP_FLAT + DIP_RUN, nearDip = (x, z, m) => DIPS.some((o) => Math.hypot(x - o.x, z - o.z) < (o.elston ? 110 : R_DIP) + m);
    const dipRoads = (city.roads || []).filter((rd) => {                   // (the streets, as for GAPS: not the service roads)
      if (rd.w <= 5 && rd.w !== 4.8) return false;
      for (let i = 0; i < rd.p.length; i += 2) if (nearDip(rd.p[i], rd.p[i + 1], 120)) return true;
      return false;
    });
    const onOther = (x, z, self) => dipRoads.some((rd) => {                // on another street's roadway (where a sidewalk or wall would cross it)
      if (rd === self) return false;
      for (let i = 0; i + 3 < rd.p.length; i += 2) {
        const ax = rd.p[i], az = rd.p[i + 1], dx = rd.p[i + 2] - ax, dz = rd.p[i + 3] - az, l2 = dx * dx + dz * dz || 1;
        const t = Math.min(Math.max(((x - ax) * dx + (z - az) * dz) / l2, 0), 1);
        if (Math.hypot(x - ax - t * dx, z - az - t * dz) < rd.w / 2 + 0.3) return true;
      }
      return false;
    });
    const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
    // Roosevelt Rd from Canal St to State St, with Clark St's upper level and the Lumber St ramp, is up on its viaduct
    // (assets/roosevelt-road-bridge.js): its footprint's rings cut the flat streets here. Wells St and Clark's lower level
    // pass under the deck, out of sight.
    const RR_BRIDGE = [...rooseveltRoadBridgeSite(city.origin), ...ohioFeederMilwaukeeSite(city.origin)];   // (and Milwaukee Ave's arched bridge over the Ohio St feeder)
    const onViaduct = (x, z) => RR_BRIDGE.some((p) => {
      let hit = false;
      for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) if ((p[i + 1] > z) !== (p[j + 1] > z) && x < (p[j] - p[i]) * (z - p[i + 1]) / (p[j + 1] - p[i + 1]) + p[i]) hit = !hit;
      return hit;
    });
    const raised = JOINED ? elstonRaised(city.origin) : null;
    for (const rd of city.roads || []) {
      for (let i = 0; i + 3 < rd.p.length; i += 2) {
        const x0 = rd.p[i], z0 = rd.p[i + 1], x1 = rd.p[i + 2], z1 = rd.p[i + 3], len = Math.hypot(x1 - x0, z1 - z0);
        const under = lineAt((x0 + x1) / 2, (z0 + z1) / 2, 3);
        const dipping = DIPS.length && len >= 0.5 && dipRoads.includes(rd) && (nearDip(x0, z0, 0) || nearDip(x1, z1, 0) || nearDip((x0 + x1) / 2, (z0 + z1) / 2, 0));
        if (!dipping && (len < 0.5 || under && !inGap(under.d, under.lat))) continue;      // the railway passes under them, or (on an embankment) over them
        const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
        if (mx > -2312 && mx < -2290 && mz > -3815 && mz < -3730) continue;  // Halsted St over the North Branch: up on its bridge (see the viaducts)
        if (mx > -1742 && mx < -1733 && mz > -3182 && mz < -3160) continue;  // the Ohio St feeder's emergency road: up on its deck (assets/ohio-feeder.js)
        if (onViaduct(mx, mz)) continue;                                     // Roosevelt Rd's viaduct and its ramps
        const nx = (z1 - z0) / len * rd.w / 2, nz = -(x1 - x0) / len * rd.w / 2, e = rd.w * 0.4 / len;   // run on a little so corners close
        const ax = x0 - (x1 - x0) * e, az = z0 - (z1 - z0) * e, bx = x1 + (x1 - x0) * e, bz = z1 + (z1 - z0) * e;
        if (raised && raised(x0, z0, x1, z1)) continue;                      // Ashland and Webster, up on their way over the river (assets/elston-area.js)
        const y = 0.012;
        if (dipping) {
          // (each vertex at its own depth, so the pieces of streets that meet or run side by side agree wherever they overlap)
          const V = (x, z, up) => [x, up - streetDip(x, z), z], walkUp = (x, z) => y + Math.min(0.15, streetDip(x, z));
          const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3)), ux = nx / (rd.w / 2), uz = nz / (rd.w / 2), W = rd.w / 2 + DIP_WALK;
          for (let j = 0; j < n; j++) {
            const px = ax + (bx - ax) * j / n, pz = az + (bz - az) * j / n, qx = ax + (bx - ax) * (j + 1) / n, qz = az + (bz - az) * (j + 1) / n;
            const u2 = lineAt((px + qx) / 2, (pz + qz) / 2, 3);
            if (u2 && !inGap(u2.d, u2.lat)) continue;
            const at4 = (a, b, up) => [V(px + ux * a, pz + uz * a, up(px + ux * a, pz + uz * a)), V(px + ux * b, pz + uz * b, up(px + ux * b, pz + uz * b)),
              V(qx + ux * b, qz + uz * b, up(qx + ux * b, qz + uz * b)), V(qx + ux * a, qz + uz * a, up(qx + ux * a, qz + uz * a))];
            quad(pos, ...at4(-rd.w / 2, rd.w / 2, () => y));
            if (streetDip(px, pz) < 0.02 && streetDip(qx, qz) < 0.02) continue;
            quad(hole, [px - ux * W, 0, pz - uz * W], [px + ux * W, 0, pz + uz * W], [qx + ux * W, 0, qz + uz * W], [qx - ux * W, 0, qz - uz * W]);
            quad(pos, ...at4(-W, W, () => -0.03));                     // (roadway under it all, where a sidewalk is left out)
            for (const k of [-1, 1]) {
              const a0 = k * rd.w / 2, a1 = k * W, mx2 = (px + qx) / 2, mz2 = (pz + qz) / 2, on = (a) => onOther(mx2 + ux * a, mz2 + uz * a, rd);
              if (!on(k * (rd.w / 2 + 0.3)) && !on((a0 + a1) / 2) && !on(a1)) {   // the sidewalk and its curb (not across another street)
                quad(walks, ...at4(a0, a1, walkUp));
                const c = at4(a0, a0, () => y), t = at4(a0, a0, walkUp);
                quad(walks, c[0], t[0], t[3], c[3]);
              }
              if (!on(a1)) { const t = at4(a1, a1, walkUp); quad(walls, t[0], [t[0][0], 0, t[0][2]], [t[3][0], 0, t[3][2]], t[3]); }
            }
          }
          continue;
        }
        pos.push(ax - nx, y, az - nz, ax + nx, y, az + nz, bx + nx, y, bz + nz,
                 ax - nx, y, az - nz, bx + nx, y, bz + nz, bx - nx, y, bz - nz);
        // a round joint at the street's ends and wherever it bends more than 20 degrees: running on by 0.4 of the width
        // leaves a notch where two streets meet square (Steven, 2026-12-08: "the road corner here is bad", at Erie east of
        // Halsted); a disc of the street's width closes any corner
        const cap = (cx, cz) => { const r = rd.w / 2; for (let k = 0; k < 8; k++) { const a0 = k * Math.PI / 4, a1 = a0 + Math.PI / 4;
          pos.push(cx, y, cz, cx + r * Math.cos(a0), y, cz + r * Math.sin(a0), cx + r * Math.cos(a1), y, cz + r * Math.sin(a1)); } };
        if (i === 0) cap(x0, z0);
        if (i + 5 >= rd.p.length) cap(x1, z1);
        else {
          const x2 = rd.p[i + 4], z2 = rd.p[i + 5], l2 = Math.hypot(x2 - x1, z2 - z1);
          if (l2 > 0 && ((x1 - x0) * (x2 - x1) + (z1 - z0) * (z2 - z1)) / (len * l2) < Math.cos(Math.PI / 9)) cap(x1, z1);
        }
        if (rd.b) for (const k of [-1, 1]) {                // a bridge: its girders' faces, down toward the water
          const px = ax + k * nx, pz = az + k * nz, qx = bx + k * nx, qz = bz + k * nz;
          sides.push(px, -1.1, pz, qx, -1.1, qz, qx, y, qz, px, -1.1, pz, qx, y, qz, px, y, pz);
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    scene.add(asGround(new THREE.Mesh(g, grain(flatMat({ color: JOINED ? 0x77777a : 0x5c6063, side: THREE.DoubleSide }), "asphalt"))));
    const gs = new THREE.BufferGeometry();
    gs.setAttribute("position", new THREE.Float32BufferAttribute(sides, 3));
    scene.add(new THREE.Mesh(gs, new THREE.MeshBasicMaterial({ color: 0x3e4245, side: THREE.DoubleSide })));
    const mesh = (p, material) => { const gm = new THREE.BufferGeometry(); gm.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); gm.computeVertexNormals(); const m = new THREE.Mesh(gm, material); scene.add(m); return m; };
    if (hole.length) {
      mesh(hole, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, colorWrite: false, depthWrite: false,
        stencilWrite: true, stencilRef: 2, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp })).renderOrder = -1;
      mesh(walks, new THREE.MeshStandardMaterial({ color: 0xa9aaa3, roughness: 0.95, side: THREE.DoubleSide }));
      mesh(walls, new THREE.MeshStandardMaterial({ color: 0x9d9e97, roughness: 0.95, side: THREE.DoubleSide }));
      // under each dip, below everything, a disc in shade: what shows where two streets' walls leave a chink, rather than the sky
      for (const o of DIPS) {
        const g = new THREE.CircleGeometry(R_DIP + 5, 32); g.rotateX(-Math.PI / 2); g.translate(o.x, -o.depth - 0.2, o.z);
        scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x4a4d4f, side: THREE.DoubleSide })));
      }
    }
  }

  /* ---- in the opening's area, south of 59th (city.introArea): a sidewalk along each side of every street (not Lake
          Shore Drive or the service roads), past a parkway; and the park paths (city.paths), pale ribbons on the grass,
          each that stops short of a street (OSM ends them on sidewalks of their own, not drawn here) carried on to the
          sidewalk ---- */
  const SIDEWALK = [3.0, 4.6];                                    // from the curb: where the sidewalk begins and ends (the parkway between)
  const walked = (w) => w >= 6 && w < 15 && Math.abs(w - 9) > 0.05 && Math.abs(w - 9.6) > 0.05;   // (not the drive's carriageways, nor service roads)
  {
    const pos = [], y = 0.026;
    const ribbon = (x0, z0, x1, z1, w, from = 0, to = 0) => {     // a strip w wide (or from..to to one side) along a segment
      const len = Math.hypot(x1 - x0, z1 - z0); if (len < 0.3) return;
      const ux = (x1 - x0) / len, uz = (z1 - z0) / len, nx = uz, nz = -ux, e = (to - from ? 0.3 : w * 0.4);
      const a0 = to - from ? from : -w / 2, a1 = to - from ? to : w / 2;
      const ax = x0 - ux * e, az = z0 - uz * e, bx = x1 + ux * e, bz = z1 + uz * e;
      pos.push(ax + nx * a0, y, az + nz * a0, ax + nx * a1, y, az + nz * a1, bx + nx * a1, y, bz + nz * a1,
               ax + nx * a0, y, az + nz * a0, bx + nx * a1, y, bz + nz * a1, bx + nx * a0, y, bz + nz * a0);
    };
    const area = city.introArea, inArea = (x, z) => area && x > area[0] && x < area[2] && z > area[1] && z < area[3];
    const streets = [];
    for (const rd of city.roads || []) if (walked(rd.w)) for (let i = 0; i + 3 < rd.p.length; i += 2) {
      const sg = [rd.p[i], rd.p[i + 1], rd.p[i + 2], rd.p[i + 3], rd.w];
      if (!inArea(sg[0], sg[1]) && !inArea(sg[2], sg[3])) continue;
      if (nearRailway((sg[0] + sg[2]) / 2, (sg[1] + sg[3]) / 2, 4)) continue;
      streets.push(sg);
      for (const k of [-1, 1]) ribbon(sg[0], sg[1], sg[2], sg[3], 0, k * (sg[4] / 2 + SIDEWALK[0]), k * (sg[4] / 2 + SIDEWALK[1]));
    }
    // the nearest street to a point, within reach: [the point on its sidewalk's middle line, the distance to it]
    const toSidewalk = (x, z, reach) => {
      let best = null, bd = reach;
      for (const [ax, az, bx, bz, w] of streets) {
        const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz, f = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)) : 0;
        const px = ax + f * dx, pz = az + f * dz, dist = Math.hypot(x - px, z - pz), mid = w / 2 + (SIDEWALK[0] + SIDEWALK[1]) / 2;
        if (dist < 0.01 || Math.abs(dist - mid) > bd) continue;
        bd = Math.abs(dist - mid); best = [px + (x - px) / dist * mid, pz + (z - pz) / dist * mid];
      }
      return best;
    };
    const paths = city.paths || [], ends = new Map(), end = (x, z) => `${Math.round(x)},${Math.round(z)}`;
    for (const pa of paths) for (const k of [0, pa.p.length - 2]) { const key = end(pa.p[k], pa.p[k + 1]); ends.set(key, (ends.get(key) || 0) + 1); }
    for (const pa of paths) {
      for (let i = 0; i + 3 < pa.p.length; i += 2) if (!nearRailway((pa.p[i] + pa.p[i + 2]) / 2, (pa.p[i + 1] + pa.p[i + 3]) / 2, 2)) ribbon(pa.p[i], pa.p[i + 1], pa.p[i + 2], pa.p[i + 3], pa.w);
      for (const k of [0, pa.p.length - 2]) {                    // an end no other path meets, near a street: on to its sidewalk
        const x = pa.p[k], z = pa.p[k + 1];
        if (ends.get(end(x, z)) > 1 || !inArea(x, z)) continue;
        const to = toSidewalk(x, z, 16);
        if (to && Math.hypot(to[0] - x, to[1] - z) > 0.4) ribbon(x, z, to[0], to[1], pa.w);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    scene.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0xcfc6ad, side: THREE.DoubleSide })));
  }

  // McCormick Place's North and South buildings are built over the Metra Electric: the station (its platform, in OSM,
  // under the North Building's south end and the South Building's north end) is in a concrete undercroft beneath them
  // (it "feels like a tunnel"). They stand on COVER_UP-high walls (see ISLAND_UP) with openings where the tracks
  // run through, a slab under them, and columns down between the tracks; COVER: the stretch of line under them.
  const OVER_TRACKS = /^McCormick Place (South|North) Building$/;
  // the North Building isn't in the city files under its name: its outline from OSM (way 769452749), its roof 28.7 m up
  // (Cook County 2022 LiDAR: the surface model's median over the footprint less the ground beside it)
  const MCC_NORTH = { n: "McCormick Place North Building", h: 28.7, m: 0, p: [[-87.616795,41.851855],[-87.617188,41.85284],[-87.617194,41.852854],[-87.617201,41.852871],[-87.617255,41.853008],[-87.617885,41.854588],[-87.61813,41.855204],[-87.617853,41.855266],[-87.617724,41.855295],[-87.617682,41.855305],[-87.617182,41.855416],[-87.617118,41.85543],[-87.617036,41.855448],[-87.616975,41.855462],[-87.616943,41.855469],[-87.616894,41.855482],[-87.616856,41.855491],[-87.616264,41.85562],[-87.616219,41.855629],[-87.616222,41.855635],[-87.616268,41.855626],[-87.61628,41.855657],[-87.616293,41.85569],[-87.616246,41.8557],[-87.616185,41.855714],[-87.61612,41.855729],[-87.616018,41.855751],[-87.615992,41.855681],[-87.615577,41.854621],[-87.615287,41.85389],[-87.614913,41.852955],[-87.614594,41.852163],[-87.614548,41.85206],[-87.614536,41.852028],[-87.614666,41.851998],[-87.614769,41.851975],[-87.615311,41.851854],[-87.616341,41.851625],[-87.616397,41.851613],[-87.61742,41.851388],[-87.617458,41.85138],[-87.617498,41.851372],[-87.617497,41.851457],[-87.617535,41.851457],[-87.617533,41.851529],[-87.617387,41.851563],[-87.617382,41.85152],[-87.617413,41.851513],[-87.617413,41.851501],[-87.617414,41.851465],[-87.617393,41.85147],[-87.61736,41.851478],[-87.617339,41.851483],[-87.617343,41.851494],[-87.617223,41.851522],[-87.617236,41.851554],[-87.617166,41.85157],[-87.617096,41.851586],[-87.617096,41.851523],[-87.61704,41.851534],[-87.616972,41.85155],[-87.616896,41.851566],[-87.616862,41.851574],[-87.616791,41.851589],[-87.616755,41.851596],[-87.616701,41.851607],[-87.616718,41.85165],[-87.616734,41.851691],[-87.616751,41.851737],[-87.616795,41.851855]].flatMap(([lon, lat]) => { const q = lonLat(lon, lat); return [q.x, q.z]; }) };
  const COVER = [Infinity, -Infinity], COVER_IN = new Set();       // COVER_IN: every 4 m along the line under one of them (d / 4)
  const MCC_BEAM = 0.6;                                            // the depth of the ceiling's beams (see MCC_BAY)
  // Heights measured from Cook County's 2022 LiDAR where the city files are wrong, by a point inside the building:
  // McCormick Place's Lakeside Center (the East building), 100 m in OSM; its roof is 25.9 m up, the overhanging roof
  // slab (OSM's upper part) from 23.5 m. The hall under it is dark glass; the roof's edge is black steel trusses.
  const LAKESIDE = lonLat(-87.612514, 41.852671);
  const MEASURED = [{ at: LAKESIDE, fix: (b) => (b.m > 0 ? { ...b, m: 23.5, h: 25.9, f: "t", c: [0.045, 0.045, 0.05] } : { ...b, h: 23.5, f: "c", c: [0.1, 0.11, 0.13] }) }];
  // the glazed footbridges between McCormick Place's halls and over Lake Shore Drive and the tracks: OSM's long, thin
  // 6 m buildings near it, which OSM has standing on the ground. Here their floor is SKY_DECK up (assumed: clear of the
  // catenary and the highway), on a slab, with a pier near each end.
  const SKY_DECK = 8;
  // small OSM buildings around Lakeside Center that read as clutter (the user's mark-up), by a point inside each:
  // a pavilion by its north-west corner, two thin stair towers by the footbridge, and a hut at the footbridge's west end
  // and east of the line around 18th St (Museum Campus, the edge of Lake Shore Drive): the scatter of small OSM sheds and
  // kiosks there reads as clutter. Any building under 30 m across and 12 m tall in this box goes.
  const CLEAR_A = lonLat(-87.6178, 41.864), CLEAR_B = lonLat(-87.610, 41.855);
  const REMOVED = [[-87.61381, 41.85483], [-87.61364, 41.85189], [-87.61356, 41.85191], [-87.61439, 41.85177]].map(([lon, lat]) => lonLat(lon, lat));
  // ...and two that stay although they are within the corridor cleared beside the line: 734 N Halsted and 825 W Chicago
  // Ave, 7 storeys each on the corner of Chicago and Halsted, 11.5 and 13.4 m from the line's centre where it keeps to
  // the railroad's strip (RR_STRIP), clear of the platforms (8.6 m)
  const KEPT = [[-87.64805, 41.8958291], [-87.6484805, 41.8961227]].map(([lon, lat]) => lonLat(lon, lat));
  const MCC_CENTRE = lonLat(-87.6155, 41.8524);
  const skybridge = (b) => {
    if (b.h > 6 || Math.hypot(b.p[0] - MCC_CENTRE.x, b.p[1] - MCC_CENTRE.z) > 400) return false;
    let A = 0, P = 0;
    for (let i = 0; i + 3 < b.p.length; i += 2) { A += b.p[i] * b.p[i + 3] - b.p[i + 2] * b.p[i + 1]; P += Math.hypot(b.p[i + 2] - b.p[i], b.p[i + 3] - b.p[i + 1]); }
    const width = (P - Math.sqrt(Math.max(0, P * P - 8 * Math.abs(A)))) / 4;   // of the rectangle with this area and perimeter
    return width < 13 && Math.abs(A) / 2 / width > 40;
  };
  const inside = (x, z, p) => { let hit = false; for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) { const ax = p[i], az = p[i + 1], bx = p[j], bz = p[j + 1]; if ((az > z) !== (bz > z) && x < (bx - ax) * (z - az) / (bz - az) + ax) hit = !hit; } return hit; };
  const undercroft = (b) => {
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x8e8f8a, roughness: 0.95, side: THREE.DoubleSide });
    const pos = [];
    for (let i = 0; i + 3 < b.p.length; i += 2) {                 // the walls up to the slab, open where the railway passes
      const ax = b.p[i], az = b.p[i + 1], bx = b.p[i + 2], bz = b.p[i + 3], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2));
      for (let k = 0; k < n; k++) {
        const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, x1 = ax + (bx - ax) * (k + 1) / n, z1 = az + (bz - az) * (k + 1) / n;
        if (nearRailway((x0 + x1) / 2, (z0 + z1) / 2, 0.5)) continue;
        pos.push(x0, 0, z0, x1, 0, z1, x1, COVER_UP, z1, x0, 0, z0, x1, COVER_UP, z1, x0, COVER_UP, z0);
      }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, wallMat));
    const ring = []; for (let i = 0; i + 1 < b.p.length - 2; i += 2) ring.push(V2(b.p[i], -b.p[i + 1]));
    // the slab's underside, open over McCormick Place's stairs (each one's upper half, where it needs the headroom, and the landing)
    const holes = SOUTH_STOPS[6].upStairs.flatMap(({ from: e0, run, mid }) => {
      const e1 = e0 + run + 2.5, h0 = e0 + 0.45 * run, hw = 1.3;
      const hole = [[h0, -hw], [e1, -hw], [e1, hw], [h0, hw]].map(([d, l]) => { const q = at(d, mid(d) + l).p; return V2(q.x, -q.z); });
      const q = at((e0 + e1) / 2, mid((e0 + e1) / 2)).p;
      return inside(q.x, q.z, b.p) ? [hole] : [];
    });
    flatShape(ring, COVER_UP - 0.02, 0x4f5153, holes, { side: THREE.DoubleSide }, "concrete");
    for (let d = SOUTH.d0; d < SOUTH.d0 + SOUTH.len; d += 4) { const q = at(d).p; if (inside(q.x, q.z, b.p)) { COVER[0] = Math.min(COVER[0], d); COVER[1] = Math.max(COVER[1], d); COVER_IN.add(Math.round(d / 4)); } }
  };
  /* ---- buildings: real footprints and parts at their real heights, in their
          real colours where OpenStreetMap or the landmark list has them ---- */
  {
    const SUN = new THREE.Vector3(0.42, 0.78, 0.46).normalize();   // from the south-east, high
    const BAY = 3.6, FLOOR = 3.4;                         // metres per window bay and per storey
    const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
    // ordinary buildings with no colour of their own: brick and stone for the city's lofts and flats, paler sheds
    const BRICK = [[0.66, 0.40, 0.30], [0.58, 0.35, 0.28], [0.72, 0.50, 0.36], [0.80, 0.72, 0.60], [0.74, 0.70, 0.66], [0.52, 0.34, 0.28], [0.84, 0.80, 0.74]];
    const SHED = [[0.83, 0.80, 0.74], [0.72, 0.70, 0.67], [0.66, 0.48, 0.38], [0.78, 0.76, 0.72], [0.58, 0.42, 0.34]];
    const PALETTE = [[0.80, 0.74, 0.64], [0.68, 0.63, 0.58], [0.74, 0.54, 0.42], [0.62, 0.65, 0.68], [0.86, 0.83, 0.76], [0.60, 0.46, 0.38]];
    const GLASS = [[0.50, 0.62, 0.76], [0.42, 0.52, 0.64], [0.62, 0.70, 0.78], [0.36, 0.44, 0.54], [0.70, 0.66, 0.60]];
    // One small repeating texture per kind of facade, tinted by the building's
    // colour. In each, the bottom-left corner is plain: roofs and blank walls use it.
    const TEX = 128;                                      // facade textures are TEX x TEX: one window bay wide, one storey tall
    const FACADES = {
      p: (c) => {                                         // masonry with a pair of punched windows
        c.fillStyle = "#f2f0ec"; c.fillRect(0, 0, 128, 128);
        for (const x of [16, 74]) {
          c.fillStyle = "#e0dcd3"; c.fillRect(x - 2, 22, 42, 6); c.fillStyle = "#cfcac0"; c.fillRect(x - 3, 92, 44, 5);   // lintel, sill
          c.fillStyle = "#4f6074"; c.fillRect(x, 28, 38, 64); c.fillStyle = "#8296ab"; c.fillRect(x, 28, 38, 20);
          c.fillStyle = "#e9e6e0"; c.fillRect(x + 18, 28, 2, 64); c.fillRect(x, 58, 38, 2);
        }
      },
      b: (c) => {                                         // brick loft: one wide industrial window of many panes
        c.fillStyle = "#f1ede7"; c.fillRect(0, 0, 128, 128);
        c.fillStyle = "#e6e1da"; for (let y = 6; y < 128; y += 10) c.fillRect(0, y, 128, 1);
        c.fillStyle = "#d8d2c8"; c.fillRect(12, 18, 104, 6); c.fillRect(10, 98, 108, 6);
        c.fillStyle = "#465463"; c.fillRect(14, 24, 100, 74); c.fillStyle = "#73869a"; c.fillRect(14, 24, 100, 24);
        c.fillStyle = "#c3c9ce"; for (let x = 14; x <= 114; x += 20) c.fillRect(x - 1, 24, 2, 74); for (let y = 24; y <= 98; y += 18.5) c.fillRect(14, y - 1, 100, 2);
      },
      w: (c) => {                                         // low warehouse: panel seams and a small high window
        c.fillStyle = "#f2f0eb"; c.fillRect(0, 0, 128, 128);
        c.fillStyle = "#e3e0d9"; c.fillRect(126, 0, 2, 128); c.fillRect(0, 0, 128, 5);
        c.fillStyle = "#566575"; c.fillRect(40, 26, 50, 22); c.fillStyle = "#e9e6e0"; c.fillRect(64, 26, 2, 22);
      },
      g: (c) => {                                         // street level: shopfront glass between piers, under a sign band
        c.fillStyle = "#f0ede8"; c.fillRect(0, 0, 128, 128);
        c.fillStyle = "#dcd8cf"; c.fillRect(0, 0, 128, 26);
        c.fillStyle = "#3f4d5c"; c.fillRect(14, 26, 104, 90); c.fillStyle = "#6f8194"; c.fillRect(14, 26, 104, 22);
        c.fillStyle = "#d9dde0"; c.fillRect(64, 26, 2, 90);
      },
      f: (c) => {                                         // tall metal fins of uneven widths, unbroken from storey to storey
        c.fillStyle = "#f7f7f5"; c.fillRect(0, 0, 128, 128);
        [[6, 3, "#d2d6d9"], [20, 2, "#e0e3e5"], [27, 4, "#c9ced2"], [45, 2, "#dadde0"], [58, 3, "#d0d4d8"], [71, 2, "#e2e4e6"],
          [90, 4, "#cbd0d4"], [97, 2, "#dde0e2"], [113, 3, "#d3d7da"]].forEach(([x, w, col]) => { c.fillStyle = col; c.fillRect(x, 0, w, 128); });
      },
      c: (c) => { c.fillStyle = "#f3f7fb"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#d3dde7"; c.fillRect(0, 0, 128, 24); c.fillStyle = "#bcc8d4"; c.fillRect(120, 0, 8, 128); c.fillRect(58, 0, 4, 128); },   // glass curtain wall
      r: (c) => { c.fillStyle = "#f2f0ec"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#566a82"; c.fillRect(0, 20, 128, 60); c.fillStyle = "#7f93a8"; c.fillRect(0, 20, 128, 14); },    // ribbon windows
      v: (c) => { c.fillStyle = "#56677c"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#7f93a8"; c.fillRect(0, 0, 128, 20); c.fillStyle = "#f6f4f0"; c.fillRect(0, 0, 48, 128); },    // vertical piers
      d: (c) => { c.fillStyle = "#e9edf0"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#8f98a2"; c.fillRect(118, 0, 10, 128); c.fillRect(0, 0, 128, 12); },                             // dark metal grid
      s: (c) => { c.fillStyle = "#f4f2ee"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#e6e2da"; c.fillRect(0, 0, 128, 4); },                                                           // plain stone
      t: (c) => {                                         // a steel roof truss seen side on: chords, posts and diagonals, open between
        c.clearRect(0, 0, 128, 128); c.fillStyle = "#f2f2f2";
        c.fillRect(0, 0, 128, 16); c.fillRect(0, 112, 128, 16); c.fillRect(0, 0, 7, 128);
        c.strokeStyle = "#f2f2f2"; c.lineWidth = 6; c.beginPath(); c.moveTo(4, 116); c.lineTo(64, 12); c.lineTo(124, 116); c.stroke();
      },
      x: (c) => {                                         // a footbridge's glazing: one big, nearly clear pane per bay, in a slim frame
        c.clearRect(0, 0, 128, 128); c.fillStyle = "rgba(205, 222, 235, 0.2)"; c.fillRect(0, 0, 128, 128);
        c.fillStyle = "#e8eaec"; c.fillRect(0, 0, 128, 10); c.fillRect(0, 116, 128, 12); c.fillRect(0, 0, 4, 128); c.fillRect(124, 0, 4, 128);
      },
      m: (c) => { c.fillStyle = "#ffffff"; c.fillRect(0, 0, 128, 128); c.fillStyle = "#9aa6b2"; c.fillRect(0, 0, 128, 3); c.fillRect(0, 0, 2, 128); c.fillRect(64, 0, 1, 128); },     // mirror glass: only thin mullions (the reflection is the material's: see below)
    };
    // Mirror glass reflects a painted surround: sky above, the haze at the horizon, the city below it.
    // Tinted by the building's colour, so blue glass gives back a blue sky.
    const mirrorGlass = (tex) => {
      const cv = document.createElement("canvas"); cv.width = 256; cv.height = 128;
      const c = cv.getContext("2d"), g = c.createLinearGradient(0, 0, 0, 128);
      g.addColorStop(0, "#3d7fd0"); g.addColorStop(0.36, "#9cc2e8"); g.addColorStop(0.5, "#e8eef3"); g.addColorStop(0.53, "#8a929a"); g.addColorStop(1, "#3c4248");
      c.fillStyle = g; c.fillRect(0, 0, 256, 128);
      for (let x = 0; x < 256; x += 3) { const h = 2 + 9 * ((Math.sin(x * 12.9898) * 43758.5453) % 1 + 1) % 1; c.fillStyle = "rgba(70,78,88,0.55)"; c.fillRect(x, 64 - h, 3, h); }   // other towers, on the horizon
      const env = new THREE.CanvasTexture(cv);
      env.mapping = THREE.EquirectangularReflectionMapping; env.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshStandardMaterial({ vertexColors: true, map: tex, metalness: 0.9, roughness: 0.08, envMap: env, envMapIntensity: 1.6, side: THREE.DoubleSide });
    };
    const groups = {};
    for (const k of Object.keys(FACADES)) groups[k] = { pos: [], col: [], uvs: [] };
    // Extrude one closed ring from y0 to y1 into facade group f. `windows` maps
    // the facade texture on; `apex` (a height) closes the top as a pyramid instead of flat.
    // walls already drawn, by their edge (to 0.2 m) and the way they face: the parts of a tower share walls, and two in one
    // place flicker, so each keeps only what stands above those before it
    const WALLS = new Map();
    const bare = (x0, z0, x1, z1, y0, y1) => {               // the height of the wall still to draw: [from, to]
      const q = (v) => Math.round(v * 5), k = `${q(x0)},${q(z0)},${q(x1)},${q(z1)}`, was = WALLS.get(k);
      let lo = y0, hi = y1;
      if (was) for (const [a, b] of was) { if (a <= lo + 0.01 && b > lo) lo = b; else if (b >= hi - 0.01 && a < hi && a > lo) hi = a; }
      if (was) was.push([y0, y1]); else WALLS.set(k, [[y0, y1]]);
      return [lo, hi];
    };
    const extrude = (f, p, y0b, y1, c, windows, apex = 0) => {
      const G = groups[f];
      const push = (v, k, u = 0.02, w = 0.02) => { G.pos.push(v[0], v[1], v[2]); G.col.push(c[0] * k, c[1] * k, c[2] * k); G.uvs.push(u, w); };
      const n = p.length / 2 - 1;                         // ring is closed: last point repeats the first
      const glassy = f === "c" || f === "d" || f === "r" || f === "v" || f === "g" || f === "m";
      let cx = 0, cz = 0, turn = 0;
      for (let i = 0; i < n; i++) { cx += p[i * 2] / n; cz += p[i * 2 + 1] / n; turn += p[i * 2] * p[i * 2 + 3] - p[i * 2 + 2] * p[i * 2 + 1]; }
      for (let i = 0; i < n; i++) {
        const x0 = p[i * 2], z0 = p[i * 2 + 1], x1 = p[i * 2 + 2], z1 = p[i * 2 + 3];
        const len = Math.hypot(x1 - x0, z1 - z0);
        if (len < 0.05) continue;
        const [y0, top] = turn < 0 ? bare(x1, z1, x0, z0, y0b, y1) : bare(x0, z0, x1, z1, y0b, y1);
        if (top - y0 < 0.02 && !apex) continue;
        const nx = (z1 - z0) / len, nz = -(x1 - x0) / len;
        const lit = 0.58 + 0.42 * Math.max(0, nx * SUN.x + nz * SUN.z);
        // darker toward the street; tall glass also picks up more sky toward the top
        const lo = lit * (glassy && y1 - y0b > 40 ? 0.74 : 0.82), hi = lit * (glassy && y1 - y0b > 40 ? 1.05 : 1);
        const A = [x0, y0, z0], B = [x1, y0, z1], C = [x1, top, z1], D = [x0, top, z0];
        if (windows) {
          const pane = f === "x", u1 = Math.max(1, Math.round(len / (pane ? 16 : BAY))), v0 = pane ? 0 : Math.round(y0 / FLOOR), v1 = pane ? 1 : Math.max(v0 + 1, Math.round(top / FLOOR));
          push(A, lo, 0, v0); push(B, lo, u1, v0); push(C, hi, u1, v1);
          push(A, lo, 0, v0); push(C, hi, u1, v1); push(D, hi, 0, v1);
        } else {
          push(A, lo); push(B, lo); push(C, hi);
          push(A, lo); push(C, hi); push(D, hi);
        }
        if (apex) { push(D, lit * 0.95); push(C, lit * 0.95); push([cx, apex, cz], lit * 1.05); }
      }
      if (apex) return;
      const contour = [];
      for (let i = 0; i < n; i++) contour.push(V2(p[i * 2], p[i * 2 + 1]));
      for (const t of THREE.ShapeUtils.triangulateShape(contour, [])) for (const k of t) push([contour[k].x, y1, contour[k].y], 1.08);
    };
    const shrink = (p, k) => {                            // a ring pulled toward its centre
      const n = p.length / 2 - 1; let cx = 0, cz = 0;
      for (let i = 0; i < n; i++) { cx += p[i * 2] / n; cz += p[i * 2 + 1] / n; }
      return p.map((v, i) => (i % 2 ? cz : cx) + (v - (i % 2 ? cz : cx)) * k);
    };
    // Bally's Chicago: the resort as designed is assets/ballys-resort/ (the casino, its parking decks, the hotel tower and
    // the riverfront landscape), its outline clearing OpenStreetMap's buildings; the earlier model's site plan
    // (assets/ballys-chicago.js: its pixels in local metres, PLAN) still gives the employee car park north of the tracks
    const PLAN = ballysPlan(city.origin);
    const RESORT = buildBallysResort({ THREE, origin: city.origin }), RESORT_SITE = RESORT.userData.site;
    // (its pavements lie just below grade, under the film's flat ground: raised to show, still below their curbs)
    RESORT.traverse((o) => { if (/^(Jefferson Street and porte|Street centerline|Jefferson Street crossings|Casino arrival forecourt|Hotel arrival forecourt|Garage driveway)/.test(o.name)) o.position.y += 0.085; });
    const ring = (pts) => { const q = pts.flatMap(([px, py]) => PLAN(px, py)); return [...q, q[0], q[1]]; };
    // where OpenStreetMap's buildings give way to the plan: the casino site, and north of the tracks the blocks
    // the plan's Phase 1 turns into a temporary employee car park
    const SITE = [[1003, 15], [520, 15], [520, 300], [490, 300], [490, 470], [560, 470], [626, 402], [1003, 400]].map(([px, py]) => V2(...PLAN(px, py)));
    const inSite = (x, z) => (() => {
      let hit = false;
      for (let i = 0, j = SITE.length - 1; i < SITE.length; j = i++) {
        const a = SITE[i], b = SITE[j];
        if ((a.y > z) !== (b.y > z) && x < (b.x - a.x) * (z - a.y) / (b.y - a.y) + a.x) hit = !hit;
      }
      return hit;
    })();
    const ELSTON_WAREHOUSE = lonLat(-87.65866, 41.90236);
    // the Obama Presidential Center: the campus is assets/obama-center.js; OpenStreetMap's buildings on its site (the
    // Museum 32 m tall from its "9 levels", the Forum, the Library and Home Court as 6 m boxes) give way to it
    const OPC = obamaSite(city.origin), MSI = griffinMsiBuildingFootprints(city.origin).map((r) => (Array.isArray(r[0]) ? r.flat() : r));   // (and the Museum of Science and Industry: griffin-msi, whose detailed model replaced assets/msi.js on 2026-12-23)
    const SOUTH_PORTAL = southPortalSite(city.origin);                // (and the south portal's ramp: south-portal)
    const MUSEUM_PARK = museumParkSite(city.origin);                  // (and the Museum Park towers: assets/museum-park.js)
    const HALSTED_POINTE = halstedPointeSite(city.origin);            // (and Halsted Pointe on Goose Island: assets/halsted-pointe.js)
    const FOUNDRY = foundryParkSite(city.origin);                     // (and Foundry Park on the Finkl site: assets/foundry-park.js)
    const SOLDIER_FIELD = soldierFieldSite(city.origin);              // (and Soldier Field, east of the tracks by 18th St: assets/soldier-field.js)
    const WILLIS = willisTowerSite(city.origin);                      // (and the Willis Tower, whose nine tubes OSM draws as one box: assets/willis-tower.js)
    const PRAIRIE = prairieMaterialSite(city.origin);                 // (and Prairie Material's Yard 32 by Chicago/Halsted: assets/prairie-material.js)
    const TARGET = targetDivisionSite(city.origin);                   // (and the Target at Division and Larrabee: assets/target-division.js)
    const SOLSTICE = solsticeSite(city.origin);                       // (and Solstice on the Park in Hyde Park: assets/solstice-on-the-park.js)
    const N_MICHIGAN = northMichigan875Site(city.origin);             // (and 875 N Michigan, the old John Hancock Center: assets/875-north-michigan.js)
    const ELIZABETH = elizabeth410Site(city.origin);                  // (and 410 N Elizabeth, going up: assets/elizabeth-410.js)
    const MARCEY = marcey1840Site(city.origin);                       // (and 1840 N Marcey, approved: assets/marcey-1840.js)
    const SALT_SHED = saltShedSite(city.origin);                      // (and the Morton Salt shed, now the Salt Shed: assets/salt-shed.js)
    const CHICAGO_700W = chicago700wSite(city.origin);                // (and the Tribune's Freedom Center North, 700 W Chicago: assets/chicago-700w.js)
    const NORTH_AVE_YARD = northAveYardSite(city.origin);             // (and the UP's yard by North Ave: assets/north-ave-yard.js)
    const NEW_CITY = newCitySite(city.origin);                        // (and NewCity, Halsted and Clybourn: assets/new-city.js)
    const CHI_BLUE = [...chicagoBlueEntranceSite(city.origin), ...blueLineKiosksSite(city.origin)];   // (and the Blue Line's entrance kiosks at Chicago and Grand: assets/chicago-blue-entrance.js)
    const OHIO_FEEDER = ohioFeederSite(city.origin);                  // (and the Ohio St feeder ramp: assets/ohio-feeder.js)
    const NORTH_PORTAL = northPortalSite(city.origin);                // (and the north portal's ramp, cover and fence: assets/north-portal.js)
    const OGILVIE_EMB = ogilvieEmbankmentSite(city.origin);           // (and the UP's fill north from Ogilvie: assets/ogilvie-embankment.js)
    const LOW_LINE_SITE = lowLineSite(city.origin);                   // (and the Low Line's track, Kinzie St to the north portal: assets/low-line.js)
    const PROJECT_1901 = project1901Site(city.origin);                // (and the United Center with the 1901 Project's Music Hall and West Garage: assets/project-1901.js)
    const DAMEN_GREEN_LINE = damenGreenLineSite(city.origin);         // (and the CTA's Damen station on the Green Line: assets/damen-green-line.js)
    const MALCOLM_X_COLLEGE = malcolmXCollegeSite(city.origin);       // (and Malcolm X College with its garage: assets/malcolm-x-college.js)
    const FIFTH_THIRD_ARENA = fifthThirdArenaSite(city.origin);       // (and Fifth Third Arena, the Blackhawks Ice Center: assets/fifth-third-arena.js)
    const WOODLAWN_CENTRAL = woodlawnCentralSite(city.origin);        // (and Woodlawn Central's ten sub areas, the church's among them: assets/woodlawn-central.js)
    const FIRE_STADIUM = [fireStadium78Site(city.origin).flat()];     // (and the Chicago Fire stadium's site at The 78: assets/fire-stadium-78.js)
    const WELLS_1010 = wells1010Site(city.origin);                    // (and 1010 S. Wells at Riverline, going up: assets/wells-1010.js)
    const ROOSEVELT_COLLECTION = rooseveltCollectionSite(city.origin);   // (and Roosevelt Collection: assets/roosevelt-collection.js)
    const RIVER_CITY = [riverCitySite(city.origin).flat()];           // (and River City, with its plinth and pavilion: assets/river-city.js)
    const TARGET_CLARK = targetClarkSite(city.origin);                // (and the Target at Clark St and Roosevelt Rd: assets/target-clark.js)
    const POWER_PLANT = unionStationPowerPlantSite(city.origin);      // (and the Union Station Power House, 301 W Taylor St: assets/union-station-power-plant.js)
    const ROOSEVELT_YARDS = rooseveltYardsSite(city.origin);          // (and the Amtrak and Metra yards either side of Roosevelt Rd: assets/roosevelt-yards.js)
    const ROOSEVELT_BRIDGE = rooseveltRoadBridgeSite(city.origin);    // (and the Roosevelt Rd bridge and viaduct: assets/roosevelt-road-bridge.js)
    const ROCK_ISLAND = rockIslandLineSite(city.origin);              // (and the Rock Island District's track bed, Polk St to 18th St: assets/rock-island-line.js)
    const OLD_POST_OFFICE = oldPostOfficeSite(city.origin);          // (and the Old Main Post Office: assets/old-post-office.js)
    const MCCORMICK_PLACE = mccormickPlaceSite(city.origin);         // (and McCormick Place's halls: assets/mccormick-place.js)
    const UNION_STATION = unionStationChicagoSite(city.origin);      // (and Union Station's headhouse, concourse and south canopies: assets/union-station-chicago.js)
    const MCC_SQUARE = mccormickSquareSite(city.origin);             // (and Wintrust Arena, the Marriott Marquis, the Hyatt: assets/mccormick-square.js)
    const OGILVIE = ogilvie500WestMadisonSite(city.origin);          // (and Ogilvie and 500 W Madison: assets/ogilvie-500-west-madison.js)
    const HOWARD_AREA = howardClarkAreaSite(city.origin);            // (and the buildings round Howard/Clark, one ring each: assets/howard-clark-area.js)
    const CH_AREA = chicagoHalstedAreaSite(city.origin);             // (and the buildings round Chicago/Halsted, WaterSaver's among them: assets/chicago-halsted-area.js)
    const CORTLAND_BRIDGE = cortlandStreetBridgeSite(city.origin);   // (and the Cortland St bridge's tender house: assets/cortland-street-bridge.js)
    const CLYBOURN_HOUSE = clybournStationHouseSite(city.origin);     // (and Clybourn's platform shelters and the UP-NW's fill: assets/clybourn-station-house.js)
    const DIV_ORLEANS = divisionOrleansSite(city.origin);            // (and the library's lot at Division/Orleans, and the Brown Line el there: assets/division-orleans.js)
    const DIV_AREA = divisionOrleansAreaSite(city.origin);           // (and the buildings round it, one ring each: assets/division-orleans-area.js)
    // The rings of the DISTANT models, each with its box, so 60,000 buildings don't each search all of them
    const flatRing = (r) => (Array.isArray(r[0]) ? r.flat() : r);
    const boxed = (rings) => rings.map(flatRing).map((r) => { const xs = r.filter((_, i) => i % 2 === 0), zs = r.filter((_, i) => i % 2); return { r, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }; });
    const inBoxed = (x, z, list) => list.some((q) => x > q.x0 && x < q.x1 && z > q.z0 && z < q.z1 && inside(x, z, q.r));
    const DISTANT_FOOT = boxed(DISTANT.flatMap(([, , , foot]) => foot(city.origin)));
    // the same building listed twice in the city file (the walls of the two flicker): the poorer copy left out, by its own
    // number (b.i), never by its place in the list, which shifts whenever the city data or ?devmap-models changes; and exact
    // copies (same number, same first corner) after the first
    const TWICE = new Set([120, 9345, 10671]), drawn = new Set();
    const WALLS63 = JOINED && opts.facades ? { list: [], close: [], ...opts.facades } : null;
    if (WALLS63) {
      const grid = new Map(), mid = (b) => { let x = 0, z = 0; for (let i = 0; i < b.p.length; i += 2) { x += b.p[i]; z += b.p[i + 1]; } return [2 * x / b.p.length, 2 * z / b.p.length]; }, box = (b) => { const xs = b.p.filter((_, i) => i % 2 === 0), zs = b.p.filter((_, i) => i % 2); return [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...zs) + Math.max(...zs)) / 2]; };
      for (const b of WALLS63.twins) { if (b.y > 3 || b.k === "roof") continue; const [x, z] = box(b), k = Math.floor(x / 8) + "," + Math.floor(z / 8); if (!grid.has(k)) grid.set(k, []); grid.get(k).push({ b, x, z }); }
      WALLS63.twin = (x, z, area) => { for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of grid.get((Math.floor(x / 8) + i) + "," + (Math.floor(z / 8) + j)) || []) if (Math.hypot(q.x - x, q.z - z) < 5 + Math.min(area, 4000) / 500 && Math.abs(q.b.a - area) < 0.35 * area + 20) return q.b; return null; };
    }
    [...city.buildings, MCC_NORTH].forEach((b, k) => {
      const copy = `${b.i ?? `k${k}`}:${b.p[0]},${b.p[1]}`;
      if (TWICE.has(b.i) || drawn.has(copy)) return;
      drawn.add(copy);
      const bi = b.i === undefined ? k : b.i;            // its number in the film's first city file, so its colour stays the same in a wider one
      const n = b.p.length / 2 - 1;
      if (n < 3) return;
      const overTracks = OVER_TRACKS.test(b.n || "");
      if (overTracks) { undercroft(b); b = { ...b, m: COVER_UP }; }
      for (const q of MEASURED) if (inside(q.at.x, q.at.z, b.p)) b = q.fix(b);
      if (REMOVED.some((q) => inside(q.x, q.z, b.p) || Math.hypot(b.p[0] - q.x, b.p[1] - q.z) < 5)) return;   // (or a corner near it: the towers are 1 m thin)
      const sky = skybridge(b), kept = KEPT.some((q) => inside(q.x, q.z, b.p));
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, area = 0;
      for (let i = 0; i < n; i++) {
        const x = b.p[i * 2], z = b.p[i * 2 + 1];
        if (nearRailway(x, z, 1) && !overTracks && !sky && !kept) return;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
        area += x * b.p[i * 2 + 3] - b.p[i * 2 + 2] * z;
      }
      area = Math.abs(area) / 2;
      const w = x1 - x0, l = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      if (cx > CLEAR_A.x && cx < CLEAR_B.x && cz > CLEAR_A.z && cz < CLEAR_B.z && Math.max(w, l) < 30 && b.h <= 12) return;
      if (SOLDIER_FIELD.some((r) => inside(cx, cz, r))) return;          // (the stadium is assets/soldier-field.js)
      if (WILLIS.some((r) => inside(cx, cz, r)) || PRAIRIE.some((r) => inside(cx, cz, r))) return;   // (as are the Willis Tower and the concrete plant)
      if (TARGET.some((r) => inside(cx, cz, r)) || SOLSTICE.some((r) => inside(cx, cz, r))) return;  // (and the Target and Solstice on the Park)
      if (N_MICHIGAN.some((r) => inside(cx, cz, r))) return;            // (and 875 N Michigan, its antennas with it)
      if (ELIZABETH.some((r) => inside(cx, cz, r))) return;             // (and 410 N Elizabeth's construction site)
      if (MARCEY.some((r) => inside(cx, cz, r))) return;                // (and 1840 N Marcey's two warehouses)
      if (SALT_SHED.some((r) => inside(cx, cz, r))) return;             // (and the Salt Shed)
      if (CHICAGO_700W.some((r) => inside(cx, cz, r))) return;          // (and Freedom Center North)
      if (NORTH_AVE_YARD.some((r) => inside(cx, cz, r))) return;        // (and the North Ave yard)
      if (NEW_CITY.some((r) => inside(cx, cz, r))) return;              // (and NewCity)
      if (CHI_BLUE.some((r) => inside(cx, cz, r))) return;              // (and the Blue Line entrance kiosks)
      if (OHIO_FEEDER.some((r) => inside(cx, cz, r))) return;           // (and whatever stands under the Ohio St feeder)
      if (NORTH_PORTAL.some((r) => inside(cx, cz, r))) return;          // (and the north portal's site)
      if (OGILVIE_EMB.some((r) => inside(cx, cz, r))) return;           // (and the Ogilvie embankment's fill)
      if (LOW_LINE_SITE.some((r) => inside(cx, cz, r))) return;         // (and the Low Line)
      if (PROJECT_1901.some((r) => inside(cx, cz, r))) return;          // (and the United Center, and the two construction sites west of it)
      if (DAMEN_GREEN_LINE.some((r) => inside(cx, cz, r))) return;      // (and OpenStreetMap's boxes for the Damen station's house, canopies and lifts)
      if (MALCOLM_X_COLLEGE.some((r) => inside(cx, cz, r))) return;     // (and Malcolm X College and its garage, two 6 m boxes)
      if (FIFTH_THIRD_ARENA.some((r) => inside(cx, cz, r))) return;     // (and Fifth Third Arena's 6 m box, i 33860)
      if (WOODLAWN_CENTRAL.some((r) => inside(cx, cz, r))) return;      // (and OSM's boxes on Woodlawn Central's sub areas, the church's too)
      if (FIRE_STADIUM.some((r) => inside(cx, cz, r))) return;          // (and anything on the Fire stadium's site)
      if (WELLS_1010.some((r) => inside(cx, cz, r))) return;            // (and 1010 S. Wells, OSM's boxes i 10636 and 10637)
      if (ROOSEVELT_COLLECTION.some((r) => inside(cx, cz, r))) return;  // (and Roosevelt Collection's 28 boxes: i 1082, 10351, 10700, 7979, 7980, 10352-10374)
      if (RIVER_CITY.some((r) => inside(cx, cz, r))) return;            // (and River City's five boxes; The Reed, north of it, stays)
      if (TARGET_CLARK.some((r) => inside(cx, cz, r))) return;          // (and the Target's store and parking deck, i 796 and 788)
      if (POWER_PLANT.some((r) => inside(cx, cz, r))) return;           // (and the power house and its two stacks, i 10349 and 10350)
      if (ROOSEVELT_YARDS.some((r) => inside(cx, cz, r))) return;       // (and every box on the yards' land: the shops, sheds and huts are the model's)
      if (ROOSEVELT_BRIDGE.some((r) => inside(cx, cz, r))) return;      // (and the bridge's two houses, and anything under the deck)
      if (ROCK_ISLAND.some((r) => inside(cx, cz, r))) return;           // (and anything on the Rock Island's track bed)
      if (OLD_POST_OFFICE.some((r) => inside(cx, cz, r))) return;      // (and OSM's copies of the Old Post Office)
      if (MCCORMICK_PLACE.some((r) => inside(cx, cz, r))) return;      // (the undercroft is still drawn: undercroft(b) runs before this)
      if (UNION_STATION.some((r) => inside(cx, cz, r))) return;
      if (MCC_SQUARE.some((r) => inside(cx, cz, r))) return;
      if (OGILVIE.some((r) => inside(cx, cz, r))) return;
      if (HOWARD_AREA.some((r) => inside(cx, cz, r))) return;
      if (CH_AREA.some((r) => inside(cx, cz, r))) return;
      if (CORTLAND_BRIDGE.some((r) => inside(cx, cz, r))) return;
      if (CLYBOURN_HOUSE.some((r) => inside(cx, cz, r))) return;
      if (DIV_ORLEANS.some((r) => inside(cx, cz, r))) return;          // (and the Near North library and the shed by it, under the new tower)
      if (DIV_AREA.some((r) => inside(cx, cz, r))) return;             // (and the buildings round Division/Orleans)
      if (inBoxed(cx, cz, DISTANT_FOOT)) return;                       // (and every building DISTANT draws)
      // Bally's Chicago and its car park (built from the site plan, below) replace whatever OpenStreetMap still has there
      if (inSite(cx, cz) || inside(cx, cz, RESORT_SITE)) return;
      if (inside(cx, cz, OPC) || MSI.some((r) => inside(cx, cz, r)) || SOUTH_PORTAL.some((r) => inside(cx, cz, r)) || MUSEUM_PARK.some((r) => inside(cx, cz, r)) || HALSTED_POINTE.some((r) => inside(cx, cz, r)) || FOUNDRY.some((r) => inside(cx, cz, r))) return;
      // the multi-storey delivery warehouse at 1116 N Elston Ave, beside the line south of Division St: OpenStreetMap's
      // "2 levels" makes it 7.2 m, but warehouse storeys are tall and it carries parking on its roof (14 m assumed)
      if (Math.hypot(cx - ELSTON_WAREHOUSE.x, cz - ELSTON_WAREHOUSE.z) < 45 && b.h < 10) b = { ...b, h: 14 };
      // a chimney (OSM draws the old smokestacks as tiny, tall buildings): plain brick, no windows
      if (Math.max(w, l) < 8 && b.h > 15) b = { ...b, f: "s", c: [0.6, 0.36, 0.28] };
      if (sky) {
        extrude("s", b.p, SKY_DECK - 0.7, SKY_DECK, [0.8, 0.8, 0.78], false);              // the slab it walks on
        let ux = 0, uz = 0;                                                                  // its long axis: the longest side's direction
        for (let i = 0, best = 0; i + 3 < b.p.length; i += 2) { const dx = b.p[i + 2] - b.p[i], dz = b.p[i + 3] - b.p[i + 1], L = Math.hypot(dx, dz); if (L > best) { best = L; ux = dx / L; uz = dz / L; } }
        const t = []; for (let i = 0; i < n; i++) t.push((b.p[i * 2] - cx) * ux + (b.p[i * 2 + 1] - cz) * uz);
        for (const e of [Math.min(...t) + 4, Math.max(...t) - 4]) {
          const px = cx + ux * e, pz = cz + uz * e;
          extrude("s", [px - 0.6, pz - 0.6, px + 0.6, pz - 0.6, px + 0.6, pz + 0.6, px - 0.6, pz + 0.6, px - 0.6, pz - 0.6], 0, SKY_DECK - 0.7, [0.72, 0.72, 0.7], false);
        }
        b = { ...b, m: SKY_DECK, h: SKY_DECK + 4, f: "x", c: [0.86, 0.88, 0.9] };
      }
      // joined: an ordinary building gets the South Chicago and Evanston films' walls (their facades.js: brick, windows, shop fronts by a shader),
      // and the very building they have where they have it, so the three parts look like one (Steven, 2026-12-27)
      if (WALLS63 && !b.c && b.h <= 70 && !b.pt && !b.rs && !b.m && !sky && !overTracks) {
        const own = WALLS63.twin(cx, cz, area); if (own) { WALLS63.list.push(own); return; }
        const rec = WALLS63.refined?.[Math.round(b.p[0]) + "," + Math.round(b.p[1])], it = { id: bi, p: b.p.slice(0, n * 2), h: b.h, y: 0, d: 60, s: 0, k: "yes", lv: 0, a: area, n: null };
        if (rec) {                                                  // what the LiDAR, the orthophoto, the City and the Assessor say of it (assets/refined.js)
          it.h = rec[0] || (rec[1] > 1 ? rec[1] * 3.4 + 1 : b.h); it.rec = rec.slice(1, 6); if (rec[6]) it.roof = parseInt(rec[6], 16);
          const big = ELSTON_WALLS.find(([lon, lat]) => { const q = lonLat(lon, lat); return Math.hypot(q.x - cx, q.z - cz) < 15; }); if (big) it.wall = [big[2], big[3]];
          if (rec[7] < 30 && area > 45 && !(cx < -2784 && cx > -2814 && cz < -3790 && cz > -3807)) { WALLS63.close.push(it); return; }   // within 100 ft of our track: in detail (not the three townhouses against the track beside ours at Halsted: no room for cornices)
        }
        WALLS63.list.push(it); return;
      }
      // colour and facade: the building's own, or a plausible one for its size
      const hgt = b.h - b.m, tall = b.h > 70, low = hgt <= 7.5, tone = 0.92 + 0.16 * hash(bi + 0.5);
      const pal = tall ? GLASS : low ? SHED : BRICK;
      const base = b.c || pal[Math.floor(hash(bi) * pal.length)];
      // (half the low ones get punched windows rather than the warehouse's small high ones)
      const f = b.f || (tall ? (hash(bi + 0.3) < 0.5 ? "c" : "r") : low ? (hash(bi + 0.3) < 0.5 ? "w" : "p") : (area > 600 && hash(bi + 0.3) < 0.45 ? "b" : "p"));
      const c = base.map((v, i) => (JOINED && !b.c && !tall ? [0.86, 0.81, 0.76][i] : 1) * v * (b.c ? 0.96 + 0.08 * hash(bi + 0.5) : tone));
      if (!b.c && !tall && !low && !b.pt && !b.rs) {       // an ordinary mid-rise: shopfronts, upper floors, a parapet, roof plant
        const shop = b.m === 0 && hgt > 9 && hash(bi + 0.9) < 0.7 ? 4.2 : 0;
        if (shop) extrude("g", b.p, 0, shop, c.map((v) => v * 0.86), true);
        extrude(f, b.p, b.m + shop, b.h, c, true);
        extrude("s", b.p, b.h, b.h + 0.8, c.map((v) => v * 0.9), false);
        if (area > 250 && hgt > 10) {
          const k = 0.22 + 0.14 * hash(bi + 0.7), sx = (hash(bi + 1.3) - 0.5) * w * 0.3, sz = (hash(bi + 1.7) - 0.5) * l * 0.3;
          extrude("s", shrink(b.p, k).map((v, i) => v + (i % 2 ? sz : sx)), b.h + 0.8, b.h + 3.2 + 1.5 * hash(bi + 2.1), [0.62, 0.64, 0.66], false);
        }
        return;
      }
      const pointed = b.rs && /pyramid|hipped|dome|round|onion|cone|gabled|mansard/.test(b.rs);
      if (pointed) {
        const rh = Math.min(b.rh || Math.min(w, l) * 0.4, (b.h - b.m) * 0.6);
        extrude(f, b.p, b.m, b.h - rh, c, f !== "s", b.h);
      } else {
        extrude(f, b.p, b.m, b.h, c, f !== "s");
        // a rooftop plant room on big flat roofs that OSM hasn't modelled in parts
        if (!b.pt && b.h > 45 && area > 500) extrude("s", shrink(b.p, 0.42), b.h, b.h + 4 + 3 * hash(bi + 0.7), c.map((v) => v * 0.72), false);
      }
      if (b.a) for (const dx of [-6, 6]) {                 // antenna masts
        const q = [cx + dx - 0.7, cz - 0.7, cx + dx + 0.7, cz - 0.7, cx + dx + 0.7, cz + 0.7, cx + dx - 0.7, cz + 0.7, cx + dx - 0.7, cz - 0.7];
        extrude("s", q, b.h, b.h + b.a * (dx < 0 ? 1 : 0.92), [0.95, 0.95, 0.96], false);
      }
    });
    // the ordinary buildings beside the line, for tools/refine-buildings.py: [i, metres from our track, d, side, h, outline]
    plainNear = () => { const out = []; for (const b of [...(WALLS63?.list || []), ...(WALLS63?.close || [])]) { let m = Infinity, w = null; const n = b.p.length / 2; for (let k = 0; k < n; k++) for (let e = 0; e < 1; e += 0.125) { const j = (k + 1) % n, x = b.p[k * 2] + (b.p[j * 2] - b.p[k * 2]) * e, z = b.p[k * 2 + 1] + (b.p[j * 2 + 1] - b.p[k * 2 + 1]) * e, u = lineAt(x, z, 260); if (u && Math.abs(u.lat - railAt(0, u.d)) < m) { m = Math.abs(u.lat - railAt(0, u.d)); w = u; } } if (w && !(w.d > PORTAL && w.d < PORTAL2)) out.push([b.i ?? b.id, +m.toFixed(1), Math.round(w.d), Math.sign(w.lat), b.h, b.p.map((v) => +v.toFixed(1))]); } return out; };
    if (WALLS63?.cars) scene.add(WALLS63.buildCars({ THREE, cars: WALLS63.cars.map(([x, z, heading, kind, color]) => ({ x, z, y: 0.06, heading, kind, color, near: false })) }).group);   // (and its parked cars)
    if (WALLS63) {
      const kit = { THREE, scene, Batch: WALLS63.Batch, hash: WALLS63.hash, mix: (a, b, k) => a + (b - a) * k, pairs: (a) => { const o = []; for (let i = 0; i < a.length; i += 2) o.push([a[i], a[i + 1]]); return o; }, lit: (o = {}, kind) => { const m = new THREE.MeshStandardMaterial({ roughness: 1, vertexColors: true, side: THREE.DoubleSide, ...o }); return kind ? grain(m, kind) : m; } };
      WALLS63.build({ ...kit, list: WALLS63.list });
      // those beside the line, brick by brick (the South Chicago film's stretch.js); they turn their backs and sides to the railway
      if (WALLS63.close.length) WALLS63.detail({ ...kit, D: null, only: WALLS63.close.map((b) => { const sp = { ...WALLS63.recorded(b), back: 1 }; if (b.wall) Object.assign(sp, { w: b.wall[0], f: b.wall[1], frame: 0, gable: 0 }); return { ...b, q: kit.pairs(b.p), sp }; }),
        SB: { near: (x, z) => { const u = lineAt(x, z, 260); return u ? { d: u.d, side: u.lat } : { d: 0, side: 999 }; }, dir: (d) => { const t = at(d).tan; return [t.x, t.y, t.z]; } } });
      scene.add(buildElstonStreets({ THREE, origin: city.origin, asphalt: grain(new THREE.MeshStandardMaterial({ color: 0x77777a, roughness: 1, side: THREE.DoubleSide }), "asphalt"), concrete: new THREE.MeshStandardMaterial({ color: 0xa9aaa3, roughness: 0.95, side: THREE.DoubleSide }) })); console.log("joined: " + WALLS63.list.length + " buildings in the newer films' walls"); }
    scene.add(RESORT);                                                       // (assets/ballys-resort/)
    scene.add(buildObamaCenter({ THREE, origin: city.origin, res: RES }));   // (assets/obama-center.js)
    scene.add(buildGriffinMsi({ THREE, origin: city.origin }));             // (the whole museum but its south portico...)
    scene.add(buildGriffinMsiSouthEntrance({ THREE, origin: city.origin }));   // (...as RAMSA's rebuilt entrance will be, 2027)
    scene.add(buildSouthPortal({ THREE, origin: city.origin }));            // (the south ramp's walls, headwall and portal)
    scene.add(buildMuseumPark({ THREE, origin: city.origin }));             // (assets/museum-park.js)
    scene.add(buildHalstedPointe({ THREE, origin: city.origin }));          // (assets/halsted-pointe.js)
    scene.add(buildFoundryPark({ THREE, origin: city.origin }));            // (assets/foundry-park.js)
    scene.add(buildCortlandStreetBridge({ THREE, origin: city.origin }));   // (assets/cortland-street-bridge.js: lowered, over the river at -2.44)
    scene.add(buildClybournStationHouse({ THREE, origin: city.origin }));   // (assets/clybourn-station-house.js: the station house, the UP-NW past UPNW_END, the viaducts)
    scene.add(buildDivisionOrleans({ THREE, origin: city.origin, walkthrough: typeof location !== "undefined" && new URLSearchParams(location.search).has("walkthrough") }));   // (assets/division-orleans.js: a Brown Line station and tower, our design; seen in the hero 360 view; ?walkthrough adds the people of its walkthrough video, brag-output/2026-12-11-division-orleans)
    scene.add(buildDivisionOrleansArea({ THREE, origin: city.origin, film: true }));   // (assets/division-orleans-area.js: the buildings round it, Onni's towers, the Jewel-Osco and its lot)
    scene.add(buildSoldierField({ THREE, origin: city.origin }));           // (assets/soldier-field.js)
    scene.add(buildWillisTower({ THREE, origin: city.origin }));            // (assets/willis-tower.js)
    scene.add(buildTargetDivision({ THREE, origin: city.origin }));         // (assets/target-division.js)
    scene.add(buildSolstice({ THREE, origin: city.origin }));               // (assets/solstice-on-the-park.js)
    scene.add(buildNorthMichigan875({ THREE, origin: city.origin }));       // (assets/875-north-michigan.js)
    // (assets/elizabeth-410.js: the first tower at level 7, its crane standing free at a height for that stage, assumed,
    // not the 20 m above the finished roof it would climb to)
    scene.add(buildElizabeth410({ THREE, origin: city.origin, jibHeight: 60 }));
    scene.add(buildMarcey1840({ THREE, origin: city.origin }));             // (assets/marcey-1840.js)
    scene.add(buildSaltShed({ THREE, origin: city.origin }));               // (assets/salt-shed.js)
    scene.add(buildChicago700w({ THREE, origin: city.origin }));            // (assets/chicago-700w.js: Freedom Center North)
    scene.add(buildNewCity({ THREE, origin: city.origin }));                // (assets/new-city.js)
    scene.add(buildChicagoBlueEntrance({ THREE, origin: city.origin }));    // (assets/chicago-blue-entrance.js)
    scene.add(buildBlueLineKiosks({ THREE, origin: city.origin }));         // (the same: the other four at Chicago and Grand)
    scene.add(buildOhioFeeder({ THREE, origin: city.origin }));             // (assets/ohio-feeder.js)
    scene.add(buildNorthPortal({ THREE, origin: city.origin }));            // (assets/north-portal.js, v2: the north ramp, headwall and portal)
    scene.add(buildLowLine({ THREE, origin: city.origin }));                // (assets/low-line.js: the Low Line, Kinzie St to the north portal)
    // (assets/fire-stadium-78.js: the Chicago Fire's stadium at The 78, under construction as it stood in December 2026
    // (Steven, 2026-12-04); seen from above in the river shot, SHOTS[5])
    scene.add(buildFireStadium78({ THREE, origin: city.origin, state: "construction" }));
    scene.add(buildWells1010({ THREE, origin: city.origin }));              // (assets/wells-1010.js: 1010 S. Wells at Riverline, as designed)
    scene.add(buildRooseveltCollection({ THREE, origin: city.origin }));    // (assets/roosevelt-collection.js)
    scene.add(buildRiverCity({ THREE, origin: city.origin, waterLevel: -RIVER_DOWN }));   // (assets/river-city.js: its docks at the film's water level)
    scene.add(buildTargetClark({ THREE, origin: city.origin, clarkRamp: false }));   // (assets/target-clark.js: 1154 S Clark St; Clark's ramp is the viaduct's)
    scene.add(buildUnionStationPowerPlant({ THREE, origin: city.origin }));   // (assets/union-station-power-plant.js)
    scene.add(buildRooseveltYards({ THREE, origin: city.origin }));         // (assets/roosevelt-yards.js: tracks, shops and standing trains, Polk St to 16th St)
    scene.add(buildRooseveltRoadBridge({ THREE, origin: city.origin, waterY: -RIVER_DOWN }));   // (assets/roosevelt-road-bridge.js: Canal St to State St)
    scene.add(buildHarrisonStreetBridge({ THREE, origin: city.origin, waterY: -RIVER_DOWN, westGround: 0 }));   // (its street is flat here until Canal St's viaducts are in the film)
    scene.add(buildRockIslandLine({ THREE, origin: city.origin }));         // (assets/rock-island-line.js: Metra's Rock Island tracks, under the viaduct)
    scene.add(buildOldPostOffice({ THREE, origin: city.origin }));          // (assets/old-post-office.js: the Old Main Post Office, over Congress Pkwy)
    scene.add(buildMccormickPlace({ THREE, origin: city.origin, base: false }));   // (assets/mccormick-place.js: the halls over the Metra Electric from 7.1 m up)
    scene.add(buildUnionStationChicago({ THREE, origin: city.origin }));    // (assets/union-station-chicago.js: the headhouse, the concourse building, the south canopies)
    scene.add(buildMccormickSquare({ THREE, origin: city.origin }));        // (assets/mccormick-square.js: Wintrust Arena and the two hotels)
    scene.add(buildOgilvie500WestMadison({ THREE, origin: city.origin }));  // (assets/ogilvie-500-west-madison.js: the tower, the atrium, the train shed)
    scene.add(buildOgilvieEmbankment({ THREE, origin: city.origin }));      // (assets/ogilvie-embankment.js: the UP's fill north from Ogilvie, its bridges and tracks)
    scene.add(buildHowardClarkArea({ THREE, origin: city.origin, film: true }));   // (assets/howard-clark-area.js: the buildings round the station)
    scene.add(buildChicagoHalstedArea({ THREE, origin: city.origin, film: true, skip: ogilvieEmbankmentSite(city.origin) })); // (assets/chicago-halsted-area.js: 157 buildings round Chicago/Halsted, none on the Ogilvie embankment)
    for (const [slug, build, , , opts] of DISTANT) { const m = build({ THREE, origin: city.origin, ...opts }); m.name = `distant:${slug}`; scene.add(m); }
    scene.add(buildProject1901({ THREE, origin: city.origin }));            // (assets/project-1901.js: the United Center, the Music Hall and the West Garage)
    scene.add(buildDamenGreenLine({ THREE, origin: city.origin }));         // (assets/damen-green-line.js: the Damen station and 332 m of the Lake St elevated)
    scene.add(buildMalcolmXCollege({ THREE, origin: city.origin }));        // (assets/malcolm-x-college.js: the college, its tower and its garage)
    scene.add(buildFifthThirdArena({ THREE, origin: city.origin }));        // (assets/fifth-third-arena.js: the arena and its 2026 expansion, the lots)
    // (assets/howard-clark.js: Howard/Clark, the film's last stop, where the train brakes in as the film ends; only the station,
    // on our own line's rail height there, as the film draws the fill, the bridge over Howard St and the ground)
    scene.add(buildHowardClark({ THREE, origin: city.origin, film: true, railY: at(pdLL(...HOWARD_CLARK_CENTRE), 0, 0).p.y }));
    // (assets/station-63rd.js: Metra's 63rd St, in the opening's aerial; only the station, on the opening's embankment south
    // of d = 0, whose tracks are OSM's and painted at EMB_ME + 0.03: its islands, shelters, stair houses, and the doorways
    // in the 63rd St bridge's south abutment)
    scene.add(buildStation63rd({ THREE, origin: city.origin, film: true, railY: EMB_ME + 0.03, style: JOINED ? "crosstowner" : "today" }));
    // (assets/woodlawn-central.js: the Apostolic Church of God's planned development round its church, west of the station:
    // phase 1's podium and two towers in detail, the later phases as massing, the church; each part's userData.phase set)
    const woodlawn = buildWoodlawnCentral({ THREE, origin: city.origin }); scene.add(woodlawn);
    if (JOINED) { const old = []; woodlawn.traverse((o) => { if (o.userData.phase === 0) old.push(o); }); old.forEach((o) => o.removeFromParent()); scene.add(buildApostolicChurchOfGod({ THREE, origin: city.origin })); }   // (joined: the church as in the South Chicago film)
    // (assets/north-ave-yard.js: the UP's yard east of our line from Division/Elston to the North Ave bridge, its top level
    // with our bed and meeting it at the corridor's east edge; without the lead and the spur that OSM has 3-5 m east of the
    // UP North's track, inside our corridor, where our overhead's posts stand 5.9 m out)
    {
      const d0 = DIV.platTo + 11, d1 = GAPS.find(([a]) => a > DIV.d + 600 && a < DIV.d + 1100)[0] - 2;
      const inner = []; for (let d = d0; d < d1 + 5; d += 5) { const p = at(Math.min(d, d1), 10).p; inner.push([p.x, p.z]); }
      const level = (x, z) => { const u = lineAt(x, z, 200); return u && u.lat > -16 ? EMB(u.d) - 0.16 : 0; };
      scene.add(buildNorthAveYard({ THREE, origin: city.origin, level, inner, skip: [59195982, 59195998, 59196003, 59196005, 1013569112] }));
    }
    // (assets/prairie-material.js; its yard stops at our line's ballast, and its fence and trucks keep off the track)
    scene.add(buildPrairieMaterial({ THREE, origin: city.origin, railway: { line: LOW_LINE_FREIGHT.map(([lon, lat]) => { const p = lonLat(lon, lat); return [p.x, p.z]; }), half: 3.4 } }));   // (the freight track is the nearer one)
    // (assets/casino-lot.js: the casino's interim lots, employees' west of the tracks and visitors' east of them, from the
    // City's February 2024 approval; the January 2025 one leaves them out, and in December 2026 they were a construction yard.
    // Their track sides run along the line, 19 m from its centre, where the line keeps to the railroad's strip)
    {
      const sw = V2(...PLAN(532, 24)), hash = (n) => { const x = Math.sin(n * 63.1 + 29.9) * 43758.5453; return x - Math.floor(x); };
      const clip = (x, z) => { const u = lineAt(x, z, 60); if (!u || u.lat < -19) return [x, z]; const q = at(u.d, -19).p; return [q.x, q.z]; };
      const lat = (x, z) => lineAt(x, z, 60)?.lat ?? null;
      const rail = (l) => { const P = []; for (let d = CH.d - 500; d < CH.d + 250; d += 5) { const q = at(d, l).p; P.push([q.x, q.z]); } return P; };
      const DECKS = chicagoHalstedViaductsSite(city.origin), under = (x, z, m) => [[-m, -m], [m, -m], [m, m], [-m, m]].some(([a, b]) => DECKS.some((r) => inside(x + a, z + b, r)));   // (the viaducts and their ramps reach over the lots' edges)
      const lot = buildCasinoLot({ THREE, sw, clip, lat, rail, grain, ground: asGround, hash, under });
      scene.add(lot.group); casinoLot = { sites: CASINO_LOT_SITES(sw), trees: lot.trees };
    }
    for (const [k, G] of Object.entries(groups)) {
      if (!G.pos.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(G.pos, 3));
      g.setAttribute("color", new THREE.Float32BufferAttribute(G.col, 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute(G.uvs, 2));
      const [cv, c] = hiCanvas(TEX, TEX);
      FACADES[k](c);
      const tex = new THREE.CanvasTexture(cv);
      tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
      const see = k === "x" ? { transparent: true, depthWrite: false } : k === "t" ? { alphaTest: 0.5 } : {};   // the footbridges' glass, the trusses' gaps
      scene.add(new THREE.Mesh(g, k === "m" ? mirrorGlass(tex) : new THREE.MeshBasicMaterial({ vertexColors: true, map: tex, side: THREE.DoubleSide, ...see })));
    }
  }

  /* ---- track: bed, rails, ties ---- */
  const bedMat = grain(new THREE.MeshStandardMaterial({ color: BALLAST, roughness: 1, side: THREE.DoubleSide }), "ballast");
  const railMat = new THREE.MeshStandardMaterial({ color: 0xcfd6da, roughness: 0.3, metalness: 0.5,
    emissive: 0x39424a, emissiveIntensity: 0.45 });
  const tieMat = new THREE.MeshStandardMaterial({ color: JOINED ? 0x75695c : 0x3a3632, roughness: 1 });
  const ribbon = (sample, n, mat) => {                    // sample(i) -> [Vector3, Vector3]
    const pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const [l, r] = sample(i);
      pos.push(l.x, l.y, l.z, r.x, r.y, r.z);
      if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, mat); scene.add(m); return m;
  };
  // A ribbon along the alignment between d0 and d1, from (sideA, upA) to (sideB, upB).
  const along = (d0, d1, sideA, upA, sideB, upB, mat, step = 3) => {
    const n = Math.max(1, Math.ceil((d1 - d0) / step));
    return ribbon((i) => { const d = d0 + (i / n) * (d1 - d0); return [at(d, sideA, upA).p, at(d, sideB, upB).p]; }, n, mat);
  };
  const dummy = new THREE.Object3D();
  // posts and columns that reach the floor, so the waiting crowd can keep clear of them ({ x, z, r }; and signs clear of them; tools/scene-lint.mjs
  // found people standing inside columns, Steven 2026-12-08)
  const COLUMNS = [];
  const setInst = (mesh, i, p, tan, roll = 0) => {
    dummy.position.copy(p); dummy.lookAt(p.clone().add(tan));
    if (roll) dummy.rotateOnWorldAxis(tan, -roll);                // lean with the banked track
    dummy.updateMatrix(); mesh.setMatrixAt(i, dummy.matrix);
  };
  const place = (mesh, i, d, side, up) => { const q = at(d, sideFn(side)(d), up); setInst(mesh, i, q.p, q.tan, bankAt(d)); };
  // ours: two tracks. The bed is as wide as a ramp outside, and as wide as the bore inside.
  along(0, PORTAL, -TRENCH + 0.05, -0.12, TRENCH - 0.05, -0.12, bedMat);
  along(PORTAL, PORTAL2, -BED, -0.12, BED, -0.12, bedMat);
  along(PORTAL2, LENGTH, -TRENCH + 0.05, -0.12, TRENCH - 0.05, -0.12, bedMat);
  // Ties and ballast only where the line shares the surface with the existing railways. From the top
  // of one ramp to the top of the other it is slab track (direct fixation): each rail sits on fasteners
  // on a continuous concrete plinth, with no ties, and a drain runs down the middle of the slab.
  const tieAt = [];
  for (let i = 0; i < Math.floor(LENGTH / TIE_EVERY); i++) { const d = i * TIE_EVERY; if (d < RAMP_START || d > RAMP_END) tieAt.push(d); }
  const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.24), tieMat, tieAt.length * 2);
  const FIX_EVERY = 0.75, fixAt = [];
  for (let d = RAMP_START; d <= RAMP_END; d += FIX_EVERY) fixAt.push(d);
  const fixings = new THREE.InstancedMesh(new THREE.BoxGeometry(0.36, 0.05, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x2f3336, roughness: 0.7, metalness: 0.3 }), fixAt.length * 4);
  const slabMat = new THREE.MeshStandardMaterial({ color: 0x8b8f8c, roughness: 0.95, side: THREE.DoubleSide });
  const plinthMat = new THREE.MeshStandardMaterial({ color: 0xa9adaa, roughness: 0.9, side: THREE.DoubleSide });
  const drainMat = new THREE.MeshStandardMaterial({ color: 0x2a2c2d, roughness: 1, side: THREE.DoubleSide });
  const slabSpans = [[RAMP_START, PORTAL, TRENCH - 0.05], [PORTAL, PORTAL2, BED], [PORTAL2, RAMP_END, TRENCH - 0.05]];
  for (const [d0, d1, half] of slabSpans) {
    along(d0, d1, -half, -0.1, half, -0.1, slabMat);
    along(d0, d1, -0.22, -0.085, 0.22, -0.085, drainMat);
  }
  [(d) => railAt(0, d), (d) => railAt(1, d)].forEach((c, k) => {   // (the slab track is all underground, where c is -OFF and OFF)
    [-0.7175, 0.7175].forEach((s, j) => {
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(subCurve(0, LENGTH, (d) => c(d) + s, 0.1, 3), Math.ceil(LENGTH / 3), 0.055, 6, false), railMat));
      const cs = c(PORTAL) + s;
      for (const [d0, d1] of slabSpans) {
        along(d0, d1, cs - 0.3, 0.02, cs + 0.3, 0.02, plinthMat);                 // plinth top...
        for (const e of [-0.3, 0.3]) along(d0, d1, cs + e, -0.1, cs + e, 0.02, plinthMat);   // ...and its sides
      }
      fixAt.forEach((d, i) => place(fixings, (k * 2 + j) * fixAt.length + i, d, cs, 0.037));   // (their feet 8 mm into the plinth, not in its plane)
    });
    tieAt.forEach((d, i) => place(ties, k * tieAt.length + i, d, c, -0.04));
  });
  scene.add(ties, fixings);

  /* ---- the other tracks on the surface, and (in the south) the overhead wires ---- */
  const steel = new THREE.MeshStandardMaterial({ color: 0x59605f, roughness: 0.8, metalness: 0.3 });
  // lats: each track's offset from the corridor's line, in metres or as a function of s (metres along it)
  const lintWires = [];                                           // and our own overhead line's, likewise (the main line's are marked userData.wire)
  const lintPaths = [];                                           // every track's middle, for tools/scene-lint.mjs (nothing solid on it or too close)
  const main63 = {};
  const surfaceTracks = (cor, lats, wires, noTie = () => false) => {
    lats.forEach((lat) => { const la = sideFn(lat), m = Math.round(la(cor.len / 2) * 10) / 10; lintPaths.push({ lowWidth: 2.9, name: `the other track ${Math.abs(m)} m ${m < 0 ? "left" : "right"} of the line, d ${Math.round(cor.d0)}-${Math.round(cor.d0 + cor.len)}`, points: Array.from({ length: Math.floor(cor.len / 5) + 1 }, (_, i) => cor.pt(i * 5, la(i * 5), 0.1).toArray()) }); });
    const n = Math.floor(cor.len / TIE_EVERY);
    const t = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.24), tieMat, n * lats.length);
    lats.forEach((lat, k) => {
      const la = sideFn(lat);
      for (const s of [-0.7175, 0.7175]) {
        const pts = [];
        for (let d = 0; d < cor.len; d += 10) pts.push(cor.pt(d, la(d) + s, 0.1));
        pts.push(cor.pt(cor.len, la(cor.len) + s, 0.1));
        scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 2, 0.055, 6, false), railMat));
      }
      for (let i = 0; i < n; i++) setInst(t, k * n + i, cor.pt(i * TIE_EVERY, la(i * TIE_EVERY), noTie(i * TIE_EVERY) ? -3 : -0.04), cor.dirAt(i * TIE_EVERY));
    });
    scene.add(t);
    if (!wires) return;
    if (JOINED && cor === SOUTH) main63.south = () => {               // what the South Chicago film draws of this line round 63rd St as its camera rises to this film's: node tools/stills.mjs <dir> info:main63 (then tools/make-main63.mjs in the joined ride's folder)
      const r2 = (p) => [p.x, p.y, p.z].map((v) => +v.toFixed(2)), rows = [], frames = [];
      for (let d = 0; d < Math.min(cor.len, 1800); d += 10) rows.push({ d, l: r2(cor.pt(d, Math.min(cor.latL + 0.9 * EMB(cor.d0 + d), -10.2), -0.16)), r: r2(cor.pt(d, Math.max(cor.latR - 0.9 * EMB(cor.d0 + d), 10.2), -0.16)), t: [...lats.map((q) => r2(cor.pt(d, sideFn(q)(d), 0))), ...[0, 1].map((k) => r2(cor.pt(d, railAt(k, cor.d0 + d), 0)))] });
      spans.forEach((s) => { if (s > 1800) return; const at = lats.map((l) => sideFn(l)(s)); frames.push([r2(cor.pt(s, Math.min(PL, Math.min(...at) - 2.75), 0)), r2(cor.pt(s, Math.max(PR, Math.max(...at) + 2.75), 0))]); });
      return { rows, frames };
    };
    const spans = [];
    const underCover = (d, m) => d > COVER[0] - m && d < COVER[1] + m;
    for (let s = 15; s < cor.len; s += 46) if (!nearOver(cor.d0 + s, 16) && !underCover(cor.d0 + s, 8)) spans.push(s);   // (none under a bridge, or McCormick Place)
    const PL = cor.latL * 0.76, PR = cor.latR * 0.76;             // (inside the edges, on top of any embankment)
    const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 8.2, 0.28), steel, spans.length * 2);
    const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(PR - PL + 0.4, 0.3, 0.3), steel, spans.length);
    spans.forEach((s, i) => {
      const at = lats.map((l) => sideFn(l)(s)), L = Math.min(PL, Math.min(...at) - 2.75), R = Math.max(PR, Math.max(...at) + 2.75);   // (farther out where a track is, clear of its trains)
      setInst(posts, i * 2, cor.pt(s, L, 4.1), cor.dirAt(s));
      setInst(posts, i * 2 + 1, cor.pt(s, R, 4.1), cor.dirAt(s));
      for (const l of [L, R]) { const q = cor.pt(s, l, 0); COLUMNS.push({ x: q.x, z: q.z, r: 0.2 }); }
      dummy.scale.set((R - L + 0.4) / (PR - PL + 0.4), 1, 1); setInst(beams, i, cor.pt(s, (L + R) / 2, 7.9), cor.dirAt(s)); dummy.scale.set(1, 1, 1);
    });
    scene.add(posts, beams);
    const wire = [];
    const seg = (p, q) => wire.push(p.x, p.y, p.z, q.x, q.y, q.z);
    lats.forEach((lat) => {                                       // contact and messenger wires, every 10 m along the corridor
      const la = sideFn(lat);
      for (let d = 0; d < cor.len; d += 10) {
        const d1 = Math.min(d + 10, cor.len);
        // (the messenger comes down to just under the beams of McCormick Place's ceiling, easing over 25 m either side)
        const mess = (dd) => 6.9 - (6.9 - (COVER_UP - MCC_BEAM - 0.45)) * smooth((cor.d0 + dd - (COVER[0] - 25)) / 25) * (1 - smooth((cor.d0 + dd - COVER[1]) / 25));
        seg(cor.pt(d, la(d), 5.7), cor.pt(d1, la(d1), 5.7)); seg(cor.pt(d, la(d), mess(d)), cor.pt(d1, la(d1), mess(d1)));
      }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(wire, 3));
    { const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x2c3030 })); l.userData.wire = "main line wires"; scene.add(l); }
  };
  // (s is metres along SOUTH, which starts at S0, not d = 0, since the start at 63rd: meSide takes d)
  // (past the south portal the west one bends 9 m nearer the line, which is in the tunnel by then: the buildings beside it stand where it was)
  surfaceTracks(SOUTH, [(s) => meSide(0, SOUTH.d0 + s) + 8.7 * smooth((SOUTH.d0 + s - 10420) / 180), (s) => meSide(2, SOUTH.d0 + s)], true);   // the Metra Electric's other two (it is electrified)
  // from the north portal to the UP North, one freight track, on our right (LOW; Steven, 2026-12-25: "the freight line needs to be
  // a single track"; there was one 10.5 m out on each side). South of here assets/low-line.js draws it, to Kinzie St; at its
  // north end it joins our east track (a turnout, assumed: its ties stop where that track's carry it)
  // (coming up to that turnout it takes on our track's height and bank, so that their rails meet)
  const freightCor = curvedCorridor(northFrom, LOW.END, -15, 25), flatPt = freightCor.pt;
  freightCor.pt = (s, lat, up = 0) => {
    const d = northFrom + s, p = flatPt(s, lat, up), w = d < JOIN_D ? 0 : smooth((4 - (LOW.freight(Math.min(d, LOW.END)) - otherAt(d))) / 1.8);
    if (w) p.y += w * (at(d, Math.min(lat, otherAt(d) + 0.72)).p.y - EMB(d));
    return p;
  };
  surfaceTracks(freightCor, [(s) => LOW.freight(Math.min(northFrom + s, LOW.END))], false, (s) => LOW.freight(northFrom + s) - otherAt(northFrom + s) < 1.2);
  // ...and beside it to the west, the UP Northwest's two tracks, until they curve away north-west at Clybourn (in OSM they
  // are 4 m apart, right beside the UP North's; here moved out past the platforms, assumed). North of Clybourn the UP North
  // is its own two tracks.
  // (from here assets/clybourn-station-house.js draws it on its real line, OSM's, with its fill, platforms and bridges: it
  // leaves the UP North's side 240 m before Clybourn; Steven, 2026-12-10, "so I can see both of the embankments")
  const UPNW_END = CLY.d - 240;                                    // (= that module's DATA.D0)
  const upnwAway = (s) => 30 * smooth((JOIN_D + s - CLY.platTo) / 300);
  // (south of where the UP's fill from Ogilvie ends, OGE, that module draws the UP's tracks)
  const UPNW_FROM = Math.max(JOIN_D, OGE);
  surfaceTracks(curvedCorridor(UPNW_FROM, UPNW_END, -15, 10), [(s) => -10.5 - upnwAway(UPNW_FROM - JOIN_D + s), (s) => -14.5 - upnwAway(UPNW_FROM - JOIN_D + s)], false);
  // (joined: the crossovers that are there today between North Ave and Clybourn, so that CrossTowners on the UP Northwest could use the
  // tunnel too (Star:Line, 2026-12-27; Steven, 2026-12-28: "double check if there are existing ones"). Places and the tracks each joins:
  // OpenStreetMap's (ways 59195903, -904, -901, -902, -909, -910), checked in Cook County's 2025 aerial. A seventh (59195884), between the
  // UP-NW's own two at Clybourn's platforms, is left out. Here the UP-NW's pair stands 4 m farther off than it really does, so they slant more)
  const NWW = () => -14.5, NWE = () => -10.5, UNW = (d) => railAt(0, d), UNE = (d) => railAt(1, d);   // (the four tracks, west to east)
  if (JOINED) for (const [d0, d1, from, to] of [[17931.5, 18014, NWE, UNW], [17965.8, 18048.6, NWW, NWE], [18051.7, 18132.9, UNW, UNE],
    [18083.8, 18164.6, NWE, UNW], [18211.7, 18270.6, UNE, UNW], [18278.9, 18337.7, UNW, NWE]]) {
    const L = d1 - d0, ease = (u) => { const a = 0.22, v = 1 / (1 - a); return u < a ? v * u * u / (2 * a) : u > 1 - a ? 1 - v * (1 - u) ** 2 / (2 * a) : v * (u - a / 2); };   // (curved at the ends, straight between)
    const lat = (s) => { const d = d0 + s, k = ease(Math.min(Math.max(s / L, 0), 1)); return from(d) + (to(d) - from(d)) * k; };
    surfaceTracks(curvedCorridor(d0, d1, -15, 10), [lat], false, (s) => [railAt(0, d0 + s), railAt(1, d0 + s), -10.5, -14.5].some((q) => Math.abs(q - lat(s)) < 1.3));
  }

  /* ---- south of where our alignment begins (in the opening's area: city.rails), the Metra Electric runs on: its four
          tracks from OpenStreetMap, under the wires, and east of them one of CN's (OSM has two: there is one, Steven,
          2026-11-27), all on one embankment (EMB_ME) as ours is north of it: steep grassed sides, hardly seen, ringed with
          trees (planted with the opening's own, below), and a plate-girder bridge between concrete abutments over each
          street that passes under ---- */
  let introEmb = null;                                            // its footprint (has), the trees along it, and CN's track north of it
  if (city.rails && city.introArea) {
    const TOP = EMB_ME, HALF = 3, SLOPE = 2.5, STEP = 4, MERGE = 9;
    const hash = (n) => { const x = Math.sin(n * 47.3 + 11.1) * 43758.5453; return x - Math.floor(x); };
    const CELL = 40, grid = new Map(), key = (i, j) => i * 100003 + j, [AW, AN, AE, AS] = city.introArea;
    for (const rd of city.roads) {
      if (rd.w <= 5 && rd.w !== 4.8) continue;                    // (not the service roads, as for ours: GAPS)
      for (let i = 0; i + 3 < rd.p.length; i += 2) {
        const sgm = [rd.p[i], rd.p[i + 1], rd.p[i + 2], rd.p[i + 3], rd.w];
        if (Math.max(sgm[0], sgm[2]) < AW || Math.min(sgm[0], sgm[2]) > AE || Math.max(sgm[1], sgm[3]) < AN || Math.min(sgm[1], sgm[3]) > AS) continue;
        for (let a = Math.floor(Math.min(sgm[0], sgm[2]) / CELL); a <= Math.floor(Math.max(sgm[0], sgm[2]) / CELL); a++)
          for (let b = Math.floor(Math.min(sgm[1], sgm[3]) / CELL); b <= Math.floor(Math.max(sgm[1], sgm[3]) / CELL); b++) {
            const k = key(a, b); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(sgm);
          }
      }
    }
    const top = [], walls = [], girders = [], slopes = [], strips = [], stripUV = [], wire = [];
    const quad = (arr, a, b, c, d) => arr.push(...a, ...b, ...c, ...a, ...c, ...d);
    // each track: a strip painted with its ties (every TIE_EVERY) and rails on our tracks' bed, so that it stays smooth far off
    const tieTex = (() => {
      const cv = document.createElement("canvas"); cv.width = 64; cv.height = 32;
      const c = cv.getContext("2d"), px = (m) => m / 2.6 * 64;
      c.fillStyle = "#" + BALLAST.toString(16); c.fillRect(0, 0, 64, 32);
      c.fillStyle = "#3a3632"; c.fillRect(px(0.05), 0, px(2.5), 32 * 0.24 / TIE_EVERY);
      c.fillStyle = "#c3c9cd"; for (const o of [1.3 - 0.7175, 1.3 + 0.7175]) c.fillRect(px(o - 0.04), 0, Math.max(1, px(0.08)), 32);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8;
      return t;
    })();
    // Cross-sections every STEP metres along the line's direction where our alignment begins: each the tracks it cuts,
    // widened HALF each side and merged where they're close; then the top between cross-sections, and the sides
    const o0 = at(S0), tl = Math.hypot(o0.tan.x, o0.tan.z), tx = o0.tan.x / tl, tz = o0.tan.z / tl, ox = o0.p.x, oz = o0.p.z;
    const sOf = (x, z) => (x - ox) * tx + (z - oz) * tz, lOf = (x, z) => (x - ox) * tz - (z - oz) * tx;   // along, across
    const xzAt = (s, l) => [ox + tx * s + tz * l, oz + tz * s - tx * l];
    const P3 = (s, l, y) => { const [x, z] = xzAt(s, l); return [x, y, z]; };
    let segs = [];
    for (const r of city.rails) {
      if (r.s) continue;                                          // (sidings and yards: not on the embankment)
      for (let i = 0; i + 3 < r.p.length; i += 2) {
        let ax = r.p[i], az = r.p[i + 1], bx = r.p[i + 2], bz = r.p[i + 3];
        // north of where our alignment begins, the film's own tracks: cut at d = 0, so the two meet there
        const sa = sOf(ax, az), sb = sOf(bx, bz);
        if (sa > 0 || sb > 0) {
          const both = sa > 0 && sb > 0, u = both ? 0 : sa / (sa - sb), cx = ax + (bx - ax) * u, cz = az + (bz - az) * u;
          const mx = both ? (ax + bx) / 2 : sa > 0 ? (ax + cx) / 2 : (bx + cx) / 2, mz = both ? (az + bz) / 2 : sa > 0 ? (az + cz) / 2 : (bz + cz) / 2;
          if (nearRailway(mx, mz, 2)) {
            if (both) continue;
            if (sa > 0) { ax = cx; az = cz; } else { bx = cx; bz = cz; }
          }
        }
        const len = Math.hypot(bx - ax, bz - az);
        if (len < 0.3) continue;
        const ux = (bx - ax) / len, uz = (bz - az) / len, cos = Math.abs(ux * tx + uz * tz);
        // (a track at an angle to the cross-sections cuts them wider)
        segs.push({ ax, az, bx, bz, len, ux, uz, cos, e: !!r.e, s0: sOf(ax, az), l0: lOf(ax, az), s1: sOf(bx, bz), l1: lOf(bx, bz), w: HALF / Math.max(0.33, cos) });
      }
    }
    // North of d = 0, CN's track beside ours: on our embankment, widened east to take it (introEmb.beside: see the
    // embankments, below), at its height, not on one of its own
    const besideSegs = [], bs = [];
    segs = segs.filter((g) => {
      if (Math.min(g.s0, g.s1) < -0.01) return true;
      const ends = [[g.ax, g.az], [g.bx, g.bz]].map(([x, z]) => SOUTH.has(x, z, 15));
      if (!ends.every((h) => h && h.lat > 0)) return true;
      g.y = ends.map((h) => EMB(h.d) - 0.13); besideSegs.push(g);
      for (let t = 0; t <= g.len; t += 4) { const h = SOUTH.has(g.ax + g.ux * t, g.az + g.uz * t, 15); if (h) bs.push([h.d, h.lat]); }
      return false;
    });
    bs.sort((p, q) => p[0] - q[0]);
    // its offset from our line d metres along, and how much of it to take (fading over 40 m past its ends)
    const beside = (d) => {
      if (!bs.length || d < bs[0][0] - 40 || d > bs[bs.length - 1][0] + 40) return null;
      const dd = Math.min(Math.max(d, bs[0][0]), bs[bs.length - 1][0]);
      let lo = 0, hi = bs.length - 1;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (bs[m][0] <= dd) lo = m; else hi = m; }
      const f = bs[hi][0] > bs[lo][0] ? (dd - bs[lo][0]) / (bs[hi][0] - bs[lo][0]) : 0;
      return { lat: bs[lo][1] + (bs[hi][1] - bs[lo][1]) * f, w: 1 - smooth(Math.max(bs[0][0] - d, d - bs[bs.length - 1][0], 0) / 40) };
    };
    const latAt = (g, s) => g.l0 + (g.l1 - g.l0) * (s - g.s0) / (g.s1 - g.s0);
    const spans = (g, s) => g.s0 !== g.s1 && s >= Math.min(g.s0, g.s1) && s <= Math.max(g.s0, g.s1);
    // CN's inner track, the one beside the Metra Electric's (within 6 m of an electrified track): not there
    segs = segs.filter((g) => {
      if (g.e) return true;
      const sm = (g.s0 + g.s1) / 2, lm = (g.l0 + g.l1) / 2;
      return !segs.some((h) => h.e && spans(h, sm) && Math.abs(latAt(h, sm) - lm) < 6);
    });
    for (const g of [...segs, ...besideSegs]) {
      const { ax, az, len, ux, uz } = g, nx = uz, nz = -ux, pt = (t, off, y) => [ax + ux * t + nx * off, y, az + uz * t + nz * off];
      const [y0, y1] = g.y || [TOP + 0.03, TOP + 0.03];
      quad(strips, pt(0, -1.3, y0), pt(len, -1.3, y1), pt(len, 1.3, y1), pt(0, 1.3, y0));
      const n = len / TIE_EVERY; stripUV.push(0, 0, 0, n, 1, n, 0, 0, 1, n, 1, 0);
      if (g.e) for (const h of [5.7, 6.9]) wire.push(...pt(0, 0, TOP + h), ...pt(len, 0, TOP + h));   // contact and messenger wires
    }
    // (joined) from where our own overhead line takes over, a contact wire alone: the messenger over each of our two tracks comes down to it, over 40 m (it stopped in
    // mid-air: the linter's wire check, 2026-12-28)
    if (JOINED) for (const k of [0, 1]) { const a = at(S0, railAt(k, S0), 6.9).p, b = at(S0 + 40, railAt(k, S0 + 40), 5.7).p; wire.push(a.x, a.y, a.z, b.x, b.y, b.z); }
    // the streets that pass under: each (not a service road) where it crosses a track, once
    const crossing = new Map();
    for (const g of segs) {
      for (let a = Math.floor(Math.min(g.ax, g.bx) / CELL); a <= Math.floor(Math.max(g.ax, g.bx) / CELL); a++)
        for (let b = Math.floor(Math.min(g.az, g.bz) / CELL); b <= Math.floor(Math.max(g.az, g.bz) / CELL); b++)
          for (const sgm of grid.get(key(a, b)) || []) {
            if (crossing.has(sgm)) continue;
            const [cx, cz, dx, dz] = sgm, ex = dx - cx, ez = dz - cz, ex0 = g.bx - g.ax, ez0 = g.bz - g.az, den = ex0 * ez - ez0 * ex;
            if (Math.abs(den) < 1e-6) continue;
            const tt = ((cx - g.ax) * ez - (cz - g.az) * ex) / den, uu = ((cx - g.ax) * ez0 - (cz - g.az) * ex0) / den;
            if (tt >= 0 && tt <= 1 && uu >= 0 && uu <= 1) crossing.set(sgm, [g.ax + ex0 * tt, g.az + ez0 * tt]);
          }
    }
    const under = [...crossing.keys()];
    const onStreet = (x, z) => under.some(([cx, cz, dx, dz, w]) => {    // over one of them (its width and a sidewalk each side)?
      const ex = dx - cx, ez = dz - cz, l2 = ex * ex + ez * ez, u = l2 ? Math.min(Math.max(((x - cx) * ex + (z - cz) * ez) / l2, 0), 1) : 0;
      return Math.hypot(x - cx - ex * u, z - cz - ez * u) < w / 2 + 2.5;
    });
    const sMin = Math.min(...segs.flatMap((g) => [g.s0, g.s1])), sMax = Math.max(...segs.flatMap((g) => [g.s0, g.s1]));
    const cuts = [];                                              // each cross-section's stretches of embankment, [left, right]
    for (let s = Math.ceil(sMin / STEP) * STEP; s <= sMax + 1e-6; s += STEP) {
      const iv = [];
      for (const g of segs) if (spans(g, s)) { const l = latAt(g, s); iv.push([l - g.w, l + g.w]); }
      iv.sort((p, q) => p[0] - q[0]);
      const runs = [];
      for (const v of iv) { const last = runs[runs.length - 1]; if (last && v[0] - last[1] < MERGE) last[1] = Math.max(last[1], v[1]); else runs.push([...v]); }
      cuts.push({ s, runs: runs.map(([L, R]) => ({ L, R, prev: false, next: false })) });
    }
    // one side, from (s0, l0) to (s1, l1), out = -1 west or 1 east, in metre pieces: a grassed slope down to the street,
    // or a girder where a street passes under, the slope's end there faced in concrete; and trees along its foot
    const trees = [];
    const side = (s0, l0, s1, l1, out) => {
      const m = Math.max(1, Math.ceil(Math.hypot(s1 - s0, l1 - l0)));
      let was = null;
      for (let k = 0; k < m; k++) {
        const sa = s0 + (s1 - s0) * k / m, la = l0 + (l1 - l0) * k / m, sb = s0 + (s1 - s0) * (k + 1) / m, lb = l0 + (l1 - l0) * (k + 1) / m;
        const [mx, mz] = xzAt((sa + sb) / 2, (la + lb) / 2), bridge = onStreet(mx, mz);
        if (bridge) quad(girders, P3(sa, la, TOP - 1.3), P3(sb, lb, TOP - 1.3), P3(sb, lb, TOP), P3(sa, la, TOP));
        else quad(slopes, P3(sa, la + out * SLOPE, -0.1), P3(sb, lb + out * SLOPE, -0.1), P3(sb, lb, TOP), P3(sa, la, TOP));
        if (was !== null && was !== bridge) quad(walls, P3(sa, la, -0.1), P3(sa, la + out * SLOPE, -0.1), P3(sa, la, TOP), P3(sa, la, TOP));
        was = bridge;
        const kk = Math.round(sa * 7.1 + la * 3.3 + out * 0.37);
        if (!bridge && hash(kk) < 0.17) { const [x, z] = xzAt(sa, la + out * (SLOPE + 1.5 + hash(kk + 0.5) * 2.5)); trees.push([x, z, 7e6 + kk]); }
      }
    };
    for (let i = 0; i + 1 < cuts.length; i++) {
      const A = cuts[i], B = cuts[i + 1];
      for (const a of A.runs) for (const b of B.runs) {
        if (a.L > b.R + 2 || b.L > a.R + 2) continue;             // (not the same stretch)
        a.next = b.prev = true;
        quad(top, P3(A.s, a.L, TOP), P3(A.s, a.R, TOP), P3(B.s, b.R, TOP), P3(B.s, b.L, TOP));
        side(A.s, a.L, B.s, b.L, -1); side(A.s, a.R, B.s, b.R, 1);
      }
    }
    // where a stretch starts or stops (the area's edge, a fork), its end; not at d = 0, where our own embankment goes on
    for (const C of cuts) for (const r of C.runs) if ((!r.prev || !r.next) && C.s < -STEP / 2)
      quad(walls, P3(C.s, r.L - SLOPE, -0.1), P3(C.s, r.R + SLOPE, -0.1), P3(C.s, r.R, TOP), P3(C.s, r.L, TOP));
    const runAt = (s, l, m = 0) => {
      const i = Math.round((s - cuts[0].s) / STEP), C = cuts[Math.min(Math.max(i, 0), cuts.length - 1)];
      return Math.abs(C.s - s) <= STEP && C.runs.find((r) => l > r.L - SLOPE - m && l < r.R + SLOPE + m);
    };
    // the abutments: across the embankment along each edge of each street that passes under, from foot to foot
    for (const [[cx, cz, dx, dz, w], [px, pz]] of crossing) {
      const el = Math.hypot(dx - cx, dz - cz), ex = (dx - cx) / el, ez = (dz - cz) / el, rate = ex * tz - ez * tx;   // (lateral metres per metre along the street)
      const r = Math.abs(rate) > 0.2 && runAt(sOf(px, pz), lOf(px, pz));
      if (!r) continue;
      for (const sg of [-1, 1]) {
        const qx = px + ez * sg * (w / 2 + 2.5), qz = pz - ex * sg * (w / 2 + 2.5), lq = lOf(qx, qz);
        const end = (l) => { const t = (l - lq) / rate; return [qx + ex * t, qz + ez * t]; };
        const [x0, z0] = end(r.L - SLOPE), [x1, z1] = end(r.R + SLOPE), [x2, z2] = end(r.L), [x3, z3] = end(r.R);
        quad(walls, [x0, -0.1, z0], [x1, -0.1, z1], [x3, TOP, z3], [x2, TOP, z2]);
      }
    }
    // the wires' portals, every 46 m as on ours, over the four tracks only, square to the line (none over a street)
    const ports = [];
    for (let s = 15 - 46; s > sMin; s -= 46) {
      const ls = segs.filter((g) => g.e && g.cos > 0.9 && spans(g, s)).map((g) => latAt(g, s));
      if (!ls.length) continue;
      const zz = xzAt(s, 0)[1], L = Math.min(...ls) - (JOINED && zz > 9430 && zz < 10010 ? 7.05 : 3.5), R = Math.max(...ls) + 3.5, [x0, z0] = xzAt(s, L), [x1, z1] = xzAt(s, R);
      if (JOINED && Math.abs(zz - 9806) < 12) continue;            // (joined: posts clear of the side track the South Chicago film has there, and none at its crossover)
      if (!onStreet(x0, z0) && !onStreet(x1, z1)) ports.push([s, L, R]);
    }
    const posts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 8.2, 0.28), steel, ports.length * 2);
    const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.3, 0.3), steel, ports.length);
    const along = new THREE.Vector3(tx, 0, tz), V3 = (a) => new THREE.Vector3(...a);
    ports.forEach(([s, L, R], i) => {
      setInst(posts, i * 2, V3(P3(s, L, TOP + 4.1)), along); setInst(posts, i * 2 + 1, V3(P3(s, R, TOP + 4.1)), along);
      for (const l of [L, R]) { const q = V3(P3(s, l, 0)); COLUMNS.push({ x: q.x, z: q.z, r: 0.2 }); }
      dummy.scale.set(R - L + 0.4, 1, 1); setInst(beams, i, V3(P3(s, (L + R) / 2, TOP + 7.9)), along); dummy.scale.set(1, 1, 1);
    });
    scene.add(posts, beams);
    const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(wire, 3));
    { const l = new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: 0x2c3030 })); l.userData.wire = "63rd St wires"; scene.add(l); }
    // and trees along the foot of our embankment's widened side too, beside CN's track
    if (bs.length) for (let d = Math.max(0, bs[0][0]); d < bs[bs.length - 1][0]; d++) {
      const kk = Math.round(d * 7.1) + 9e5, c = beside(d);
      if (hash(kk) < 0.17) { const q = at(d, c.lat + 3 + 0.9 * EMB(d) + 1.5 + hash(kk + 0.5) * 2.5).p; trees.push([q.x, q.z, 7e6 + kk]); }
    }
    main63.here = () => { const f = (a) => a.map((v) => +v.toFixed(2)); return { top: TOP, frames: ports.map(([s, L, R]) => [f(P3(s, L, TOP)), f(P3(s, R, TOP))]), wire: f(wire), bed: cuts.flatMap((A, i) => (cuts[i + 1]?.runs || []).flatMap((b) => A.runs.filter((a) => a.L <= b.R + 2 && b.L <= a.R + 2).map((a) => [f(P3(A.s, a.L, TOP)), f(P3(A.s, a.R, TOP)), f(P3(cuts[i + 1].s, b.R, TOP)), f(P3(cuts[i + 1].s, b.L, TOP))]))) }; };
    introEmb = { has: (x, z, m) => !!runAt(sOf(x, z), lOf(x, z), m), trees, beside };
    // in our embankment's colours (see the embankments, below)
    const mesh = (pos, color, extra = {}) => {
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.95, side: THREE.DoubleSide, ...extra })));
    };
    mesh(top, JOINED ? 0xa39c90 : BALLAST, { roughness: 1 }); mesh(slopes, JOINED ? 0x7f8a62 : 0x76805a, { roughness: 1 }); mesh(walls, 0x9d9e97);   // (joined: the South Chicago film's gravel and grass)
    mesh(girders, 0x6d7773, { roughness: 0.75, metalness: 0.15 });
    const sg = new THREE.BufferGeometry();
    sg.setAttribute("position", new THREE.Float32BufferAttribute(strips, 3)); sg.setAttribute("uv", new THREE.Float32BufferAttribute(stripUV, 2)); sg.computeVertexNormals();
    scene.add(new THREE.Mesh(sg, new THREE.MeshStandardMaterial({ map: tieTex, roughness: 1, side: THREE.DoubleSide })));
  }

  /* ---- the embankments (EMB): the fill under the railway, its sides sloping down to the street (a retaining wall where
          the corridor is too narrow for a slope), and over each street that passes under (GAPS) a plate-girder bridge
          between concrete abutments ---- */
  {
    const slopeMat = grain(new THREE.MeshStandardMaterial({ color: JOINED ? 0x7b8a5a : 0x76805a, roughness: 1, side: THREE.DoubleSide }), "grass");
    const wallMat = grain(new THREE.MeshStandardMaterial({ color: 0x9d9e97, roughness: 0.95, side: THREE.DoubleSide }), "concrete");
    const topMat = grain(new THREE.MeshStandardMaterial({ color: BALLAST, roughness: 1, side: THREE.DoubleSide }), "ballast");
    const girderMat = new THREE.MeshStandardMaterial({ color: 0x6d7773, roughness: 0.75, metalness: 0.15, side: THREE.DoubleSide });
    const soffitMat = new THREE.MeshStandardMaterial({ color: 0x8d8f89, emissive: 0x2a2b28, roughness: 1, side: THREE.DoubleSide });   // (in shade: lit a little)
    const DECK = 1.3, PARAPET = 0.6, STEP = 4, VERGES = [];
    const P = (d, lat, y) => at(d, lat).p.setY(y);
    // (a girder doesn't stand up over the deck where another track is too close for a train to pass it)
    const trackBy = (q, m = 2.6) => lintPaths.some(({ points: l }) => l.some((a, i) => { const b = l[i + 1]; if (!b || Math.abs(a[0] - q.x) > 12 || Math.abs(a[2] - q.z) > 12) return false; const ex = b[0] - a[0], ez = b[2] - a[2], u = Math.min(1, Math.max(0, ((q.x - a[0]) * ex + (q.z - a[2]) * ez) / (ex * ex + ez * ez || 1))); return Math.hypot(q.x - a[0] - ex * u, q.z - a[2] - ez * u) < m; }));
    // A strip of fill from d0 to d1: top edges L(d) and R(d), feet FL(d) and FR(d) at street level.
    // The UP North's sides as the 2022 LiDAR has them (joined; assets/bank-north.js): upright walls, in steps in places, on the
    // west above all, longer planted slopes on the east, and here and there a gravel shelf where a third track lay. At the stops
    // the whole moves out to stand clear of the platforms.
    const UPN_BANK = JOINED && opts.facades?.bank && (() => {
      const B = opts.facades.bank, rows = { "-1": B.l, 1: B.r }, fr = [0, ...B.fr.slice(1, -1), 1];
      const stops = ALL.filter((S) => S.stop > CLY.stop - 100), raw = (s, k, d) => { const u = Math.min(Math.max((d - B.d0) / B.step, 0), B.l.length - 1.001), i = Math.floor(u), l = rows[s]; return l[i][k] + (l[i + 1][k] - l[i][k]) * (u - i); };
      const need = (d) => Math.max(5.05, ...stops.map((S) => { const away = Math.max(S.platFrom - 6 - d, d - (S.platTo + 6), 0); return away > 24 ? 0 : 10.2 - 5.15 * smooth(away / 24); }));
      const bank = (s, k, d) => raw(s, k, d) + Math.max(0, need(d) - raw(s, 0, d)) + k * 0.01;
      bank.fr = fr; return bank;
    })();
    const bankSides = (d0, d1, bank, runsAt, top) => {
      const into = { grass: [], wall: [], gravel: [] }, y = (d, k) => top(d) - bank.fr[k] * (top(d) + 0.1);
      for (const s of [-1, 1]) for (let k = 0; k + 1 < bank.fr.length; k++) {
        const E = (d) => s * bank(s, k, d), F = (d) => s * bank(s, k + 1, d), rt = runsAt(E), rb = runsAt(F);
        for (let j = 0; j + 1 < rt.length; j += 2) {
          const lt = rt[j + 1] - rt[j], lb = rb[j + 1] - rb[j]; if (lt < 0.5 && lb < 0.5) continue;
          const m = Math.max(1, Math.ceil(Math.max(lt, lb) / STEP)), row = [];
          for (let i = 0; i <= m; i++) { const t = rt[j] + (i / m) * lt, u = rb[j] + (i / m) * lb; row.push([P(t, E(t), y(t, k)), P(u, F(u), y(u, k + 1)), t]); }
          for (let i = 0; i < m; i++) {
            const [a, b, t] = row[i], [c, e] = row[i + 1], mid = (t + row[i + 1][2]) / 2, run = Math.abs(F(mid)) - Math.abs(E(mid)), drop = y(mid, k) - y(mid, k + 1);
            const kind = drop > 0.85 * run ? "wall" : bank.fr[k + 1] < 0.31 && run > 2.2 * drop ? "gravel" : "grass";
            into[kind].push(...a.toArray(), ...b.toArray(), ...c.toArray(), ...b.toArray(), ...e.toArray(), ...c.toArray());
            if (kind === "gravel" && run > 0.8) { const lift = (p) => [p.x, p.y + 0.03, p.z]; VERGES.push([[lift(a), lift(b), t, Math.min(run, 5.2)], [lift(c), lift(e), row[i + 1][2], Math.min(run, 5.2)]]); }
          }
        }
      }
      // grass from the foot out to where the corridor's own low bed ends (15.2 m on the west, 10 m on the east), which would show otherwise
      for (const [s, edge] of [[-1, 15.2], [1, 9.95]]) {
        const F = (d) => s * bank(s, bank.fr.length - 1, d), G = (d) => s * Math.max(edge, Math.abs(F(d)) - 0.3), r = runsAt((d) => s * Math.min(edge, Math.abs(F(d))));
        for (let j = 0; j + 1 < r.length; j += 2) for (let m = Math.max(1, Math.ceil((r[j + 1] - r[j]) / STEP)), i = 0; i < m; i++) {
          const t = r[j] + i / m * (r[j + 1] - r[j]), u = r[j] + (i + 1) / m * (r[j + 1] - r[j]); if (u - t < 0.05 || Math.abs(F(t)) > edge && Math.abs(F(u)) > edge) continue;
          const inn = (d) => s * (Math.abs(F(d)) - 0.4), [a, b, c, e] = [P(t, inn(t), 0.004), P(t, G(t), 0.004), P(u, inn(u), 0.004), P(u, G(u), 0.004)];
          into.grass.push(...a.toArray(), ...b.toArray(), ...c.toArray(), ...b.toArray(), ...e.toArray(), ...c.toArray());
        }
      }
      for (const [kind, mat] of [["grass", slopeMat], ["wall", wallMat], ["gravel", topMat]]) if (into[kind].length) {
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(into[kind], 3)); g.computeVertexNormals();
        const o = new THREE.Mesh(g, mat); o.name = "upn-bank-" + kind; scene.add(o);
      }
    };
    // bank: the measured shape of its sides, if there is one (UPN_BANK, below): bank(s, k, d) is how far out on side s (-1, 1) the k-th line down is
    const fill = (d0, d1, L, R, FL, FR, bank = null) => {
      if (d1 - d0 < 1) return;
      const top = (d) => EMB(d) - 0.16, n = Math.max(1, Math.ceil((d1 - d0) / STEP)), dd = (i) => d0 + (i / n) * (d1 - d0);
      ribbon((i) => [P(dd(i), L(dd(i)), top(dd(i))), P(dd(i), R(dd(i)), top(dd(i)))], n, topMat);
      if (JOINED && d1 > CLY.platTo + 600) {                      // joined: gravel to the edge, as the UP North is (Steven, 2026-12-28), with grass coming through it near the edges (assets/verge.js); not on the bridges
        const G0 = Math.max(d0, CLY.platTo + 60), cuts = [G0, ...GAPS.filter(([a, b]) => b > G0 && a < d1).flatMap(([a, b, k]) => [a - 10.2 * Math.abs(k || 0) - 0.5, b + 10.2 * Math.abs(k || 0) + 0.5]), d1];
        for (let j = 0; j + 1 < cuts.length; j += 2) { const a = cuts[j], b = cuts[j + 1], m = Math.ceil((b - a) / STEP); if (b - a < 1) continue;
          for (const [E, s] of [[L, -1], [R, 1]]) VERGES.push(Array.from({ length: m + 1 }, (_, i) => { const d = a + (i / m) * (b - a), e = E(d), w = Math.min(5.2, Math.abs(e) - 3.7); return [P(d, e - s * w, top(d) + 0.03).toArray(), P(d, e, top(d) + 0.03).toArray(), d, w]; })); }
      }
      const clamp = (d) => Math.min(Math.max(d, d0), d1);
      const gaps = GAPS.filter(([a, b]) => EMB((a + b) / 2) > 0.6 && b + 40 > d0 && a - 40 < d1);
      const cut = (e, k, E) => e + k * E(e + k * E(e));            // where a bridge's end, skewed with its street, meets the edge E
      // the sides, broken at each bridge: the fill along each edge stops and starts again where the street crosses that edge
      const runsAt = (E) => { const r = [d0]; for (const [a, b, k] of gaps) r.push(clamp(cut(a, k, E)), clamp(cut(b, k, E))); r.push(d1); return r; };
      if (bank) bankSides(d0, d1, bank, runsAt, top); else for (const [E, F] of [[L, FL], [R, FR]]) {
        const rt = runsAt(E), rb = runsAt(F);
        for (let j = 0; j + 1 < rt.length; j += 2) {
          const lt = rt[j + 1] - rt[j], lb = rb[j + 1] - rb[j];
          if (lt < 0.5 && lb < 0.5) continue;
          const m = Math.max(1, Math.ceil(Math.max(lt, lb) / STEP)), mid = (rt[j] + rt[j + 1]) / 2, steep = Math.abs(F(mid) - E(mid)) < 0.6 * EMB(mid);
          ribbon((i) => { const t = rt[j] + (i / m) * lt, u = rb[j] + (i / m) * lb; return [P(t, E(t), top(t)), P(u, F(u), -0.1)]; }, m, steep ? wallMat : slopeMat);
        }
      }
      // across: the abutments facing each street (square to it), and the fill's ends where the strip stops at full height
      const face = (e, k) => {                                    // (down to the street where it dips under: DIPS)
        const lats = [FL, L, R, FR].map((E) => E(e)), ys = [-0.1, top(e), top(e), -0.1];
        if (bank) { const K = bank.fr.length; lats.length = ys.length = 0; for (let j = K - 1; j >= 0; j--) { lats.push(-bank(-1, j, e)); ys.push(top(e) - bank.fr[j] * (top(e) + 0.1)); } for (let j = 0; j < K; j++) { lats.push(bank(1, j, e)); ys.push(top(e) - bank.fr[j] * (top(e) + 0.1)); } }
        const low = (dd, lat) => { const p = at(dd, lat).p; return -0.1 - streetDip(p.x, p.z); };
        ribbon((i) => [P(clamp(e + k * lats[i]), lats[i], low(clamp(e + k * lats[i]), lats[i])), P(clamp(e + k * lats[i]), lats[i], ys[i])], lats.length - 1, wallMat);
      };
      for (const e of [d0, d1]) if (EMB(e) > 0.6 && !inGap(e)) face(e, 0);
      for (const [a, b, k] of gaps) {
        for (const e of [a, b]) if (e > d0 && e < d1) face(e, k);
        // the bridge: the deck's soffit and a plate girder along each edge, each running square to the street
        const m = Math.max(1, Math.ceil((b - a) / 2)), along = (E, f) => clamp(cut(a, k, E) + f * (b - a));
        if (along(L, 1) - along(L, 0) < 0.5 && along(R, 1) - along(R, 0) < 0.5) continue;
        ribbon((i) => { const t = along(L, i / m), u = along(R, i / m); return [P(t, L(t), EMB(t) - DECK), P(u, R(u), EMB(u) - DECK)]; }, m, soffitMat);
        for (const E of [L, R]) ribbon((i) => { const t = along(E, i / m), q = P(t, E(t), 0); return [P(t, E(t), EMB(t) - DECK), P(t, E(t), EMB(t) + (trackBy(q) ? -0.16 : PARAPET))]; }, m, girderMat);
      }
    };
    // (the corridor's ends at the river are walls: the Deering Bridge's piers stand there)
    const span = (cor) => { let a = cor.d0, b = cor.d0 + cor.len; while (a < b && EMB(a) < 0.05) a += STEP; while (b > a && EMB(b) < 0.05) b -= STEP; return [a, b]; };
    for (const cor of [SOUTH, NORTH_A, NORTH_B]) {
      const [a, b] = span(cor), s = (d) => d - cor.d0;
      // (in the south, wider on the east where CN's track runs beside ours, to take it: introEmb.beside)
      const wide = (d, edge, out) => { const c = cor === SOUTH && introEmb?.beside(d); return c ? edge + Math.max(0, c.lat + 3 + out - edge) * c.w : edge; };
      if (cor === NORTH_A) { fill(a, b, LOW.topL, LOW.topR, (d) => cor.latLAt(s(d)), (d) => cor.latRAt(s(d))); continue; }
      // (joined, north of Howard/Clark's platforms: only as wide as the Evanston film has it, a deck between its girders and grass slopes)
      const N1 = JOINED && cor === NORTH_B ? HC.stop + 24.5 : Infinity;
      if (N1 < b) {
        fill(N1, b, () => -5.05, () => 5.05, (d) => -5.05 - 1.15 * EMB(d), (d) => 5.05 + 1.15 * EMB(d));
        const cuts = [N1, ...GAPS.filter(([p, q]) => p > N1 && q < b).flatMap(([p, q]) => [p - 1, q + 1]), b];
        for (let j = 0; j + 1 < cuts.length; j += 2) for (const [e, f] of [[-16, -10], [10, 13]]) ribbon((i) => { const d = cuts[j] + i / 40 * (cuts[j + 1] - cuts[j]); return [P(d, e, 0.02), P(d, f, 0.02)]; }, 40, slopeMat);
      }
      if (N1 < Infinity && UPN_BANK) { const K = UPN_BANK.fr.length - 1; fill(a, N1, (d) => -UPN_BANK(-1, 0, d), (d) => UPN_BANK(1, 0, d), (d) => -UPN_BANK(-1, K, d), (d) => UPN_BANK(1, K, d), UPN_BANK); continue; }
      fill(a, Math.min(b, N1), (d) => Math.min(cor.latL + 0.9 * EMB(d), -10.2), (d) => wide(d, Math.max(cor.latRAt(s(d)) - 0.9 * EMB(d), Math.min(10.2, cor.latRAt(s(d)))), 0),
        () => cor.latL, (d) => wide(d, cor.latRAt(s(d)), 0.9 * EMB(d)));
    }
    // the UP Northwest's two tracks on their own fill beside ours, as they curve away west after Clybourn
    const nw = (d) => -12.5 - upnwAway(d - JOIN_D);
    fill(Math.max(JOIN_D, OGE, span(NORTH_A)[0]), UPNW_END, (d) => nw(d) - 3.5, (d) => Math.min(nw(d) + 3.5, -10.2), (d) => nw(d) - 3.5, (d) => Math.min(nw(d) + 3.5, -10.2));
    if (VERGES.length) scene.add(verge({ THREE, strips: VERGES }));
  }

  /* ---- the bridges over the Metra Electric (OVERS): the footbridges' concrete decks rise from each end to OVER_DECK over
          the tracks on slender piers (43rd's and 41st's with blue masts splaying out over the tracks, stays down to the
          deck's edges); the road bridges climb on walled ramps to a girder span over the railway ---- */
  {
    const std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.9, side: THREE.DoubleSide, ...extra });
    const conc = std(0xb7b8b2), soffit = std(0x8f918b, { emissive: 0x222320 }), asphalt = std(0x46494c, { roughness: 1 });
    const blue = std(0x4f8fce, { roughness: 0.45, metalness: 0.3 }), railing = std(0x8fa3ad, { roughness: 0.5, metalness: 0.4, transparent: true, opacity: 0.6 });
    const box = new THREE.BoxGeometry(1, 1, 1), UPV = new THREE.Vector3(0, 1, 0);
    const tube = (a, b, r, mat) => {
      const dir = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 8), mat);
      m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(UPV, dir.normalize()); scene.add(m);
    };
    const stays = [];
    for (const o of OVERS) {
      if (o.d === null) continue;
      const base = EMB(o.d), deck = base + OVER_DECK, W = OVER_W(o), TH = o.foot ? 0.8 : 1.4, RAMP = 95;
      let raw = o.pts.map((q) => V2(q.x, q.z));
      if (!o.foot) {                                              // the road's ramps, on along its line from each end
        const u = raw[1].clone().sub(raw[0]).normalize();
        raw = [raw[0].clone().addScaledVector(u, -RAMP), raw[0], raw[1], raw[1].clone().addScaledVector(u, RAMP)];
      }
      const P = [];                                               // every 2 m: point, distance along, direction
      for (let i = 1; i < raw.length; i++) {
        const a = raw[i - 1], b = raw[i], L = a.distanceTo(b), t = b.clone().sub(a).normalize(), s0 = P.length ? P[P.length - 1].s : 0;
        for (let k = P.length ? 1 : 0; k <= Math.ceil(L / 2); k++) { const f = Math.min(k * 2 / L, 1); P.push({ p: a.clone().lerp(b, f), s: s0 + f * L, t }); }
      }
      const L = P[P.length - 1].s, over = P.map((q) => !!nearRailway(q.p.x, q.p.y, 1));   // (has() gives a position, not true)
      const sA = P[over.indexOf(true)]?.s ?? L / 2, sB = P[over.lastIndexOf(true)]?.s ?? L / 2;
      const h = o.foot
        ? (s) => deck * Math.max(0, Math.min(1, sA > 10 ? s / (sA - 6) : 1, L - sB > 10 ? (L - s) / (L - sB - 6) : 1))
        : (s) => deck * smooth(s / RAMP) * (1 - smooth((s - (L - RAMP)) / RAMP));
      const at3 = (i, lat, y) => new THREE.Vector3(P[i].p.x - P[i].t.y * lat, y, P[i].p.y + P[i].t.x * lat);
      const near = P.map((q) => !!nearRailway(q.p.x, q.p.y, 4)), oA = P[near.indexOf(true)]?.s ?? sA, oB = P[near.lastIndexOf(true)]?.s ?? sB;
      const n = P.length - 1, H = P.map((q) => h(q.s)), open = P.map((q) => q.s >= oA && q.s <= oB);   // one span, first track to last (no wall dropping between tracks)
      ribbon((i) => [at3(i, -W, H[i] + 0.02), at3(i, W, H[i] + 0.02)], n, o.foot ? conc : asphalt);
      ribbon((i) => [at3(i, -W, Math.max(0, H[i] - TH)), at3(i, W, Math.max(0, H[i] - TH))], n, soffit);
      for (const lat of [-W, W]) {
        if (o.foot) {
          ribbon((i) => [at3(i, lat, Math.max(0, H[i] - TH)), at3(i, lat, H[i] + 0.25)], n, conc);
          ribbon((i) => [at3(i, lat * 0.98, H[i] + 0.25), at3(i, lat * 0.98, H[i] + 1.25)], n, railing);
        } else {
          ribbon((i) => [at3(i, lat, open[i] ? Math.max(0, H[i] - TH) : -0.1), at3(i, lat, H[i] + 0.02)], n, conc);
          // the parapet, in runs: open where a station's stair comes up onto the deck (o.gaps)
          const cut = (i) => (o.gaps || []).some(([x, z]) => { const q = at3(i, lat, 0); return Math.hypot(q.x - x, q.z - z) < 1.6; });
          for (let i0 = 0; i0 < n;) {
            while (i0 < n && cut(i0)) i0++;
            let i1 = i0; while (i1 < n && !cut(i1 + 1)) i1++;
            if (i1 > i0) ribbon((k) => [at3(i0 + k, lat, H[i0 + k] + 0.02), at3(i0 + k, lat, H[i0 + k] + 1.0)], i1 - i0, conc);
            i0 = i1 + 1;
          }
        }
      }
      if (o.endsOver) {                                           // where it ends over an island (27th's): a column down to the platform, 4 m short of its end
        const i = Math.max(0, n - 2), y0 = base + PLAT_UP, y1 = H[i] - TH;
        const m = new THREE.Mesh(box, conc); m.scale.set(0.7, y1 - y0, 0.7); m.position.set(P[i].p.x, (y0 + y1) / 2, P[i].p.y); scene.add(m);
      }
      if (o.foot) {                                               // piers every 20 m, none on the railway
        for (let i = 5; i < n - 3; i += 10) {
          const y = H[i] - TH;
          if (y < 1.5 || nearRailway(P[i].p.x, P[i].p.y, 1.5)) continue;
          const m = new THREE.Mesh(box, conc); m.scale.set(0.8, y, 0.8); m.position.set(P[i].p.x, y / 2, P[i].p.y); scene.add(m);
        }
      } else {                                                    // a pier wall each side of the railway, where the span begins and ends
        for (let i = 1; i <= n; i++) if (open[i] !== open[i - 1]) ribbon((k) => [at3(i, k ? W : -W, -0.1), at3(i, k ? W : -W, H[i] - TH)], 1, conc);
      }
      if (o.blue) {                                               // the masts: from each edge over the middle of the tracks, splaying out along and up
        const im = P.findIndex((q) => q.s >= (sA + sB) / 2), reach = 7;
        for (const sg of [-1, 1]) for (const e of [-1, 1]) {
          const j = Math.min(Math.max(im + e * reach, 0), n), foot = at3(im, sg * W, H[im] + 0.25), tip = at3(j, sg * (W + 2.6), H[j] + 7);
          tube(foot, tip, 0.22, blue);
          for (const k of [3, 6, 9]) { const q = at3(Math.min(Math.max(im + e * (reach + k), 0), n), sg * W, H[Math.min(Math.max(im + e * (reach + k), 0), n)] + 1.25); stays.push(tip.x, tip.y, tip.z, q.x, q.y, q.z); }
        }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(stays, 3));
    scene.add(new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x3f6f9f })));
  }

  // Trees, as instanced meshes: spots [{ x, z, h (its height), r (its crown's radius), c (0..1: which crown, which green) }].
  // A crown is a cluster of lumpy lobes (icosahedra, their corners pushed in and out), darker underneath and in the
  // gaps, lighter on top; three shapes, so neighbours differ. Each lobe is about a unit across the whole crown. detail:
  // the icosahedra's (0 for trees only ever seen from far off, a quarter of the faces).
  function plantTrees(spots, detail = 1) {
    if (!spots.length) return;
    const hash = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
    const crownShape = (seed) => {
      const lobes = [[0, 0, 0, 0.78], [0.5, 0.12, 0.18, 0.56], [-0.44, 0.06, -0.3, 0.58], [0.08, 0.42, -0.36, 0.5], [-0.16, 0.34, 0.46, 0.5]]
        .slice(0, 4 + (seed % 2)).map(([x, y, z, r], k) => [x + (hash(seed * 7 + k) - 0.5) * 0.2, y, z + (hash(seed * 7 + k + 0.5) - 0.5) * 0.2, r]);
      const pos = [], col = [];
      for (const [cx, cy, cz, r] of lobes) {
        const g = new THREE.IcosahedronGeometry(r, detail), a = g.attributes.position;
        for (let i = 0; i < a.count; i++) {
          const x = a.getX(i), y = a.getY(i), z = a.getZ(i), n = 1 + (hash(seed + x * 13.1 + y * 7.7 + z * 3.3) - 0.5) * 0.28;   // the same corner moves the same way
          const px = cx + x * n, py = cy + y * n * 0.9, pz = cz + z * n;
          pos.push(px, py, pz);
          const sh = 0.55 + 0.45 * Math.min(1, Math.max(0, (py + 0.6) / 1.3)) * (0.75 + 0.25 * Math.hypot(x, y, z) / r);   // underside and inner faces in shade
          col.push(sh, sh, sh);
        }
        g.dispose();
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
      g.computeVertexNormals();
      return g;
    };
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.3, 1, detail ? 7 : 5), new THREE.MeshStandardMaterial({ color: 0x5b4632, roughness: 1 }), spots.length);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true, roughness: 1, flatShading: true });
    const kinds = [0, 1, 2].map((v) => spots.filter((t) => Math.floor(t.c * 3) === v));
    const crowns = kinds.map((list, v) => new THREE.InstancedMesh(crownShape(v + 1), leafMat, Math.max(1, list.length)));
    const greens = [0x5a8a40, 0x6a9a4b, 0x4f7d3a, 0x77a352].map((c) => new THREE.Color(c));
    spots.forEach((t, i) => {
      dummy.position.set(t.x, t.h * 0.3, t.z); dummy.rotation.set(0, 0, 0); dummy.scale.set(1, t.h * 0.6, 1); dummy.updateMatrix(); trunk.setMatrixAt(i, dummy.matrix);
    });
    kinds.forEach((list, v) => list.forEach((t, j) => {
      dummy.position.set(t.x, t.h - t.r * 0.75, t.z); dummy.rotation.set(0, t.c * 37.7, 0); dummy.scale.set(t.r * 1.15, t.r * 0.95, t.r * 1.15); dummy.updateMatrix();
      crowns[v].setMatrixAt(j, dummy.matrix); crowns[v].setColorAt(j, greens[Math.floor(hash(t.c * 97) * 4)]);
    }));
    scene.add(trunk, ...crowns);
  }

  /* ---- trees on both sides of the Metra Electric from 47th to 27th (as in the aerials: strips of trees between the
          railway and the streets and Lake Shore Drive), kept off the footbridges and road bridges ---- */
  {
    const K47 = SOUTH_STOPS[3], K27 = SOUTH_STOPS[5], STEP = 6;
    const hash = (n) => { const x = Math.sin(n * 91.7 + 17.3) * 43758.5453; return x - Math.floor(x); };
    const spots = [];
    for (let d = K47.d + 60, i = 0; d < K27.d - 60; d += STEP, i++) for (const sg of [-1, 1]) for (let row = 0; row < 2; row++) {
      const k = i * 4 + (sg > 0 ? 2 : 0) + row;
      if (hash(k) < 0.3 || nearOver(d, 14)) continue;
      const lat = sg * (22.5 + row * 6 + hash(k + 0.5) * 4), dd = d + (hash(k + 0.7) - 0.5) * STEP;
      const p = at(dd, lat).p;
      spots.push({ x: p.x, z: p.z, h: 7 + hash(k + 0.9) * 7, r: 2.6 + hash(k + 0.3) * 2.2, c: hash(k + 0.1) });
    }
    if (!LOOK) plantTrees(spots);
    else {                                                         // leafy ones, on grass out to the last row
      scene.add(...LOOK.leafyTrees(spots));
      const grassMat = grain(flatMat({ color: 0x7c9a5f, side: THREE.DoubleSide, ...BELOW_RIVER }), "grass");
      const a = K47.d + 50, n = Math.ceil((K27.d - 50 - a) / 6), P = (i, lat) => at(a + i * 6, lat).p.setY(0.015);
      for (const sg of [-1, 1]) ribbon((i) => [P(i, sg * 20), P(i, sg * 36)], n, grassMat);
    }
  }

  /* ---- the opening's area, south of 59th (city.introArea: tools/build-intro-area.mjs): trees thick in its woods and
          scattered over its parks, along its residential streets, and wherever OpenStreetMap has one mapped; kept off
          streets, paths, buildings, water, the railway and the Obama Center's grounds (it has its own) ---- */
  const ownSpots = []; let LINE_LENS = new Map();
  if (city.introArea) {
    const [AW, AN, AE, AS] = city.introArea, inArea = (x, z) => x > AW && x < AE && z > AN && z < AS;
    const hash = (n) => { const x = Math.sin(n * 63.1 + 29.9) * 43758.5453; return x - Math.floor(x); };
    const CELL = 30, cell = (x, z) => Math.floor(x / CELL) * 100003 + Math.floor(z / CELL);
    const ways = new Map(), houses = new Map();                  // grids of street and path segments, and of buildings
    const into = (grid, x0, z0, x1, z1, item) => {
      for (let i = Math.floor(x0 / CELL); i <= Math.floor(x1 / CELL); i++) for (let j = Math.floor(z0 / CELL); j <= Math.floor(z1 / CELL); j++) {
        const k = i * 100003 + j; if (!grid.has(k)) grid.set(k, []); grid.get(k).push(item);
      }
    };
    for (const w of [...(city.roads || []), ...(city.paths || []).map((pa) => ({ ...pa, path: true }))]) for (let i = 0; i + 3 < w.p.length; i += 2) {
      const s = [w.p[i], w.p[i + 1], w.p[i + 2], w.p[i + 3], w.w / 2, !w.path && walked(w.w)];   // (and whether it has sidewalks)
      if (inArea(s[0], s[1]) || inArea(s[2], s[3])) into(ways, Math.min(s[0], s[2]) - 15, Math.min(s[1], s[3]) - 15, Math.max(s[0], s[2]) + 15, Math.max(s[1], s[3]) + 15, s);
    }
    for (const b of city.buildings) {
      if (!inArea(b.p[0], b.p[1])) continue;
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < b.p.length; i += 2) { x0 = Math.min(x0, b.p[i]); x1 = Math.max(x1, b.p[i]); z0 = Math.min(z0, b.p[i + 1]); z1 = Math.max(z1, b.p[i + 1]); }
      into(houses, x0 - 2, z0 - 2, x1 + 2, z1 + 2, b.p);
    }
    const wetPolys = city.water.filter((p) => inArea(p[0], p[1]) || p.length > 400);
    const OPC_SITE = obamaSite(city.origin);
    // (nor on the sites of the modelled projects, which plant their own trees: Soldier Field's decks stand 13.5 m up)
    const MODEL_SITES = [...soldierFieldSite(city.origin), ...halstedPointeSite(city.origin), ...foundryParkSite(city.origin),
      ...willisTowerSite(city.origin), ...prairieMaterialSite(city.origin), ...targetDivisionSite(city.origin), ...solsticeSite(city.origin),
      ...northMichigan875Site(city.origin), ...elizabeth410Site(city.origin),
      ...marcey1840Site(city.origin), ...saltShedSite(city.origin), ...northAveYardSite(city.origin), ...newCitySite(city.origin), ...lowLineSite(city.origin), ...ohioFeederSite(city.origin), ...northPortalSite(city.origin), ...project1901Site(city.origin), ...damenGreenLineSite(city.origin), ...malcolmXCollegeSite(city.origin), ...howardClarkSite(city.origin)];
    MODEL_SITES.push(...fifthThirdArenaSite(city.origin));                 // (assets/fifth-third-arena.js: the arena and its lots)
    MODEL_SITES.push(...station63rdSite(city.origin));                     // (assets/station-63rd.js: the embankment's top at 63rd St)
    MODEL_SITES.push(...woodlawnCentralSite(city.origin));                 // (assets/woodlawn-central.js: its ten sub areas)
    MODEL_SITES.push(...chicago700wSite(city.origin));                     // (assets/chicago-700w.js: Freedom Center North and its truck court)
    MODEL_SITES.push(fireStadium78Site(city.origin).flat());               // (assets/fire-stadium-78.js: the Fire stadium's construction site)
    if (casinoLot) MODEL_SITES.push(...casinoLot.sites);
    MODEL_SITES.push(...chicagoHalstedViaductsSite(city.origin));          // (none on or under the Halsted St and Chicago Ave decks)
    MODEL_SITES.push(...wells1010Site(city.origin));                       // (assets/wells-1010.js: 1010 S. Wells at Riverline)
    MODEL_SITES.push(...rooseveltCollectionSite(city.origin));             // (assets/roosevelt-collection.js: it plants its own trees)
    MODEL_SITES.push(riverCitySite(city.origin).flat());                   // (assets/river-city.js: its plinth's park and gardens)
    MODEL_SITES.push(...targetClarkSite(city.origin));                     // (assets/target-clark.js: its plaza's trees are its own)
    MODEL_SITES.push(...unionStationPowerPlantSite(city.origin));          // (assets/union-station-power-plant.js: the plant's parcel)
    MODEL_SITES.push(...rooseveltYardsSite(city.origin));                  // (assets/roosevelt-yards.js: no street trees in the yards)
    MODEL_SITES.push(...rooseveltRoadBridgeSite(city.origin));             // (assets/roosevelt-road-bridge.js: none on or under the deck)
    MODEL_SITES.push(...rockIslandLineSite(city.origin));                  // (assets/rock-island-line.js: nor on the track bed)
    MODEL_SITES.push(...oldPostOfficeSite(city.origin));                   // (assets/old-post-office.js)
    MODEL_SITES.push(...mccormickPlaceSite(city.origin));                  // (assets/mccormick-place.js)
    MODEL_SITES.push(...unionStationChicagoSite(city.origin));             // (assets/union-station-chicago.js)
    MODEL_SITES.push(...mccormickSquareSite(city.origin));                 // (assets/mccormick-square.js)
    MODEL_SITES.push(...ogilvie500WestMadisonSite(city.origin));           // (assets/ogilvie-500-west-madison.js)
    MODEL_SITES.push(...ogilvieEmbankmentSite(city.origin));               // (assets/ogilvie-embankment.js)
    MODEL_SITES.push(...howardClarkAreaSite(city.origin));                 // (assets/howard-clark-area.js: its buildings)
    MODEL_SITES.push(...chicagoHalstedAreaSite(city.origin));              // (assets/chicago-halsted-area.js: its buildings)
    MODEL_SITES.push(...cortlandStreetBridgeSite(city.origin));            // (assets/cortland-street-bridge.js: none on the deck)
    MODEL_SITES.push(...clybournStationHouseSite(city.origin));            // (assets/clybourn-station-house.js: none on the fill or the plaza)
    MODEL_SITES.push(...divisionOrleansSite(city.origin));                 // (assets/division-orleans.js: it plants its own street trees)
    MODEL_SITES.push(...divisionOrleansAreaSite(city.origin));             // (assets/division-orleans-area.js: its buildings)
    MODEL_SITES.push(...DISTANT.flatMap(([, , site]) => site(city.origin)).map((r) => (Array.isArray(r[0]) ? r.flat() : r)));   // (and the DISTANT models: they plant their own trees)
    // (a tree keeps off the sidewalks too, unless it's planted in the parkway between the curb and the sidewalk)
    const clear = (x, z, m, parkway = false) => {
      if (!inArea(x, z) || nearRailway(x, z, 8) || introEmb?.has(x, z, m) || inside(x, z, OPC_SITE) || MODEL_SITES.some((r) => inside(x, z, r))) return false;
      for (const [ax, az, bx, bz, hw, sw] of ways.get(cell(x, z)) || []) {
        const dx = bx - ax, dz = bz - az, L = dx * dx + dz * dz, f = L ? Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L)) : 0;
        const dist = Math.hypot(x - ax - f * dx, z - az - f * dz);
        if (dist < hw + m) return false;
        if (sw && dist < hw + SIDEWALK[1] + m && !(parkway && dist < hw + SIDEWALK[0] - m)) return false;
      }
      for (const p of houses.get(cell(x, z)) || []) if (inside(x, z, p)) return false;
      return !wetPolys.some((p) => inside(x, z, p));
    };
    const spots = [];
    const tree = (x, z, k, big = 1) => spots.push({ x, z, h: (7 + hash(k) * 7) * big, r: (2.4 + hash(k + 0.3) * 1.8) * big, c: hash(k + 0.1) });
    // within a polygon (a flat [x, z, ...] ring), on a jittered grid `step` apart, keeping a share of the spots
    const fill = (p, step, keep, m, k0, big) => {
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); z0 = Math.min(z0, p[i + 1]); z1 = Math.max(z1, p[i + 1]); }
      let k = k0;
      for (let x = x0; x < x1; x += step) for (let z = z0; z < z1; z += step) {
        k++;
        const px = x + (hash(k + 0.4) - 0.5) * step * 0.8, pz = z + (hash(k + 0.6) - 0.5) * step * 0.8;
        if (hash(k) < keep && inside(px, pz, p) && clear(px, pz, m)) tree(px, pz, k, big);
      }
    };
    (city.trees || []).forEach(([x, z], i) => { if (clear(x, z, 0.5)) tree(x, z, 10 + i); });
    (introEmb?.trees || []).forEach(([x, z, k]) => { if (clear(x, z, 0.5)) tree(x, z, k); });   // (ringing the Metra Electric's embankment)
    if (casinoLot) {                                               // (young ones; a group of their own, so they cast shadows: a group as long as the line doesn't)
      casinoLot.trees.forEach(([x, z], i) => tree(x, z, 8e6 + i, 0.75));
      if (LOOK) scene.add(...LOOK.leafyTrees(spots.splice(spots.length - casinoLot.trees.length)));
    }
    (city.woods || []).forEach((p, i) => fill(p, 9, 0.85, 1.5, 1e5 + i * 1e4, 1.1));
    city.parks.filter((p) => inArea(p[0], p[1])).forEach((p, i) => fill(p, 26, 0.4, 3, 2e6 + i * 1e4, 1));
    // along the residential streets, both sides, every 11 m or so, in the parkway between the curb and the sidewalk
    (city.avenues || []).forEach((w, i) => {
      for (let j = 0; j + 3 < w.p.length; j += 2) {
        const ax = w.p[j], az = w.p[j + 1], bx = w.p[j + 2], bz = w.p[j + 3], len = Math.hypot(bx - ax, bz - az);
        if (len < 4) continue;
        const nx = (bz - az) / len, nz = -(bx - ax) / len;
        for (let u = 5; u < len - 5; u += 11) for (const sg of [-1, 1]) {
          const k = 3e6 + i * 1e3 + j * 10 + u + (sg > 0 ? 0.5 : 0), off = w.w / 2 + SIDEWALK[0] / 2;
          const x = ax + (bx - ax) * u / len + sg * nx * off, z = az + (bz - az) * u / len + sg * nz * off;
          if (hash(k) < 0.75 && clear(x, z, 0.8, true)) tree(x, z, k, 0.95);
        }
      }
    });
    ownSpots.push(...spots);                                       // (for the joined ride's tools/make-backdrop.mjs)
    if (opts.facades?.trees) {                                      // joined: round 63rd St the South Chicago film's own trees, so the dissolve there doesn't move them
      const { trees, owned } = opts.facades, has = new Set(owned), mine = (x, z) => has.has(Math.floor(x / 20) + "," + Math.floor(z / 20));
      const keep = spots.filter((t) => !mine(t.x, t.z)); spots.length = 0; for (const t of keep) spots.push(t);
      for (const [x, z, h, r, c] of trees) spots.push({ x, z, h, r, c });
      // and round Howard/Clark the Evanston film's
      const line = opts.facades.lineTrees || [], byLine = new Set(line.map((q) => Math.floor(q[0] / 20) + "," + Math.floor(q[1] / 20)));
      for (const [x, z, h, r, c] of opts.facades.north) if (!nearRailway(x, z, 6) && !byLine.has(Math.floor(x / 20) + "," + Math.floor(z / 20))) spots.push({ x, z, h, r, c });
      // and those beside the UP North from Clybourn up, as they stood in the 2022 LiDAR (brag-output/2026-12-26-cab-ride-joined/tools/line-trees.py):
      // on the embankment's sides too, but clear of the tracks' bed, the platforms, the bridges and the modelled places. In lengths of 700 m, so those out of sight aren't drawn
      const lens = LINE_LENS = new Map(), stops = ALL.filter((S) => S.stop > CLY.stop - 200), LL = []; for (let d = CLY.stop - 400; d <= LENGTH + 200; d += 10) { const q = at(Math.min(d, LENGTH), 0).p; LL.push([d, q.x, q.z]); }
      for (const [x, z, h, r, c] of line) {
        let b = Infinity, k = 0; for (let i = 0; i < LL.length; i++) { const e = (LL[i][1] - x) ** 2 + (LL[i][2] - z) ** 2; if (e < b) { b = e; k = i; } }
        const d = LL[k][0], off = Math.sqrt(b), stop = stops.some((S) => d > S.platFrom - 8 && d < S.platTo + 40);
        if (off < (stop ? 15 : 10.5) + r * 0.5 || off < 24 && nearOver(d, 10) || MODEL_SITES.some((s) => inside(x, z, s))) continue;
        const L = Math.floor(d / 700) + (off < 45 ? "n" : "f"); if (!lens.has(L)) lens.set(L, []); lens.get(L).push({ x, z, h, r, c });
      }
      if (LOOK) for (const [k, list] of lens) scene.add(...LOOK.leafyTrees(list, k.endsWith("f")));
    }
    if (LOOK) {                                                    // (in full beside the railway, where the camera passes; a lighter kind beyond)
      const beside = (t) => nearRailway(t.x, t.z, 45);
      scene.add(...LOOK.leafyTrees(spots.filter(beside)), ...LOOK.leafyTrees(spots.filter((t) => !beside(t)), true));
    } else plantTrees(spots, 0);
  }
  /* ---- McCormick Place's undercroft (COVER): columns every 9 m along each side of the tracks and on the island ---- */
  if (COVER[0] < COVER[1]) {
    const colMat = new THREE.MeshStandardMaterial({ color: 0x9a9b95, roughness: 0.9 }), box = new THREE.BoxGeometry(0.9, COVER_UP, 0.9);
    const MP = SOUTH_STOPS[SOUTH_STOPS.length - 1], isl = MP.island ? MP.island.edges : null;
    for (let d = COVER[0] + 4; d < COVER[1] - 2; d += 9) {
      const lats = [SOUTH.latL + 1.2, SOUTH.latR - 1.2];         // (on the island, its canopy's posts, up to the ceiling: see ISLAND_UP)
      for (const lat of lats) { const m = new THREE.Mesh(box, colMat), q = at(d, lat).p; m.position.set(q.x, COVER_UP / 2, q.z); scene.add(m); }
    }
  }

  // (joined: what changes with the train's speed underground; see the bore)
  const SMEAR = { value: 0 }, SLOW = 54, fading = [];
  const fades = (mat) => { mat.transparent = true; fading.push(mat); return mat; };
  const faint = (mat) => { mat.transparent = true; staying.push(mat); return mat; }, staying = [];   // (the few that stay go half as strong, so that one passing isn't a blink)
  const streakMat = new THREE.MeshBasicMaterial({ color: 0xfff1d6, transparent: true, opacity: 0, depthWrite: false });
  const setSmear = (t) => {
    const perFrame = speedAt(t) / FPS, s = smooth((perFrame - 0.7) / 1.5);   // (metres a frame: from 8 mph, whole by 25)
    SMEAR.value = s; streakMat.opacity = 0.6 * s; streakMat.visible = s > 0.004;
    for (const m of staying) m.opacity = 1 - 0.55 * s;
    for (const m of fading) { m.opacity = 1 - s; m.visible = s < 0.996; m.depthWrite = s < 0.5; }
  };
  /* ---- our own overhead line, the whole way: a contact wire in the open,
          following the track down the ramps, and a rigid conductor rail hung
          from the roof underground (assumed, like the tunnel itself) ---- */
  {
    const WIRE_OUT = 5.7, WIRE_IN = 5.3;                          // contact height above the rail: open air, tunnel
    const wireUp = (d) => WIRE_OUT - (WIRE_OUT - WIRE_IN) *
      smooth((d - RAMP_START) / (PORTAL - RAMP_START)) * (1 - smooth((d - PORTAL2) / (RAMP_END - PORTAL2)));
    const wireAt = (d) => wireUp(d) + (BATTERY ? WIRE_RISE * smooth((d - (WIRE_END - 30)) / 30) : 0);   // (climbing to its anchor at WIRE_END)
    const wireCurve = (d0, d1, c) => {
      const pts = [], sd = sideFn(c);
      for (let d = d0; d < d1; d += 3) pts.push(at(d, sd(d), wireAt(d)).p);
      pts.push(at(d1, sd(d1), wireAt(d1)).p);
      lintWires.push({ name: "our overhead line", points: pts });
      return new THREE.CatmullRomCurve3(pts);
    };
    const copper = new THREE.MeshBasicMaterial({ color: 0x2c3030 });
    const railBar = new THREE.MeshStandardMaterial({ color: 0xaab2b4, roughness: 0.45, metalness: 0.6,
      emissive: 0xaab2b4, emissiveIntensity: 0.12 });
    for (const c of [(d) => railAt(0, d), (d) => railAt(1, d)]) {   // (over our two tracks)
      for (const [d0, d1] of [[0, PORTAL], [PORTAL2, WIRE_END]]) {
        scene.add(new THREE.Mesh(new THREE.TubeGeometry(wireCurve(d0, d1, c), Math.ceil((d1 - d0) / 3), 0.022, 5, false), copper));
      }
      scene.add(new THREE.Mesh(new THREE.TubeGeometry(wireCurve(PORTAL, PORTAL2, c), Math.ceil((PORTAL2 - PORTAL) / 3), 0.06, 6, false), railBar));
    }
    // An upright box from `lo` to `hi` above the rail (a hanger, a dropper or a post).
    const upright = (mesh, i, d, side, lo, hi) => {
      const q = at(d, sideFn(side)(d), (lo + hi) / 2);
      dummy.scale.set(1, hi - lo, 1); setInst(mesh, i, q.p, q.tan, bankAt(d)); dummy.scale.set(1, 1, 1);
    };
    // underground: a hanger from the roof (or a station's ceiling) to each conductor rail, between the lamps
    const BORE_ROOF = CY + Math.sqrt(R * R - OFF * OFF) - 0.05;
    const hang = [];
    for (let d = Math.ceil(PORTAL / LIGHT_EVERY) * LIGHT_EVERY + LIGHT_EVERY / 2; d < PORTAL2; d += LIGHT_EVERY) hang.push(d);
    const hangers = new THREE.InstancedMesh(new THREE.BoxGeometry(0.09, 1, 0.09), JOINED ? fades(steel.clone()) : steel, hang.length * 2);
    const clamps = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.16, 0.34),
      JOINED ? fades(new THREE.MeshStandardMaterial({ color: 0x7a3b2a, roughness: 0.7 })) : new THREE.MeshStandardMaterial({ color: 0x7a3b2a, roughness: 0.7 }), hang.length * 2);   // insulators
    // in the halls, from a steel beam across the tracks between the galleries' edges
    const inHall = (d) => STN.some((S) => S.hall && d > S.boxFrom + 2 && d < S.boxTo - 2 && !(d > S.bridge[0] - 1 && d < S.bridge[1] + 1));
    const hallBeams = hang.filter(inHall), xBeams = new THREE.InstancedMesh(new THREE.BoxGeometry(PLAT_OUT * 2, 0.22, 0.16), new THREE.MeshBasicMaterial({ color: 0xc9cfd0 }), hallBeams.length);   // painted light, like the hall's steel
    hallBeams.forEach((d, i) => place(xBeams, i, d, 0, GAL - 0.68));
    scene.add(xBeams);
    hang.forEach((d, i) => {
      const box = STN.find((S) => d > S.boxFrom && d < S.boxTo);
      const roof = !box ? BORE_ROOF : !box.hall ? CEIL : inHall(d) ? GAL - 0.79 : box.bridge && d > box.bridge[0] - 1 && d < box.bridge[1] + 1 ? GAL - 0.8 : WIRE_IN + 0.2;
      [-OFF, OFF].forEach((c, k) => {
        upright(hangers, i * 2 + k, d, c, WIRE_IN + 0.2, roof);
        place(clamps, i * 2 + k, d, c, WIRE_IN + 0.13);
      });
    });
    scene.add(hangers, clamps);
    // in the open, beyond the Metra Electric's gantries: a frame over our two tracks,
    // on posts beside the ramp walls until the ramp is deep enough to span wall to wall
    const frames = [];
    for (let d = RAMP_START + 30; d < PORTAL - 6; d += 30) frames.push(d);
    for (let d = PORTAL2 + 12; d < LENGTH && d <= WIRE_END + 1; d += 30) if (d < BRIDGE.d0 - 3 || d > BRIDGE.d1 + 3) frames.push(frameD(d));   // (none on the bridge; none past the wire's end)
    const LIFT = 1.0, POST = TRENCH + 0.25;                       // beam above the wire; posts just outside the walls
    const fBeams = new THREE.InstancedMesh(new THREE.BoxGeometry(POST * 2 + 0.3, 0.26, 0.26), steel, frames.length);
    const fPosts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.28, 1, 0.28), steel, frames.length * 2);
    const fDrops = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 1, 0.07), steel, frames.length * 2);
    frames.forEach((d, i) => {
      const h = wireAt(d), ground = -at(d).p.y + EMB(d);          // ground level (or the top of an embankment), measured from the rail
      const [pL, pR] = framePost(d);
      dummy.scale.set((pR - pL + 0.3) / (POST * 2 + 0.3), 1, 1); place(fBeams, i, d, (pL + pR) / 2, h + LIFT); dummy.scale.set(1, 1, 1);
      [pL, pR].forEach((lat, k) => {
        upright(fPosts, i * 2 + k, d, lat, Math.min(ground, h + LIFT - 0.01), h + LIFT);
        { const q = at(d, lat).p; COLUMNS.push({ x: q.x, z: q.z, r: 0.2 }); }   // (for the signs and the crowd)
        upright(fDrops, i * 2 + k, d, railAt(k, d), h + 0.02, h + LIFT);
      });
    });
    scene.add(fBeams, fPosts, fDrops);
  }

  /* ---- the Halsted St and Chicago Ave viaducts: the two streets meet on a deck right over the railway, each climbing to
          it between retaining walls and then on steel girders and open piers. They are the standalone model
          (model-library/chicago-halsted-viaducts/), since 2026-12-25: the film's own copy drew both streets 16 m wide, and
          the rebuilt ones are 23-33 m by Chicago Ave (Steven, from CDOT's December 2026 aerial photo; the 2022 LiDAR agrees).
          Its bus, bus stops, signals, street lights, the river bridges and the solid ramp's slanted end come with it; its
          rows of columns stand clear of the tracks it has from assets/low-line-route.js and of the overhead's posts here ---- */
  const VIA_DECK = 8.4;                                           // the deck's top above the ground
  {
    const framePosts = [];                                        // the overhead's frames' posts, every 30 m (see the overhead)
    for (let d = PORTAL2 + 12; d < LENGTH; d += 30) for (const lat of framePost(frameD(d))) framePosts.push(at(frameD(d), lat).p);
    const via = buildChicagoHalstedViaducts({ THREE, origin: city.origin, canvas: hiCanvas, framePosts, foot: 0.1 });
    scene.add(via);
    COLUMNS.push(...via.userData.columns);                        // (for the crowd and the signs)
  }

  /* ---- the ramps' retaining walls and the two portals ---- */
  const concrete = grain(new THREE.MeshStandardMaterial({ color: 0xa3a69f, roughness: 0.95, side: THREE.DoubleSide }), "concrete");
  // (both ramps' walls, headwalls and rings: the south-portal and north-portal models)
  // A wall across the line with the bore cut out of it, facing along the track.
  const boreWall = (d, halfW, bottom, top, mat, clipWorldY = null) => {
    const s = new THREE.Shape([V2(-halfW, bottom), V2(halfW, bottom), V2(halfW, top), V2(-halfW, top)]);
    const hole = new THREE.Path(); hole.absarc(0, CY, R - 0.02, 0, Math.PI * 2, true); s.holes.push(hole);
    const q = at(d);
    const g = new THREE.ShapeGeometry(s, 48);
    if (clipWorldY !== null) {
      const p = g.attributes.position, lim = clipWorldY - q.p.y;
      for (let i = 0; i < p.count; i++) if (p.getY(i) > lim) p.setY(i, lim);
    }
    const m = new THREE.Mesh(g, mat);
    m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m);
  };
  /* ---- the bore, in lengths between the portals and the station boxes ---- */
  // (joined, at 6x: the train covers up to 4 m a frame and the lamps are 9 m apart, so light and dark swapped nearly every frame,
  // a strong flicker (Star:Line, 2026-12-27). As it speeds up (SMEAR, 0 to 1, set in drawScene) the lamps run into a streak of light, their
  // pools into an even glow, and the ribs and hangers fade but for one every SLOW m; that, and a slow swell in the glow, still show the speed)
  const swell = (d) => 1 + 0.2 * Math.cos(2 * Math.PI * d / SLOW), POOL_MEAN = Math.sqrt(6 * Math.PI) / LIGHT_EVERY;
  const smeared = (mat, geo, even) => {                           // the vertex colours go over to `even` with SMEAR
    if (!JOINED) return mat;
    geo.setAttribute("colorEven", new THREE.BufferAttribute(even, 3));
    mat.onBeforeCompile = (sh) => { sh.uniforms.smear = SMEAR; sh.vertexShader = "attribute vec3 colorEven;\nuniform float smear;\n" + sh.vertexShader.replace("#include <color_vertex>", "#include <color_vertex>\n vColor.rgb = mix(vColor.rgb, colorEven, smear);"); };
    mat.customProgramCacheKey = () => "smeared"; return mat;
  };
  const bore = (d0, d1) => {
    const span = d1 - d0, TUB = Math.ceil(span / 1.3), RAD = 36;
    const curve = subCurve(d0, d1, 0, CY);
    const g = new THREE.TubeGeometry(curve, TUB, R, RAD, false);
    const colors = new Float32Array(g.attributes.position.count * 3);
    const pools = new Float32Array(g.attributes.position.count * 3);
    const evenC = new Float32Array(colors.length), evenP = new Float32Array(colors.length);
    for (let i = 0; i <= TUB; i++) {
      const d = d0 + (i / TUB) * span;
      const near = Math.abs(((d + LIGHT_EVERY / 2) % LIGHT_EVERY) - LIGHT_EVERY / 2);
      const pool = Math.exp(-(near * near) / 6);
      const spill = Math.exp(-(d - PORTAL) / 16) + Math.exp(-(PORTAL2 - d) / 16);   // daylight reaches a little way in at each end
      for (let j = 0; j <= RAD; j++) {
        const k = (i * (RAD + 1) + j) * 3;
        const ang = (j / RAD) * Math.PI * 2;
        // lamps on both walls, each lighting its own side
        const side = Math.pow(Math.max(0, Math.cos(ang - 2.85)), 2) + Math.pow(Math.max(0, Math.cos(ang - 0.3)), 2);
        const v = 0.2 + 0.7 * pool * side + 0.9 * spill;
        colors[k] = v; colors[k + 1] = v * 0.93; colors[k + 2] = v * 0.82;
        const e = 0.7 * POOL_MEAN * swell(d) * side + 0.9 * spill;
        evenC[k] = 0.2 + e; evenC[k + 1] = (0.2 + e) * 0.93; evenC[k + 2] = (0.2 + e) * 0.82; evenP[k] = e; evenP[k + 1] = e * 0.93; evenP[k + 2] = e * 0.82;
        pools[k] = v - 0.2; pools[k + 1] = (v - 0.2) * 0.93; pools[k + 2] = (v - 0.2) * 0.82;
      }
    }
    g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    scene.add(new THREE.Mesh(g, smeared(new THREE.MeshStandardMaterial({
      color: 0x8f9698, roughness: 0.92, metalness: 0, side: THREE.BackSide, vertexColors: true }), g, evenC)));
    // the lamp pools glow on their own, so add them again as an unlit, additive shell
    const shell = new THREE.TubeGeometry(curve, TUB, R - 0.02, RAD, false);
    shell.setAttribute("color", new THREE.BufferAttribute(pools, 3));
    scene.add(new THREE.Mesh(shell, smeared(new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide,
      transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }), shell, evenP)));
    const nRibs = Math.floor((span - 4) / RIB_EVERY);
    const ribGeo = new THREE.TorusGeometry(R - 0.06, 0.1, 6, 56), ribMat = new THREE.MeshStandardMaterial({ color: 0x454b4e, roughness: 0.9 });
    const stay = (i) => !JOINED || i % Math.round(SLOW / RIB_EVERY) === 0, all = Array.from({ length: Math.max(0, nRibs) }, (_, i) => i);
    for (const [list, mat] of [[all.filter(stay), JOINED ? faint(ribMat) : ribMat], [all.filter((i) => !stay(i)), JOINED && fades(ribMat.clone())]]) {
      if (!list.length) continue;
      const ribs = new THREE.InstancedMesh(ribGeo, mat, list.length);
      list.forEach((i, n) => place(ribs, n, d0 + 3 + i * RIB_EVERY, 0, CY));
      if (JOINED) ribs.renderOrder = 1;                           // (over the glow, as when it was all opaque)
      scene.add(ribs);
    }
    const first = Math.ceil(d0 / LIGHT_EVERY) * LIGHT_EVERY, nL = Math.max(0, Math.floor((d1 - first) / LIGHT_EVERY));
    const lamps = new THREE.InstancedMesh(new THREE.BoxGeometry(0.12, 0.24, 1.1),
      JOINED ? fades(new THREE.MeshBasicMaterial({ color: 0xfff1d6 })) : new THREE.MeshBasicMaterial({ color: 0xfff1d6 }), nL * 2);
    if (JOINED) for (const s of [-1, 1]) {
      const streak = new THREE.Mesh(new THREE.TubeGeometry(subCurve(d0 + 1, d1 - 1, s * (R - 0.42), CY + 1.55), Math.ceil(span / 3), 0.075, 5, false), streakMat); streak.renderOrder = 2; scene.add(streak);
    }
    for (let i = 0; i < nL; i++) {
      place(lamps, i * 2, first + i * LIGHT_EVERY, -(R - 0.42), CY + 1.55);
      place(lamps, i * 2 + 1, first + i * LIGHT_EVERY, R - 0.42, CY + 1.55);
    }
    scene.add(lamps);
  };
  {
    let from = PORTAL;
    for (const S of STN) { bore(from, S.boxFrom); from = S.boxTo; }
    bore(from, PORTAL2);
  }

  // A sign readable from both sides: two planes back to back (one plane drawn double-sided shows its text mirrored from
  // behind). `back` is the texture on the far side, where it differs: an exit sign's arrow points the other way there.
  const twoSided = (tex, w, h, back = tex) => {
    const g = new THREE.Group(), geo = new THREE.PlaneGeometry(w, h), far = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: back }));
    far.rotation.y = Math.PI;
    g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex })), far);
    g.userData.sign = { w, h };                                    // (for tools/scene-lint.mjs)
    return g;
  };
  /* ---- stations: a box with a platform each side, signs, and an exit ---- */
  const fitFont = (c, text, maxW, size, weightAndFamily) => {     // largest font up to `size` that fits maxW
    do { c.font = weightAndFamily.replace("%", size); size -= 4; } while (c.measureText(text).width > maxW && size > 20);
  };
  const textTexture = (w, h, draw) => {
    const [cv, c] = hiCanvas(w, h);
    draw(c);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };
  // self-lit surfaces: a station is bright whatever the headlights are doing
  const lit = (color, glow = 0.5) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, side: THREE.DoubleSide,
    emissive: color, emissiveIntensity: glow });
  const tile = lit(0xdfe4e3), floorMat = lit(0xb9bfc0, 0.42), ceilMat = lit(0x8f979a, 0.3), darkMat = lit(0x2b3033, 0.3), stepMat = lit(0x9aa1a3, 0.45);
  const yellow = new THREE.MeshBasicMaterial({ color: 0xf4c400, side: THREE.DoubleSide });
  const teal = new THREE.MeshBasicMaterial({ color: 0x15a3bb, side: THREE.DoubleSide });
  const glass = new THREE.MeshBasicMaterial({ color: 0xbfe3ea, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false });
  const handrail = new THREE.MeshBasicMaterial({ color: 0x59636a, side: THREE.DoubleSide });
  /* a metal picket fence across each platform's end, as at the South Chicago stops (Steven, 2026-12-27: "every station platform
     that does not have a fence at the end needs to have one"): from lateral la to lb at d. Drawn in one go by addFences() */
  const FENCE = [], FENCE_IN = 0.85;                              // it starts this far from the platform's edge: 8 ft from the track's middle (the linter's track-too-close)
  const endFence = (d, la, lb) => {
    const w = Math.abs(lb - la), box = (lat, up, sx, sy, sz) => { const q = at(d, lat, up), m = new THREE.Object3D(); m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); m.scale.set(sx, sy, sz); m.updateMatrix(); FENCE.push(m.matrix); };
    const n = Math.max(1, Math.round(w / 1.4)), k = Math.round(w / 0.15);
    for (let i = 0; i <= n; i++) box(la + (lb - la) * i / n, PLAT_UP + 0.56, 0.06, 1.12, 0.06);
    for (const [y, h] of [[0.14, 0.035], [0.98, 0.035], [1.12, 0.055]]) box((la + lb) / 2, PLAT_UP + y, w, h, 0.045);
    for (let i = 1; i < k; i++) box(la + (lb - la) * i / k, PLAT_UP + 0.56, 0.018, 0.84, 0.018);
  };
  const addFences = () => {
    const m = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0x3c4347, roughness: 0.55, metalness: 0.35 }), FENCE.length);
    FENCE.forEach((x, i) => m.setMatrixAt(i, x)); m.castShadow = true; m.frustumCulled = false; scene.add(m);
  };
  const daylight = new THREE.MeshBasicMaterial({ color: 0xfdfaf0, side: THREE.DoubleSide });
  const fitting = new THREE.MeshBasicMaterial({ color: 0xfffaf0 });

  /* ---- a hall (see HALLS): galleries and the bridge between them, the vault with its ribs and lights, and a
          glazed screen, lit from behind, at each end above the tunnel mouth ---- */
  const white = lit(0xeef0ee, 0.55);
  const repeatTex = (w, h, draw, rx, ry) => { const t = textTexture(w, h, draw); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); return t; };
  // the vault's panels: aluminium slats, 3.2 m along by 1/22 of the way across, with dark joints
  const vaultMat = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, map: repeatTex(256, 256, (c) => {
    c.fillStyle = "#c9cdcc"; c.fillRect(0, 0, 256, 256);
    c.fillStyle = "#b1b6b5"; for (let y = 0; y < 256; y += 16) c.fillRect(0, y, 256, 5);
    c.fillStyle = "#7d8486"; c.fillRect(0, 0, 256, 6); c.fillRect(0, 0, 6, 256);
  }, 1 / 3.2, 22) });
  // shopfronts and ticket windows along the back of each gallery, 6 m to a bay
  const shopMat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, map: repeatTex(512, 384, (c) => {
    c.fillStyle = "#3b4246"; c.fillRect(0, 0, 512, 384);
    c.fillStyle = "#15a3bb"; c.fillRect(0, 70, 512, 34);
    const g = c.createLinearGradient(0, 120, 0, 384); g.addColorStop(0, "#fff3dc"); g.addColorStop(1, "#e8d2b0");
    c.fillStyle = g; for (const x of [16, 180, 344]) c.fillRect(x, 120, 152, 264);
  }, 1 / 6, 1) });
  const starCore = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const starGlow = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: false,
    map: textTexture(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,250,235,0.9)"); g.addColorStop(0.25, "rgba(255,245,225,0.35)"); g.addColorStop(1, "rgba(255,245,225,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }) });
  // A surface over the alignment from d0 to d1, every `step` metres: pt(d, v) -> [side, up] for v from 0 to 1 in nv steps.
  // Its uv: metres along, and v; its vertex colours (if `shade`): shade(d, v).
  const surface = (d0, d1, step, nv, pt, mat, shade = null) => {
    const nd = Math.max(1, Math.ceil((d1 - d0) / step)), pos = [], uv = [], col = [], idx = [];
    for (let i = 0; i <= nd; i++) {
      const d = d0 + (i / nd) * (d1 - d0);
      for (let j = 0; j <= nv; j++) {
        const v = j / nv, [side, up] = pt(d, v), p = at(d, side, up).p;
        pos.push(p.x, p.y, p.z); uv.push(d - d0, v);
        if (shade) { const k = shade(d, v); col.push(k, k * 0.985, k * 0.96); }
        if (i < nd && j < nv) { const k = i * (nv + 1) + j; idx.push(k, k + nv + 1, k + 1, k + 1, k + nv + 1, k + nv + 2); }
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    if (shade) g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, mat));
  };
  const tube = (pts, r, mat) => scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), pts.length * 3, r, 8, false), mat));
  const ribMat = new THREE.MeshBasicMaterial({ color: 0xf2f4f3 }), latticeMat = new THREE.MeshBasicMaterial({ color: 0xb4babb });
  function hall(S) {
    const F = S.boxFrom, T = S.boxTo, L0 = S.stop + 17 + S.stairRun, [B0, B1] = S.bridge;
    // the galleries: a floor out to the shopfronts, a white edge beam, and a glass balustrade, open where the stairs
    // come up and where the bridge leaves
    const spans = [[F, L0], [L0 + 1.5, B0], [B1, T]];
    for (const sg of [-1, 1]) {
      along(F, T, sg * PLAT_OUT, GAL, sg * HALL, GAL, floorMat);
      along(F, T, sg * (PLAT_OUT - 0.04), GAL - 0.7, sg * (PLAT_OUT - 0.04), GAL + 0.02, white);
      for (const [a, b] of spans) {
        along(a, b, sg * (PLAT_OUT + 0.15), GAL, sg * (PLAT_OUT + 0.15), GAL + 1.1, glass);
        along(a, b, sg * (PLAT_OUT + 0.15), GAL + 1.06, sg * (PLAT_OUT + 0.15), GAL + 1.16, handrail);
      }
      surface(F, T, 3, 1, (d, v) => [sg * HALL, GAL + v * (SPRING - GAL)], shopMat);
    }
    // the bridge over the tracks: deck, white soffit and faces, glass balustrades
    along(B0, B1, -PLAT_OUT, GAL, PLAT_OUT, GAL, floorMat);
    along(B0, B1, -PLAT_OUT, GAL - 0.8, PLAT_OUT, GAL - 0.8, white);
    for (const d of [B0, B1]) {
      ribbon((i) => [at(d, (i * 2 - 1) * PLAT_OUT, GAL - 0.8).p, at(d, (i * 2 - 1) * PLAT_OUT, GAL + 0.02).p], 1, white);
      ribbon((i) => [at(d, (i * 2 - 1) * PLAT_OUT, GAL).p, at(d, (i * 2 - 1) * PLAT_OUT, GAL + 1.1).p], 1, glass);
      ribbon((i) => [at(d, (i * 2 - 1) * PLAT_OUT, GAL + 1.06).p, at(d, (i * 2 - 1) * PLAT_OUT, GAL + 1.16).p], 1, handrail);
    }
    // the vault, brighter toward the crown and darker in the sag between ribs
    const NV = 48, vx = (v) => (v * 2 - 1) * HALL;
    surface(F, T, 1, NV, (d, v) => [vx(v), vaultY(S, vx(v), d)], vaultMat, (d, v) => {
      const a = Math.abs(v * 2 - 1), s = Math.sin(Math.PI * (d - F) / S.bay);
      return 0.5 + 0.26 * (1 - a) - 0.14 * s * s;
    });
    // a white arch rib at each end of every bay, down the back wall to the gallery floor, and between them a
    // lattice of thinner ribs from the springing to the crown
    const bays = Math.round((T - F) / S.bay);
    for (let k = 0; k <= bays; k++) {
      const d = F + k * S.bay, pts = [at(d, -(HALL - 0.35), GAL).p];
      for (let i = 0; i <= 40; i++) { const x = -(HALL - 0.35) + (i / 40) * 2 * (HALL - 0.35); pts.push(at(d, x, vaultY(S, x, d) - 0.3).p); }
      pts.push(at(d, HALL - 0.35, GAL).p);
      tube(pts, 0.42, ribMat);
      if (k === bays) break;
      for (const sg of [-1, 1]) for (const end of [0, 1]) {
        const lat = [];
        for (let i = 0; i <= 16; i++) {
          const t = i / 16, dd = d + (end ? S.bay * (1 - t / 2) : S.bay * t / 2), x = sg * HALL * (1 - t);
          lat.push(at(dd, x, vaultY(S, x, dd) - 0.12).p);
        }
        tube(lat, 0.07, latticeMat);
      }
    }
    // downlights scattered over the vault in staggered rows, each a bright point with a soft glow
    const stars = [];
    for (let k = 0; k < bays; k++) [0.25, 0.5, 0.75].forEach((f, r) => {
      for (let x = -HALL + 2 + (r === 1 ? 1.6 : 0); x < HALL - 1.8; x += 3.2) stars.push([F + (k + f) * S.bay, x]);
    });
    const cores = new THREE.InstancedMesh(new THREE.BoxGeometry(0.2, 0.05, 0.2), starCore, stars.length);
    const glows = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.0, 1.0), starGlow, stars.length);
    stars.forEach(([d, x], i) => {
      const y = vaultY(S, x, d);
      place(cores, i, d, x, y - 0.1);
      const q = at(d, x, y - 0.14);
      dummy.position.copy(q.p); dummy.lookAt(q.p.clone().add(q.tan)); dummy.rotateX(Math.PI / 2); dummy.updateMatrix(); glows.setMatrixAt(i, dummy.matrix);
    });
    scene.add(cores, glows);
    // each end: a wall across the hall up to the vault, the tunnel mouth in its foot, tiled to the galleries and
    // glazed above them, with the station's name across the glass (`back`: the end behind an arriving train)
    const YT = CROWN + 0.3, W = 2048, ppm = W / (2 * HALL), H = Math.round((YT + 0.14) * ppm);
    const px = (y) => H - (y + 0.14) * ppm;
    const screen = textTexture(W, H, (c) => {
      c.fillStyle = "#dfe4e3"; c.fillRect(0, 0, W, H);
      c.fillStyle = "#15a3bb"; c.fillRect(0, px(2.75), W, 0.5 * ppm);
      const g = c.createLinearGradient(0, px(YT), 0, px(GAL));
      g.addColorStop(0, "#d6e3ee"); g.addColorStop(0.6, "#efe6e0"); g.addColorStop(1, "#f7d9bf");
      c.fillStyle = g; c.fillRect(0, px(YT), W, px(GAL) - px(YT));
      c.fillStyle = "#6b7478";
      for (let i = 0, x = 0; x <= HALL; i++, x += 1.3) for (const sx of [-x, x]) { const w = i % 3 ? 3 : 8; c.fillRect((sx + HALL) * ppm - w / 2, px(YT), w, px(GAL) - px(YT)); }
      for (let i = 1, y = GAL + 1.45; y < YT; i++, y += 1.45) { const w = i % 3 ? 3 : 7; c.fillRect(0, px(y) - w / 2, W, w); }
      c.fillStyle = "#2b3135"; c.textAlign = "center"; c.textBaseline = "middle";
      const name = S.name.toUpperCase();
      fitFont(c, name, 14 * ppm, 1.5 * ppm, "700 %px Helvetica, Arial, sans-serif"); c.fillText(name, W / 2, px(GAL + 5.0));
      c.fillStyle = "#0B7285"; c.fillRect(W / 2 - 4.5 * ppm, px(GAL + 8.2), 9 * ppm, 1.6 * ppm);
      c.fillStyle = "#fff"; c.font = `italic 700 ${0.9 * ppm}px Helvetica, Arial, sans-serif`; c.fillText("CrossTowner", W / 2, px(GAL + 7.4));
      c.fillStyle = "#eef0ee"; c.fillRect(0, px(GAL), W, 0.7 * ppm);
    });
    screen.repeat.set(1 / (2 * HALL), 1 / (YT + 0.14)); screen.offset.set(0.5, 0.14 / (YT + 0.14));
    const screenMat = new THREE.MeshBasicMaterial({ map: screen, side: THREE.DoubleSide });
    for (const [d, back] of [[F, true], [T, false]]) {
      const sh = new THREE.Shape([V2(-HALL, -0.14), V2(HALL, -0.14)]);
      for (let i = 0; i <= 48; i++) { const x = HALL - (i / 48) * 2 * HALL; sh.lineTo(x, vaultY(S, x, d) + 0.05); }
      const hole = new THREE.Path(); hole.absarc(0, CY, R - 0.02, 0, Math.PI * 2, true); sh.holes.push(hole);
      const q = at(d), m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 48), screenMat);
      m.position.copy(q.p); m.lookAt(back ? q.p.clone().add(q.tan) : q.p.clone().sub(q.tan)); scene.add(m);
    }
  }
  // opts.kit (on; index.html?nokit leaves it out): textured side walls and benches in these stations (model-library/underground-station-kit)
  const KIT = !!opts.kit, KIT_TOP = 6.0, hung = [];
  STN.forEach((S) => {
    const F = S.boxFrom, T = S.boxTo, WALL = S.hall ? GAL : CEIL;
    for (const sg of [-1, 1]) {
      if (!KIT) along(F, T, sg * PLAT_OUT, PLAT_UP, sg * PLAT_OUT, WALL, tile);               // side wall
      else if (WALL > KIT_TOP) along(F, T, sg * PLAT_OUT, KIT_TOP, sg * PLAT_OUT, WALL, tile);   // (the kit's wall up to KIT_TOP)
      along(F, T, sg * PLAT_IN, PLAT_UP, sg * PLAT_OUT, PLAT_UP, floorMat);                   // platform
      along(F, T, sg * PLAT_IN, -0.12, sg * PLAT_IN, PLAT_UP, darkMat);                       // platform face
      along(F, T, sg * (PLAT_IN + 0.08), PLAT_UP + 0.012, sg * (PLAT_IN + 0.68), PLAT_UP + 0.012, yellow);   // tactile edge
      along(F, T, sg * (PLAT_OUT - 0.018), 2.25, sg * (PLAT_OUT - 0.018), 2.75, teal);          // CrossTowner-teal band
    }
    // The platforms are hollow: close them at each end, or a train in the tunnel sees under them.
    for (const d of [F + 0.04, T - 0.04]) {
      for (const sg of [-1, 1]) ribbon((i) => [at(d, sg * (i ? PLAT_OUT : PLAT_IN), -0.14).p, at(d, sg * (i ? PLAT_OUT : PLAT_IN), PLAT_UP).p], 1, darkMat);
      for (const sg of [-1, 1]) endFence(d + (d < (F + T) / 2 ? 0.2 : -0.2), sg * (PLAT_IN + FENCE_IN), sg * (PLAT_OUT - 0.06));
    }
    if (S.hall) hall(S);
    else {
      along(F, T, -PLAT_OUT, CEIL, PLAT_OUT, CEIL, ceilMat);
      boreWall(F, PLAT_OUT, -0.14, CEIL, tile);
      boreWall(T, PLAT_OUT, -0.14, CEIL, tile);
      // The bore's crown is higher than the station's ceiling: close it at each end, or a train in the tunnel sees over the ceiling to the street.
      for (const d of [F + 0.04, T - 0.04]) ribbon((i) => [at(d, (i ? 1 : -1) * (R + 0.4), CEIL - 0.03).p, at(d, (i ? 1 : -1) * (R + 0.4), CY + R + 0.8).p], 1, ceilMat);
      // light fittings over each platform and between the tracks
      for (const [side, w] of [[-5.2, 0.5], [5.2, 0.5], [0, 0.3]]) {
        const n = Math.floor((T - F - 4) / 4);
        const m = new THREE.InstancedMesh(new THREE.BoxGeometry(w, 0.07, 2.6), fitting, n);
        for (let i = 0; i < n; i++) place(m, i, F + 3 + i * 4, side, CEIL - 0.06);
        scene.add(m);
      }
    }
    const nameTex = textTexture(1024, 256, (c) => {
      c.fillStyle = "#0B7285"; c.fillRect(0, 0, 1024, 256);
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
      fitFont(c, S.name, 940, 150, "700 %px Helvetica, Arial, sans-serif"); c.fillText(S.name, 512, 134);
    });
    const exitTexture = (left) => textTexture(1024, 256, (c) => {   // arrow up and to the right, or (left) up and to the left
      c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 1024, 256);
      c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "left";
      const tx = left ? 330 : 60;
      c.font = "700 130px Helvetica, Arial, sans-serif"; c.fillText("Exit", tx, 100);
      fitFont(c, S.exitTo, 640, 58, "500 %px Helvetica, Arial, sans-serif"); c.fillText(S.exitTo, tx + 2, 200);
      const ax = (x) => left ? 1024 - x : x;
      c.strokeStyle = "#fff"; c.lineWidth = 26; c.lineCap = "round"; c.lineJoin = "round";
      c.beginPath(); c.moveTo(ax(760), 200); c.lineTo(ax(900), 60); c.moveTo(ax(790), 60); c.lineTo(ax(900), 60); c.lineTo(ax(900), 170); c.stroke();
    });
    const exitRight = exitTexture(false), exitLeft = exitTexture(true);
    const board = (tex, w, h, d, side, up, face, back) => {     // face: "train" (toward arriving trains) or "track"
      const q = at(d, side, up);
      const m = twoSided(tex, w, h, back);
      m.position.copy(q.p);
      m.lookAt(face === "train" ? q.p.clone().sub(q.tan) : q.p.clone().addScaledVector(q.right, side > 0 ? -1 : 1));
      scene.add(m);
    };
    for (let d = S.platFrom + 6; d < S.platTo; d += 15) for (const sg of [-1, 1]) board(nameTex, 2.9, 0.72, d, sg * (PLAT_OUT - 0.06), 2.5, "track");
    // and one each side hung across the platform for arriving trains: over its back half, clear of the edge, on rods from the ceiling
    for (const [d, sg] of [[S.platFrom + 20, S.our], [S.platFrom + 35, -S.our]]) {   // (the far one clear of the painting seen while stopped)
      board(nameTex, 3.0, 0.75, d, sg * 7.0, 4.6, "train");
      // (in a hall: from an arm off the wall below the gallery)
      const top = S.hall ? 5.6 : CEIL, foot = 4.975 + Math.abs(Math.tan(bankAt(d))) * 1.4 + 0.005;   // (the board hangs level: on a canted track its top edge is off the rods' line)
      for (const lat of [5.8, 8.2]) { const q = at(d, sg * lat, (foot + top) / 2), m = new THREE.Mesh(new THREE.BoxGeometry(0.04, top - foot, 0.04), handrail); m.position.copy(q.p); scene.add(m); }   // (from its top edge, not into it)
      if (S.hall) along(d - 0.03, d + 0.03, sg * 5.75, top, sg * PLAT_OUT, top, handrail, 1);
    }

    // The exits: a stair up from each platform to the street, against the
    // wall, just ahead of where the cab stops.
    // (In a hall the stair comes up onto the gallery.)
    const EX0 = S.stop + 17, RUN = S.stairRun || 11.5, STEPS = 26, IN = 6.1, OUT = PLAT_OUT - 0.1;
    const TOP = S.exitTop ?? CEIL + 0.6, rise = (TOP - PLAT_UP) / STEPS, going = RUN / STEPS;
    for (const sg of [1, -1]) {
      const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(OUT - IN, rise, going), stepMat, STEPS);
      for (let i = 0; i < STEPS; i++) place(steps, i, EX0 + (i + 0.5) * going, sg * (IN + OUT) / 2, PLAT_UP + (i + 0.5) * rise);
      scene.add(steps);
      const slope = (lo, hi, mat) => ribbon((i) => {       // a sloped strip beside the stair, on the platform side
        const d = EX0 + i * RUN, y = PLAT_UP + i * (TOP - PLAT_UP);
        return [at(d, sg * IN, y + lo).p, at(d, sg * IN, y + hi).p];
      }, 1, mat);
      slope(0, 1.0, glass); slope(1.0, 1.08, handrail);
      // the opening in the ceiling above the stair, bright with daylight from the street
      if (!S.hall) along(EX0 + RUN * 0.42, EX0 + RUN + 1.5, sg * IN, CEIL - 0.03, sg * OUT, CEIL - 0.03, daylight, 20);
      else {                                                       // the landing at the top, open to the gallery
        along(EX0 + RUN, EX0 + RUN + 1.5, sg * IN, TOP, sg * PLAT_OUT, TOP, floorMat, 1);
        along(EX0 + RUN, EX0 + RUN + 1.5, sg * IN, TOP, sg * IN, TOP + 1.1, glass, 1);
      }
      // a wall behind the top of the stair, and the signs: each arrow points up the stair,
      // which from the track is to the left on the right-hand wall and to the right on the left-hand one
      ribbon((i) => [at(EX0 + RUN + 1.5, sg * (i ? OUT : IN), PLAT_UP).p, at(EX0 + RUN + 1.5, sg * (i ? OUT : IN), WALL).p], 1, tile);
      if (S.hall) ribbon((i) => [at(EX0 + RUN + 1.5, sg * (i ? PLAT_OUT : IN), TOP).p, at(EX0 + RUN + 1.5, sg * (i ? PLAT_OUT : IN), TOP + 1.1).p], 1, glass);
      board(sg > 0 ? exitRight : exitLeft, 2.4, 0.6, EX0 - 1.2, sg * ((IN + OUT) / 2 - 0.2), 4.05, "train", sg > 0 ? exitLeft : exitRight);
      board(sg > 0 ? exitLeft : exitRight, 2.4, 0.6, EX0 - 9, sg * (PLAT_OUT - 0.07), 2.5, "track", sg > 0 ? exitRight : exitLeft);
    }

    // An easter egg: paintings from the Art Institute of Chicago (public domain), up to three on each wall, hung above
    // the teal band in dark frames with a small label under each. Monet's train at Gare Saint-Lazare greets the
    // first station in the tunnel.
    if (art) {
      const HANG = [[[0, 2, 5], [1, 8]], [[3, 6, 4], [7, 9]], [[12, 10, 13], [14, 11]], [[15, 16, 17], []]];   // per station: the train's platform's wall (the left), the far wall
      const frameMat = new THREE.MeshBasicMaterial({ color: 0x1d1814, side: THREE.DoubleSide }), matMat = new THREE.MeshBasicMaterial({ color: 0xe9e4d8, side: THREE.DoubleSide });
      const panel = (mat, w, h, d, side, up) => {
        const q = at(d, side, up), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
        m.position.copy(q.p); m.lookAt(q.p.clone().addScaledVector(q.right, side > 0 ? -1 : 1)); scene.add(m);
      };
      const si = STN.indexOf(S), UP = 3.3;                         // centre height: over the teal band, between the name boards along the wall
      [S.our, -S.our].forEach((sg, k) => {
        // midway between the name boards on the wall (every 15 m from S.platFrom + 6). The platform's wall: on the stretch the
        // cab sees slowing in; the far wall: one there too, and one across the tracks 10 to 15 m ahead of where the cab stops,
        // the nearest stretch of it in view while the train stands
        const list = (HANG[si] || [[], []])[k], spots = !k ? [S.platFrom + 58.5, S.platFrom + 73.5, S.platFrom + 88.5] : [S.platFrom + 88.5, S.platFrom + 121];
        list.forEach((ai, j) => {
          const a = art[ai];
          if (!a) return;
          const h = a.aspect >= 1 ? Math.min(2.4, 4.6 / a.aspect) : 2.4, w = h * a.aspect, d = spots[j];
          const tex = new THREE.Texture(a.img); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.needsUpdate = true;
          hung.push({ S, sg, d, w: w + 0.5 });
          panel(frameMat, w + 0.5, h + 0.5, d, sg * (PLAT_OUT - 0.03), UP);                           // the frame...
          panel(matMat, w + 0.34, h + 0.34, d, sg * (PLAT_OUT - 0.04), UP);                           // ...its mat...
          panel(new THREE.MeshBasicMaterial({ map: tex, color: 0xeeeeee, toneMapped: false, side: THREE.DoubleSide }), w, h, d, sg * (PLAT_OUT - 0.05), UP);
          const label = textTexture(1024, 96, (c) => {                                               // ...and its label
            c.fillStyle = "#f4f1ea"; c.fillRect(0, 0, 1024, 96); c.fillStyle = "#222"; c.textBaseline = "middle";
            fitFont(c, `${a.artist}, ${a.title}, ${a.date}`, 980, 36, "600 %px Helvetica, Arial, sans-serif"); c.fillText(`${a.artist}, ${a.title}, ${a.date}`, 22, 34);
            c.fillStyle = "#666"; c.font = "500 26px Helvetica, Arial, sans-serif"; c.fillText("Art Institute of Chicago", 22, 72);
          });
          panel(new THREE.MeshBasicMaterial({ map: label, side: THREE.DoubleSide }), 1.4, 0.13, d, sg * (PLAT_OUT - 0.04), UP - h / 2 - 0.42);
        });
      });
    }
    if (KIT) scene.add(buildStationWalls({ THREE, at, from: F, to: T, wall: PLAT_OUT, floor: PLAT_UP, top: KIT_TOP, boards: S.platFrom + 6,
      paintings: hung.filter((a) => a.S === S), accent: KIT_ACCENTS[S.name] }));
  });

  /* ---- the open-air stations on the surface (all assumed but their positions). A platform each side
          with a canopy, and a stair from each up to the street above: at Chicago/Halsted they run on under
          the Halsted St viaduct, the stairs coming up on its sidewalk a few steps from the corner of
          Chicago Ave and Halsted St; at 18th they end under the East 18th St footbridge, the stairs coming
          up onto its span. stair: { reach(side), where a line `side` metres out meets the near edge of
          the street above, and top, its height } ---- */
  // a station's name board, and its exit signs (an arrow up and to the right, or, left, up and to the left; down a stair,
  // the arrow points down)
  const stationName = (S) => textTexture(1024, 256, (c) => {
    c.fillStyle = "#0B7285"; c.fillRect(0, 0, 1024, 256);
    c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
    fitFont(c, S.name, 940, 150, "700 %px Helvetica, Arial, sans-serif"); c.fillText(S.name, 512, 134);
  });
  const exitSign = (S, left, down) => textTexture(1024, 256, (c) => {
    c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 1024, 256);
    c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "left";
    const tx = left ? 330 : 60;
    c.font = "700 130px Helvetica, Arial, sans-serif"; c.fillText("Exit", tx, 100);
    fitFont(c, S.exitTo, 640, 58, "500 %px Helvetica, Arial, sans-serif"); c.fillText(S.exitTo, tx + 2, 200);
    const ax = (x) => left ? 1024 - x : x, ay = (y) => down ? 260 - y : y;
    c.strokeStyle = "#fff"; c.lineWidth = 26; c.lineCap = "round"; c.lineJoin = "round";
    c.beginPath(); c.moveTo(ax(760), ay(200)); c.lineTo(ax(900), ay(60)); c.moveTo(ax(790), ay(60)); c.lineTo(ax(900), ay(60)); c.lineTo(ax(900), ay(170)); c.stroke();
  });
  const openStation = (S, stair) => {
    const F = S.platFrom, T = S.platTo, OUT = PLAT_OUT, IN = 6.1;
    const std = (color, rough = 0.95) => new THREE.MeshStandardMaterial({ color, roughness: rough, side: THREE.DoubleSide });
    const conc = grain(std(0xb4b7b0), "concrete"), paving = grain(std(0x9da19c), "concrete"), face = std(0x3a3d3f), roofMat = new THREE.MeshStandardMaterial({ color: 0xc3c9cb, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xc3c9cb, emissiveIntensity: 0.35 }), stepConc = std(0xa6aaa5), noseMat = std(0x2a2d2f, 0.7);
    // an upright post from `lo` to `hi` above the rail
    const post = (d, side, lo, hi, w = 0.2, mat = steel) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, hi - lo, w), mat), q = at(d, side, (lo + hi) / 2);
      m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m);
      if (lo < 2 && hi - lo > 1.5) COLUMNS.push({ x: q.p.x, z: q.p.z, r: w * 0.71 });
    };
    const sign = (tex, w, h, d, side, up, face, back) => {       // face: "train" (toward arriving trains) or "track"
      const q = at(d, side, up);
      const m = twoSided(tex, w, h, back);
      m.position.copy(q.p);
      m.lookAt(face === "train" ? q.p.clone().sub(q.tan) : q.p.clone().addScaledVector(q.right, side > 0 ? -1 : 1));
      scene.add(m);
    };
    // whether a column (COLUMNS: posts, the wires' portal posts) stands within `gap` of the line across from (d, la) to
    // (d, lb), or up to `front` metres before it: where a sign hung there would be cut or hidden by it
    const columnAt = (d, la, lb, gap = 0.3, front = 0) => {
      const a = at(d, la).p, b = at(d, lb).p, ux = b.x - a.x, uz = b.z - a.z, L2 = ux * ux + uz * uz, t = at(d, 0).tan;
      return COLUMNS.some((c) => { for (let f = 0; f <= front + 1e-6; f += 0.2) {
        const px = c.x + t.x * f, pz = c.z + t.z * f, k = Math.max(0, Math.min(1, ((px - a.x) * ux + (pz - a.z) * uz) / L2));
        if (Math.hypot(px - a.x - ux * k, pz - a.z - uz * k) < gap + c.r) return true; } return false; });
    };
    const nameTex = stationName(S), exitRight = exitSign(S, false, stair.down), exitLeft = exitSign(S, true, stair.down);
    // stair.down: the stair goes down instead, from an opening in the platform to a pedestrian tunnel under the tracks at stair.top
    const { reach } = stair, RUN = 15, STEPS = 40, TOP = stair.top + 0.02, rise = (TOP - PLAT_UP) / STEPS, going = RUN / STEPS;
    const stairFoot = Math.min(...[IN, OUT].map((lat) => reach(lat)), ...[IN, OUT].map((lat) => reach(-lat))) - 0.6 - RUN;
    // the canopies: over the middle of the train to just past the cab, or to just short of the stairs
    // stair.mezz: the house's street end parallel to Halsted (whose viaduct crosses the line on a skew), as near the stairs'
    // openings as clears them by 1.5 m; the house HLEN long along the line, the mezzanine 0.8 m past its far end
    // board-formed concrete: 0.3 m boards, each its own tone, their seams, and rows of form-tie holes; 2.4 m to a tile
    const formTex = textTexture(512, 512, (c) => {
      const R = (k) => { const x = Math.sin(k * 57.3 + 1.7) * 43758.5; return x - Math.floor(x); };
      for (let k = 0; k < 8; k++) {
        const t = 0.8 + R(k) * 0.24;                                       // (darker and warmer than the car park behind it, so it reads: Steven, 2026-12-08)
        c.fillStyle = `rgb(${Math.round(150 * t)},${Math.round(142 * t)},${Math.round(130 * t)})`; c.fillRect(0, k * 64, 512, 64);
        for (let g = 0; g < 60; g++) { c.fillStyle = `rgba(${R(k * 50 + g) < 0.5 ? "60,56,50" : "220,214,200"},0.14)`; c.fillRect(R(k * 70 + g) * 512, k * 64 + R(k * 90 + g) * 60, 20 + R(g + k) * 90, 2 + R(g * 3 + k) * 3); }
        c.fillStyle = "rgba(40,36,32,0.75)"; c.fillRect(0, k * 64, 512, 3);
        c.fillStyle = "rgba(235,230,218,0.35)"; c.fillRect(0, k * 64 + 3, 512, 1);
      }
      c.fillStyle = "rgba(30,28,25,0.8)";
      for (const y of [96, 352]) for (let x = 32; x < 512; x += 128) { c.beginPath(); c.arc(x, y, 5, 0, Math.PI * 2); c.fill(); }
      c.fillStyle = "rgba(40,36,32,0.6)"; for (let x = 0; x < 512; x += 256) c.fillRect(x, 0, 2, 512);   // panel joints, every 1.2 m
    });
    formTex.wrapS = formTex.wrapT = THREE.RepeatWrapping;
    const boardConc = new THREE.MeshStandardMaterial({ map: formTex, roughness: 0.95, side: THREE.DoubleSide }), coping = std(0xd9d6cc);
    // with a mezzanine, the stairs stop 4 m short of the viaduct's edge, so you come up onto the mezzanine and walk out to
    // Halsted from there, not straight onto the sidewalk (Steven, 2026-12-08: "they are encroaching on the sidewalk")
    const SPUSH = stair.mezz ? 4 : 0;
    // (S.island, Chicago/Halsted since 2026-12-23: one stair up the middle of the island, SH either side of the line)
    const SH = 1.25, MW = OUT + 0.5, mzTop = (sg) => (S.island ? Math.min(reach(-SH), reach(SH)) : Math.min(reach(sg * IN), reach(sg * OUT))) - 0.6 - SPUSH, mzEx0 = (sg) => mzTop(sg) - RUN;
    const MK = stair.mezz && S.island ? Math.max(reach(-SH), reach(SH)) - mzEx0(1) + 2 : stair.mezz ? Math.max(...[1, -1].flatMap((sg) => [IN, MW].map((l) => reach(sg * l) - mzEx0(sg) + 1.5))) : 0;
    const HLEN = 12.5, H1f = (lat) => reach(lat) - MK, M0f = (lat) => H1f(lat) - HLEN - 0.8;
    const M0 = stair.mezz ? Math.min(M0f(MW), M0f(-MW)) : 0;       // (its nearest point, for the canopies)
    const CAN0 = S.d - 36, CAN1 = Math.min(S.stop + 13, stairFoot - 1.5 - (stair.lift ? 7.5 : 0), stair.mezz ? M0 - 0.5 : Infinity), ROOF = 4.45;   // (short of the elevators' towers, or of the mezzanine)
    S.exits = {}; S.stairRun = RUN; S.exitTop = TOP;
    if (S.island) islandStation(S, S.island.edges, { top: stair.top, run: RUN, steps: STEPS, width: 2 * SH, nose: true, reach: () => mzTop(1) + 0.6,
      canopy: [S.d - 72, Math.min(M0f(-3.4), M0f(3.4)) - 0.5] });
    for (const sg of S.island ? [] : [1, -1]) {
      if (!stair.down) along(F, T, sg * PLAT_IN, PLAT_UP, sg * OUT, PLAT_UP, paving);           // platform
      else {                                                       // the platform, round the stair's opening
        const e0 = Math.min(reach(sg * IN), reach(sg * OUT)) - 0.6 - SPUSH - RUN, e1 = e0 + RUN;
        along(F, T, sg * PLAT_IN, PLAT_UP, sg * IN, PLAT_UP, paving);
        along(F, e0, sg * IN, PLAT_UP, sg * OUT, PLAT_UP, paving); along(e1, T, sg * IN, PLAT_UP, sg * OUT, PLAT_UP, paving);
      }
      along(F, T, sg * PLAT_IN, -0.12, sg * PLAT_IN, PLAT_UP, face);                          // its face to the track
      {                                                           // its back, and a parapet: board-formed concrete (Steven: "add texture to this wall")
        const pos = [], uv = [], N = Math.ceil((T - F) / 3), y0 = -0.12, y1 = PLAT_UP + 1.15;
        for (let i = 0; i < N; i++) {
          const da = F + (T - F) * i / N, db = F + (T - F) * (i + 1) / N, q = [at(da, sg * OUT, y0).p, at(db, sg * OUT, y0).p, at(db, sg * OUT, y1).p, at(da, sg * OUT, y1).p];
          const u = [[da, y0], [db, y0], [db, y1], [da, y1]];
          for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(q[k].x, q[k].y, q[k].z); uv.push(u[k][0] / 2.4, u[k][1] / 2.4); }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
        scene.add(new THREE.Mesh(g, boardConc));
        along(F, T, sg * (OUT - 0.12), y1, sg * (OUT + 0.18), y1, coping);
        along(F, T, sg * (OUT - 0.12), y1 - 0.08, sg * (OUT - 0.12), y1, coping);
      }
      along(F, T, sg * (PLAT_IN + 0.08), PLAT_UP + 0.012, sg * (PLAT_IN + 0.68), PLAT_UP + 0.012, yellow);   // tactile edge
      along(F, T, sg * (OUT - 0.03), PLAT_UP + 0.85, sg * (OUT - 0.03), PLAT_UP + 1.1, teal); // CrossTowner-teal band
      for (const d of [F, T]) ribbon((i) => [at(d, sg * (i ? OUT : PLAT_IN), -0.12).p, at(d, sg * (i ? OUT : PLAT_IN), PLAT_UP).p], 1, conc);
      for (const d of [F + 0.12, T - 0.12]) endFence(d, sg * (PLAT_IN + FENCE_IN), sg * (OUT - 0.15));
      // canopy: a roof sloping to the back, a teal fascia, and a row of posts
      // (with a mezzanine, each canopy runs on 0.5 m under it, its end parallel to the mezzanine's edge: Steven, 2026-12-08)
      const CE = (lat) => (stair.mezz ? M0f(lat) + 0.5 : CAN1), n = Math.ceil((CE(sg * 4.2) - CAN0) / 3);
      const canAt = (lat, y) => (i) => at(CAN0 + (i / n) * (CE(lat) - CAN0), lat, y).p;
      ribbon((i) => [canAt(sg * 4.2, ROOF)(i), canAt(sg * (OUT + 0.3), ROOF - 0.3)(i)], n, roofMat);
      ribbon((i) => [canAt(sg * 4.2, ROOF - 0.22)(i), canAt(sg * 4.2, ROOF + 0.02)(i)], n, teal);
      for (const f of [() => CAN0, CE]) ribbon((i) => [at(f(sg * (i ? OUT + 0.3 : 4.2)), sg * (i ? OUT + 0.3 : 4.2), ROOF - (i ? 0.3 : 0) - 0.2).p, at(f(sg * (i ? OUT + 0.3 : 4.2)), sg * (i ? OUT + 0.3 : 4.2), ROOF - (i ? 0.3 : 0)).p], 1, roofMat);
      for (let d = CAN0 + 1; d <= CE(sg * (OUT - 0.45)) - 1.5; d += 8.5) post(d, sg * (OUT - 0.45), PLAT_UP, ROOF - 0.28);
      // station names: along the back of each platform, and one hung across it for arriving trains
      // (each clear of the canopy's columns, which stand 0.33 m in front of it: one that would be hidden behind a column
      // moves to the middle of the bay; and none under the mezzanine; its posts 2 cm behind it, not in its plane: all
      // found by tools/scene-lint.mjs, 2026-12-08)
      const cols = []; for (let c = CAN0 + 1; c <= CE(sg * (OUT - 0.45)) - 1.5; c += 8.5) cols.push(c);
      for (let d0 = F + 8; d0 < Math.min(T - 6, stairFoot - 3, stair.mezz ? M0 - 2 : Infinity); d0 += 15) {
        const hit = cols.find((c) => Math.abs(c - d0) < 1.75), d = hit === undefined ? d0 : hit + (d0 > hit ? 4.25 : -4.25);
        if (d >= Math.min(T - 6, stairFoot - 3, stair.mezz ? M0 - 2 : Infinity) || d < F + 2) continue;
        sign(nameTex, 2.9, 0.72, d, sg * (OUT - 0.12), 2.75, "track");
        for (const e of [-1.2, 1.2]) post(d + e, sg * (OUT - 0.045), PLAT_UP + 1.1, 2.75, 0.07);   // (4 cm behind the board: at 2 it touched them on Division/Elston's curve)
      }
      {                                                           // one hung across the platform for arriving trains: under the canopy, over its back half, on rods from the roof
        let d = sg > 0 ? CAN0 + 4 : CAN1 - 4;
        for (let k = 0; k < 8 && columnAt(d, sg * 5.4, sg * 8.6); k++) d += sg > 0 ? 1 : -1;   // (clear of the wires' portal posts: one ran through it at Division/Elston)
        sign(nameTex, 3.0, 0.75, d, sg * 7.0, 3.75, "train");
        const up = Math.abs(Math.tan(bankAt(d))) * 1.4 + 0.005;     // (the board hangs level, so on a canted track its top edge is off the rods' line)
        for (const lat of [5.8, 8.2]) post(d, sg * lat, 3.75 + 0.375 + up, ROOF - 0.05 - 0.3 * (lat - 4.2) / (OUT + 0.3 - 4.2), 0.04);   // (from its top edge)
      }
      // the stair: up beside the back of the platform to a landing level with the street above
      const top = Math.min(reach(sg * IN), reach(sg * OUT)) - 0.6 - SPUSH, land = stair.mezz ? top + 0.05 : Math.max(reach(sg * IN), reach(sg * OUT)) + 1.0;   // (the mezzanine's floor is the landing)
      const EX0 = top - RUN, yAt = (d) => PLAT_UP + Math.min(Math.max((d - EX0) / RUN, 0), 1) * (TOP - PLAT_UP);
      S.exits[sg] = EX0;
      // stair.lift: an elevator at the foot of the stair, after Seattle's Judkins Park (its west entrance under Rainier Ave:
      // a glazed elevator tower beside the stairs, up to the bridge's level) and Mercer Island (glass shafts in steel
      // frames): a glazed tower on the platform's back lane just short of the stair, and from its top a glass-walled bridge
      // beside the stair, over the platform's walkway (7 m clear), to a landing widened to take it on the sidewalk. Nothing
      // stands on the viaduct (Steven, 2026-12-08: the first try's headhouses stood in Halsted's bike lane). Assumed.
      if (stair.lift) {
        // (4.5 m short of the stair's first step, so the way onto the stair stays open: you pass the tower on the walkway
        // and turn into the stair; Steven, 2026-12-08: "the elevators are blocking the stairs at the platform")
        const L1 = EX0 - 4.5, L0 = L1 - 2.4, mid = sg * (IN + OUT) / 2, hw = (OUT - IN) / 2 - 0.15, HEAD = 2.8;
        const BI = 3.95;                                                   // the bridge, over the walkway between BI and IN
        // it runs on until its own lane meets the viaduct (the deck crosses the line on a skew, so that can be metres past
        // the stair's landing: "one elevator doesn't have a walkway to halsted")
        const edgeB = Math.max(reach(sg * BI), reach(sg * IN)), landB = Math.max(land, edgeB + 1.0);
        // a box from d0 to d1 along the line, centred `lat` out, `w` wide, from `y0` to `y1` above the rail
        const block = (d0, d1, lat, w, y0, y1, mat) => {
          const q = at((d0 + d1) / 2, lat, (y0 + y1) / 2), m = new THREE.Mesh(new THREE.BoxGeometry(w, y1 - y0, d1 - d0), mat);
          m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); return m;
        };
        const liftSteel = std(0x3f4547, 0.6), doors = std(0xb8bcbe, 0.4), cab = std(0x2b3134, 0.9);
        // the tower: glass between steel corner posts, a rail every 1.4 m, a roof with a teal fascia
        block(L0, L1, mid, 2 * hw, PLAT_UP, TOP + HEAD, glass);
        for (const d of [L0, L1]) for (const lat of [sg * (IN + 0.15), sg * (OUT - 0.15)]) block(d - 0.09, d + 0.09, lat, 0.18, PLAT_UP, TOP + HEAD, liftSteel);
        for (let y = PLAT_UP + 1.4; y < TOP + HEAD; y += 1.4) for (const d of [L0, L1]) block(d - 0.05, d + 0.05, mid, 2 * hw, y - 0.05, y + 0.05, liftSteel);
        block(L0 - 0.2, L1 + 0.2, mid, 2 * hw + 0.4, TOP + HEAD, TOP + HEAD + 0.18, liftSteel);
        block(L0 - 0.22, L1 + 0.22, mid, 2 * hw + 0.44, TOP + HEAD - 0.26, TOP + HEAD - 0.02, teal);
        block(L0 + 0.3, L1 - 0.3, mid, 2 * hw - 0.6, PLAT_UP, PLAT_UP + 2.3, cab);                          // the car, at the platform
        // its doors toward the track, at the platform and at the bridge
        for (const y of [PLAT_UP, TOP]) {
          block(L0 + 0.45, L1 - 0.45, sg * (IN + 0.12), 0.08, y, y + 2.2, doors);
          block(L0 + 0.3, L1 - 0.3, sg * (IN + 0.1), 0.14, y + 2.2, y + 2.45, liftSteel);
        }
        // the bridge: a deck at street level from the tower to the landing, glass sides with a handrail, a steel fascia
        ribbon((i) => { const d = L0 + i * (landB - L0); return [at(d, sg * BI, TOP).p, at(d, sg * IN, TOP).p]; }, 1, paving);
        ribbon((i) => { const d = L0 + i * (landB - L0); return [at(d, sg * BI, TOP - 0.45).p, at(d, sg * IN, TOP - 0.45).p]; }, 1, conc);
        ribbon((i) => { const d = L0 + i * (landB - L0); return [at(d, sg * BI, TOP - 0.45).p, at(d, sg * BI, TOP).p]; }, 1, liftSteel);
        // glass both sides: on the track side to the viaduct's edge; on the stair side from the tower to the stair's top
        for (const [lat, d0, d1] of [[BI, L0, reach(sg * BI)], [IN - 0.05, L1, top]]) {
          ribbon((i) => { const d = d0 + i * (d1 - d0); return [at(d, sg * lat, TOP).p, at(d, sg * lat, TOP + 1.05).p]; }, 1, glass);
          ribbon((i) => { const d = d0 + i * (d1 - d0); return [at(d, sg * lat, TOP + 1.05).p, at(d, sg * lat, TOP + 1.12).p]; }, 1, handrail);
        }
        // signs: on the tower for arriving trains, and at the landing
        const liftSign = textTexture(512, 160, (c) => {
          c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 512, 160); c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "center";
          c.font = "700 76px Helvetica, Arial, sans-serif"; c.fillText("Elevator", 256, 66);
          fitFont(c, `to ${S.exitTo}`, 470, 34, "500 %px Helvetica, Arial, sans-serif"); c.fillText(`to ${S.exitTo}`, 256, 128);
        });
        sign(liftSign, 1.7, 0.53, L0 - 0.02, mid, PLAT_UP + 3.0, "train");
        S.liftAt = [L0, L1];
      }
      // (1.5 cm clear of the stringers either side, or their ends flicker against them; the outer stringer 2 cm in from the back wall)
      const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(OUT - IN - 0.07, Math.abs(rise), going), stepConc, STEPS), SO = OUT - 0.02;
      for (let i = 0; i < STEPS; i++) place(steps, i, EX0 + (i + 0.5) * going, sg * (IN + OUT) / 2, PLAT_UP + (i + 0.5) * rise);
      scene.add(steps);
      // a contrasting strip along each step's nosing, 5 cm on the tread and down its face (Steven, 2026-12-08: "make a little
      // contrasting strip on the edge of the stairs")
      const nose = new THREE.InstancedMesh(new THREE.BoxGeometry(OUT - IN - 0.08, 0.035, 0.055), noseMat, STEPS);
      for (let i = 0; i < STEPS; i++) place(nose, i, EX0 + (rise > 0 ? i : i + 1) * going + (rise > 0 ? 0.0215 : -0.0215), sg * (IN + OUT) / 2, PLAT_UP + (i + 0.5) * rise + Math.abs(rise) / 2 - 0.0115);   // (6 mm proud of the tread and the riser, or they flicker)
      scene.add(nose);
      ribbon((i) => { const d = EX0 + 0.8 + i * (top - EX0 - 0.8); return [at(d, sg * IN, yAt(d) - 0.4).p, at(d, sg * OUT, yAt(d) - 0.4).p]; }, 1, conc);   // soffit
      ribbon((i) => { const d = top + i * (land - top); return [at(d, sg * IN, TOP).p, at(d, sg * OUT, TOP).p]; }, 1, paving);                              // landing
      ribbon((i) => { const d = top + i * (land - top); return [at(d, sg * IN, TOP - 0.4).p, at(d, sg * OUT, TOP - 0.4).p]; }, 1, conc);
      for (const lat of [IN, SO]) {
        ribbon((i) => { const d = EX0 + i * (land - EX0) / 8; return [at(d, sg * lat, yAt(d) - 0.4).p, at(d, sg * lat, yAt(d) + 0.05).p]; }, 8, conc);       // stringer
        ribbon((i) => { const d = EX0 + i * (land - EX0) / 8; return [at(d, sg * lat, yAt(d) + 0.05).p, at(d, sg * lat, yAt(d) + 1.0).p]; }, 8, glass);     // balustrade
        ribbon((i) => { const d = EX0 + i * (land - EX0) / 8; return [at(d, sg * lat, yAt(d) + 1.0).p, at(d, sg * lat, yAt(d) + 1.08).p]; }, 8, handrail);
        if (!stair.down) for (const d of [EX0 + RUN * 0.5, top - 0.3, land - 0.4]) post(d, sg * (lat + (lat === IN ? 0.18 : -0.18)), lat === SO ? PLAT_UP : -0.1, yAt(d) - 0.4, 0.3, conc);
      }
      if (stair.down) {
        // the opening's walls, and the dark mouth of the tunnel where the stair passes under the platform; below the
        // ground the stair is lost in a dark floor, as if it went on down
        const dz = EX0 + RUN * PLAT_UP / (PLAT_UP - TOP), dim = std(0x16191b);
        along(EX0, top, sg * (IN - 0.02), -0.12, sg * (IN - 0.02), PLAT_UP, face);
        along(EX0, top + 0.3, sg * (IN - 0.05), PLAT_UP, sg * (IN - 0.05), PLAT_UP + 1.05, glass);     // a glass guard on its track side
        along(EX0, top + 0.3, sg * (IN - 0.05), PLAT_UP + 1.05, sg * (IN - 0.05), PLAT_UP + 1.12, handrail);
        for (let d = EX0; d <= top + 0.31; d += (top + 0.3 - EX0) / 3) post(d, sg * (IN - 0.05), PLAT_UP, PLAT_UP + 1.1, 0.06);
        ribbon((i) => [at(top, sg * (i ? OUT : IN), -0.12).p, at(top, sg * (i ? OUT : IN), PLAT_UP).p], 1, dim);
        along(dz, top, sg * (IN + 0.02), -0.06, sg * (OUT - 0.02), -0.06, dim);
      }
      // the way out, on a frame over the foot of the stair
      // (its back, which you see coming down the stair, is the station's name: "people headed down stairs should not see an
      // exit sign", Steven, 2026-12-08)
      // (centred between its two posts and hung just off their faces, so neither post cuts into its ends: the last letter
      // of "Chicago/Halsted" was inside the outer post, Steven 2026-12-08)
      // (the frame moves up to the stair, 0.25 m at a time, while a column stands within 0.6 m in front of the sign: a portal
      // post hid part of it at Chicago/Halsted, tools/scene-lint.mjs 2026-12-08)
      let xd = EX0 - 1.2;
      for (let k = 0; k < 3 && columnAt(xd - 0.07, sg * (IN - 0.75), sg * (OUT - 0.12), 0.1, 0.6); k++) xd += 0.25;
      // (smaller and higher since 2026-12-23, over the riders' heads: it was 3 x 0.75 m at 3.55. Hung from a beam between the posts)
      sign(sg > 0 ? exitRight : exitLeft, 2.4, 0.6, xd, sg * ((IN - 0.75 + OUT - 0.12) / 2), 3.82, "train", nameTex);   // (low enough to clear the canopy's end)
      for (const lat of [IN - 0.75, OUT - 0.12]) post(xd, sg * lat, PLAT_UP, 4.24, 0.1);
      { const w = OUT - 0.12 - (IN - 0.75) - 0.1, m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.08), steel), q = at(xd, sg * ((IN - 0.75 + OUT - 0.12) / 2), 4.18); m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); }
    }
    // stair.mezz (Steven, 2026-12-08, for review): a mezzanine at street level, built out from the viaduct over the
    // platforms and tracks, with the station house and an indoor waiting room on it. Both elevators rise from the
    // platforms into the house; the stairs stay where they are and come up through railed openings in its floor. The house
    // and the mezzanine's far end are square to Halsted, not to the line ("align the station house with halsted so that more
    // of it is closer to the stairs"): a parallelogram whose street end runs along both stairs' openings. All assumed.
    if (stair.mezz) {
      const W = MW, Y = TOP, SLAB = 0.35, GIRD = 1.2, HH = 3.8;
      const topOf = mzTop, ex0Of = mzEx0;
      const hd0f = (lat) => H1f(lat) - HLEN;                           // the house's far end, also parallel to Halsted
      S.mezzPlan = { Y: +Y.toFixed(2), house: [-6, -3, 0, 3, 6].map((l) => [l, +hd0f(l).toFixed(2), +H1f(l).toFixed(2), +(reach(l) - 0.4).toFixed(2)]),
        stairs: [0].map((sg) => [sg, +ex0Of(sg).toFixed(2), +topOf(sg).toFixed(2)]), M0: [-W, 0, W].map((l) => [l, +M0f(l).toFixed(2)]) };   // (for tools)
      const E = (lat) => reach(lat) + 0.6;                             // into the viaduct's edge
      const mzSteel = std(0x3f4547, 0.6), doorsMat = std(0xb8bcbe, 0.4), carMat = std(0x2b3134, 0.9), floorMat = std(0xb9bcb6, 0.9);
      const roofMat2 = std(0xd2d5d2, 0.8), bench = std(0x6e5a44, 0.8);
      const lamp = new THREE.MeshStandardMaterial({ color: 0xfff1d6, emissive: 0xffe3b0, emissiveIntensity: 0.9, side: THREE.DoubleSide });
      // a piece of floor between laterals la and lb, from s0(lat) to s1(lat) along the line (each end may be skewed), at height y
      const piece = (la, lb, s0, s1, y, mat, n = 6) => ribbon((i) => {
        const da = s0(la) + i / n * (s1(la) - s0(la)), db = s0(lb) + i / n * (s1(lb) - s0(lb));
        return [at(da, la, y).p, at(db, lb, y).p];
      }, n, mat);
      // a wall across the line along a skewed end, d = f(lat), from lat la to lb, y0 to y1
      const across = (f, la, lb, y0, y1, mat) => ribbon((i) => { const l = la + i * (lb - la); return [at(f(l), l, y0).p, at(f(l), l, y1).p]; }, 1, mat);
      const C = (v) => () => v;
      // a box from d0 to d1 along the line, centred `lat` out, `w` wide, from `y0` to `y1` above the rail
      const block = (d0, d1, lat, w, y0, y1, mat) => {
        const q = at((d0 + d1) / 2, lat, (y0 + y1) / 2), m = new THREE.Mesh(new THREE.BoxGeometry(w, y1 - y0, d1 - d0), mat);
        m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); return m;
      };
      // its floor: large pale granite pavers, 1.2 by 0.6 m in running bond, each its own tone, with dark seams (Steven,
      // 2026-12-08: "light colored and large granite pavers, enough to see the seams between them"); laid square to the line
      const paverTex = textTexture(512, 512, (c) => {
        const R = (k) => { const x = Math.sin(k * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
        c.fillStyle = "#7d7f7c"; c.fillRect(0, 0, 512, 512);                                   // the seams
        for (let r = 0; r < 4; r++) for (let k = -1; k < 2; k++) {                              // 4 rows of 0.6 m, 2 pavers of 1.2 m
          const x0 = k * 256 + (r % 2) * 128, t = 0.93 + R(r * 7 + k) * 0.09;
          c.fillStyle = `rgb(${Math.round(222 * t)},${Math.round(219 * t)},${Math.round(211 * t)})`; c.fillRect(x0 + 2, r * 128 + 2, 252, 124);
          for (let g = 0; g < 70; g++) {                                                        // the granite's speckle
            c.fillStyle = R(r * 300 + k * 90 + g) < 0.5 ? "rgba(90,88,84,0.35)" : "rgba(250,248,242,0.5)";
            c.fillRect(x0 + 2 + R(g * 5 + r + k) * 250, r * 128 + 2 + R(g * 11 + r * 3 + k) * 122, 2, 2);
          }
        }
      });
      paverTex.wrapS = paverTex.wrapT = THREE.RepeatWrapping; paverTex.anisotropy = 8;
      const paverMat = new THREE.MeshStandardMaterial({ map: paverTex, roughness: 0.75, side: THREE.DoubleSide });
      const pave = (m) => {                                                                     // UVs in metres along and across the line
        const o = at(H1f(0), 0, Y), t = o.tan.clone().setY(0).normalize(), pos = m.geometry.attributes.position, uv = [];
        for (let i = 0; i < pos.count; i++) { const dx = pos.getX(i) - o.p.x, dz = pos.getZ(i) - o.p.z; uv.push((dx * t.x + dz * t.z) / 2.4, (dx * t.z - dz * t.x) / 2.4); }
        m.geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
      };
      // the floor and its underside: whole between the stairs, and round each stair's opening
      for (const [y, mat] of [[Y, paverMat], [Y - SLAB, conc]]) {
        const pv = mat === paverMat ? pave : () => {};
        pv(piece(-SH, SH, M0f, C(ex0Of(1)), y, mat)); pv(piece(-SH, SH, C(topOf(1)), E, y, mat));   // before the opening, and after it
        for (const sg of [1, -1]) pv(piece(sg * SH, sg * W, M0f, E, y, mat));                      // beside it
      }
      across(M0f, -W, W, Y - GIRD, Y + 0.05, mzSteel);                                                       // its end girder
      for (const sg of [1, -1]) {
        ribbon((i) => { const d = M0f(sg * W) + i * (E(sg * W) - M0f(sg * W)); return [at(d, sg * W, Y - GIRD).p, at(d, sg * W, Y + 0.05).p]; }, 1, mzSteel);   // edge girder
        // the opening's guard: glass on three sides, a handrail (its half on this side)
        for (const [d0, d1, l0, l1] of [[ex0Of(sg), topOf(sg), SH + 0.06, SH + 0.06], [ex0Of(sg), ex0Of(sg), 0, SH + 0.06]]) {
          ribbon((i) => [at(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y).p, at(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y + 1.05).p], 1, glass);
          ribbon((i) => [at(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y + 1.05).p, at(d0 + i * (d1 - d0), sg * (l0 + i * (l1 - l0)), Y + 1.12).p], 1, handrail);
        }
        // a glass railing along the open edge, from the house to the viaduct
        const r0 = H1f(sg * W), r1 = reach(sg * W);
        ribbon((i) => { const d = r0 + i * (r1 - r0); return [at(d, sg * W, Y).p, at(d, sg * W, Y + 1.1).p]; }, 1, glass);
        ribbon((i) => { const d = r0 + i * (r1 - r0); return [at(d, sg * W, Y + 1.1).p, at(d, sg * W, Y + 1.17).p]; }, 1, handrail);
        // columns every 9 m or so (clear of the wires' frames, which stand on the same line): on the left beside our track; on the
        // right past the freight track, each with a beam out to it over that track (none between it and ours: Steven, 2026-12-25)
        const cl = sg * 8.55, c0 = M0f(cl) + 0.5, nC = Math.round((reach(cl) - 1 - c0) / 9);
        for (let k = 0; k <= nC; k++) {
          let d = c0 + (reach(cl) - 1 - c0) * k / nC;
          for (let j = 0; j < 8 && COLUMNS.some((c) => { const p = at(d, cl).p; return Math.hypot(c.x - p.x, c.z - p.z) < 1.4; }); j++) d += k ? -0.4 : 0.4;
          if (sg < 0) { post(d, cl, -0.1, Y - GIRD, 0.45, mzSteel); continue; }
          let far = LOW.freight(d) + 3.05;
          for (let j = 0; j < 8 && COLUMNS.some((c) => { const p = at(d, far).p; return Math.hypot(c.x - p.x, c.z - p.z) < 1.2; }); j++) { d += k ? -0.4 : 0.4; far = LOW.freight(d) + 3.05; }
          post(d, far, -0.1, Y - GIRD, 0.45, mzSteel);
          block(d - 0.2, d + 0.2, (W + far + 0.25) / 2, far + 0.25 - W, Y - GIRD, Y - SLAB, mzSteel);
        }
        if (sg < 0) continue;
        // the elevator: a glazed shaft in the middle of the island, short of the stair, from the platform into the house near its far end
        const LI = -1.25, LO = 1.25, L0 = Math.max(hd0f(LI), hd0f(LO)) + 0.7, L1 = L0 + 2.4, mid = 0, hw = LO - 0.15;
        block(L0, L1, mid, 2 * hw, PLAT_UP, Y + 2.7, glass);
        for (const d of [L0, L1]) for (const lat of [LI + 0.15, LO - 0.15]) block(d - 0.08, d + 0.08, lat, 0.16, PLAT_UP, Y + 2.7, mzSteel);
        for (let y = PLAT_UP + 1.4; y < Y + 2.7; y += 1.4) for (const d of [L0, L1]) block(d - 0.05, d + 0.05, mid, 2 * hw, y - 0.05, y + 0.05, mzSteel);
        block(L0 + 0.3, L1 - 0.3, mid, 2 * hw - 0.6, PLAT_UP, PLAT_UP + 2.3, carMat);
        for (const y of [PLAT_UP, Y]) {
          block(L0 + 0.45, L1 - 0.45, LO - 0.12, 0.08, y, y + 2.2, doorsMat);                              // doors toward the other track, and into the house
          block(L0 + 0.3, L1 - 0.3, LO - 0.1, 0.14, y + 2.2, y + 2.45, mzSteel);
        }
        const liftSign = textTexture(512, 160, (c) => {
          c.fillStyle = "#0a7d3b"; c.fillRect(0, 0, 512, 160); c.fillStyle = "#fff"; c.textBaseline = "middle"; c.textAlign = "center";
          c.font = "700 76px Helvetica, Arial, sans-serif"; c.fillText("Elevator", 256, 66);
          fitFont(c, "to the station and street", 470, 34, "500 %px Helvetica, Arial, sans-serif"); c.fillText("to the station and street", 256, 128);
        });
        sign(liftSign, 1.7, 0.53, L0 - 0.1, mid, PLAT_UP + 2.75, "train");
        (S.mezzLifts ||= {})[mid] = [+L0.toFixed(2), +L1.toFixed(2), +mid.toFixed(2)];   // (for tools: where each elevator stands)
      }
      // The station house ("make it the nicest station house metra has ever seen"): one roof that rises toward Halsted, from
      // a low eave at the back to a tall glass front facing the street, and runs on past it as a canopy over the stairs'
      // openings to the viaduct's edge, so you walk from the sidewalk to the doors under cover. Under it, inside and out, a
      // ceiling of warm wood slats with lit strips. Walls: a brick base, glass above between slim steel fins. Inside: a
      // waiting room with rows of wood benches, planters, arrival boards, a customer service kiosk, and an art wall on the
      // core between the elevators (after the CTA's Arts in Transit). All assumed.
      const hW = W - 0.3, HB = 5.4, HF = 5.4, CORE_H = 3.6, LD = 0.85, CANT = (lat) => reach(lat) - 0.4;   // the roof's height (flat), the core's, the lattice's depth; the canopy's end
      const u = (d, lat) => Math.min(Math.max((d - hd0f(lat)) / HLEN, 0), 1);
      const roofY = (d, lat) => Y + HB + (HF - HB) * u(d, lat);                 // over the house it rises; past the front it stays level
      const brick = std(0x9c5a40, 0.95), fin = std(0x2f3437, 0.5), granite = std(0x5d5f60, 0.7);
      // (the wood glows a little: the film lights from above, and an unlit soffit reads black)
      const wood = new THREE.MeshStandardMaterial({ color: 0xd8b07e, roughness: 0.8, emissive: 0x9a7048, emissiveIntensity: 0.45, side: THREE.DoubleSide });
      const leafMat = std(0x4f7d3a, 0.9), board = new THREE.MeshBasicMaterial({ color: 0x14181b, side: THREE.DoubleSide });
      // a surface between laterals la and lb, from s0(lat) to s1(lat) along the line, at height yf(d, lat)
      const sheet = (la, lb, s0, s1, yf, mat, n = 10, dy = 0) => ribbon((i) => {
        const da = s0(la) + i / n * (s1(la) - s0(la)), db = s0(lb) + i / n * (s1(lb) - s0(lb));
        return [at(da, la, yf(da, la) + dy).p, at(db, lb, yf(db, lb) + dy).p];
      }, n, mat);
      const R0 = (l) => hd0f(l) - 0.9, R1 = (l) => Math.max(CANT(l), H1f(l) + 2), RW = W + 0.15;
      // the roof, after Ede-Wageningen's (Steven: "make it look like the mass timber roof of ede-wageningen in Netherlands";
      // refs/chicago-halsted-station/ede-wageningen/): flat, over the house and the canopy alike, its soffit a deep lattice
      // of pale glulam beams in three directions at 60 degrees (laid square to Halsted), forming triangles and stars; a wide
      // edge of light grey standing-seam metal sloping outward, with the CrossTowner's teal line along its foot; dark steel
      // girders along its sides on dark steel columns. Sizes assumed.
      const ROOF = Y + HF, metal = std(0xb7bcbe, 0.55), seamMat = std(0x9ea4a7, 0.5);
      // its top: timber too, so it reads as a wooden roof from above (Steven: "I thought it was supposed to have a wooden looking roof")
      {
        // timber planks along Halsted (north-south), grain and seams, 4 m to a tile of the texture, on a mesh with texture
        // coordinates taken from the ground plan
        const tex = textTexture(512, 512, (c) => {
          const R = (k) => { const x = Math.sin(k * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };
          for (let k = 0; k < 8; k++) {                                  // eight planks across, each its own tone
            const t = 0.86 + R(k) * 0.22;
            c.fillStyle = `rgb(${Math.round(214 * t)},${Math.round(172 * t)},${Math.round(118 * t)})`; c.fillRect(k * 64, 0, 64, 512);
            c.strokeStyle = "rgba(120,80,40,0.25)"; c.lineWidth = 1;
            for (let g = 0; g < 7; g++) { const x = k * 64 + 6 + R(k * 10 + g) * 52; c.beginPath(); c.moveTo(x, 0); c.bezierCurveTo(x + 6, 170, x - 6, 340, x + 3, 512); c.stroke(); }
            c.fillStyle = "rgba(70,45,25,0.55)"; c.fillRect(k * 64, 0, 2, 512);       // the seam
            const j = Math.floor(R(k + 40) * 512); c.fillRect(k * 64, j, 64, 2);         // a butt joint
          }
        });
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        const pos = [], uv = [], N = 16, y = ROOF + 0.4;
        const P = (i, j) => { const l = -RW + (2 * RW) * j / N, d = R0(l) + (R1(l) - R0(l)) * i / N; return at(d, l, y).p; };
        for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
          const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)];
          for (const k of [0, 1, 2, 0, 2, 3]) { pos.push(q[k].x, q[k].y, q[k].z); uv.push(q[k].x / 4, q[k].z / 4); }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
        scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, side: THREE.DoubleSide })));
      }
      sheet(-RW, RW, R0, R1, () => ROOF, wood);                                                               // the deck's underside, wood
      // the edge: a sloping band of metal on all four sides, from the lattice's foot up and out to the roof's top
      const outD = (f, sgn) => (l) => f(l) + sgn * 0.45;
      for (const sg of [1, -1]) {
        const l = sg * RW, n = 12;
        ribbon((i) => { const d = R0(l) + i / n * (R1(l) - R0(l)); return [at(d, l, ROOF - LD - 0.15).p, at(d, sg * (RW + 0.45), ROOF + 0.85).p]; }, n, metal);
        ribbon((i) => { const d = R0(l) + i / n * (R1(l) - R0(l)); return [at(d, l, ROOF - LD - 0.15).p, at(d, l, ROOF - LD - 0.05).p]; }, n, teal);
        for (let d = R0(l) + 0.5; d < R1(l); d += 0.55) ribbon((i) => [at(d, sg * (RW + i * 0.45 + 0.01), ROOF - LD - 0.15 + i * (LD + 1.0)).p, at(d + 0.05, sg * (RW + i * 0.45 + 0.01), ROOF - LD - 0.15 + i * (LD + 1.0)).p], 1, seamMat);
      }
      for (const [f, sgn] of [[R0, -1], [R1, 1]]) {
        ribbon((i) => { const l = -RW + i * 2 * RW; return [at(f(l), l, ROOF - LD - 0.15).p, at(outD(f, sgn)(l), l * (RW + 0.45) / RW, ROOF + 0.85).p]; }, 1, metal);
        ribbon((i) => { const l = -RW + i * 2 * RW; return [at(f(l), l, ROOF - LD - 0.15).p, at(f(l), l, ROOF - LD - 0.05).p]; }, 1, teal);
      }
      // the lattice: three families of glulam beams at 60 degrees, clipped to the roof's outline, instanced
      {
        const corner = (f, l) => { const p = at(f(l), l).p; return new THREE.Vector2(p.x, p.z); };
        // (inside an edge beam 0.3 m in from the roof's edge, which closes the beams' ends)
        const EI = 0.3, Ri0 = (l) => R0(l) + EI, Ri1 = (l) => R1(l) - EI, RWi = RW - EI;
        const poly = [corner(Ri0, -RWi), corner(Ri0, RWi), corner(Ri1, RWi), corner(Ri1, -RWi)];
        for (const lat of [-RWi, RWi]) ribbon((i) => { const d = Ri0(lat) + i / 8 * (Ri1(lat) - Ri0(lat)); return [at(d, lat, ROOF - LD - 0.05).p, at(d, lat, ROOF).p]; }, 8, wood);
        for (const f of [Ri0, Ri1]) ribbon((i) => { const l = -RWi + i * 2 * RWi; return [at(f(l), l, ROOF - LD - 0.05).p, at(f(l), l, ROOF).p]; }, 1, wood);
        const cen = poly.reduce((s, p) => s.add(p), new THREE.Vector2()).multiplyScalar(0.25);
        const ax = poly[1].clone().sub(poly[0]).normalize(), SP = 2.6, BW = 0.18;   // along Halsted; the lines' spacing; beam width
        const segs = [];
        for (const ang of [0, Math.PI / 3, 2 * Math.PI / 3]) {
          const v = ax.clone().rotateAround(new THREE.Vector2(), ang), nv = new THREE.Vector2(-v.y, v.x);
          for (let k = -18; k <= 18; k++) {
            const o = cen.clone().addScaledVector(nv, k * SP);
            // clip the line o + t v to the convex outline
            let t0 = -Infinity, t1 = Infinity, ok = true;
            for (let e = 0; e < 4 && ok; e++) {
              const a = poly[e], b = poly[(e + 1) % 4], en = new THREE.Vector2(b.y - a.y, -(b.x - a.x));   // an edge's normal
              const inward = cen.clone().sub(a).dot(en) > 0 ? 1 : -1, num = o.clone().sub(a).dot(en) * inward, den = v.dot(en) * inward;
              if (Math.abs(den) < 1e-9) { if (num < 0) ok = false; continue; }
              const t = -num / den;
              if (den > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
            }
            if (ok && t1 - t0 > 0.5) segs.push([o.clone().addScaledVector(v, t0), o.clone().addScaledVector(v, t1)]);
          }
        }
        const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), wood, segs.length), mtx = new THREE.Matrix4(), qt = new THREE.Quaternion();
        segs.forEach(([a, b], k) => {
          const mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b);
          qt.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(b.x - a.x, b.y - a.y));
          mtx.compose(new THREE.Vector3(mid.x, ROOF - LD / 2, mid.y), qt, new THREE.Vector3(BW, LD, len));
          beams.setMatrixAt(k, mtx);
        });
        scene.add(beams);
      }
      // the girders along the roof's sides, dark steel, under the lattice
      for (const sg of [1, -1]) {
        const l = sg * (W - 0.25);
        ribbon((i) => { const d = R0(l) + i / 8 * (R1(l) - R0(l)); return [at(d, l, ROOF - LD - 0.7).p, at(d, l, ROOF - LD).p]; }, 8, fin);
      }
      // the canopy's columns, slender steel, along the mezzanine's edges past the house (clear of the stairs' openings)
      for (const sg of [1, -1]) {
        const l = sg * (W - 0.25);
        for (let d = H1f(l) + 4; d < CANT(l) - 1.5; d += 6) post(d, l, Y, roofY(d, l) - LD - 0.7, 0.36, fin);
      }
      // the walls: a brick base, glass above between steel fins; the sides' tops follow the roof
      const DOORS = [[-3.6, -1.2], [1.2, 3.6]], inDoor = (l) => DOORS.some(([a, b]) => l > a - 0.05 && l < b + 0.05);
      for (const lat of [-hW, hW]) {
        ribbon((i) => { const d = hd0f(lat) + i * HLEN; return [at(d, lat, Y).p, at(d, lat, Y + 0.9).p]; }, 1, brick);
        ribbon((i) => { const d = hd0f(lat) + i / 8 * HLEN; return [at(d, lat, Y + 0.9).p, at(d, lat, roofY(d, lat)).p]; }, 8, glass);
        for (let k = 0; k <= 10; k++) { const d = hd0f(lat) + k * HLEN / 10; post(d, lat, Y, roofY(d, lat), 0.1, fin); }
      }
      across(hd0f, -hW, hW, Y, Y + 0.9, brick); across(hd0f, -hW, hW, Y + 0.9, Y + HB, glass);                  // back wall
      across(H1f, -hW, hW, Y + 2.65, Y + HF, glass);                                                              // the tall front, over the doors
      for (const [a, b] of [[-hW, -3.6], [-1.2, 1.2], [3.6, hW]]) across(H1f, a, b, Y, Y + 2.65, glass);               // and beside them
      for (const f of [hd0f, H1f]) for (let k = 0; k <= 16; k++) { const l = -hW + k * hW / 8; post(f(l), l, f === H1f && inDoor(l) ? Y + 2.65 : Y, f === H1f ? Y + HF : Y + HB, 0.1, fin); }
      across((l) => H1f(l), -hW, hW, Y + 2.95, Y + 3.05, fin);                                                    // its transom
      // the doors: pairs of glass leaves in slim steel frames, propped open, swung out flat toward Halsted on hinges at the
      // pair's outer jambs (Steven, 2026-12-08: "prop the doors open")
      for (const [a, b] of DOORS) {
        for (const l of [a, b]) post(H1f(l) + 0.04, l, Y, Y + 2.65, 0.07, fin);
        across((l) => H1f(l) + 0.04, a, b, Y + 2.58, Y + 2.68, fin);
        for (const h of [a + 0.07, b - 0.07]) {
          const d0 = H1f(h) + 0.08, d1 = d0 + (b - a) / 2 - 0.08;
          block(d0, d1, h, 0.02, Y + 0.08, Y + 2.52, glass);
          for (const [y0, y1] of [[Y + 0.02, Y + 0.1], [Y + 2.5, Y + 2.58]]) block(d0, d1, h, 0.05, y0, y1, fin);   // rails
          block(d1 - 0.06, d1, h, 0.05, Y + 0.02, Y + 2.58, fin);                                                   // the free stile
          block(d0 + 0.25, d1 - 0.2, h, 0.12, Y + 1.0, Y + 1.05, doorsMat);                                         // push bar
        }
      }
      // the core between the elevators, with the art wall facing the waiting room
      // (beside the island's elevator since 2026-12-23, which rises through the middle of the house)
      const coreA = -6.6, coreB = -1.7, c0 = (l) => hd0f(l) + 0.3, c1 = (l) => hd0f(l) + 3.2;
      piece(coreA, coreB, c0, c1, Y + CORE_H, wood);
      for (const [l, mat] of [[coreA, wood], [coreB, wood]]) ribbon((i) => { const d = c0(l) + i * (c1(l) - c0(l)); return [at(d, l, Y).p, at(d, l, Y + CORE_H).p]; }, 1, mat);
      const mural = textTexture(1024, 512, (c) => {                                                               // an abstract mural (assumed art)
        c.fillStyle = "#f3ecdf"; c.fillRect(0, 0, 1024, 512);
        const cols = ["#15a3bb", "#e8a33d", "#c4472f", "#2f5d8a", "#7ab34a", "#f2d04a"];
        for (let k = 0; k < 26; k++) {
          const x = (k * 197) % 1024, y = (k * 131) % 512, r = 40 + (k * 53) % 120;
          c.fillStyle = cols[k % cols.length]; c.globalAlpha = 0.85;
          if (k % 3) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); } else c.fillRect(x - r, y - r / 3, 2 * r, r / 1.5);
        }
        c.globalAlpha = 1; c.fillStyle = "#1f2a30"; c.font = "600 30px Helvetica, Arial, sans-serif"; c.fillText("Chicago/Halsted", 40, 480);
      });
      {
        const a = at(c1(coreA) + 0.02, coreA, Y + 0.3).p, b = at(c1(coreB) + 0.02, coreB, Y + 0.3).p, q = a.clone().add(b).multiplyScalar(0.5);
        const n = new THREE.Vector3().crossVectors(b.clone().sub(a), new THREE.Vector3(0, 1, 0)).normalize();
        const m = new THREE.Mesh(new THREE.PlaneGeometry(a.distanceTo(b), CORE_H - 0.5), new THREE.MeshBasicMaterial({ map: mural, side: THREE.DoubleSide }));
        if (n.dot(at(c1(0), 0).tan) < 0) n.negate();                   // (facing the front, into the waiting room)
        m.position.copy(q).add(new THREE.Vector3(0, (CORE_H - 0.5) / 2 - 0.05, 0)); m.lookAt(m.position.clone().add(n)); scene.add(m);
      }
      // a coffee counter (Steven: "make it into a coffee counter"): wood with a teal band and a pale stone top, an espresso
      // machine, a glass pastry case, cups, pendant lamps, and a menu hung over it, facing the doors
      {
        const K0 = H1f(0) - 6.2, K1 = H1f(0) - 4.4, stone = std(0xe4e0d6, 0.4), steel = new THREE.MeshStandardMaterial({ color: 0xcfd3d6, roughness: 0.3, metalness: 0.7 });
        const cup = std(0xf4f1ea, 0.5), pastry = std(0xc98d4a, 0.8);
        block(K0, K1, 0, 2.6, Y, Y + 0.98, wood);
        block(K0 - 0.02, K1 + 0.02, 0, 2.64, Y + 0.85, Y + 1.0, teal);
        block(K0 - 0.08, K1 + 0.08, 0, 2.8, Y + 1.0, Y + 1.06, stone);
        block(K0 + 0.35, K0 + 0.95, -0.7, 0.75, Y + 1.06, Y + 1.5, steel);                       // the espresso machine, its back to the art wall
        block(K0 + 0.95, K0 + 0.98, -0.7, 0.6, Y + 1.12, Y + 1.42, std(0x23282b, 0.5));
        for (const l of [-0.95, -0.45]) block(K0 + 1.0, K0 + 1.08, l, 0.06, Y + 1.12, Y + 1.25, steel);   // its group heads
        block(K1 - 0.75, K1 - 0.1, 0.55, 1.0, Y + 1.06, Y + 1.48, glass);                          // the pastry case
        for (const l of [0.25, 0.55, 0.85]) block(K1 - 0.6, K1 - 0.4, l, 0.16, Y + 1.12, Y + 1.2, pastry);
        for (const [dd, l] of [[0.55, 0.2], [0.65, 0.35], [0.5, 0.42]]) block(K0 + dd, K0 + dd + 0.09, l, 0.09, Y + 1.06, Y + 1.17, cup);
        for (const l of [-0.8, 0, 0.8]) {                                                         // pendant lamps
          post(K0 + 0.5, l, Y + 2.2, Y + CORE_H + 0.2, 0.02, fin);                             // (behind the menu, not through it)
          block(K0 + 0.35, K0 + 0.65, l, 0.3, Y + 2.0, Y + 2.2, lamp);
        }
        const menu = textTexture(1024, 384, (c) => {
          c.fillStyle = "#1d2a2e"; c.fillRect(0, 0, 1024, 384); c.fillStyle = "#15a3bb"; c.fillRect(0, 0, 1024, 14);
          c.fillStyle = "#f3ecdf"; c.textBaseline = "middle"; c.font = "700 84px Helvetica, Arial, sans-serif"; c.fillText("Coffee", 48, 104);
          c.font = "500 40px Helvetica, Arial, sans-serif";
          [["Drip", "2.50"], ["Latte", "4.25"], ["Cold brew", "4.00"], ["Pastries", "3.50"]].forEach(([w, pr], k) => {
            const x = 48 + (k % 2) * 480, y = 222 + Math.floor(k / 2) * 76; c.textAlign = "left"; c.fillText(w, x, y); c.textAlign = "right"; c.fillText(pr, x + 420, y); });
        });
        const q = at((K0 + K1) / 2, 0, Y + 2.75).p, m = twoSided(menu, 2.2, 0.82, menu), tn = at((K0 + K1) / 2, 0).tan;
        m.position.copy(q); m.lookAt(q.clone().add(tn)); scene.add(m);
        for (const l of [-0.9, 0.9]) post((K0 + K1) / 2, l, Y + 3.16, Y + CORE_H + 0.2, 0.02, fin);
      }
      const boardTex = textTexture(1024, 256, (c) => {
        c.fillStyle = "#101418"; c.fillRect(0, 0, 1024, 256); c.font = "600 54px Helvetica, Arial, sans-serif"; c.textBaseline = "middle";
        c.fillStyle = "#ffb43a"; c.fillText("X1  South Chicago", 40, 70); c.fillText("X1  Highland Park", 40, 186);
        c.textAlign = "right"; c.fillText("2 min", 984, 70); c.fillText("5 min", 984, 186);
      });
      // the arrival boards, hung inside the front and parallel to it (it is square to Halsted, not to the line)
      const frontN = (l) => { const a = at(H1f(l - 1), l - 1).p, b = at(H1f(l + 1), l + 1).p; return new THREE.Vector3().crossVectors(b.sub(a), new THREE.Vector3(0, 1, 0)).normalize(); };
      const facing = (n, l) => (n.dot(at(H1f(l), l).tan) > 0 ? n.negate() : n);                 // (toward the waiting room)
      for (const lat of [-4.6, 4.6]) {
        const n = facing(frontN(lat), lat), q = at(H1f(lat), lat, Y + 3.4).p.addScaledVector(n, 1.6), m = twoSided(boardTex, 2.6, 0.65, boardTex);
        m.position.copy(q); m.lookAt(q.clone().add(n)); scene.add(m);
        for (const e of [-1.0, 1.0]) { const r = q.clone().addScaledVector(new THREE.Vector3().crossVectors(n, new THREE.Vector3(0, 1, 0)), e); const t = new THREE.Mesh(new THREE.BoxGeometry(0.03, CORE_H + 0.3 - 3.72, 0.03), fin); t.position.set(r.x, Y + (3.72 + CORE_H + 0.3) / 2, r.z); scene.add(t); }
      }
      // and outside, under the canopy, a stanchion with the next trains, square to the tracks, one face toward Halsted and one
      // toward the doors (Steven, 2026-12-08: "turn the pid to face the same direction as the tracks")
      // (between the two door pairs' paths, Steven 2026-12-08; beside them since 2026-12-23, the stair coming up on the centre line; the times are the scenario GTFS's next
      // four departures here after 8:01 AM: X1, X1, X3, X4, a train every 3 to 5 minutes)
      {
        const l = -4.4, d = H1f(l) + 5.5, n = at(d, l).tan.clone().setY(0).normalize(), q = at(d, l, Y + 2.05).p;
        const pyl = textTexture(512, 400, (c) => {
          c.fillStyle = "#101418"; c.fillRect(0, 0, 512, 400); c.fillStyle = "#15a3bb"; c.fillRect(0, 0, 512, 72);
          c.fillStyle = "#fff"; c.font = "700 40px Helvetica, Arial, sans-serif"; c.textBaseline = "middle"; c.fillText("Trains", 28, 38);
          c.font = "600 34px Helvetica, Arial, sans-serif"; c.fillStyle = "#ffb43a";
          [["X1 South Chicago", "2 min"], ["X1 Highland Park", "5 min"], ["X3 Harvey", "10 min"], ["X4 Winnetka", "13 min"]].forEach(([w, t], k) => {
            const y = 120 + k * 72; c.textAlign = "left"; c.fillText(w, 28, y); c.textAlign = "right"; c.fillText(t, 484, y); });
        });
        const m = twoSided(pyl, 1.1, 0.86, pyl); m.position.copy(q); m.lookAt(q.clone().add(n)); scene.add(m);
        const box = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.96, 0.12), fin); box.position.copy(q); box.lookAt(q.clone().add(n)); box.scale.set(1, 1, 0.9); scene.add(box);
        m.children.forEach((c, k) => { c.position.z = k ? -0.075 : 0.075; });   // (2 cm proud of the box)
        post(d, l, Y, Y + 1.6, 0.14, fin);
      }
      // benches in rows, and planters by the glass
      for (const lat of [-6.2, -3.6, 3.6, 6.2]) for (const k of [0, 1]) {
        const d0 = hd0f(lat) + 4.4 + k * 3.4;
        block(d0, d0 + 2.6, lat, 0.55, Y + 0.42, Y + 0.48, wood); block(d0 + 0.2, d0 + 2.4, lat, 0.4, Y, Y + 0.42, fin);
      }
      // planters on the mezzanine (Steven: "there should be planters on the mezzanine, too"): long ones on the walkway's side
      // of each stair opening's guard and a pair flanking the doors (the ones by the landings removed: Steven, 2026-12-08); granite
      // boxes of low planting and grasses
      // (refined, Steven 2026-12-08: "refine the planter boxes and landscaping"): a granite box with a thin cap proud of its
      // sides and a shadow reveal at its foot; dark mulch sunk 8 cm below the rim; in it, low clipped boxwood, clumps of
      // ornamental grass (feather reed grass, tan heads) and purple salvia spikes
      const planter = (d0, d1, lat, w, H = 0.6) => {
        if (d1 - d0 < 1.2) return;
        block(d0 + 0.04, d1 - 0.04, lat, w - 0.08, Y, Y + 0.06, reveal);                       // the reveal at its foot
        block(d0, d1, lat, w, Y + 0.06, Y + H - 0.05, granite);
        for (const e of [-1, 1]) {                                                              // the cap: a rim, proud of the sides
          block(d0 - 0.03, d1 + 0.03, lat + e * (w / 2 - 0.035), 0.13, Y + H - 0.05, Y + H, capStone);
          block(e < 0 ? d0 - 0.03 : d1 - 0.07, e < 0 ? d0 + 0.07 : d1 + 0.03, lat, w + 0.06, Y + H - 0.05, Y + H, capStone);
        }
        block(d0 + 0.07, d1 - 0.07, lat, w - 0.14, Y + H - 0.06, Y + H - 0.03, mulch);          // the mulch, just below the rim
        const R = (k) => { const x = Math.sin(k * 12.9898 + d0 * 78.233 + lat * 3.7) * 43758.5; return x - Math.floor(x); };
        let k = 0;
        for (let d = d0 + 0.35; d < d1 - 0.3; d += 0.42, k++) {
          const side = lat + (w / 2 - 0.25) * (R(k) * 2 - 1) * 0.8, kind = k % 4;
          if (kind === 0 || kind === 2) {                                                        // boxwood: a clipped mound
            const r = 0.22 + 0.08 * R(k + 40), m = new THREE.Mesh(shrubGeo, shrubs[k % 3]), q = at(d, side, Y + H - 0.04 + r * 0.5);
            m.scale.set(r, r * 0.75, r); m.position.copy(q.p); m.rotation.y = R(k + 9) * 6; scene.add(m);
          } else if (kind === 1) {                                                               // grass: a fountain of blades, tan heads
            const q = at(d, side, Y + H - 0.04).p;
            for (let b = 0; b < 9; b++) {
              const a = b / 9 * Math.PI * 2 + R(k * 9 + b), tilt = 0.12 + 0.18 * R(k * 7 + b), h = 0.55 + 0.25 * R(k * 3 + b);
              const m = new THREE.Mesh(bladeGeo, b % 3 ? grassMat : grassHead);
              m.scale.set(1, h, 1); m.position.copy(q); m.rotation.set(Math.cos(a) * tilt, 0, Math.sin(a) * tilt); m.translateY(h / 2); scene.add(m);
            }
          } else {                                                                              // salvia: a low clump with purple spikes
            const q = at(d, side, Y + H - 0.04 + 0.06);
            const m = new THREE.Mesh(shrubGeo, shrubs[1]); m.scale.set(0.18, 0.11, 0.18); m.position.copy(q.p); scene.add(m);
            for (let b = 0; b < 6; b++) {
              const s = new THREE.Mesh(spikeGeo, salvia), a = b / 6 * Math.PI * 2;
              s.position.copy(q.p).add(new THREE.Vector3(Math.cos(a) * 0.09, 0.14 + 0.04 * R(b + k), Math.sin(a) * 0.09)); scene.add(s);
            }
          }
        }
      };
      const shrubGeo = new THREE.IcosahedronGeometry(1, 3), shrubs = [std(0x3f6b34, 0.9), std(0x587f3e, 0.9), std(0x2f5a32, 0.9)];
      const bladeGeo = new THREE.ConeGeometry(0.035, 1, 4), spikeGeo = new THREE.ConeGeometry(0.018, 0.2, 5);
      const grassMat = std(0x8a9a55, 0.9), grassHead = std(0xc9b47e, 0.9), salvia = std(0x8a6cc0, 0.8);
      const capStone = std(0x8d8f8e, 0.55), reveal = std(0x1c1e1f, 0.9), mulch = std(0x3a2c22, 1.0);
      for (const lat of [-(hW - 0.6), hW - 0.6]) for (const k of [0.25, 0.55]) {                // in the waiting room, by the glass
        const d = hd0f(lat) + k * HLEN;
        planter(d - 0.9, d + 0.9, lat, 0.8);
      }
      for (const sg of [1, -1]) {
        planter(H1f(sg * (OUT - 1.4)) + 2, Math.min(H1f(sg * (OUT - 1.4)) + 14, reach(sg * (OUT - 1.4)) - 5), sg * (OUT - 1.4), 0.9);   // along the mezzanine's edge
        planter(H1f(sg * 4.6) + 0.8, H1f(sg * 4.6) + 2.4, sg * 4.6, 1.6);                                     // flanking the doors
      }
      // the name in big letters along the canopy's front edge, facing Halsted, standing just proud of its sloping metal edge
      {
        const y = Y + HF - 0.05, [a, b] = [-RW, RW].map((l) => at(R1(l) + 0.45, l * (RW + 0.45) / RW, y).p), q = a.clone().add(b).multiplyScalar(0.5);   // (the edge's top runs straight from corner to corner)
        const n = new THREE.Vector3().crossVectors(b.clone().sub(a), new THREE.Vector3(0, 1, 0)).normalize();
        q.addScaledVector(n, -0.12);   // (n points back to the house)
        const m = twoSided(nameTex, 5.6, 1.4, nameTex); m.position.copy(q); m.lookAt(q.clone().add(n)); scene.add(m);
      }
    }
  };
  /* ---- the Metra Electric's island platforms (S.island): between two tracks, edges(d) -> [lo, hi] metres from the line,
          following both as they spread and close. A canopy down the middle, the name hung under it facing each track,
          and in the middle, past the cab, a stair: down to a pedestrian tunnel under the tracks, or (stair.reach) up onto
          a footbridge, as at 18th. No stair: the eastern pair's island across the tracks at the Hyde Park stations ---- */
  const islandStation = (S, edges, stair = null) => {
    const F = S.platFrom, T = S.platTo, STEP = 3;
    const std = (color, rough = 0.95) => new THREE.MeshStandardMaterial({ color, roughness: rough, side: THREE.DoubleSide });
    const conc = grain(std(0xb4b7b0), "concrete"), paving = grain(std(0x9da19c), "concrete"), face = std(0x3a3d3f), stepConc = std(0xa6aaa5), dim = std(0x16191b);
    const roofMat = new THREE.MeshStandardMaterial({ color: 0xc3c9cb, roughness: 0.8, side: THREE.DoubleSide, emissive: 0xc3c9cb, emissiveIntensity: 0.35 });
    const lo = (d) => edges(d)[0], hi = (d) => edges(d)[1], mid = (d) => (lo(d) + hi(d)) / 2, off = (f, k) => (d) => f(d) + k;
    // a strip from d0 to d1 between lateral a(d) at height ya and b(d) at yb
    const strip = (d0, d1, a, b, ya, yb, mat) => {
      const m = Math.max(1, Math.ceil((d1 - d0) / STEP));
      return ribbon((i) => { const d = d0 + (d1 - d0) * i / m; return [at(d, a(d), ya).p, at(d, b(d), yb).p]; }, m, mat);
    };
    const post = (d, side, y0, y1, w = 0.2, mat = steel) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, y1 - y0, w), mat), q = at(d, side, (y0 + y1) / 2);
      m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m);
      if (y0 < 2 && y1 - y0 > 1.5) COLUMNS.push({ x: q.p.x, z: q.p.z, r: w * 0.71 });
    };
    const sign = (tex, w, h, d, side, up, toward, back) => {             // toward: a lateral to face, or "train" (arriving trains)
      const q = at(d, side, up), m = twoSided(tex, w, h, back);
      m.position.copy(q.p); m.lookAt(toward === "train" ? q.p.clone().sub(q.tan) : at(d, toward, up).p); scene.add(m);
    };
    const SW = stair?.width || 1.8, RUN = stair?.run || 15, STEPS = stair?.steps || 40, sL = off(mid, -SW / 2), sR = off(mid, SW / 2);   // (narrow, to leave the platform its width)
    const TOP = stair ? stair.top + 0.02 : 0;
    const EX0 = !stair ? T : stair.reach ? stair.reach(mid(T)) - 0.6 - RUN : S.stop + 8;
    // the platform (round the stair's opening, if it goes down), its faces to the tracks, its ends, the tactile edges
    if (stair && !stair.reach) {
      strip(F, T, lo, sL, PLAT_UP, PLAT_UP, paving); strip(F, T, sR, hi, PLAT_UP, PLAT_UP, paving);
      strip(F, EX0, sL, sR, PLAT_UP, PLAT_UP, paving); strip(EX0 + RUN, T, sL, sR, PLAT_UP, PLAT_UP, paving);
    } else strip(F, T, lo, hi, PLAT_UP, PLAT_UP, paving);
    // (a side platform, stair.back: McCormick Place's for the outer tracks; its back edge is a wall, with no edge strip)
    const BACK = stair?.back || 0;
    for (const e of [lo, hi]) if (BACK !== (e === lo ? -1 : 1)) strip(F, T, e, e, -0.12, PLAT_UP, face);
    for (const d of [F, T]) ribbon((i) => { const lat = i ? hi(d) : lo(d); return [at(d, lat, -0.12).p, at(d, lat, PLAT_UP).p]; }, 1, conc);
    for (const d of [F + 0.12, T - 0.12]) endFence(d, lo(d) + (BACK === -1 ? 0.06 : FENCE_IN), hi(d) - (BACK === 1 ? 0.06 : FENCE_IN));
    if (BACK !== -1) strip(F, T, off(lo, 0.08), off(lo, 0.68), PLAT_UP + 0.012, PLAT_UP + 0.012, yellow);
    if (BACK !== 1) strip(F, T, off(hi, -0.68), off(hi, -0.08), PLAT_UP + 0.012, PLAT_UP + 0.012, yellow);
    if (BACK) {
      // the wall, up to the ceiling, the undercroft's columns standing in it every 9 m (where they aren't already: the
      // west one's is on their line), the name on it facing the track, and a board saying which trains call there
      const C = stair.ceiling, bk = BACK < 0 ? lo : hi, colMat = std(0x9a9b95, 0.9);
      strip(F, T, bk, bk, -0.12, C - 0.02, std(0x8e8f8a));
      for (let d = COVER[0] + 4; d < COVER[1] - 2; d += 9) {
        if (d < F + 0.5 || d > T - 0.5 || Math.abs(bk(d) - (SOUTH.latL + 1.2)) < 1 || Math.abs(bk(d) - (SOUTH.latR - 1.2)) < 1) continue;
        const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, C - PLAT_UP, 0.9), colMat), q = at(d, bk(d), (C + PLAT_UP) / 2);
        m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m);
      }
      const wallTex = stationName(S), toward = (d) => bk(d) - BACK * 10, onWall = (d) => bk(d) - BACK * (Math.abs(bk(d) - (SOUTH.latL + 1.2)) < 1 ? 0.5 : 0.06);
      for (let d = F + 8; d < T - 3; d += 18) if (!stair.dest || Math.abs(d - (T - 5)) > 3.4) sign(wallTex, 2.9, 0.72, d, onWall(d), 2.75, toward(d));   // (none behind the end board: they overlapped)
      if (stair.dest) {
        const board = textTexture(1024, 256, (c) => {
          c.fillStyle = "#1d3c78"; c.fillRect(0, 0, 1024, 256);
          c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle";
          fitFont(c, "Metra Electric · South Shore Line", 960, 92, "700 %px Helvetica, Arial, sans-serif"); c.fillText("Metra Electric · South Shore Line", 512, 88);
          fitFont(c, stair.dest, 960, 70, "500 %px Helvetica, Arial, sans-serif"); c.fillText(stair.dest, 512, 190);
        });
        for (let d = F + 17; d < T - 3; d += 36) sign(board, 3.6, 0.9, d, onWall(d), 2.75, toward(d));
        sign(board, 3.6, 0.9, T - 5, onWall(T - 5), 2.75, toward(T - 5));
      }
    }
    // the canopy: flat, on a row of posts down the middle, edged in teal
    const [CAN0, CAN1] = stair?.canopy || [S.d - 36, stair ? EX0 - 1.5 : S.stop + 13], ROOF = 4.45;
    if (!stair?.ceiling) {
      strip(CAN0, CAN1, off(lo, 0.4), off(hi, -0.4), ROOF, ROOF, roofMat);
      for (const e of [off(lo, 0.4), off(hi, -0.4)]) strip(CAN0, CAN1, e, e, ROOF - 0.22, ROOF + 0.02, teal);
    }
    const POSTS = 8.5;
    for (let d = CAN0 + 1; d <= CAN1 - 0.5; d += POSTS) post(d, mid(d), PLAT_UP, (stair?.ceiling || ROOF) - 0.02);
    // the name, hung under the canopy, back to back: one facing each track, in every other gap between the posts (a 2.9 m
    // board fits a gap's 8.3 m clear, so no post cuts through it)
    const nameTex = stationName(S);
    for (let d = CAN0 + 1 + POSTS / 2; d < CAN1 - 2; d += 2 * POSTS) sign(nameTex, 2.9, 0.72, d, mid(d), 3.55, mid(d) + 10);
    if (!stair) return;
    // the stair, and the way out on a frame over its foot
    S.exits = { [-1]: EX0, 1: EX0 }; S.stairRun = RUN; S.exitTop = TOP; S.stairLat = mid;
    const rise = (TOP - PLAT_UP) / STEPS, going = RUN / STEPS, yAt = (d) => PLAT_UP + Math.min(Math.max((d - EX0) / RUN, 0), 1) * (TOP - PLAT_UP);
    const mcc = stair.style === "mcc";
    const steps = new THREE.InstancedMesh(new THREE.BoxGeometry(SW - 0.03, Math.abs(rise), going), mcc ? std(0x3d8a82, 0.7) : stepConc, STEPS);
    for (let i = 0; i < STEPS; i++) { const d = EX0 + (i + 0.5) * going; place(steps, i, d, mid(d), PLAT_UP + (i + 0.5) * rise); }
    scene.add(steps);
    if (stair.nose) {                                              // (as openStation's: a dark strip on each step's edge)
      const nose = new THREE.InstancedMesh(new THREE.BoxGeometry(SW - 0.04, 0.035, 0.055), std(0x2a2d2f, 0.7), STEPS);
      for (let i = 0; i < STEPS; i++) { const d = EX0 + i * going + 0.0215; place(nose, i, d, mid(d), PLAT_UP + (i + 0.5) * rise + rise / 2 - 0.0115); }
      scene.add(nose);
    }
    const n8 = (d0, d1, a, ya, yb, mat) => ribbon((i) => { const d = d0 + i * (d1 - d0) / 8; return [at(d, a(d), ya(d)).p, at(d, a(d), yb(d)).p]; }, 8, mat);
    for (const e of [sL, sR]) {
      if (mcc) {                                                   // McCormick Place's: a wall to the ceiling toward our track, glass and a handrail on the other side
        const wallE = BACK < 0 ? sR : sL;                          // (on a side platform, toward its track)
        if (e === wallE) n8(EX0, EX0 + RUN + 0.6, off(e, BACK < 0 ? 0.04 : -0.04), () => PLAT_UP, () => stair.ceiling, std(0xd8dad5));   // (clear of the treads' ends)
        else { n8(EX0, EX0 + RUN + 0.6, e, (d) => yAt(d) - 0.4, (d) => yAt(d) + 0.05, conc); n8(EX0, EX0 + RUN + 0.6, e, (d) => yAt(d) + 0.05, (d) => yAt(d) + 1.0, glass); n8(EX0, EX0 + RUN + 0.6, e, (d) => yAt(d) + 1.0, (d) => yAt(d) + 1.08, handrail); }   // (glass, as at the other stops: Steven, 2026-12-27)
      } else if (stair.reach) {                                    // up: stringers, glass balustrades and handrails, sloping with it
        n8(EX0, EX0 + RUN + 0.6, e, (d) => yAt(d) - 0.4, (d) => yAt(d) + 0.05, conc);
        n8(EX0, EX0 + RUN + 0.6, e, (d) => yAt(d) + 0.05, (d) => yAt(d) + 1.0, glass);
        n8(EX0, EX0 + RUN + 0.6, e, (d) => yAt(d) + 1.0, (d) => yAt(d) + 1.08, handrail);
      } else {                                                     // down: the opening's walls, with a glass guard round it
        strip(EX0, EX0 + RUN, e, e, -0.12, PLAT_UP, face);
        strip(EX0, EX0 + RUN, e, e, PLAT_UP, PLAT_UP + 1.05, glass);
        strip(EX0, EX0 + RUN, e, e, PLAT_UP + 1.05, PLAT_UP + 1.12, handrail);
      }
    }
    if (stair.reach) ribbon((i) => { const d = EX0 + 0.8 + i * (RUN - 0.8) / 8; return [at(d, sL(d), yAt(d) - 0.4).p, at(d, sR(d), yAt(d) - 0.4).p]; }, 8, conc);   // soffit, sloping with the stair
    if (mcc) {                                                     // its foot: the ochre posts (the name band they carry left out for now, Steven), and the mosaic column
      const C = stair.ceiling, dp = EX0 - 0.35, ochre = std(0xc98a3a, 0.8);
      for (const lat of [sL(dp) - 0.3, sR(dp) + 0.3]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, C - PLAT_UP, 0.5), ochre), q = at(dp, lat, (C + PLAT_UP) / 2); m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); }
      const [mc, mx] = hiCanvas(128, 256), hsh = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
      for (let i = 0; i < 16; i++) for (let j = 0; j < 32; j++) { const k = hsh(i * 37 + j * 11 + 5); mx.fillStyle = `hsl(${200 + k * 18}, ${45 + k * 20}%, ${48 + hsh(i * 7 + j * 3) * 28}%)`; mx.fillRect(i * 8 + 0.5, j * 8 + 0.5, 7, 7); }
      const mosaic = new THREE.CanvasTexture(mc); mosaic.colorSpace = THREE.SRGBColorSpace; mosaic.wrapS = mosaic.wrapT = THREE.RepeatWrapping; mosaic.repeat.set(1, 2.5);
      const dm = EX0 + 3, wide = Math.max(0.5, Math.min(0.9, BACK < 0 ? sL(dm) - lo(dm) - 0.9 : hi(dm) - sR(dm) - 0.9));
      const col = new THREE.Mesh(new THREE.BoxGeometry(wide, C - PLAT_UP, 1.6), new THREE.MeshStandardMaterial({ map: mosaic, roughness: 0.35, metalness: 0.1 }));
      const q = at(dm, BACK < 0 ? sL(dm) - 0.25 - wide / 2 : sR(dm) + 0.25 + wide / 2, (C + PLAT_UP) / 2); col.position.copy(q.p); col.lookAt(q.p.clone().add(q.tan)); scene.add(col);
    }
    if (mcc && BACK) {                                             // a side platform's lift, against the wall behind the stair (assumed): a glass shaft on a steel frame
      const C = stair.ceiling, H = C - PLAT_UP, de = EX0 - 7, W = 2.0, L = 2.4, la = (BACK < 0 ? lo(de) : hi(de)) - BACK * (W / 2 + 0.05);
      const box = (w, h, l, lat, y, dd, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), mat), q = at(dd, lat, y); m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); };
      box(W, H, L, la, PLAT_UP + H / 2, de, glass);
      for (const u of [-1, 1]) for (const v of [-1, 1]) box(0.12, H, 0.12, la + u * W / 2, PLAT_UP + H / 2, de + v * L / 2, steel);
      box(W - 0.3, 2.5, L - 0.3, la, PLAT_UP + 1.25, de, std(0xb9bec2, 0.5));                 // the car, waiting at the platform
      box(0.06, 2.3, 1.2, la + BACK * -(W / 2 + 0.02), PLAT_UP + 1.15, de, std(0x7d8488, 0.4)); // its doors, facing the platform
    }
    if (stair.hole) {                                              // through the ceiling: a landing, and a stairwell lit from the concourse
      const h0 = EX0 + 0.45 * RUN, h1 = EX0 + RUN + 2.5, wL = off(mid, -1.3), wR = off(mid, 1.3), C = stair.ceiling;
      strip(EX0 + RUN, h1, wL, wR, TOP, TOP, paving);
      for (const e of [wL, wR]) strip(h0, h1, e, e, C - 0.02, TOP + 2.6, conc);
      for (const d of [h0, h1]) ribbon((i) => [at(d, i ? wR(d) : wL(d), C - 0.02).p, at(d, i ? wR(d) : wL(d), TOP + 2.6).p], 1, conc);
      strip(h0, h1, wL, wR, TOP + 2.6, TOP + 2.6, new THREE.MeshBasicMaterial({ color: 0xf1eee4, side: THREE.DoubleSide }));
    }
    else {                                                         // the far end's wall, and the dark mouth of the tunnel below
      ribbon((i) => { const d = EX0 + RUN, lat = i ? sR(d) : sL(d); return [at(d, lat, -0.12).p, at(d, lat, PLAT_UP).p]; }, 1, dim);
      strip(EX0 + RUN * PLAT_UP / (PLAT_UP - TOP), EX0 + RUN, off(sL, 0.02), off(sR, -0.02), -0.06, -0.06, dim);
    }
    // the way out, on two posts just behind it (as an arriving train sees it)
    sign(exitSign(S, false, !stair.reach), 1.8, 0.45, EX0 - 1.2, mid(EX0 - 1.2), 3.92, "train", exitSign(S, true, !stair.reach));
    for (const e of [-0.94, 0.94]) post(EX0 - 1.2, mid(EX0 - 1.2) + e, PLAT_UP, 4.14, 0.08);   // (at the sign's two ends, not across its back)
  };
  for (const [S, side] of ISLANDS) {
    if (S === M18 || S === CH) continue;                           // (built by their own calls)
    islandStation(S, S.island.edges, ISLAND_UP.get(S) || { top: -3.6 });
    // at the Hyde Park stations, the eastern pair's island too, across the tracks
    if (side < 0) islandStation(S, islandEdges(1, otherAt, (d) => meSide(2, d)));
  }
  // McCormick Place's side platforms on the outer tracks, for the Metra Electric and South Shore (see ISLAND_UP); on a copy
  // of the stop, so that its island's stair stays the one its riders use
  for (const P of SOUTH_STOPS[6].sidePlats) islandStation({ ...SOUTH_STOPS[6] }, P.edges, P.stair);
  /* ---- McCormick Place's lit ceiling (Steven, 2026-11-27: "cool overhead lighting"; all assumed): coffered. Concrete
          beams MCC_BEAM deep span the undercroft every MCC_BAY metres, and every bay between them is a lit coffer: a cool
          white light trough down the middle of each track, and over each platform two warm panels, each with a soft glow
          on the ceiling round it and, under the platforms', a pool of brighter paving. Only where the line is under one
          of the buildings (COVER_IN); the beams open, and the platforms' panels stop, over the stairs' openings. All
          unlit, emissive-looking materials (as the tunnel's lamps are), instanced: seven draws, and the beams cut round the openings ---- */
  if (COVER[0] < COVER[1]) {
    const MP = SOUTH_STOPS[6], MCC_BAY = 4.5, C = COVER_UP, covered = (d) => COVER_IN.has(Math.round(d / 4));
    const glowTex = (() => {                                       // a soft round glow, white, tinted by each material
      const [cv, c] = hiCanvas(128, 128), g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.45, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g; c.fillRect(0, 0, 128, 128);
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const glow = (color, opacity) => new THREE.MeshBasicMaterial({ map: glowTex, color, transparent: true, opacity, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
    const flat = (w, l) => new THREE.PlaneGeometry(w, l).rotateX(-Math.PI / 2);   // lying flat, w across the line, l along it
    // (the ceiling's things at a height above the ground, not the rail, as the slab is: where the track is banked, the
    // rail beside it is higher or lower)
    const up = (mesh, i, d, lat, y) => { const q = at(d, lat, 0); q.p.y = y; setInst(mesh, i, q.p, q.tan); };
    // the bays' middles, and the stairs' openings (d range, and each one's middle)
    const bays = []; for (let d = COVER[0] + MCC_BAY / 2; d < COVER[1]; d += MCC_BAY) if (covered(d)) bays.push(d);
    const U = MP.upStairs[0], H0 = U.from - 0.5, H1 = U.from + U.run + 3, holeMids = MP.upStairs.map((u) => u.mid);
    // the beams: whole ones instanced, and those over the openings in pieces round them
    const beamMat = new THREE.MeshStandardMaterial({ color: 0x8d8f8b, roughness: 0.9, emissive: 0x34322e });
    const L0 = SOUTH.latL, L1 = SOUTH.latR, whole = [], cut = [];
    for (const d of bays) { const e = d + MCC_BAY / 2; if (covered(e)) (e > H0 && e < H1 ? cut : whole).push(e); }
    const beams = new THREE.InstancedMesh(new THREE.BoxGeometry(L1 - L0, MCC_BEAM, 0.5), beamMat, whole.length);
    whole.forEach((e, i) => up(beams, i, e, (L0 + L1) / 2, C - MCC_BEAM / 2));
    scene.add(beams);
    for (const e of cut) {
      const gaps = holeMids.map((m) => [m(e) - 1.45, m(e) + 1.45]).sort((a, b) => a[0] - b[0]);
      let a = L0;
      for (const [g0, g1] of [...gaps, [L1, L1]]) {
        if (g0 - a > 0.2) { const m = new THREE.Mesh(new THREE.BoxGeometry(g0 - a, MCC_BEAM, 0.5), beamMat), q = at(e, (a + g0) / 2, 0); q.p.y = C - MCC_BEAM / 2; m.position.copy(q.p); m.lookAt(q.p.clone().add(q.tan)); scene.add(m); }
        a = g1;
      }
    }
    // over the tracks: the cool troughs, their glow on the ceiling, and a faint wash on the track bed
    const TRACKS = [(d) => meSide(0, d), sideAt, otherAt, (d) => meSide(2, d)];
    const troughs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.42, 0.06, MCC_BAY - 1.0), new THREE.MeshBasicMaterial({ color: 0xe6f3ff, toneMapped: false }), bays.length * 4);
    const coolGlow = new THREE.InstancedMesh(flat(2.6, MCC_BAY - 0.7), glow(0x86b8ff, 0.42), bays.length * 4);
    const coolWash = new THREE.InstancedMesh(flat(3.2, MCC_BAY + 0.6), glow(0x6f9fe0, 0.1), bays.length * 4);
    bays.forEach((d, i) => TRACKS.forEach((tr, k) => {
      up(troughs, i * 4 + k, d, tr(d), C - 0.057); up(coolGlow, i * 4 + k, d, tr(d), C - 0.09); place(coolWash, i * 4 + k, d, tr(d), 0.02);
    }));
    scene.add(troughs, coolGlow, coolWash);
    // over the platforms (the island and the two side platforms, along their length): the warm panels, glow and pools
    const PLATS = [MP.island.edges, ...MP.sidePlats.map((P) => P.edges)], spots = [];
    for (const d of bays) if (d - MCC_BAY / 2 > MP.platFrom && d + MCC_BAY / 2 < MP.platTo && (d + MCC_BAY / 2 < H0 || d - MCC_BAY / 2 > H1)) for (const e of PLATS) spots.push([d, e]);
    const panels = new THREE.InstancedMesh(new THREE.BoxGeometry(0.9, 0.06, MCC_BAY - 1.3), new THREE.MeshBasicMaterial({ color: 0xffe6bf, toneMapped: false }), spots.length * 2);
    const warmGlow = new THREE.InstancedMesh(flat(4.2, MCC_BAY - 0.5), glow(0xffbf73, 0.5), spots.length);
    const pools = new THREE.InstancedMesh(flat(4.4, MCC_BAY + 0.8), glow(0xffd29a, 0.2), spots.length);
    spots.forEach(([d, e], i) => {
      const [lo, hi] = e(d), mid = (lo + hi) / 2, half = Math.min(1.4, (hi - lo) / 2 - 1.0);
      up(panels, i * 2, d, mid - half, C - 0.057); up(panels, i * 2 + 1, d, mid + half, C - 0.057);   // (their tops 7 mm below the ceiling, not in its plane)
      up(warmGlow, i, d, mid, C - 0.09); place(pools, i, d, mid, PLAT_UP + 0.02);
    });
    scene.add(panels, warmGlow, pools);
  }
  // 18th's: up onto the East 18th St footbridge, which crosses just past the north end of the island
  islandStation(M18, M18.island.edges, { top: BRIDGE_DECK, reach: (side) => bridgeCross(side) - BRIDGE_W / 2 });
  // Chicago/Halsted's: where a line `side` metres from the centreline passes under the Halsted St viaduct's east edge
  openStation(CH, { top: VIA_DECK + 0.135, mezz: true, reach: (side) => { let d = CH.d; while (d < LENGTH - 5 && at(d, side).p.x > chicagoHalstedEastEdge(at(d, side).p.z)) d += 0.25; return d; } });
  // Clybourn's: stairs down from each platform to a pedestrian tunnel under the tracks (assumed)
  openStation(CLY, { top: -3.6, down: true, reach: () => CLY.bridge });
  // (and the new stops on the UP North, all assumed, likewise)
  // Division/Elston's and every new UP North stop's (Addison/Lincoln to Rogers Park): stairs down from each platform to an
  // underpass (the openings only, as at Clybourn)
  const UNDERPASS = [DIV, ...NORTH_STOPS];             // stairs down to the street under the line
  for (const S of UNDERPASS) openStation(S, { top: -3.6, down: true, reach: () => S.bridge });
  for (const S of NORTH_STOPS.filter((S) => !UNDERPASS.includes(S))) {
    openStation(S, { top: BRIDGE_DECK, reach: () => S.bridge - BRIDGE_W / 2 });
    const std = (color, rough = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, side: THREE.DoubleSide });
    const deckMat = std(0x9da19c), sideMat = std(0xb8bbb5), towerMat = std(0x9fa6a8, 0.6);
    const b = S.bridge, H = BRIDGE_W / 2, L = PLAT_OUT + 9, TOP = BRIDGE_DECK, THICK = 0.9, n = 16;
    const across = (d, y0, y1, mat) => ribbon((i) => { const lat = -L + 2 * L * i / n; return [at(d, lat, y0).p, at(d, lat, y1).p]; }, n, mat);
    const deck = (y) => ribbon((i) => { const lat = -L + 2 * L * i / n; return [at(b - H, lat, y).p, at(b + H, lat, y).p]; }, n, deckMat);
    deck(TOP); deck(TOP - THICK);
    for (const e of [-1, 1]) {
      across(b + e * H, TOP - THICK, TOP + 0.25, sideMat);        // the deck's edge, and a curb
      across(b + e * H, TOP + 0.25, TOP + 1.3, glass);            // glass parapet
      across(b + e * H, TOP + 1.3, TOP + 1.4, handrail);
    }
    for (const sg of [-1, 1]) {                                   // the towers: from the ground to a roof over the deck
      const q = at(b, sg * (L + 2.4)), m = new THREE.Mesh(new THREE.BoxGeometry(5.2, TOP + 3.2, 4.8), towerMat);
      m.position.copy(q.p).setY((TOP + 3.2) / 2 - 0.1); m.lookAt(m.position.clone().add(q.tan)); scene.add(m);
      const band = new THREE.Mesh(new THREE.BoxGeometry(5.3, 0.5, 4.9), teal);
      band.position.copy(q.p).setY(TOP + 2.4); band.lookAt(band.position.clone().add(q.tan)); scene.add(band);
    }
  }

  // The Brown Line's inbound track (toward the Loop, south-east): of its two main tracks, the one on the right of a train
  // heading that way (the 'L' runs on the right), as points every 3 m in the direction of travel, at its rail height.
  let BROWN_IN = null;
  const brownInbound = () => {
    const ways = BROWN_LINE.filter((w) => w.length >= 20).map((w) => w.map(([lon, lat]) => { const q = lonLat(lon, lat); return new THREE.Vector3(q.x, 8.8 + EMB_NORTH, q.z); }));
    const se = new THREE.Vector3(1, 0, 1).normalize(), right = new THREE.Vector3(-se.z, 0, se.x);
    const way = ways.sort((a, b) => b.reduce((m, p) => m + p.dot(right), 0) / b.length - a.reduce((m, p) => m + p.dot(right), 0) / a.length)[0];
    if (way[way.length - 1].clone().sub(way[0]).dot(se) < 0) way.reverse();
    const pts = [way[0]];
    for (let i = 1; i < way.length; i++) { const n = Math.max(1, Math.round(way[i].distanceTo(way[i - 1]) / 3)); for (let k = 1; k <= n; k++) pts.push(way[i - 1].clone().lerp(way[i], k / n)); }
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + pts[i].distanceTo(pts[i - 1]));
    return { pts, cum, len: cum[cum.length - 1] };
  };

  /* ---- the Brown Line (CTA's Ravenswood Branch) overhead just south of Addison/Lincoln, on OSM's alignment (BROWN_LINE):
          each track on a steel deck with side girders, ties and rails, on a column every 15 m, none on our railway. Its
          rail is BROWN_UP above ours, clear of our wires (assumed: in reality the UP North is on an embankment there,
          and the 'L' crosses over it) ---- */
  {
    BROWN_IN = brownInbound();
    const BROWN_UP = 8.8 + EMB_NORTH, HALF = 1.9, GIRDER = 1.3, structural = new THREE.MeshStandardMaterial({ color: 0x47524c, roughness: 0.75, metalness: 0.2, side: THREE.DoubleSide });
    for (const way of BROWN_LINE) {
      // the way every 3 m, and its sideways direction at each point
      const raw = way.map(([lon, lat]) => { const q = lonLat(lon, lat); return new THREE.Vector3(q.x, BROWN_UP, q.z); }), pts = [raw[0]];
      for (let i = 1; i < raw.length; i++) { const n = Math.max(1, Math.round(raw[i].distanceTo(raw[i - 1]) / 3)); for (let k = 1; k <= n; k++) pts.push(raw[i - 1].clone().lerp(raw[i], k / n)); }
      const side = pts.map((p, i) => { const t = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[Math.max(i - 1, 0)]).setY(0).normalize(); return new THREE.Vector3(-t.z, 0, t.x); });
      const band = (lat0, y0, lat1, y1, mat) => ribbon((i) => [pts[i].clone().addScaledVector(side[i], lat0).setY(y0), pts[i].clone().addScaledVector(side[i], lat1).setY(y1)], pts.length - 1, mat);
      band(-HALF, BROWN_UP - 0.35, HALF, BROWN_UP - 0.35, structural);                                    // deck
      for (const sg of [-1, 1]) band(sg * HALF, BROWN_UP - GIRDER, sg * HALF, BROWN_UP - 0.2, structural);   // side girders
      band(-HALF, BROWN_UP - GIRDER, HALF, BROWN_UP - GIRDER, structural);                                // their bottom flange
      for (const r of [-0.7175, 0.7175]) {
        const c = new THREE.CatmullRomCurve3(pts.map((p, i) => p.clone().addScaledVector(side[i], r).setY(BROWN_UP)));
        scene.add(new THREE.Mesh(new THREE.TubeGeometry(c, pts.length * 2, 0.05, 5, false), railMat));
      }
      const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(2.5, 0.14, 0.24), tieMat, pts.length * 4);
      let n = 0;
      for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < 4; k++) {
        const p = pts[i].clone().lerp(pts[i + 1], k / 4).setY(BROWN_UP - 0.25), t = pts[i + 1].clone().sub(pts[i]).setY(0).normalize();
        setInst(ties, n++, p, t, 0);
      }
      ties.count = n; scene.add(ties);
      for (let i = 0; i < pts.length; i += 5) {                     // columns, every 15 m, but none on our railway
        const p = pts[i];
        if (nearRailway(p.x, p.z, 3)) continue;
        const col = new THREE.Mesh(new THREE.BoxGeometry(0.5, BROWN_UP - GIRDER, 0.5), structural);
        col.position.set(p.x, (BROWN_UP - GIRDER) / 2, p.z); scene.add(col);
      }
    }
  }

  /* ---- the Brown Line's Addison station: its two side platforms on OSM's outlines, at the 'L''s height, under canopies
          on posts, with the station's name (the platforms' height above the rail, the canopies and signs assumed) ---- */
  {
    const RAIL = 8.8 + EMB_NORTH, TOP = RAIL + 0.95, std = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, side: THREE.DoubleSide, ...extra });
    const deck = std(0xa7a8a3), edge = std(0xd9b43a), roofMat = std(0x5b4a3e), postMat = std(0x3c3530, { metalness: 0.3 });
    const [cv, c] = hiCanvas(512, 128);
    c.fillStyle = "#1d1d1f"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#62361b"; c.fillRect(0, 100, 512, 28);
    c.fillStyle = "#fff"; c.font = "bold 66px Helvetica, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("Addison", 256, 52);
    const signTex = new THREE.CanvasTexture(cv); signTex.colorSpace = THREE.SRGBColorSpace;
    const signMat = new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6, side: THREE.DoubleSide });
    for (const outline of BROWN_ADDISON) {
      const ring = outline.map(([lon, lat]) => { const q = lonLat(lon, lat); return V2(q.x, -q.z); });
      for (const [y, mat] of [[TOP, deck], [RAIL - 0.5, deck], [RAIL + 4.3, roofMat]]) {
        const g = new THREE.ShapeGeometry(new THREE.Shape(ring)); g.rotateX(-Math.PI / 2); g.translate(0, y, 0);
        scene.add(new THREE.Mesh(g, mat));
      }
      for (let i = 0; i + 1 < ring.length; i++) {                 // the platform's edge faces
        const a = ring[i], b = ring[i + 1];
        ribbon((k) => [new THREE.Vector3(k ? b.x : a.x, RAIL - 0.5, -(k ? b.y : a.y)), new THREE.Vector3(k ? b.x : a.x, TOP, -(k ? b.y : a.y))], 1, edge);
      }
      // posts and name signs along its long axis: between its two farthest-apart points
      let A = ring[0], B = ring[0];
      for (const p of ring) for (const q of ring) if (p.distanceTo(q) > A.distanceTo(B)) { A = p; B = q; }
      const len = A.distanceTo(B), cx = ring.reduce((m, p) => m + p.x, 0) / ring.length, cy = ring.reduce((m, p) => m + p.y, 0) / ring.length;
      const u = B.clone().sub(A).normalize(), mid0 = A.clone().add(B).multiplyScalar(0.5), off = V2(cx, cy).sub(mid0);
      for (let s = 4; s < len - 3; s += 9) {
        const q = A.clone().addScaledVector(u, s).add(off);
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.25, RAIL + 4.3 - TOP, 0.25), postMat);
        post.position.set(q.x, (TOP + RAIL + 4.3) / 2, -q.y); scene.add(post);
        if (Math.round(s / 9) % 2) {
          const sg = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), signMat);
          sg.position.set(q.x, TOP + 2.6, -q.y); sg.lookAt(sg.position.clone().add(new THREE.Vector3(-u.y, 0, -u.x))); scene.add(sg);
        }
      }
    }
  }

  /* ---- the UP North's bridge over the North Branch at Webster Ave (assets/webster-bridge.js; its design assumed) ---- */
  { const mid = (BRIDGE.d0 + BRIDGE.d1) / 2; buildRiverBridge({ THREE, scene, at, d0: BRIDGE.d0, d1: BRIDGE.d1, ground: EMB(BRIDGE.d0), trackLats: [otherAt(mid), sideAt(mid)] }); }

  /* ---- the East 18th St footbridge, from OpenStreetMap: a concrete deck with glass parapets, on piers kept clear
          of the railway. It rises from the ground at each end to BRIDGE_DECK over the span (the heights between
          are assumed: an even grade on each ramp) ---- */
  {
    const P = FOOTBRIDGE, cum = [0];
    for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + P[i].distanceTo(P[i - 1]));
    const hAt = (s) => s <= cum[3] ? BRIDGE_DECK * s / cum[3] : s <= cum[5] ? BRIDGE_DECK : BRIDGE_DECK * (cum[7] - s) / (cum[7] - cum[5]);
    const std = (color, rough = 0.9) => new THREE.MeshStandardMaterial({ color, roughness: rough, side: THREE.DoubleSide });
    const deckMat = std(0x9da19c), sideMat = std(0xb8bbb5), pierMat = std(0xa9ada8);
    const quads = (mat) => { const pos = []; return { q: (a, b, c, d) => pos.push(...a, ...b, ...c, ...a, ...c, ...d), add: () => {
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); scene.add(new THREE.Mesh(g, mat)); } }; };
    const deck = quads(deckMat), sides = quads(sideMat), glassQ = quads(glass), rail = quads(handrail);
    const H = BRIDGE_W / 2, THICK = 0.9;
    const pierAt = [];
    for (let i = 1; i < P.length; i++) {
      const A = P[i - 1], B = P[i], n = Math.max(1, Math.ceil(A.distanceTo(B) / 3)), dir = B.clone().sub(A).normalize(), nx = -dir.y, nz = dir.x;
      for (let k = 0; k < n; k++) {
        const s0 = cum[i - 1] + (cum[i] - cum[i - 1]) * k / n, s1 = cum[i - 1] + (cum[i] - cum[i - 1]) * (k + 1) / n;
        const p0 = A.clone().lerp(B, k / n), p1 = A.clone().lerp(B, (k + 1) / n), h0 = hAt(s0), h1 = hAt(s1);
        const v = (p, sg, h) => [p.x + nx * H * sg, h, p.y + nz * H * sg];
        deck.q(v(p0, -1, h0), v(p1, -1, h1), v(p1, 1, h1), v(p0, 1, h0));                                   // the walking surface
        deck.q(v(p0, -1, h0 - THICK), v(p1, -1, h1 - THICK), v(p1, 1, h1 - THICK), v(p0, 1, h0 - THICK));   // its underside
        for (const sg of [-1, 1]) {
          sides.q(v(p0, sg, h0 - THICK), v(p1, sg, h1 - THICK), v(p1, sg, h1 + 0.25), v(p0, sg, h0 + 0.25)); // the deck's edge, and a curb
          glassQ.q(v(p0, sg, h0 + 0.25), v(p1, sg, h1 + 0.25), v(p1, sg, h1 + 1.3), v(p0, sg, h0 + 1.3));   // glass parapet
          rail.q(v(p0, sg, h0 + 1.3), v(p1, sg, h1 + 1.3), v(p1, sg, h1 + 1.4), v(p0, sg, h0 + 1.4));       // handrail
        }
      }
      for (let s = cum[i - 1]; s < cum[i]; s += 12) pierAt.push([A.clone().lerp(B, (s - cum[i - 1]) / (cum[i] - cum[i - 1])), hAt(s)]);
    }
    for (let i = 1; i < P.length - 1; i++) {                      // a pad at each bend, so the pieces meet
      const g = new THREE.CylinderGeometry(H, H, THICK, 24); g.translate(P[i].x, hAt(cum[i]) - THICK / 2, P[i].y); scene.add(new THREE.Mesh(g, deckMat));
    }
    deck.add(); sides.add(); glassQ.add(); rail.add();
    for (const [p, h] of pierAt) {
      if (h < 1.5 || nearRailway(p.x, p.y, -1.5)) continue;       // none on the railway, and none where the ramp is nearly down
      const g = new THREE.BoxGeometry(0.8, h - THICK, 0.8); g.translate(p.x, (h - THICK) / 2, p.y); scene.add(new THREE.Mesh(g, pierMat));
    }
    {                                                              // and one standing on 18th's platform, with a beam across under the deck (Steven, 2026-12-27; assumed)
      const mid = (d) => { const [a, b] = M18.island.edges(d); return (a + b) / 2; }; let d = bridgeCross(0); for (let i = 0; i < 4; i++) d = bridgeCross(mid(d));
      const q = at(d, mid(d)), A = P[3], B = P[5], across = Math.atan2(-(B.y - A.y), B.x - A.x), foot = q.p.y - 0.1, top = BRIDGE_DECK - THICK, CAP = 0.7;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, top - CAP - foot, 28), pierMat); col.position.set(q.p.x, (foot + top - CAP) / 2, q.p.z);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.0, CAP, BRIDGE_W - 0.3), pierMat); cap.position.set(q.p.x, top - CAP / 2, q.p.z); cap.rotation.y = across;
      for (const m of [col, cap]) { m.castShadow = true; m.receiveShadow = true; scene.add(m); }
      COLUMNS.push({ x: q.p.x, z: q.p.z, r: 0.42 });
    }
    addFences();
  }

  // Who is on the train's own platform before and after its doors have been open: `boarders` get on
  // (and vanish), `leavers` have got off. The dissolve halfway through each dwell swaps one for the other.
  // strollers: with opts.motion (index.html, unless ?nomotion; Steven approved it 2026-12-22), those who got off really walk, at every stop: { mesh, si, place(metres), v }
  const strollers = [], MOTION = !!opts.motion;
  const boarders = ALL.map(() => []), leavers = ALL.map(() => []), farBoarders = ALL.map(() => []);

  /* ---- people waiting on the platforms: ten kinds of rider (assets/people.js), each varied in skin tone, hair and
          clothes by its seed. Every station
          has someone using a wheelchair, someone with a baby in a stroller, someone with a bike, adults
          with children, and travellers with luggage (one alone, two as a couple). Each is built facing
          +z, then stood on a platform and turned. They don't move. ---- */
  const peopleSpots = [];                                 // { kind, station, pos, d, side } for the preview views
  {
    const { hash, wheelchairUser, withStroller, withBike, family, traveller, couple, crowd, walker, walking, tallOf, turnHeads, bake, contact } = peopleKit({ THREE, fine: true });   // (assets/people.js)
    // sg: the platform (see platAt); those on our train's (sg === S.our) board it, and "track" faces the track they wait for
    const stand = (g, kind, si, d, side, yaw, face = "track", up = PLAT_UP, waiting = true, sg = Math.sign(side)) => {
      const S = ALL[si], q = at(d, side, up);
      g.position.copy(q.p);
      g.lookAt(face === "track" ? at(d, trackFor(S, sg, d), up).p : q.p.clone().addScaledVector(q.tan, face === "ahead" ? 1 : -1));
      g.rotateY(yaw);
      scene.add(g);
      if (!waiting) return;
      // heads turned a little toward the train they wait for, up the line where it comes from (ours runs up it; the
      // other track's trains, down it, but those on the far side of the Hyde Park islands run up it too: farDir)
      const from = d + (sg === S.our || (S.island && S.island.farDir > 0) ? -12 : 12);
      turnHeads(g, at(from, trackFor(S, sg, from), up + 1.5).p);
      peopleSpots.push({ kind, station: si, pos: q.p.clone(), d, side });
      if (sg === S.our) boarders[si].push(g);                // on the platform beside the train's track: these get on it
      else farBoarders[si].push(g);                          // and these, the train on the other track (at Union Station, where the two meet)
    };
    ALL.forEach((S, si) => {
      // pi: the station's place in the crowd's seeds. 18th, added first along the line, takes the next free
      // one (5), so every other station keeps the crowd it had before 18th was in the film.
      const pi = si === 0 ? 5 : si <= 5 ? si - 1 : si;              // (Division/Elston and Clybourn, added after, take 6 and 7)
      const sw = pi % 2 ? -1 : 1, K = pi * 100;              // alternate which platform each of the fixed ones is on
      // An island's stair is down its middle (from SPAN[0] to SPAN[1]): nobody on wheels waits beside it (they wait
      // behind it), and anyone else there keeps to the strip between its opening and the platform edge.
      const SPAN = S.island && S.stairLat ? [(S.mezzLifts?.[0]?.[0] ?? S.exits[1] - 0.5) - 1, S.exits[1] + S.stairRun + 1] : null, WHEELS = ["wheelchair", "stroller", "bike"];
      const besideStair = (d) => SPAN && d > SPAN[0] && d < SPAN[1];
      const strip = (d) => { const [lo, hi] = S.island.edges(d); return (Math.abs(hi - lo) - 2.6) / 2 - 0.35; };
      // the room each kind of waiting passenger takes (a radius, m): nobody stands closer than the sum of two
      const ROOM = { standing: 0.42, family: 0.95, couple: 0.75, traveller: 0.65, bike: 1.0, stroller: 0.85, wheelchair: 0.75 };
      const crowded = (kind, pos) => peopleSpots.some((o) => o.station === si && o.pos.distanceTo(pos) < (ROOM[kind] ?? 0.6) + (ROOM[o.kind] ?? 0.6))
        || COLUMNS.some((c) => Math.hypot(c.x - pos.x, c.z - pos.z) < (ROOM[kind] ?? 0.6) * 0.75 + c.r);   // (and of posts and columns)
      // someone waiting at d, x metres back from the edge of platform sg
      const wait = (g, kind, d, sg, x, yaw, face) => {
        if (besideStair(d)) { if (WHEELS.includes(kind)) d = SPAN[0] - 1 - 2.5 * WHEELS.indexOf(kind); else x = Math.min(x, strip(d)); }
        for (let k = 0; k < 30 && crowded(kind, at(d, platAt(S, sg, x, d), PLAT_UP).p); k++) d -= 0.5;   // (Steven, 2026-12-08: no two bodies in one place)
        stand(g, kind, si, d, platAt(S, sg, x, d), yaw, face, PLAT_UP, true, sg);
      };
      // Everyone waits behind where the cab stops, along the train: nobody at the far end of the platform, past it.
      // Someone using a wheelchair waits on the train's own platform, and boards: whoever is seen waiting before the
      // train arrives is gone once its doors close (Steven, 2026-11-28), so nobody on wheels waits across the tracks,
      // where on an island they'd be left standing beside the departing train
      wait(wheelchairUser(K + 1), "wheelchair", S.stop - 9 - pi * 0.5, S.our, 1.7, 0.25);
      wait(withStroller(K + 2), "stroller", S.stop - 13.5, -sw, 2.0, 0.15, "behind");
      wait(withBike(K + 3), "bike", S.stop - 5 - pi * 0.6, -sw, 2.1, 0, "ahead");
      wait(family(K + 4), "family", S.stop - 12.5 - pi * 0.7, sw, 2.6, -0.2);
      wait(traveller(K + 5), "traveller", S.stop - 7.5, -sw, 1.5, 0.2);
      wait(couple(K + 6), "couple", S.stop - 15.5 - pi * 0.5, sw, 1.4, 0.1);
      // then the rest of the crowd, scattered along both platforms (Union Station gets more luggage)
      const kinds = ["family", "traveller", S === STN[2] ? "couple" : "standing", S === STN[2] ? "traveller" : "standing", "kid"];
      for (let i = 0; i < 16; i++) {
        const k = K + 10 + i, sg = hash(k + 0.11) < 0.55 ? 1 : -1, kind = kinds[i] || "standing";
        const d = S.crowdFrom + 5 + hash(k + 0.21) * (Math.min(S.platTo - 4, S.stop - 3) - S.crowdFrom - 5);
        let x = 1.2 + hash(k + 0.31) * 3.0;
        const EX0 = S.exits ? S.exits[sg] : S.stop + 17, RUN = S.stairRun || 12;   // the stairs: keep their foot clear
        if (d > EX0 - 1.5 && d < EX0 + RUN + 2 && x > 1.65) x = 1.2 + hash(k + 0.31) * 0.5;
        if (besideStair(d)) x = Math.min(x, strip(d));
        const pos = at(d, platAt(S, sg, x, d), PLAT_UP).p;
        if (crowded(kind, pos) || peopleSpots.some((o) => o.station === si && o.pos.distanceTo(pos) < (kind === "standing" ? 1.5 : 2.2))) continue;
        const f = hash(k + 0.41), face = f < 0.6 ? "track" : f < 0.85 ? "behind" : "ahead", yaw = (hash(k + 0.51) - 0.5) * 1.1;
        const g = kind === "family" ? family(k) : kind === "traveller" ? traveller(k) : kind === "couple" ? couple(k)
          : kind === "kid" ? family(k + 50) : crowd(k);
        wait(g, kind === "kid" ? "family" : kind, d, sg, x, yaw, face);
      }
      // And the people who get off here, on the train's platform (S.our: the left-hand one, but from 47th to 18th the
      // island on its right), shown once the doors have been open a while. Most are walking to the stair and up it; anyone on
      // wheels heads back along the platform, to a lift that is out of shot behind the cab.
      const EXL = S.exits ? S.exits[S.our] : S.stop + 17, RUNL = S.stairRun || 11.5, TOPL = S.exitTop ?? (S.outdoor ? VIA_DECK : CEIL + 0.6);
      const leaveAt = (g, d, side, face, yaw, up) => { stand(g, "leaving", si, d, side, yaw, face, up, false, S.our); g.visible = false; leavers[si].push(g); };
      const leave = (g, d, x, face, yaw = 0) => leaveAt(g, d, platAt(S, S.our, x, d), face, yaw, PLAT_UP);
      // on the stair: an island's is down its middle; a side platform's at its back
      const stairLat = (d, u) => (S.stairLat ? S.stairLat(d) + (u - 0.5) * 1.2 : S.our * (6.7 + u * 1.2));
      const moving = MOTION;                                       // (at every stop since 2026-12-23: Steven saw them move only at 59th)
      // Someone walking up (dir 1) or down the platform from d, x metres back from its edge. Up it, they make for the foot
      // of the stair and climb it, slower, and are gone at its top; f0: already that far up it.
      // lane: where across the stair they climb it (0 to 1).
      const stroll = (make, k, d0, x, dir, v, f0 = 0, lane = 0.5) => {
        const mesh = make ? walking(make, 1) : bake([wheelchairUser(k)]), u = lane;
        mesh.visible = false; mesh.castShadow = true; scene.add(mesh);
        const under = contact([mesh]); mesh.add(under); mesh.matrixAutoUpdate = false;
        // the ground they walk on: the platform, then the line along the steps' edges, so a leading foot lands on its step
        // and not in it (Steven, 2026-12-23, at 18th)
        const groundAt = (d) => PLAT_UP + (dir > 0 && d > EXL - 0.3 ? (TOPL - PLAT_UP) * Math.max(0, d - EXL) / RUNL + 0.15 * Math.min(1, (d - EXL + 0.3) / 0.3) : 0), shear = new THREE.Matrix4();
        const place = (m) => {
          const foot = Math.max(0, EXL - d0), climbed = f0 * RUNL + Math.max(0, m - foot) * 0.7, up = dir > 0 && m >= foot, f = up ? climbed / RUNL : 0;
          const d = up ? EXL + climbed : d0 + dir * m, near = dir > 0 ? smooth(1 - (EXL - d) / 4) : 0;
          const lat = up ? stairLat(d, u) : (platAt(S, S.our, x, d) * (1 - near) + stairLat(EXL, u) * near), ga = groundAt(d - 0.32), gb = groundAt(d + 0.32), h = Math.max((ga + gb) / 2, groundAt(d) - 0.02);
          const q = at(d, lat, h); mesh.position.copy(q.p); mesh.lookAt(q.p.clone().addScaledVector(q.tan, dir).setY(q.p.y));
          shear.identity().elements[9] = dir * (gb - ga) / 0.64;   // (y up by the ground's slope with every metre ahead: the feet follow the stair)
          mesh.updateMatrix(); mesh.matrix.multiply(shear); mesh.matrixWorldNeedsUpdate = true; under.visible = Math.abs(gb - ga) < 0.01;
          if (mesh.userData.walk) mesh.userData.walk(m + hash(k + 0.7) * 3);
          return f < 0.97;                                        // still in sight
        };
        strollers.push({ mesh, si, place, v });
      };
      // up to seven making for the stair, one behind another at least GAP apart, by turns on its left and right; a family last
      if (moving) for (let i = 0, GAP = Math.max(1.2, (EXL - S.stop - 6.5) / 7); i < 7; i++) {
        const k = K + 200 + 6 - i, d = EXL - 1 - i * GAP, last = i === 6 || d - GAP < S.stop + 3;
        if (d < S.stop + 3) break;
        stroll(last ? (p) => family(k, p) : (p) => walker(k, p), k, d - (last ? 0.4 : 0), last ? 3 : i % 2 ? 2.5 : 3.4, 1, 1.3 - 0.01 * i, 0, last ? 0.5 : i % 2 ? 0.1 : 0.9);
      }
      for (let i = 0; i < 7 && !moving; i++) {               // along the platform, drifting over to the foot of the stair
        const k = K + 200 + i, u = (i + 0.25 + 0.5 * hash(k + 0.1)) / 7;
        leave(i === 4 ? family(k) : walker(k), S.stop + 5.5 + u * (EXL - S.stop - 6.5), 2.3 + hash(k + 0.2) * 1.2 + u * 0.7, "ahead", (hash(k + 0.5) - 0.5) * 0.3);
      }
      [0.1, 0.26, 0.43, 0.6].forEach((f, i) => {             // on the stair
        const k = K + 220 + i, d = EXL + f * RUNL;
        if (moving) return stroll((p) => walker(k, p), k, EXL, 2, 1, 1.35, f, i % 2 ? 0.9 : 0.1);
        leaveAt(walker(k), d, stairLat(d, hash(k + 0.2)), "ahead", 0, PLAT_UP + f * (TOPL - PLAT_UP) + 0.1);
      });
      // (on an island, behind its stair: they're off to a lift, not down the stair)
      // Nobody is shown beyond the stair's foot (Steven, 2026-12-23): those on wheels keep behind it, the stroller the
      // nearest to it, then the wheelchair, then the bike
      const offStair = (d, k) => (SPAN ? (d > SPAN[0] - 1 ? SPAN[0] - 1.5 - 2.5 * k : d) : Math.min(d, EXL - 2.2 - 2.4 * (2 - k)));
      if (moving) {
        stroll((p) => withBike(K + 231, p), K + 231, offStair(S.stop + 6, 0), 1.6, -1, 1.15);
        stroll(null, K + 232, offStair(S.stop + 9.5, 1), 1.5, -1, 1.15);
        stroll((p) => withStroller(K + 233, p), K + 233, offStair(S.stop + 13.5, 2), 1.7, -1, 1.15);
        return;
      }
      leave(withBike(K + 231), offStair(S.stop + 6, 0), 1.6, "behind");
      leave(wheelchairUser(K + 232), offStair(S.stop + 9.5, 1), 1.5, "behind", 0.1);
      leave(withStroller(K + 233), offStair(S.stop + 13.5, 2), 1.7, "behind");
    });
    // the underground stations' benches (opts.kit), under the name boards, short of the stairs, and clear of whoever waits near the wall
    if (KIT) for (const S of STN) scene.add(buildStationBenches({ THREE, at, wall: PLAT_OUT, floor: PLAT_UP, accent: KIT_ACCENTS[S.name],
      spots: benchSpots({ first: S.platFrom + 21, before: S.stop + 17 - 4, also: [S.stop + 7.5],
        keepOut: peopleSpots.filter((o) => ALL[o.station] === S && Math.abs(o.side) > 7.0).map((o) => ({ sg: Math.sign(o.side), d: o.d, r: 0.5 })) }) }));
    // McCormick Place's side platforms (see ISLAND_UP): a few waiting for a Metra Electric or South Shore train, which
    // doesn't come while we're there, so they stay. Those on wheels wait by the lift, not near the stair; heads turned
    // up the line where their trains come from. Merged into one mesh, as below.
    {
      const MP = SOUTH_STOPS[6], lot = [];
      MP.sidePlats.forEach((P, n) => {
        const K = 9000 + n * 100, EX = MP.stop + 8, edgeOf = (d) => P.edges(d)[P.back < 0 ? 1 : 0];
        const put = (g, d, x, yaw) => {
          const q = at(d, edgeOf(d) + P.back * x, PLAT_UP);   // (x metres back from its edge, toward the wall)
          if (lot.some((o) => o.position.distanceTo(q.p) < 1.6)) return;
          g.position.copy(q.p); g.lookAt(at(d, P.track(d), PLAT_UP).p); g.rotateY(yaw); scene.add(g);
          const from = d - P.dir * 12; turnHeads(g, at(from, P.track(from), PLAT_UP + 1.5).p);
          lot.push(g);
        };
        put(wheelchairUser(K + 1), EX - 10.5 - n * 2, 1.9, 0.2);      // (the lift's at EX - 7, against the wall)
        put(traveller(K + 2), MP.stop - 6 - n * 3, 1.5, -0.2);
        put(family(K + 3), MP.stop - 15 + n * 2, 2.0, 0.15);
        put(couple(K + 4), MP.stop - 26 - n * 4, 1.5, 0.1);
        put(withStroller(K + 5), MP.stop - 34 + n * 3, 2.0, -0.1);
        for (let i = 0; i < 6; i++) { const k = K + 10 + i; put(crowd(k), MP.stop - 48 + i * 7.5 + hash(k + 0.21) * 4, 1.2 + hash(k + 0.31) * 1.4, (hash(k + 0.51) - 0.5) * 1.1); }
      });
      const m = bake(lot); scene.add(m, contact(lot)); lot.forEach((g) => scene.remove(g));
    }
    // Each station's people, merged into one mesh for each lot that comes and goes together (those waiting for our
    // train, those waiting for the other, those who got off), coloured by vertex: a few draws instead of thousands.
    ALL.forEach((S, si) => {
      for (const lot of [boarders, farBoarders, leavers]) {
        if (!lot[si].length) continue;
        const m = bake(lot[si]), under = contact(lot[si]); m.visible = under.visible = lot[si][0].visible; scene.add(m, under);
        lot[si].forEach((g) => scene.remove(g)); lot[si] = [m, under];
      }
    });
  }

  /* ---- camera in the operator's seat, and the cab around it ---- */
  const camera = new THREE.PerspectiveCamera(62, width / height, 0.05, 10000);
  scene.add(camera);
  const cabMat = new THREE.MeshBasicMaterial({ color: 0x0c0f10, fog: false });
  const trim = new THREE.MeshBasicMaterial({ color: 0x1b2124, fog: false });
  const box = (w, h, dz, x, y, z, mat = cabMat, rx = 0, rz = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dz), mat);
    m.position.set(x, y, z); m.rotation.set(rx, 0, rz); camera.add(m); return m;
  };
  box(2.6, 0.5, 0.5, 0, -0.85, -0.9);                     // dash
  box(2.6, 0.3, 0.1, 0, 0.75, -0.9);                      // header
  // The windscreen's pillars and the cab's sides, where the train's own nose has them (assets/crosstowner-train.js,
  // FLIRT_CAB): the windscreen wraps round each corner, back along the side as it rises (0.76 m behind the face at its
  // foot, 1.38 m at its top), so from the seat its edges run up and out toward the corners of the view. Each pillar is
  // the strip from there back 0.35 m (to the side window, with its lining); below the side window the cab's side runs
  // back past the seat, and above it the side of the roof. Seen from an eye EYE_S behind the face and EYE_Y up (the
  // seated operator's; the camera itself stays where it is, the cab drawn about it).
  {
    const EYE_S = 2.1, EYE_Y = 2.75, C = FLIRT_CAB, W = C.SIDE_WIN;
    const P = (side, s2, y) => [side * C.halfWidth(s2, y), y - EYE_Y, s2 - EYE_S];   // nose (s back, y up) to the camera's frame
    const sheet = (side, n, at) => {                       // a strip: at(i/n) gives its two edge points [s, y] at step i
      const pos = [];
      for (let i = 0; i < n; i++) {
        const [a0, b0] = at(i / n), [a1, b1] = at((i + 1) / n);
        const q = [a0, b0, b1, a1].map(([s2, y]) => P(side, s2, y));
        pos.push(...q[0], ...q[1], ...q[2], ...q[0], ...q[2], ...q[3]);
      }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x0c0f10, fog: false, side: THREE.DoubleSide }));
      m.renderOrder = 2; camera.add(m);
    };
    const FOOT = C.glassFoot(1.3), TOP = C.glassTop(1.3);
    for (const side of [-1, 1]) {
      sheet(side, 16, (u) => { const y = FOOT + (TOP - FOOT) * u, s2 = C.glassWrap(y); return [[s2, y], [s2 + 0.35, y]]; });   // the pillar
      sheet(side, 8, (u) => { const s2 = C.glassWrap(FOOT) + (EYE_S + 0.6 - C.glassWrap(FOOT)) * u; return [[s2, 1.2], [s2, Math.min(W.y0, FOOT + 0.02)]]; });   // below the side window
      sheet(side, 8, (u) => { const s2 = C.glassWrap(TOP) + (EYE_S + 0.6 - C.glassWrap(TOP)) * u; return [[s2, W.y1], [s2, 3.75]]; });   // above it
      sheet(side, 8, (u) => { const y = W.y0 + (W.y1 - W.y0) * u; return [[W.back, y], [EYE_S + 0.6, y]]; });   // behind it, beside the seat
    }
  }
  // console: a hooded display in front of the operator, a lamp panel and the controller
  const TILT = -0.42;
  box(0.62, 0.3, 0.06, -0.3, -0.46, -1.0, trim, TILT);    // display housing
  // The rest of the desk follows a Stadler FLIRT's: a second screen beside the first under one long
  // hood, a third angled in from the right, a small gauge panel on the left, and a black T-handle
  // master controller.
  box(0.36, 0.3, 0.06, 0.24, -0.46, -1.0, trim, TILT);    // second screen's housing, with the lamps and buttons
  // one hood over both (a glare shield), on their tops: its underside on their top faces, from their middle to 3 cm out
  // past their faces (0.159 m up and 0.03 m out from their centres, along their tilted axes)
  box(1.06, 0.018, 0.06, -0.085, -0.46 + 0.159 * Math.cos(TILT) - 0.03 * Math.sin(TILT), -1.0 + 0.159 * Math.sin(TILT) + 0.03 * Math.cos(TILT), cabMat, TILT);
  const screen = (w, h, draw, x, y, z, ry = 0, cw = 512, ch = 256) => {
    const [cv, c] = hiCanvas(cw, ch); draw(c, cw, ch);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, fog: false, toneMapped: false }));
    m.position.set(x, y, z); m.rotation.set(TILT, ry, 0, "YXZ"); camera.add(m);
    m.userData.redraw = () => { draw(c, cw, ch); tex.needsUpdate = true; };
    return m;
  };
  // train status: the consist and its doors, and four indicators; with BATTERY, "Pantograph" turns to "Battery" (in
  // teal) once the pantograph is down (onBattery, set in drawScene)
  let onBattery = false, statusOpen = false, statusBrake = false;
  const status = screen(0.3, 0.115, (c, w, h) => {
    c.fillStyle = "#0b1a24"; c.fillRect(0, 0, w, h);
    c.fillStyle = "#8fa5b3"; c.font = "600 26px Helvetica, Arial, sans-serif"; c.fillText("X1  Highland Park", 18, 36);
    if (JOINED) {                                          // (as the newer films' assets/dash.js draws it: the doors and brakes yellow when open and on)
      c.save(); c.scale(1, h / 196);
      c.fillStyle = "#0b1a24"; c.fillRect(0, 0, 512, 196); c.fillStyle = "#8fa5b3"; c.fillText("X1  Highland Park", 18, 36);
      for (let i = 0; i < 4; i++) { c.fillStyle = "#1d3a4a"; c.fillRect(18 + i * 120, 54, 112, 46); c.fillStyle = statusOpen ? "#f4c400" : "#35d07f"; for (const x of [32, 102]) c.fillRect(x + i * 120, 84, 14, 10); }
      ["HVAC", "Brakes", onBattery ? "Battery" : "Pantograph", "Doors"].forEach((s, i) => { c.fillStyle = "#16303d"; c.fillRect(18 + i * 122, 118, 110, 64); c.fillStyle = "#5f7887"; c.font = "500 19px Helvetica, Arial, sans-serif"; c.fillText(s, 26 + i * 122, 146); c.fillStyle = i === 3 && statusOpen || i === 1 && statusBrake ? "#f4c400" : i === 2 ? "#15a3bb" : "#35d07f"; c.fillRect(26 + i * 122, 160, 60, 8); });
      c.restore(); return;
    }
    for (let i = 0; i < 4; i++) {                        // the consist: four cars and their doors
      c.fillStyle = "#1d3a4a"; c.fillRect(18 + i * 120, 70, 112, 46);
      c.fillStyle = "#35d07f"; c.fillRect(32 + i * 120, 100, 14, 10); c.fillRect(102 + i * 120, 100, 14, 10);
    }
    c.fillStyle = "#16303d"; for (let i = 0; i < 4; i++) c.fillRect(18 + i * 122, 150, 110, 78);
    c.fillStyle = "#5f7887"; c.font = "500 20px Helvetica, Arial, sans-serif";
    ["HVAC", "Brakes", onBattery ? "Battery" : "Pantograph", "Doors"].forEach((t, i) => c.fillText(t, 26 + i * 122, 180));
    for (let i = 0; i < 4; i++) { c.fillStyle = onBattery && i === 2 ? "#2ec4dc" : "#35d07f"; c.fillRect(26 + i * 122, 196, 60, 8); }
  }, 0.24, -0.378, -0.99);
  let signals = null;                                     // the right-hand screen's canvas: the minimap, drawn on it each frame
  {
    const g = new THREE.Group();                           // the right-hand screen, turned toward the operator
    g.position.set(0.71, -0.43, -0.95); g.rotation.set(TILT, -0.55, 0, "YXZ"); g.scale.setScalar(1.4); camera.add(g);   // (larger, for the map)
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.05), trim));
    const [cv, c] = MINIMAP ? hiCanvas(768, 640) : hiCanvas(384, 320);   // (for the minimap's small type, twice the pixels)
    if (MINIMAP) c.scale(2, 2);
    c.fillStyle = "#12305a"; c.fillRect(0, 0, 384, 320);
    c.strokeStyle = "#7fb2e6"; c.lineWidth = 5; c.beginPath(); c.moveTo(40, 250); c.lineTo(190, 250); c.lineTo(250, 190); c.lineTo(350, 190); c.moveTo(40, 110); c.lineTo(350, 110); c.stroke();
    c.fillStyle = "#cfe3f7"; for (const [x, y] of [[90, 250], [300, 190], [120, 110], [260, 110]]) c.fillRect(x - 10, y - 10, 20, 20);
    c.fillStyle = "#2b5391"; c.fillRect(0, 0, 384, 44); c.fillStyle = "#dbe9f8"; c.font = "600 24px Helvetica, Arial, sans-serif"; c.fillText("Signals", 16, 30);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.21), new THREE.MeshBasicMaterial({ map: tex, fog: false, toneMapped: false }));
    m.position.z = 0.027; g.add(m);
    if (MINIMAP) { tex.anisotropy = 8; signals = { c, tex, g, m }; }
  }
  if (!JOINED) {
    const g = new THREE.Group();                           // left: a lit round gauge and a keypad
    g.position.set(-0.8, -0.5, -0.97); g.rotation.set(TILT, 0.45, 0, "YXZ"); camera.add(g);
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.2, 0.05), trim));
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.036, 28), new THREE.MeshBasicMaterial({ color: 0xf3e6c4, fog: false, toneMapped: false }));
    dial.position.set(0.055, 0.02, 0.027); g.add(dial);
    const hand = new THREE.Mesh(new THREE.PlaneGeometry(0.006, 0.04), new THREE.MeshBasicMaterial({ color: 0x20262a, fog: false }));
    hand.position.set(0.062, 0.032, 0.028); hand.rotation.z = -0.6; g.add(hand);
    for (let i = 0; i < 9; i++) {
      const k = new THREE.Mesh(new THREE.PlaneGeometry(0.02, 0.014), new THREE.MeshBasicMaterial({ color: i === 4 ? 0x9bb04a : 0x5a6368, fog: false }));
      k.position.set(-0.085 + (i % 3) * 0.028, 0.045 - Math.floor(i / 3) * 0.022, 0.027); g.add(k);
    }
  }
  if (!JOINED) {                                          // master controller: a black T-handle on a short stalk (left of the map screen)
    const grip = new THREE.MeshBasicMaterial({ color: 0x2c3236, fog: false }), stalk = new THREE.MeshBasicMaterial({ color: 0x3d4448, fog: false });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.13, 10), stalk);
    shaft.position.set(0.4, -0.5, -0.9); shaft.rotation.x = -0.3; camera.add(shaft);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.085, 12), grip);
    bar.position.set(0.4, -0.43, -0.92); bar.rotation.z = Math.PI / 2; camera.add(bar);
    const gate = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.012, 0.16), new THREE.MeshBasicMaterial({ color: 0x1a1f22, fog: false }));
    gate.position.set(0.4, -0.565, -0.88); camera.add(gate);
  }
  const DISP_W = 768, DISP_H = 384;
  const [dispCanvas, dctx] = hiCanvas(DISP_W, DISP_H);
  const dispTex = new THREE.CanvasTexture(dispCanvas);
  dispTex.colorSpace = THREE.SRGBColorSpace; dispTex.anisotropy = 8;
  {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.27), new THREE.MeshBasicMaterial({ map: dispTex, fog: false, toneMapped: false }));
    m.position.set(-0.3, -0.446, -0.967); m.rotation.x = TILT; camera.add(m);
  }
  const lamp = (x, color) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.017, 20), new THREE.MeshBasicMaterial({ color, fog: false, toneMapped: false }));
    m.position.set(x, -0.47, -0.955); m.rotation.x = TILT; camera.add(m); return m;
  };
  const lampDoors = lamp(0.13, 0x35d07f), lampPower = lamp(0.19, 0x35d07f), lampBrake = lamp(0.25, 0x3a3f42);
  lamp(0.31, 0xf4a300);
  for (let i = 0; i < 4; i++) box(0.04, 0.012, 0.01, 0.13 + i * 0.06, -0.55, -0.95, new THREE.MeshBasicMaterial({ color: 0x4d575c, fog: false }), TILT);

  // The display: speed, a speed arc, the next stop and how far it is, and the whole line.
  function drawDisplay(mph, dist, atStation, doorsOpen) {
    const c = dctx, W = DISP_W, H = DISP_H, FONT = "px Helvetica, Arial, sans-serif";
    const next = CALLS.find((S) => S.stop > dist + 0.5);
    c.fillStyle = "#071216"; c.fillRect(0, 0, W, H);
    c.fillStyle = "#0d2229"; c.fillRect(0, 0, W, 54);
    c.textBaseline = "middle"; c.textAlign = "left";
    c.fillStyle = "#7fd3e0"; c.font = "600 30" + FONT; c.fillText(JOINED ? "CrossTowner X1" : "CrossTowner", 22, 28);
    c.textAlign = "right"; c.fillStyle = doorsOpen ? "#f4c400" : "#35d07f";
    c.fillText(doorsOpen ? "DOORS OPEN" : "DOORS CLOSED", W - 22, 28);
    // speed arc
    const cx = 196, cy = 250, rad = 150, a0 = Math.PI * 0.8, a1 = Math.PI * 2.2, MAXV = 80;
    c.lineCap = "round"; c.lineWidth = 22;
    c.strokeStyle = "#17313a"; c.beginPath(); c.arc(cx, cy, rad, a0, a1); c.stroke();
    c.strokeStyle = "#15a3bb"; c.beginPath(); c.arc(cx, cy, rad, a0, a0 + (a1 - a0) * Math.min(mph / MAXV, 1) + 0.0001); c.stroke();
    c.lineWidth = 4; c.strokeStyle = "#5c7c86"; c.fillStyle = "#5c7c86"; c.font = "500 22" + FONT; c.textAlign = "center";
    for (let v = 0; v <= MAXV; v += 20) {
      const ang = a0 + (a1 - a0) * v / MAXV;
      c.beginPath(); c.moveTo(cx + Math.cos(ang) * (rad - 20), cy + Math.sin(ang) * (rad - 20));
      c.lineTo(cx + Math.cos(ang) * (rad - 34), cy + Math.sin(ang) * (rad - 34)); c.stroke();
      c.fillText(String(v), cx + Math.cos(ang) * (rad - 56), cy + Math.sin(ang) * (rad - 56));
    }
    c.fillStyle = "#fff"; c.font = "700 124" + FONT; c.fillText(String(Math.round(mph)), cx, cy - 4);
    c.fillStyle = "#9fb9c0"; c.font = "600 30" + FONT; c.fillText("mph", cx, cy + 76);
    // next stop (past the film's last one, the X1's next in the CrossTowner GTFS)
    const label = atStation ? "NOW AT" : "NEXT STOP";
    const name = atStation ? atStation.name : next ? next.name : "Howard/Clark";
    const toGo = next ? next.stop - dist : 0;
    c.textAlign = "left";
    c.fillStyle = "#9fb9c0"; c.font = "600 26" + FONT; c.fillText(label, 410, 104);
    c.fillStyle = "#fff"; fitFont(c, name, W - 408 - 24, 62, "700 %" + FONT); c.fillText(name, 408, 160);
    c.fillStyle = "#7fd3e0"; c.font = "600 40" + FONT;
    c.fillText(atStation ? `Exit on the ${atStation.doors || "right"}` : toGo > 0 ? (toGo / 1609.34).toFixed(2) + " mi" : "", 410, 224);
    // the whole line, with a dot for the train and a tick for each station
    const x0 = 412, x1 = W - 40, y = 300, X = (d) => x0 + (x1 - x0) * Math.min(Math.max((d - START) / (END - START), 0), 1);
    c.lineWidth = 8; c.strokeStyle = "#17313a"; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.stroke();
    c.strokeStyle = "#15a3bb"; c.beginPath(); c.moveTo(x0, y); c.lineTo(X(dist), y); c.stroke();
    for (const S of CALLS) { c.fillStyle = S.stop <= dist + 0.5 ? "#15a3bb" : "#3d5a63"; c.beginPath(); c.arc(X(S.stop), y, 8, 0, Math.PI * 2); c.fill(); }
    c.fillStyle = "#fff"; c.beginPath(); c.arc(X(dist), y, 11, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#5c7c86"; c.font = "500 22" + FONT;
    c.fillText(JOINED ? "63rd" : "Hyde Park", x0, y + 36); c.textAlign = "right"; c.fillText(JOINED ? "Howard/Clark" : "Rogers Park", x1 + (JOINED ? 14 : 0), y + 36);
    dispTex.needsUpdate = true;
  }

  /* ---- light: daylight outside, headlights and lamps below ---- */
  // (in hq the sky's environment map lights the shade, so the hemisphere light drops to a third and the ambient light goes:
  // otherwise the shade is lit twice and the shadows wash out)
  const HEMI = HQ ? 0.5 : JOINED ? 1.25 : 1.5;
  const hemi = new THREE.HemisphereLight(JOINED ? 0xcfe0f6 : LIGHT ? 0xdbe7f4 : 0xdfeaf5, JOINED ? 0x9a9383 : LIGHT ? 0x55524a : 0x2a2a28, HEMI);   // (LIGHT: bluer from the sky, and some back up off the ground)
  const sun = new THREE.DirectionalLight(LIGHT ? 0xfff0dc : 0xfff3e0, SUN_LIGHT);
  sun.position.set(0.42, 0.78, 0.46);
  const ambient = new THREE.AmbientLight(0x8fa3b0, 0.16);
  scene.add(hemi, sun);
  if (!HQ && !JOINED) scene.add(ambient);
  // The sun casts soft shadows, but only the train's, and only in the shots from outside: the shadow map is drawn
  // just for those frames (drawScene), in a box that follows the train, and falls on the train itself and on
  // a strip along the track that shows nothing but shadow.
  const SUN_DIR = sun.position.clone().normalize();
  /* ---- clouds (CLOUDS; not in hq, whose Sky.js has its own): the sky dome's gradient and a layer of fair-weather
     cumulus (assets/clouds.js, which the Blender platform 360 shares: tools/cloud-faces.mjs) are painted once into one
     picture on the dome, 4096 x 2048, as the dome's UVs run (u round from -x, v from the zenith down). Far clouds take the
     haze's colour. The dome follows the camera, so they're as far away as the sky, and they don't move. ---- */
  if (CLOUDS && !HQ) {
    const W = 4096, H = 2048, tx = SUN_DIR.x / Math.hypot(SUN_DIR.x, SUN_DIR.z), tz = SUN_DIR.z / Math.hypot(SUN_DIR.x, SUN_DIR.z);
    const top = new THREE.Color(SKY_TOP), midc = new THREE.Color(SKY_MID), col = new THREE.Color(), lit = new THREE.Color(CLOUD_LIT), shade = new THREE.Color(CLOUD_SHADE);
    const cvs = document.createElement("canvas"); cvs.width = W; cvs.height = H;
    const cx = cvs.getContext("2d"), img = cx.createImageData(W, H), px = img.data, tmp = new THREE.Color();
    for (let r = 0; r < H; r++) {
      const th = ((r + 0.5) / H) * Math.PI, y = Math.cos(th), sn = Math.sin(th);
      for (let c = 0; c < W; c++) {
        const h = Math.max(0, y);
        if (!JOINED) col.copy(HAZE).lerp(midc, smooth(h * 6)).lerp(top, smooth(h * 1.4));   // (the dome's own gradient, as above)
        else if (h < 0.22) col.copy(HAZE).lerp(midc, smooth(h / 0.22)); else col.copy(midc).lerp(top, smooth((h - 0.22) / 0.78));   // (joined: the other two films' sky)
        const ph = ((c + 0.5) / W) * Math.PI * 2, q = cloudAt(-Math.cos(ph) * sn, y, Math.sin(ph) * sn, tx, tz);
        if (q) col.lerp(tmp.copy(lit).lerp(shade, q.dark).lerp(HAZE, q.far), q.a);
        const i = (r * W + c) * 4; tmp.copy(col).convertLinearToSRGB();
        px[i] = tmp.r * 255; px[i + 1] = tmp.g * 255; px[i + 2] = tmp.b * 255; px[i + 3] = 255;
      }
    }
    cx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(cvs); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    sky.geometry.dispose(); sky.geometry = new THREE.SphereGeometry(7000, 128, 64);
    sky.material.dispose(); sky.material = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: !JOINED });
  }
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  sun.castShadow = true; scene.add(sun.target);
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  Object.assign(sun.shadow.camera, { left: -75, right: 75, top: 75, bottom: -75, near: 1, far: 400 });
  sun.shadow.camera.updateProjectionMatrix();
  let shadowCatcher = null;                                       // made once the alignment's helpers exist (below)
  let shadowFrame = -1;                                           // the frame the shadow map was last drawn for: once a frame, not once a sub-frame
  /* ---- hq: a sky that lights the scene, and shadows round whichever camera is in use ----
     The sky is three's physical one (Preetham's model, objects/Sky.js), lit from SUN_DIR. It's baked once into an
     environment map (PMREMGenerator), so every MeshStandardMaterial gets the sky's light in its shade and its reflection
     on glass, steel and the train's stainless. The haze takes the colour of the sky's horizon, so the far city fades
     into the sky instead of a band of a different blue. The shadow box is 240 m square round the view (not the train), at
     4096 texels (about 6 cm each), and every mesh within 300 m of the line casts and receives (markShadows, below). */
  let SHADOW_HALF = 120;                                          // half the shadow box's width, in metres (hq and LIGHT; in LIGHT wider for high cameras)
  if (LIGHT) { sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 2.5; sun.shadow.bias = -0.0003; }
  const SUN_R = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), SUN_DIR).normalize(), SUN_U = new THREE.Vector3().crossVectors(SUN_DIR, SUN_R);
  if (HQ) {
    sun.shadow.mapSize.set(4096, 4096); sun.shadow.radius = 2.5; sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.04;
    Object.assign(sun.shadow.camera, { left: -SHADOW_HALF, right: SHADOW_HALF, top: SHADOW_HALF, bottom: -SHADOW_HALF, near: 1, far: 1000 });
    sun.shadow.camera.updateProjectionMatrix();
    const s = new HQ.Sky();
    s.scale.setScalar(9000);                                      // (its shader puts it at the far plane whatever its size)
    const u = s.material.uniforms;
    u.sunPosition.value.copy(SUN_DIR);
    u.turbidity.value = 4; u.rayleigh.value = 1.2; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.8;   // a clear autumn day, a little hazy low down
    u.cloudCoverage.value = 0.3;                                  // a few fair-weather clouds (procedural, and still: time stays 0)
    // The sky's own brightness is far above the scene's (three's examples set exposure 0.5 for it), so a gain scales it to
    // the film's exposure: the horizon comes out as bright as the old haze colour, so the picture's overall light holds.
    u.skyGain = { value: 1 };
    s.material.fragmentShader = "uniform float skyGain;\n" + s.material.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );", "gl_FragColor = vec4( texColor * skyGain, 1.0 );");
    if (!s.material.fragmentShader.includes("texColor * skyGain")) throw new Error("hq: Sky.js's shader changed; skyGain not applied");
    // Read the horizon's colour back: eight narrow views round the compass, just above the horizon, into a float target
    // (linear, before tone mapping, the same space the fog colour is mixed in)
    const probe = new THREE.Scene(), rt = new THREE.WebGLRenderTarget(8, 8, { type: THREE.FloatType });
    const pc = new THREE.PerspectiveCamera(6, 1, 0.1, 20000), px = new Float32Array(8 * 8 * 4), sum = new THREE.Color(0, 0, 0);
    probe.add(s);
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      pc.lookAt(Math.cos(a), 0.035, Math.sin(a)); pc.updateMatrixWorld();
      renderer.setRenderTarget(rt); renderer.render(probe, pc); renderer.readRenderTargetPixels(rt, 0, 0, 8, 8, px);
      for (let i = 0; i < 64; i++) { sum.r += px[i * 4]; sum.g += px[i * 4 + 1]; sum.b += px[i * 4 + 2]; }
    }
    renderer.setRenderTarget(null); rt.dispose();
    sum.multiplyScalar(1 / 512);
    const lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
    u.skyGain.value = lum(HAZE) / Math.max(lum(sum), 1e-4);
    HAZE.copy(sum).multiplyScalar(u.skyGain.value);               // the haze (and the background behind the sky) now match its horizon
    scene.fog.color.copy(HAZE); scene.background.copy(HAZE);
    // Bake it once into the environment map; the sky then replaces the old painted dome (sky, above) in the scene
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(probe, 0, 0.1, 20000).texture;
    pmrem.dispose();
    probe.remove(s); scene.remove(sky); scene.add(s); sky = s;
  }
  // hq: aim the shadow box at what `cam` sees, and redraw the shadow map, once per `key` (a frame, and which camera). The
  // box's centre is where the view meets the ground, at most a box-width ahead, snapped to whole shadow-map texels in
  // the sun's view so the shadows' edges don't crawl as the box follows the camera from frame to frame.
  const shadowAt = new THREE.Vector3(), camAt = new THREE.Vector3(), camDir = new THREE.Vector3();
  const aimShadow = (cam, key) => {
    if (key === shadowFrame) return;                              // (NaN never matches: the previews always redraw)
    shadowFrame = key;
    cam.getWorldPosition(camAt); cam.getWorldDirection(camDir);
    let away = 500;
    if (LIGHT) {
      SHADOW_HALF = Math.min(1000, Math.max(120, camAt.y * 4)); away = 500 + SHADOW_HALF * 1.5;
      sun.shadow.normalBias = 0.05 * SHADOW_HALF / 120;
      Object.assign(sun.shadow.camera, { left: -SHADOW_HALF, right: SHADOW_HALF, top: SHADOW_HALF, bottom: -SHADOW_HALF, near: 1, far: away * 2 });
      sun.shadow.camera.updateProjectionMatrix();
    }
    const flat = Math.hypot(camDir.x, camDir.z) || 1;
    // how far ahead, along the ground: to where the view meets it when looking down (the shots from outside), else most of a box
    let ahead = camDir.y < -0.02 ? Math.min((Math.max(camAt.y, 0) / -camDir.y) * flat, SHADOW_HALF * 1.6) : SHADOW_HALF * 0.7;
    if (LIGHT) ahead = Math.min(ahead, SHADOW_HALF * 0.75);        // (so the box reaches back to what's just below the camera)
    shadowAt.set(camAt.x + (camDir.x / flat) * ahead, 0, camAt.z + (camDir.z / flat) * ahead);
    const tx = (2 * SHADOW_HALF) / 4096, a = shadowAt.dot(SUN_R), b = shadowAt.dot(SUN_U);
    shadowAt.addScaledVector(SUN_R, Math.round(a / tx) * tx - a).addScaledVector(SUN_U, Math.round(b / tx) * tx - b);
    sun.target.position.copy(shadowAt); sun.position.copy(shadowAt).addScaledVector(SUN_DIR, away); sun.target.updateMatrixWorld();
    renderer.shadowMap.needsUpdate = true;
  };
  const head = new THREE.SpotLight(0xfff4e0, 260, 170, 0.55, 0.8, 1.5);
  head.position.set(0, -0.9, 0.5);
  camera.add(head); camera.add(head.target);
  head.target.position.set(0, -1.1, -30);

  /* ---- motion: the fastest run a train can make, played back faster than real time ----
     Between stops the train does what a Stadler FLIRT could: full power away
     from the platform (acceleration tapering once the motors are at full
     power), then its service brake into the next stop, slowing for each curve
     to the speed 49 CFR 213.57(b) allows. That is quicker than the synthetic
     CrossTowner GTFS (analysis/crosstowner_xroutes_gtfs), which spaces these
     stations two minutes apart with no dwell; the film keeps only its departure
     times. Every second of film is speedupAt(d) seconds of real time: SPEEDUP
     from 18th through Clybourn, as in the main film, and SPEEDUP_ENDS on the
     open-air Metra Electric and UP North beyond, easing between them on the runs
     either side (McCormick Place to 18th, and out of Clybourn). The stops are
     the exception (see DWELL). */
  const SPEEDUP = JOINED ? 6 : 4, SPEEDUP_ENDS = JOINED ? 6 : 8;           // (joined: 6x from end to end, Steven, 2026-12-27)
  // Each stop is DWELL_REAL (60 s) or 30 s on the clock (realDwellOf) but DWELL on screen at the stops shown in full (FULL_STOPS) and DWELL_SHORT
  // at the rest: partway through, the film dissolves over XFADE (XFADE_SHORT) seconds to the end of the stop (the clock
  // running on through what is skipped), by when the people waiting have boarded and those getting off are on their way out.
  const DWELL = 6, DWELL_SHORT = 3, DWELL_REAL = 60, XFADE = 2.2, XFADE_SHORT = 1.2;
  // The opening chase (2026-11-28): the film opens on the train standing at 63rd for OPEN_STAND, seen from the air, and
  // follows it to 59th; HANDOFF after it stops there, the view has dissolved into the cab (INTRO). 59th stands
  // FIRST_DWELL in all, so the cab sees it stand about as long as when the film opened there (v9), with time for
  // "This is 59th" and then the welcome (tools/place-audio.mjs) before the doors close.
  // The views from the platform (2026-12-24, Steven: at both stations; SHOTS 6 and 7, assets/platform-view.js; none with ?noplatform):
  // at 59th between the chase and the cab, VIEW_59 longer standing there; at Union Station from VIEW_US_IN after the train stops
  const VIEWS = opts.platform !== null,   // (tools that only want the timing pass nothing, and get them)
     VIEW_59 = VIEWS ? 7.0 : 0, VIEW_US = VIEWS ? 7.6 : 0, VIEW_US_IN = 1.5;
  const OPEN_STAND = JOINED ? 1.0 : 2.5, HANDOFF = 2.0, FIRST_DWELL = 10.0 + VIEW_59;
  const dwellOf = (S) => (S === S63 ? OPEN_STAND : S === FIRST ? FIRST_DWELL : S === STN[2] ? DWELL + VIEW_US : FULL_STOPS.includes(S) ? DWELL : DWELL_SHORT), xfadeOf = (S) => (FULL_STOPS.includes(S) ? XFADE : XFADE_SHORT);
  // what a stop takes on the clock: 30 s north of Clybourn (Steven, 2026-11-27), Howard/Clark too, and on the Metra
  // Electric, 63rd through 18th (Steven, 2026-12-09: "some South Side stations still dwell 60 s; tighten them to 30 s");
  // DWELL_REAL (60 s) in the tunnel and on to Clybourn
  const SHORT_DWELL = new Set([S63, ...SOUTH_STOPS, M18, ...NORTH_STOPS, HC]);
  const realDwellOf = (S) => (SHORT_DWELL.has(S) ? 30 : DWELL_REAL);
  // The train (assumed: a 4-car FLIRT; typical figures, not from a data sheet). SI units.
  // top: 79 mph, the most Metra's lines allow (the FLIRT itself could do 160 km/h)
  const TRAIN = { mass: 145e3 * 1.06, effort: 200e3, power: 2.6e6, accel: 1.2, brake: 1.0, top: 79 / 2.23694, length: 75 };
  const CANT_IN = 6, DEFICIENCY_IN = 3;                           // each curve's elevation (assumed) and the cant deficiency any vehicle may use, inches
  const DEPART_59 = 7 * 3600 + 42 * 60 + (JOINED ? 1800 : 0);                           // leaving 59th at 7:42 AM (trip X1_NB_1_0700, one of every 30 minutes; the main film's 7:53 from McCormick Place). Since the start at 63rd (the GTFS: 7:40 there) the clock is set back from this (CLOCK0, below), so from 59th on it reads as it did
  const END_CREDITS = JOINED ? 0 : 9;                                          // seconds of black, with the credits, after the ride
  const END_CARD = 1.6;                                           // seconds after the train stops at Howard/Clark that its trip card (and the dimming under it) comes up
  const FINAL_DWELL = JOINED ? 2 : 14;                                         // seconds the train stands at Howard/Clark, doors open, the film's last stop, before the credits (long enough for a clear look at it, its trip card, then "Plan your own trip")
  const McC = SOUTH_STOPS[SOUTH_STOPS.length - 1];
  // the speed-up at d metres along: SPEEDUP_ENDS, easing to SPEEDUP after McCormick Place and back once the train has
  // left Chicago/Halsted (its aerial shot is played at SPEEDUP)
  // ...slowed to BRIDGE_K for the overhead shot of the Webster Ave bridge. From Rogers Park to Howard/Clark it stays at
  // SPEEDUP_ENDS (Steven, 2026-11-28: "maintain 8x speed after rogers park"; it used to ease to an END_K of 2.3 there),
  // so the ending's cards are timed to fit that shorter run (see the cards)
  // ...and slowed to OPEN_K from 63rd to 59th, so the opening chase lasts about 9 s, easing back once out of 59th
  // ...and slowed to RIVER_K where the line passes under the South Branch, between Roosevelt and Taylor/Clinton, for the
  // shot from above (Steven, 2026-12-04: "pull the camera to above ground to show the fire stadium, roosevelt collection,
  // 1010 S Wells St, River City, and show the train, semi-transparently, going under the river"; "use between 1.5x and 2x")
  const BRIDGE_K = 3, OPEN_K = JOINED ? 6 : 6.5, RIVER_K = 1.75;
  // RIVER_X: the first and last metre of the centreline that lie under OpenStreetMap's water there; RIVER_SHOT: where the
  // cab is when that shot begins (clear of Roosevelt's platforms) and ends (the tail well past the river)
  const RIVER_X = (() => {
    let d0 = 0, d1 = 0;
    for (let d = STN[0].stop + 100; d < STN[1].stop - 100; d += 1) { const p = at(d).p; if (city.water.some((w) => inside(p.x, p.z, w))) { d0 = d0 || d; d1 = d; } }
    return { d0, d1 };
  })();
  const RIVER_SHOT = [RIVER_X.d0 - 360, RIVER_X.d1 + 200];
  const speedupAt = (d) => {
    let k = SPEEDUP + (SPEEDUP_ENDS - SPEEDUP)
      * (1 - smooth((d - (McC.stop + 60)) / (M18.platFrom - 80 - (McC.stop + 60))) + smooth((d - (CH.stop + 60)) / 400));
    k += (OPEN_K - k) * (1 - smooth((d - FIRST.stop) / 150));
    k += (BRIDGE_K - k) * smooth((d - (BRIDGE.d0 - 450)) / 250) * (1 - smooth((d - (BRIDGE.d1 + TRAIN_LONG + 30)) / 250));
    k += (RIVER_K - k) * smooth((d - (RIVER_SHOT[0] - 140)) / 140) * (1 - smooth((d - RIVER_SHOT[1]) / 160));
    return k;
  };
  // Each curve of the plan, and the speed it allows: Vmax (mph) = sqrt((Ea + Eu) / (0.0007 D)), D the degree
  // of curvature. It holds from the cab entering the curve until the tail of the train has left it.
  const curveLimits = [];
  {
    let from = null, turn = 0;
    for (let i = 2; i < plan.length; i++) {
      const a = plan[i - 1].clone().sub(plan[i - 2]), b = plan[i].clone().sub(plan[i - 1]);
      const k = Math.abs(Math.asin(Math.max(-1, Math.min(1, (a.x * b.y - a.y * b.x) / (a.length() * b.length())))));
      if (k > 1e-4) { if (from === null) { from = i - 1; turn = 0; } turn += k; }
      else if (from !== null) {
        const radius = (pd[i - 1] - pd[from]) / turn, mph = Math.sqrt((CANT_IN + DEFICIENCY_IN) / (0.0007 * 5729.578 / (radius / 0.3048)));
        curveLimits.push({ from: pd[from], to: pd[i - 1] + TRAIN.length, radius, mph, v: mph / 2.23694 });
        from = null;
      }
    }
  }
  // acceleration at full power at speed v: the tractive effort (limited by power) less the train's resistance
  const accelAt = (v) => Math.min(TRAIN.accel, (Math.min(TRAIN.effort, TRAIN.power / Math.max(v, 0.1)) - (2000 + 40 * v + 6.5 * v * v)) / TRAIN.mass);
  // The fastest run from a stand at x0 to a stand at x1 (or, stop = false, still accelerating there):
  // speed and elapsed time every `ds` metres, in real metres and seconds.
  const fastest = (x0, x1, stop = true) => {
    const n = Math.ceil((x1 - x0) / 0.25), ds = (x1 - x0) / n, v = new Float64Array(n + 1), ts = new Float64Array(n + 1);
    const cap = (i) => { const x = x0 + i * ds; let c = TRAIN.top; for (const q of curveLimits) if (x >= q.from && x <= q.to) c = Math.min(c, q.v); return c; };
    for (let i = 1; i <= n; i++) v[i] = Math.min(cap(i), Math.sqrt(v[i - 1] ** 2 + 2 * accelAt(v[i - 1]) * ds));
    if (stop) { let b = 0; v[n] = 0; for (let i = n - 1; i >= 0; i--) { b = Math.min(cap(i), Math.sqrt(b * b + 2 * TRAIN.brake * ds)); v[i] = Math.min(v[i], b); } }
    for (let i = 1; i <= n; i++) ts[i] = ts[i - 1] + ds / ((v[i] + v[i - 1]) / 2);
    return { x0, ds, n, v, ts, T: ts[n], peak: Math.max(...v) };
  };
  // { T, station, k, xf } while stopped, { T, run } while moving (T in film seconds). A run's `tf` is its film time every
  // `ds` metres, alongside `ts`, its real time: each step of real time is played at the speed-up where the train then is.
  const withFilmTime = (run) => {
    const tf = new Float64Array(run.n + 1);
    for (let i = 1; i <= run.n; i++) tf[i] = tf[i - 1] + (run.ts[i] - run.ts[i - 1]) / speedupAt(run.x0 + (i - 0.5) * run.ds);
    return Object.assign(run, { tf });
  };
  // the film times (s) at which the train stopped at these two before the Low Line's new route (assets/low-line-route.js, 2026-12-25)
  // moved the curves between them: the runs to them are played a few hundredths of a second faster to keep them, so that the
  // captions, cards and shots still fall where they did
  const STOPS_AT = new Map(JOINED ? [] : [[CH, 233.005], [CALLS[CALLS.indexOf(CH) + 1], 251.109]]);
  const phases = [];
  {
    // standing at 63rd as the film opens; then each run, and the stop at its end; and at the last, Howard/Clark, the
    // train stands with its doors open (no dissolve, no doors closing: `final`) until the film fades to the credits
    phases.push({ T: dwellOf(S63), station: S63 });
    let t = dwellOf(S63);
    for (let i = 1; i < CALLS.length; i++) {
      const run = withFilmTime(fastest(CALLS[i - 1].stop, CALLS[i].stop)), final = CALLS[i] === HC;
      const keep = STOPS_AT.has(CALLS[i]) ? (STOPS_AT.get(CALLS[i]) - t) / run.tf[run.n] : 1;
      if (keep !== 1) for (let k = 0; k <= run.n; k++) run.tf[k] *= keep;
      t += run.tf[run.n] + (final ? FINAL_DWELL : dwellOf(CALLS[i]));
      phases.push({ run, T: run.tf[run.n] }, { T: final ? FINAL_DWELL : dwellOf(CALLS[i]), station: CALLS[i], final });
    }
  }
  // The film opens on the opening chase (SHOTS[4]): the ride starts at 0, the train standing at 63rd, and the camera
  // follows it from the air to 59th; INTRO is the hand-off, HANDOFF after it stops there, the shot dissolving into the
  // cab over its last INTRO_FADE (set below, once the stops are timed).
  const INTRO_FADE = 1.4;
  let tAcc = 0, realAcc = 0;
  for (const ph of phases) {
    ph.t0 = tAcc; tAcc += ph.T; ph.real0 = realAcc;
    if (ph.station) {
      ph.real = ph.final && JOINED ? 6 * ph.T : ph.final ? Math.min(realDwellOf(ph.station), speedupAt(ph.station.stop) * ph.T) : realDwellOf(ph.station);   // (the last stop: no time skipped, its clock slowed to fit; the HUD's pill says it's a 30-second stop)
      ph.k = Math.min(speedupAt(ph.station.stop), ph.real / ph.T);   // (the clock slows, rather than runs back, at a stop shorter than its time on screen)
      ph.xf = xfadeOf(ph.station); realAcc += ph.real;
      // the middle of its dissolve: halfway, or behind the view from the platform, so the cab finds the riders already on their way
      ph.mid = !VIEWS ? ph.T / 2 : ph.station === FIRST ? HANDOFF + VIEW_59 - ph.xf / 2 - 1.1 : ph.station === STN[2] ? VIEW_US_IN + VIEW_US - ph.xf / 2 - 0.6 : ph.T / 2;
    } else realAcc += ph.run.T;
  }
  const P59 = phases.find((q) => q.station === FIRST), CLOCK0 = DEPART_59 - P59.real0 - P59.real;   // the clock as the film opens, at 63rd (about 7:39)
  const CHASE_END = P59.t0 + HANDOFF, INTRO = CHASE_END + VIEW_59;                                 // the opening chase hands off to the cab, the train standing at 59th
  const RIDE = tAcc, DURATION = JOINED ? Math.round(RIDE * 30) / 30 : Math.ceil(RIDE + END_CREDITS);
  const clampT = (t) => Math.min(Math.max(t, 0), RIDE - 1e-6);
  const phaseAt = (t) => { t = clampT(t); let p = phases[0]; for (const q of phases) { if (q.t0 <= t) p = q; else break; } return p; };
  // where a run has got to, `tau` film seconds into it: [metres along the alignment, real m/s, real seconds into the run]
  const runAt = (p, tau) => {
    const r = p.run, tt = Math.min(tau, r.tf[r.n]);
    let lo = 0, hi = r.n;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (r.tf[m] <= tt) lo = m; else hi = m; }
    const f = Math.min(Math.max((tt - r.tf[lo]) / (r.tf[hi] - r.tf[lo] || 1), 0), 1);
    return [r.x0 + (lo + f) * r.ds, r.v[lo] + (r.v[hi] - r.v[lo]) * f, r.ts[lo] + (r.ts[hi] - r.ts[lo]) * f];
  };
  const realSpeedAt = (t) => { if (JOINED && t < 0) return Math.min(17, 5.1 * Math.max(0, RISE_IN - t)); const p = phaseAt(t); return p.run ? runAt(p, clampT(t) - p.t0)[1] : 0; };   // m/s
  const speedAt = (t) => realSpeedAt(t) * speedupAt(distAt(t));   // m/s of film
  // joined: before 0:00 the X1 from South Chicago is still on its way into 63rd (the rise, below): full brake over its last 3.3 s, stopped at -2.3
  const RISE_T = 8.1, RISE_IN = -2.3, riseLeft = (t) => { const s = Math.max(0, RISE_IN - t), b = 102 / 30.6; return s < b ? 15.3 * s * s : 15.3 * b * b + 102 * (s - b); };
  const distAt = (t) => {
    if (JOINED && t < 0) return S63.stop - riseLeft(t);
    const p = phaseAt(t);                                         // (past the end of the ride the train stands at Howard/Clark)
    return p.run ? runAt(p, clampT(t) - p.t0)[0] : p.station.stop;
  };
  const stopPhases = phases.filter((q) => q.station);
  const dwellMid = new Map(stopPhases.map((q) => [q.station, q.t0 + q.mid]));   // the middle of each stop's dissolve
  // the time of day, seconds after midnight: each run's real time, and at each stop the speed-up there, plus what its
  // dissolve skips (so that every stop takes its realDwellOf on the clock)
  const clockAt = (t) => {
    const p = phaseAt(t), tau = clampT(t) - p.t0;
    if (p.run) return CLOCK0 + p.real0 + runAt(p, tau)[2];
    return CLOCK0 + p.real0 + p.k * tau + (p.real - p.k * p.T) * smooth((tau - p.mid + p.xf / 2) / p.xf);
  };
  // Show each station's platform as it is before (`after` false) or after its dissolve; `force` sets that for a station mid-dissolve.
  let peopleForce = null;
  const setPeople = (t) => ALL.forEach((S, si) => {
    const m = dwellMid.get(S), after = peopleForce !== null && Math.abs(t - m) <= xfadeOf(S) ? peopleForce : t >= m;
    for (const g of boarders[si]) g.visible = !after;
    for (const g of leavers[si]) g.visible = after;
    for (const w of strollers) if (w.si === si) w.mesh.visible = after && t - m < 40 && w.place(Math.max(0, t - m + xfadeOf(S) / 2) * w.v);
    if (S === STN[2] || BOARD_FAR.includes(S)) for (const g of farBoarders[si]) g.visible = !after;   // the oncoming train's riders board it too
  });

  /* ---- the train from outside (Metra's Stadler FLIRT battery train, with its PowerPack when BATTERY, else four cars
          without it, in CrossTowner teal), only ever seen from outside the cab ---- */
  const makeTrain = (lit, sign) => {                      // (assets/crosstowner-train.js); doors at our platforms' height
    const train = buildCrossTowner({ THREE, lit, sill: PLAT_UP, sign, consist: TRAIN_CONSIST });
    train.visible = false; scene.add(train);
    return train;
  };
  // ...and the CrossTowner double-decker (a four-car KISS, assets/kiss-train/), the trains seen the other way and on
  // the other lines; its pantograph raised to the wire (WIRE_OUT, or WIRE_IN in the tunnel)
  const makeKiss = (lit, sign, wire = 5.7) => {
    const k = buildKiss({ THREE, lit, sign, wire });
    k.visible = false; scene.add(k);
    return k;
  };
  const TO_NORTH = "X1 Highland Park", TO_SOUTH = "X1 South Chicago";   // the destination signs, each way
  const train = makeTrain(false, TO_NORTH), oncoming = makeTrain(true, TO_NORTH);   // oncoming: stands in for ours in the dark shot (1)
  // the train the other way, which meets ours at Union Station: a FLIRT like ours (no double-deckers in the tunnel, Steven, 2026-11-27)
  const meetTrain = makeTrain(true, TO_SOUTH);
  const southbound = makeKiss(false, TO_SOUTH);                   // in the closing shot, a train the other way pulls in to Chicago/Halsted
  shadowCatcher = along(0, LENGTH, -4.3, 0.045, 4.3, 0.045, new THREE.ShadowMaterial({ opacity: 0.32, depthWrite: false }), 4);
  shadowCatcher.receiveShadow = true; shadowCatcher.visible = false;
  // Stand a train on a track with its nose at `front`, heading up (dir 1) or down (dir -1) the alignment.
  const placeTrain = (cars, front, side, dir) => {
    const sd = sideFn(side);
    cars.children.forEach((car) => {                              // each car from its front joint (or coupler) to its back one
      const f = front - dir * car.userData.from, g = f - dir * car.userData.len;
      const a = atFar(f, sd(f)).p, b = atFar(g, sd(g)).p;
      car.position.copy(a).add(b).multiplyScalar(0.5);
      car.lookAt(a);
    });
  };
  // A train the other way, on the other track: it brakes into Union Station's far platform as ours pulls in (its
  // service brake, TRAIN.brake, at SPEEDUP), stands beside ours through the stop, and is still there as ours leaves.
  // It stops filling the platform (its tail just past the north end), beside and ahead of our cab, so the operator sees it there.
  const MEET_D = STN[2].platTo + 0.5 - TRAIN_LONG, ON_BRAKE = JOINED ? 4.0 : 6.0;   // where its nose stops; seconds of braking (film)
  const ON_A = TRAIN.brake * SPEEDUP * SPEEDUP, ON_V = ON_A * ON_BRAKE;   // film m/s^2, and its film speed before braking
  let MEET_T = 0;                                                 // when it stops (set once the timing below exists)
  const oncomingAt = (t) => {
    const r = MEET_T - t;
    if (r <= 0) return MEET_D;
    if (r <= ON_BRAKE) return MEET_D + 0.5 * ON_A * r * r;
    return MEET_D + 0.5 * ON_A * ON_BRAKE * ON_BRAKE + ON_V * (r - ON_BRAKE);
  };

  /* ---- the shots from outside the cab. Each dissolves in and out of the operator's view:
          0  above the south portal, as the train runs down the ramp and in
          1  in the tunnel after Union Station, just ahead of the train, looking back at its cab
          2  above the north portal as the train comes out and stops at Chicago/Halsted; then the
             camera climbs away to the north-west until the whole city is in view, and the film goes
             back to the cab, on its way north to Division/Elston and Clybourn ---- */
  const timeAtDist = (d) => { let lo = 0, hi = DURATION; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (distAt(m) < d) lo = m; else hi = m; } return lo; };
  const AIR_FADE = 0.45;
  const arrive = (S) => phases.find((q) => q.station === S).t0;
  const FRONT_IN = arrive(STN[2]) + dwellOf(STN[2]) + 1.0, FRONT_LEN = 4.8;
  // The closing shot's move: from PULL_FROM to PULL_TO the camera leaves its place by the north ramp for
  // one high over the tracks north-west of the station, and turns from the train to the Loop's towers; it holds
  // there a moment (to HERO_END) and dissolves, slowly, back to the cab.
  const PULL_FROM = arrive(CH) + 1.2, PULL_TO = arrive(CH) + 13.5, HERO_END = PULL_TO + 1.8, HERO_FADE = 1.1;
  const SHOTS = [
    { from: timeAtDist(PORTAL - 165), to: timeAtDist(PORTAL + 135) },
    { from: FRONT_IN, to: FRONT_IN + FRONT_LEN, dark: true },
    { from: timeAtDist(PORTAL2 - 120), to: HERO_END, fadeOut: HERO_FADE },
    // 3: the Webster Ave bridge from above, cut to as the train nears it and cut away once its tail is over
    { from: timeAtDist(BRIDGE.d0 - 140), to: timeAtDist(BRIDGE.d1 + TRAIN_LONG + 15), cut: true },
    // 4: the opening chase (CHASE), from over 63rd, past the Obama Center, to 59th, into the cab
    { from: JOINED ? -10 : -1, to: CHASE_END, fadeOut: INTRO_FADE, intro: true, under: VIEWS ? 6 : -1 },   // (it dissolves into shot 6, or the cab)
    // 5: under the South Branch, from above: the Fire's stadium, Roosevelt Collection, 1010 S Wells and River City, with
    // the train and its tunnel drawn through the ground (the ghost, below)
    { from: timeAtDist(RIVER_SHOT[0]), to: timeAtDist(RIVER_SHOT[1]), river: true },
    // 6, 7: from the platform, riders getting off and on at 59th (board: 1, platform()'s number) and Union Station (0); begins: the view's own 0
    ...(VIEWS ? [{ from: CHASE_END - 0.001, to: INTRO, board: 1, begins: CHASE_END - INTRO_FADE + 0.2, fadeIn: 0, fadeOut: 0.8 },
      { from: arrive(STN[2]) + VIEW_US_IN, to: arrive(STN[2]) + VIEW_US_IN + VIEW_US, board: 0, begins: arrive(STN[2]) + VIEW_US_IN - 0.2, fadeIn: 0.6, fadeOut: 0.8 }] : []),
  ];
  const RIVER = SHOTS[5];
  const shotAt = (t) => SHOTS.findIndex((s) => t > s.from && t < s.to);
  const airWeight = (t) => {
    const s = SHOTS[shotAt(t)], out = s && s.fadeOut || AIR_FADE;
    if (s && s.cut) return 1;
    return s ? (s.fadeIn === 0 ? 1 : smooth((t - s.from) / (s.fadeIn || AIR_FADE))) * (1 - smooth((t - (s.to - out)) / out)) : 0;
  };
  MEET_T = arrive(STN[2]) + 0.8;                                  // a moment after ours has stopped
  const MEET_GONE = arrive(STN[2]) + dwellOf(STN[2]) + 10;                  // by when ours has left it well behind

  /* ---- the other trains met at our stops (at 8x a train passing on the open line is gone in a blink): on the Metra
          Electric and the UP North, CrossTowner double-deckers (makeKiss); at 27th, on the outer eastern track (an
          express track, as the South Shore's trains use), a FLIRT like ours; and overhead before Addison/Lincoln a CTA Brown Line train (cta: eight
          stainless cars) ---- */
  const makeConsist = (kind) => {
    const g = new THREE.Group(); g.visible = false; scene.add(g);
    const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.4, ...extra });
    // (with no environment to reflect, stainless reads better as a pale, barely metallic grey; in hq the sky's environment
    // map gives it something to reflect, so it can be the brushed metal it is)
    const stainless = mat(0xd3d7da, HQ ? { metalness: 0.8, roughness: 0.32 } : { metalness: 0.15, roughness: 0.4 }), dark = mat(0x34434d, { metalness: 0.2, roughness: 0.25 }), under = mat(0x2a2d2f, { roughness: 0.9 });
    const doorMat = mat(0x8b9398, { metalness: 0.15, roughness: 0.5 });
    const roofGrey = mat(0x8d9396, { roughness: 0.7 }), lamp = new THREE.MeshBasicMaterial({ color: 0xfff4d6 });
    const box = (c, w, h, l, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, l), m); b.position.set(x, y, z); c.add(b); };
    const W = 3.05;
    // a car `len` long and `h` tall, its length along z (+z the end that leads when cab is 1); rows: window bands' heights
    // doors: where along the car (fractions of its length from the middle) each side's doors are
    const car = ({ len, h, body = stainless, rows, stripe = null, cab = 0, pan = false, doors = [] }) => {
      const c = new THREE.Group(); c.userData.len = len;
      box(c, W, h - 1.05, len, 0, 1.05 + (h - 1.05) / 2, 0, body);
      box(c, W * 0.86, 0.06, len * 0.96, 0, h + 0.03, 0, roofGrey);
      box(c, W * 0.8, 0.85, len * 0.9, 0, 0.6, 0, under);         // underframe, and the trucks under it
      for (const y of rows) for (const sg of [-1, 1]) box(c, 0.02, 0.8, len * 0.86, sg * (W / 2 + 0.005), y, 0, dark);
      if (stripe) for (const sg of [-1, 1]) box(c, 0.02, 0.24, len, sg * (W / 2 + 0.012), stripe.y, 0, mat(stripe.color, { metalness: 0.1, roughness: 0.6 }));
      for (const u of doors) for (const sg of [-1, 1]) box(c, 0.03, 2.1, 1.4, sg * (W / 2 + 0.015), 1.2 + 1.05, u * len, doorMat);
      if (pan) {                                                   // a pantograph, raised to the wire
        box(c, 1.7, 0.06, 0.5, 0, h + 1.15, len * 0.28, dark);
        for (const sg of [-1, 1]) box(c, 0.05, 1.2, 0.05, sg * 0.4, h + 0.6, len * 0.28 + sg * 0.3, dark);
      }
      if (cab) {                                                   // a cab end: a dark windscreen and two headlights
        const z = cab * (len / 2 + 0.02);
        box(c, W * 0.84, 1.0, 0.04, 0, h - 1.2, z, dark);
        for (const sg of [-1, 1]) box(c, 0.32, 0.2, 0.04, sg * 0.95, 1.75, z + cab * 0.01, lamp);
      }
      return c;
    };
    if (kind === "cta") for (let i = 0; i < 8; i++) g.add(car({ len: 14.6, h: 3.75, rows: [2.35], stripe: { y: 1.75, color: 0x1f4e9c }, cab: i === 0 ? 1 : i === 7 ? -1 : 0, doors: [-0.28, 0, 0.28] }));
    g.userData.len = g.children.reduce((sum, c) => sum + c.userData.len + 0.9, -0.9);
    return g;
  };
  // Where a train's nose is at film time t. Arriving (`ts`), it brakes to stop at `stopD` (its service brake at the
  // speed-up there), stands, and from `tl` pulls away; passing (`pass`), it runs through at `mph` throughout.
  const frontAt = (m, t) => {
    if (m.pass) return m.pass + m.dir * (t - m.tp) * m.v;
    if (t < m.ts) { const r = m.ts - t, B = m.v / m.a; return m.stopD - m.dir * (r <= B ? 0.5 * m.a * r * r : 0.5 * m.a * B * B + m.v * (r - B)); }
    if (t <= m.tl) return m.stopD;
    const u = t - m.tl; return m.stopD + m.dir * 0.5 * m.acc * u * u;
  };
  const OTHERS = (() => {
    const McC27 = SOUTH_STOPS[5], ADD = NORTH_STOPS[0];
    const at8 = (S, mph) => { const k = speedupAt(S.stop); return { v: mph / 2.23694 * k, a: TRAIN.brake * k * k, acc: 0.6 * k * k }; };
    const shown = (S) => [arrive(S) - 12, arrive(S) + phases.find((q) => q.station === S).T + 8];
    const list = [], UP_CARS = 5;
    const add = (kind, m) => {
      if (kind === "metra") {                                     // a Metra train of the UP North: cab car first, the locomotive pushing
        const train = buildMetraUpTrain({ THREE, cars: UP_CARS, lead: "cab" }); train.visible = false; scene.add(train);
        train.traverse((o) => { const mt = o.material; if (mt?.name === "metra-car-side" && !mt.userData.lifted) { mt.color.multiplyScalar(1.6); mt.userData.lifted = true; } });   // (its shaded side faces us; without the sky's reflection stainless reads too dark there)
        const len = train.userData.length, sd = sideFn(m.track);
        list.push({ train, ...m, len, put: (nose) => placeMetraTrain(train, (s) => at(-s, sd(-s)).p, -(nose + len / 2)) }); return;
      }
      const train = kind === "kiss" ? makeKiss(false, TO_SOUTH) : makeTrain(false, TO_SOUTH);
      list.push({ train, ...m, len: kind === "kiss" ? KISS_LENGTH : TRAIN_LONG });
    };
    // (each on its own left, the track to the east of ours)
    // 63rd: a southbound double-decker at the eastern pair's island, across the tracks as the film opens, pulling out
    // past us (south, towards the opening's camera, over 64th St)
    // (joined: never shown, or it would appear from nowhere in the dissolve; it keeps its place in the list, for stopD below)
    add("kiss", { dir: -1, track: otherAt, ...at8(S63, 40), ts: -Infinity, tl: 4.6, vis: JOINED ? [1, 0] : [0, 16] });
    // McCormick Place: a southbound double-decker draws in on the far side of our island; those waiting there get on
    // (joined: these two swapped, a FLIRT stopping at McCormick Place and a double-decker running through at 27th; Star:Line, 2026-12-28)
    add(JOINED ? "flirt" : "kiss", { dir: -1, track: otherAt, ...at8(McC, 50), ts: arrive(McC) + 0.5, tl: Infinity, vis: shown(McC) });
    // 27th: a FLIRT like ours runs through southbound on the outer eastern track, beyond the island (assumed: an express
    // track, as the South Shore's trains use)
    add(JOINED ? "kiss" : "flirt", { dir: -1, track: (d) => meSide(2, d), ...at8(McC27, 50), pass: McC27.stop + 20, tp: arrive(McC27) + 1.3, vis: shown(McC27) });
    // Addison/Lincoln: a double-decker runs through southbound on the other track
    add("kiss", { dir: -1, track: otherAt, ...at8(ADD, 55), pass: ADD.stop, tp: arrive(ADD) + 1.4, vis: shown(ADD) });
    // Rogers Park: a southbound double-decker draws in at the east platform as our train stands there; its riders get on.
    // It stays, behind us, until we reach Howard/Clark
    // (joined: a Metra train instead, as run on the UP North today; Steven, 2026-12-27)
    add(JOINED ? "metra" : "kiss", { dir: -1, track: otherAt, ...at8(LAST, 45), ts: arrive(LAST) + 0.8, tl: Infinity, vis: [arrive(LAST) - 12, arrive(HC)] });
    // The standing ones stop with their tail at the platform's far (north) end, so the cab sees them there
    for (const [m, S] of [[list[0], S63], [list[1], McC], [list[4], LAST]]) m.stopD = S.platTo - 3 - m.len;
    if (JOINED) list[4].stopD = LAST.platTo - 0.5 - UP_CARS * 25.908;   // (its cars fill the platform, the locomotive just past the north end)
    return list;
  })();
  const BOARD_FAR = [McC, LAST];                                  // where those on the far platform board the train that meets ours
  // A Brown Line train inbound overhead before Addison/Lincoln (CTA-style: eight stainless cars), crossing above the line
  // a little ahead of our cab, at 35 mph (and the speed-up there), along OSM's track.
  const brownTrain = buildCta3200Train({ THREE, line: "Brown", cars: 8, number: 3433, dest: "Loop", run: "414", detail: "near" }); brownTrain.visible = false; scene.add(brownTrain);
  const BROWN_RUN = (() => {
    const { pts, cum } = BROWN_IN;
    let k = 0, best = Infinity, dc = 0;                             // where it crosses our line: its nearest point to it
    for (let i = 0; i < pts.length; i++) for (let d = NORTH_STOPS[0].d - 800; d < NORTH_STOPS[0].d; d += 4) {
      const q = at(d).p, dd = Math.hypot(q.x - pts[i].x, q.z - pts[i].z);
      if (dd < best) { best = dd; k = i; dc = d; }
    }
    const v = 35 / 2.23694 * speedupAt(dc);
    return { sCross: cum[k], tCross: timeAtDist(dc - 120), v };
  })();
  const brownAlong = (s) => {                                    // a point s metres along the inbound track, and its heading
    const { pts, cum } = BROWN_IN;
    let i = 1;
    while (i < cum.length - 1 && cum[i] < s) i++;
    const f = Math.min(Math.max((s - cum[i - 1]) / (cum[i] - cum[i - 1]), 0), 1);
    return pts[i - 1].clone().lerp(pts[i], f);
  };
  const placeBrown = (t) => {
    const len = brownTrain.userData.length, head = BROWN_RUN.sCross + len / 2 + (t - BROWN_RUN.tCross) * BROWN_RUN.v;
    brownTrain.visible = head - len > 0 && head < BROWN_IN.len && Math.abs(t - BROWN_RUN.tCross) < 8;
    if (!brownTrain.visible) return;
    placeCtaTrain(brownTrain, (s) => { const p = brownAlong(s); p.y += 0.05; return p; }, head - len / 2);      // 0.05: the rail's radius
  };
  const airCam = new THREE.PerspectiveCamera(40, width / height, 1, 10000);
  scene.add(airCam);
  const airLamp = new THREE.PointLight(0xfff0d8, 0, 70, 1.4);     // lights the tunnel and the train's face in shot 1
  airCam.add(airLamp);
  // The southbound train: running in at speed on the far track, then its service brake (TRAIN.brake, at SPEEDUP)
  // brings it to a stand at the south end of the platform as the camera climbs away.
  const SB_STOP_T = PULL_FROM + 5.5, SB_BRAKE = JOINED ? 4.0 : 6.0, SB_STOP_D = CH.d - 100;   // when and where it stops (its nose); seconds of braking
  const SB_A = TRAIN.brake * SPEEDUP * SPEEDUP, SB_V = SB_A * SB_BRAKE;      // film m/s^2, and its film speed before braking
  const southboundAt = (t) => {
    const r = SB_STOP_T - t;
    if (r <= 0) return SB_STOP_D;
    if (r <= SB_BRAKE) return SB_STOP_D + 0.5 * SB_A * r * r;
    return SB_STOP_D + 0.5 * SB_A * SB_BRAKE * SB_BRAKE + SB_V * (r - SB_BRAKE);
  };
  const chAt = at(CH.d).p;
  const loopward = new THREE.Vector3(-1313 - chAt.x, 0, -1658 - chAt.z).normalize();   // from the station toward Willis Tower
  const HIGH = chAt.clone().addScaledVector(loopward, -950).setY(380);
  const HIGH_LOOK = chAt.clone().addScaledVector(loopward, 900).setY(60);
  /* ---- the river shot (SHOTS[5]). Its camera swings round the crossing: from south-east of it, over The 78 (the stadium
          below, the Target and Roosevelt Collection beyond), to south-south-west of it, over the yards, from where River
          City stands clear of 1010 S Wells, and the power house, the Roosevelt Rd bridge and the yards all show. ---- */
  const RIVER_PIVOT = lonLat(-87.63393, 41.86775);                // just east of the crossing, on Roosevelt Rd
  const RIVER_ORBIT = [[46, 890, 330], [-24, 850, 400]];          // from, to: degrees round the pivot from due south toward east, metres out, metres up
  const RIVER_LOOK = [[-87.6335, 41.8688], [-87.6339, 41.8680]].map(([lon, lat]) => { const q = lonLat(lon, lat); return new THREE.Vector3(q.x, 0, q.z); });
  const riverLook = new THREE.Vector3();
  const riverCam = (t) => {
    const e = smooth((t - RIVER.from) / (RIVER.to - RIVER.from)), mix = (k) => RIVER_ORBIT[0][k] + (RIVER_ORBIT[1][k] - RIVER_ORBIT[0][k]) * e;
    const az = mix(0) * Math.PI / 180, r = mix(1);
    airCam.fov = 40;
    airCam.position.set(RIVER_PIVOT.x + r * Math.sin(az), mix(2), RIVER_PIVOT.z + r * Math.cos(az));
    airCam.lookAt(riverLook.lerpVectors(RIVER_LOOK[0], RIVER_LOOK[1], e));
  };
  // A Metra train runs south on the Rock Island District's west track through the shot (Steven, 2026-12-04: "render a
  // metra train on the rock island line, going south"): its nose METRA_FROM metres down the track from Polk St as the
  // shot begins, between Roosevelt Collection and the Target, then under the viaduct and on past the stadium, at
  // METRA_MPH (assumed: it has just left LaSalle Street Station), times the film's speed there.
  const RI_TRACK = rockIslandTrack(city.origin, "southbound").map(([x, y, z]) => new THREE.Vector3(x, y, z));   // every 5 m, north to south
  const riAt = (s) => { const k = Math.min(Math.max(s / 5, 0), RI_TRACK.length - 1.001), i = Math.floor(k); return RI_TRACK[i].clone().lerp(RI_TRACK[i + 1], k - i); };
  const metra = buildMetraTrain({ THREE, cars: 6 });
  metra.visible = false; scene.add(metra);
  // Three tour boats on the South Branch (Steven, 2026-12-29: "Model a couple tour boats, too, which we can show when the camera is above the river along
  // Roosevelt"), underway at their own speed times the film's
  const boats = buildRiverTourBoats({ THREE, origin: city.origin, waterY: -RIVER_DOWN }); scene.add(boats);
  const METRA_FROM = 480, METRA_MPH = 30;
  const placeMetra = (t) => {
    const nose = METRA_FROM + (METRA_MPH / 2.23694) * RIVER_K * (t - RIVER.from);
    for (const car of metra.children) {
      const a = riAt(nose - car.userData.from), b = riAt(nose - car.userData.from - car.userData.len);
      car.position.copy(a).add(b).multiplyScalar(0.5); car.lookAt(a);
    }
  };
  // The ghost: the train, the bore and the two stations either side of the river, drawn through the ground in a pass of
  // their own over the finished picture (drawGhost). They live on layer GHOST, which no other pass sees. The train is a
  // lit one (its windows and lamps on, as in the tunnel) with every material made see-through.
  const GHOST = 1, GHOST_ALPHA = 0.85;
  const ghost = makeTrain(true, TO_NORTH), ghostMats = new Set(), ghostBore = [];
  ghost.traverse((o) => {
    o.layers.set(GHOST); o.castShadow = false; o.receiveShadow = false;
    for (const m of [].concat(o.material || [])) ghostMats.add(m);
  });
  for (const m of ghostMats) { m.opacity *= GHOST_ALPHA; m.transparent = true; }
  hemi.layers.enable(GHOST); sun.layers.enable(GHOST);
  {
    const band = (d0, d1, a, b, color, opacity) => {
      const m = along(d0, d1, a, 0.05, b, 0.05, new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, fog: false, side: THREE.DoubleSide }));
      m.layers.set(GHOST); m.renderOrder = -1; m.visible = false; ghostBore.push(m);
    };
    const d0 = STN[0].platFrom, d1 = STN[1].platTo;
    // (in the CrossTowner's teal, as the line is on the film's maps, so it isn't taken for a street; pale walls)
    for (const S of [STN[0], STN[1]]) band(S.platFrom, S.platTo, -PLAT_OUT, PLAT_OUT, 0x0f8ea6, 0.45);   // the two stations' boxes
    band(d0, d1, -R, R, 0x0f8ea6, 0.6);                           // the bore, as wide as it is
    band(d0, d1, -R - 0.5, -R + 0.5, 0xd8f2ff, 0.75); band(d0, d1, R - 0.5, R + 0.5, 0xd8f2ff, 0.75);   // its two walls
  }
  /* ---- every picture of the scene is drawn through draw(cam) ----
     Without hq, that's just renderer.render. In hq it runs a composer: the scene into a 4x multisampled, half-float
     target (with a stencil buffer, for the river's cut in the ground), then GTAO (ground-truth ambient occlusion: the
     darkening in corners, under ledges and where things meet the ground), then OutputPass, which does the tone mapping
     and sRGB that renderer.render does when it draws straight to the canvas. The motion blur still averages SUBFRAMES of
     these, each with its own occlusion.
     GTAO rebuilds each pixel's position from the depth buffer as if depth were the usual perspective kind, but this
     renderer's is logarithmic (logarithmicDepthBuffer, for the kilometres of city with the cab's dashboard 50 cm away),
     so its pictures came out all occluded or none. The least invasive fix, without editing three's files: replace
     getViewPosition() in the GTAO and denoise shaders with one that decodes the log depth (depth = log2(1 + distance) /
     log2(far + 1), from three's logdepthbuf chunks) into a distance along the pixel's ray. Both read only that function
     and the depth's order, which the log depth keeps. */
  // opts.blur (index.html passes 3 unless ?blur=old, ?draft or ?hq): motion blur from that many pictures a frame, or more where the train is fastest, each
  // spread over its share of the shutter (assets/motion-blur.js), instead of SUBFRAMES of them averaged. Not in hq.
  const BLUR_MOVE = 0.7;                                           // film metres the train may go in one picture's share
  const blur = opts.blur && !HQ ? createMotionBlur({ THREE, renderer, scene, camera, movers: [train, oncoming, meetTrain, southbound, brownTrain, metra, ...OTHERS.map((m) => m.train)] }) : null;
  let composer = null, gtao = null, scenePass = null, noAO = [];
  const fb = new THREE.Vector2(), fbAt = new THREE.Vector2();
  const LOG_VIEW_POS = `vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
      float viewZ = -( exp2( depth * log2( cameraFar + 1.0 ) ) - 1.0 );          // the log depth back to a distance
      vec4 ray = cameraProjectionMatrixInverse * vec4( screenPosition * 2.0 - 1.0, -1.0, 1.0 );   // this pixel on the near plane
      ray.xyz /= ray.w;
      return ray.xyz * ( viewZ / ray.z );
    }`;
  const logDepth = (m, declare) => {
    const fs = m.fragmentShader.replace(/vec3 getViewPosition\( const in vec2 screenPosition, const in float depth \) \{[\s\S]*?return viewSpacePosition\.xyz \/ viewSpacePosition\.w;\s*\}/, LOG_VIEW_POS);
    if (fs === m.fragmentShader) throw new Error("hq: GTAO's shaders changed; the log-depth fix wasn't applied");
    m.fragmentShader = (declare ? "uniform float cameraFar;\n" : "") + fs; m.needsUpdate = true;
  };
  const draw = (cam) => {
    if (blur?.intercept(cam)) return;
    if (!HQ) return renderer.render(scene, cam);
    renderer.getDrawingBufferSize(fb);
    if (!composer) {
      const rt = new THREE.WebGLRenderTarget(fb.x, fb.y, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true });
      composer = new HQ.EffectComposer(renderer, rt);
      scenePass = new HQ.RenderPass(scene, cam);
      gtao = new HQ.GTAOPass(scene, cam, fb.x, fb.y);
      // radius in metres: a city's corners, kerbs and ledges, not just the cab's switches
      gtao.updateGtaoMaterial({ radius: 1.6, distanceExponent: 1.6, thickness: 2.5, distanceFallOff: 1, scale: 1, samples: 16 });
      gtao.blendIntensity = 1;
      // both sides, as the scene's own materials mostly are: with three's default (front faces only) the occlusion's depth
      // saw through the stations' walls and vaults, built facing out, to the city beyond, and blacked out those parts
      gtao.normalMaterial.side = THREE.DoubleSide;
      // and flat-shaded: the city's boxes and the ground carry no usable normals (their own materials shade them flat),
      // so the occlusion read them as normals of zero length, NaN, and blacked them out
      gtao.normalMaterial.flatShading = true;
      logDepth(gtao.gtaoMaterial, false);
      gtao.pdMaterial.uniforms.cameraFar = { value: cam.far }; logDepth(gtao.pdMaterial, true);
      // the sky, anything see-through or drawn without depth, and the stencil-only masks (no colour) stay out of the occlusion's depth and normals
      scene.traverse((o) => { const m = o.isMesh && (Array.isArray(o.material) ? o.material[0] : o.material); if (m && (o === sky || m.transparent || !m.depthWrite || !m.colorWrite || m.isShadowMaterial)) noAO.push(o); });
      const hide = gtao._overrideVisibility.bind(gtao);
      gtao._overrideVisibility = () => { hide(); for (const o of noAO) if (o.visible) { o.visible = false; gtao._visibilityCache.push(o); } };
      composer.addPass(scenePass); composer.addPass(gtao); composer.addPass(new HQ.OutputPass());
    }
    if (!fbAt.equals(fb)) { composer.setPixelRatio(1); composer.setSize(fb.x, fb.y); fbAt.copy(fb); }   // (the 360 view's tiles change the size)
    scenePass.camera = gtao.camera = cam;
    gtao.pdMaterial.uniforms.cameraFar.value = cam.far;
    composer.render();
  };
  // The ghost's pass: a fresh depth buffer over the finished picture; first the train's depth alone, then its colour, so
  // that only its nearest faces show (not its far side through its near one), over the bore's band.
  const drawGhost = () => {
    const bg = scene.background, auto = renderer.autoClear;
    scene.background = null; renderer.autoClear = false; renderer.clearDepth();
    airCam.layers.set(GHOST);
    for (const m of ghostMats) m.colorWrite = false;
    for (const m of ghostBore) m.visible = false;
    renderer.render(scene, airCam);
    for (const m of ghostMats) m.colorWrite = true;
    for (const m of ghostBore) m.visible = true;
    renderer.render(scene, airCam);
    airCam.layers.set(0); scene.background = bg; renderer.autoClear = auto;
  };
  const ease = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * x * (x * (x * 6 - 15) + 10); };
  // The opening chase (Steven, 2026-11-28: "camera starts at 63rd to see the woodlawn central ... train drives and camera
  // follows ... camera zooms into train ... pov switches to cab"). The camera is set each frame relative to the cab
  // (the track's centre at the operator's eye, distAt(t)), so it follows the train: at an angle `th` from straight ahead
  // (degrees: 180 behind, 90 on the right, which is east here, 270 on the left), `R` metres out and `H` up, looking at a
  // point `a` metres ahead, `s` to the right and `h` up. Keys [t, th, R, H, a, s, h], eased between (a cubic through them,
  // at rest at the last): south-east of the train standing at 63rd, Woodlawn Central's towers beside it (right of the
  // cards, which sit left of centre); over the tracks behind it as it pulls out, round to its west, looking north-east
  // across it at the Obama Center as it runs past the campus; then in behind it as it brakes into 59th, ending just
  // behind and above the operator's seat looking where the cab looks (the cab's own pose, at(eye ± ...) below), into
  // which it dissolves.
  const CHASE = [
    [0, 150, 380, 160, -85, -122, 0],
    [phases[1].t0 + 2.0, 165, 340, 150, -20, -90, 0],
    [phases[1].t0 + 3.8, 212, 270, 125, 330, 110, 0],             // (the Obama Center's tower right of centre, clear of the card)
    [P59.t0 - 2.5, 242, 190, 85, 60, 220, 15],
    [CHASE_END - INTRO_FADE, 195, 28, 11, 40, 0, 2],                  // (nearer than this, the dissolve crowds with the train's roof)
    [CHASE_END - 0.1, 180 - 5.7, 9.04, 4.0, 30, -0.2, 1.75],
  ];
  const chaseAt = (t) => {                                        // the keys' values at t (C1: Catmull-Rom slopes, none at the end)
    const K = CHASE, n = K.length - 1;
    t = Math.min(Math.max(t, K[0][0]), K[n][0]);
    let i = 0; while (i < n - 1 && t > K[i + 1][0]) i++;
    const slope = (j) => (j === n || (MOTION && j === 0) ? K[j].map(() => 0) : K[j].map((_, c) => (K[j + 1][c] - K[Math.max(j - 1, 0)][c]) / (K[j + 1][0] - K[Math.max(j - 1, 0)][0])));
    const h = K[i + 1][0] - K[i][0], s = (t - K[i][0]) / h, m0 = slope(i), m1 = slope(i + 1);
    const h00 = 2 * s ** 3 - 3 * s * s + 1, h10 = s ** 3 - 2 * s * s + s, h01 = 3 * s * s - 2 * s ** 3, h11 = s ** 3 - s * s;
    return K[i].map((v, c) => h00 * v + h10 * h * m0[c] + h01 * K[i + 1][c] + h11 * h * m1[c]).slice(1);
  };

  // the opening chase's eye and the point it looks at, at t (joined: the South Chicago film's camera rises to meet these, its assets/opening-path.js)
  const chasePose = (t) => {
    const [th, R, H, la, ls, lh] = chaseAt(t), dist = distAt(t), c = at(dist, sideAt(dist)), f = new THREE.Vector3(c.tan.x, 0, c.tan.z).normalize(), r = new THREE.Vector3().crossVectors(f, UP), a = th * Math.PI / 180;
    return [c.p.clone().addScaledVector(f, R * Math.cos(a)).addScaledVector(r, R * Math.sin(a)).addScaledVector(UP, H), c.p.clone().addScaledVector(f, la).addScaledVector(r, ls).addScaledVector(UP, lh)].flatMap((p) => p.toArray().map((v) => +v.toFixed(3)));
  };
  // joined: before 0:00, the climb out of the South Chicago film's cab to where the chase begins, there at rest (Steven, 2026-12-28: the change of film at 63rd showed.
  // Drawn wholly in this film, so that the films change at the cut from the cab, not in the middle of a view: tools/direct-render.mjs --joined --start -8.1 --end 0)
  const riseCam = (t) => {
    const s = Math.min(Math.max((t + RISE_T) / RISE_T, 0), 1), d0 = distAt(-RISE_T), o = atFar(d0, sideAt(Math.max(d0, 0))), dir = new THREE.Vector3(o.tan.x, 0, o.tan.z).normalize(), A = o.p.clone().addScaledVector(dir, 3.2).setY(o.p.y + 3.7);
    const B = chasePose(0), b = new THREE.Vector3(...B.slice(0, 3)), look = new THREE.Vector3(...B.slice(3)), s2 = s * s, s3 = s2 * s;
    const p = A.multiplyScalar(2 * s3 - 3 * s2 + 1).addScaledVector(dir, (s3 - 2 * s2 + s) * 102 * RISE_T).addScaledVector(UP, (s3 - 2 * s2 + s) * 26 * RISE_T).addScaledVector(b, -2 * s3 + 3 * s2);
    const k = smooth((s - 0.05) / 0.95), f = dir.clone().multiplyScalar(260).setY(-4 - 110 * smooth(s / 0.6)).normalize(), g = look.clone().sub(p).normalize();
    return { p, look: k >= 1 ? look : p.clone().addScaledVector(f.multiplyScalar(1 - k).addScaledVector(g, k), 100), fov: 62 - 22 * smooth(s / 0.8) };
  };
  const drift = MOTION ? smooth : (u) => u;                        // a shot's slow move: from rest to rest, or at one speed

  function drawScene(t, shot = -1) {
    if (waterMat) waterMat.userData.time.value = t;
    if (shot >= 0 && SHOTS[shot].board !== undefined) { setPeople(t); return drawPlatform(SHOTS[shot].board, t - SHOTS[shot].begins); }
    const dist = distAt(t), air = shot >= 0, dark = air && !!SHOTS[shot].dark, river = air && !!SHOTS[shot].river;
    if (JOINED) setSmear(t);
    setPeople(t);
    if (BATTERY) {                                                // our pantograph folds down short of the wire's end (WIRE_END)
      const front = Math.min(dist + NOSE, LENGTH - 2);
      let down = 0;
      for (const p of train.userData.pans) { const f = smooth((front - p.back - PAN_DOWN[0]) / (PAN_DOWN[1] - PAN_DOWN[0])); p.raise(1 - f); down = Math.max(down, f); }
      if ((down > 0.5) !== onBattery) { onBattery = down > 0.5; status.userData.redraw(); }
    }
    const on = oncomingAt(t);
    meetTrain.visible = t > MEET_T - 14 && t < MEET_GONE && on + TRAIN_LONG < PORTAL2 - 30;
    placeBrown(t);
    for (const m of OTHERS) {
      const f = frontAt(m, t), r = f - m.dir * m.len;              // its nose and its tail
      m.train.visible = t >= m.vis[0] && t <= m.vis[1] && Math.abs(f - dist) < 1500 && Math.min(f, r) > 0 && Math.max(f, r) < LENGTH;
      if (m.train.visible) { if (m.put) m.put(f); else placeTrain(m.train, f, m.track, m.dir); }
    }
    if (meetTrain.visible) placeTrain(meetTrain, on, otherAt, -1);
    // 0 in daylight, 1 underground: the eyes (and the lights) adjust as the cab passes each portal
    let under = air ? +dark : smooth((dist - (PORTAL - 14)) / 40) * (1 - smooth((dist - (PORTAL2 - 34)) / 40));
    if (!air && COVER[0] < COVER[1]) under = Math.max(under, 0.7 * smooth((dist - (COVER[0] - 12)) / 25) * (1 - smooth((dist - (COVER[1] - 10)) / 25)));   // under McCormick Place
    scene.fog.color.copy(HAZE).lerp(DARK, under);
    scene.fog.density = HAZE_DENSITY + (0.0105 - HAZE_DENSITY) * under;
    hemi.intensity = HEMI * (1 - under); sun.intensity = SUN_LIGHT * (1 - under);
    scene.environmentIntensity = 1 - under;                       // (hq: the sky's light, which doesn't reach underground either)
    head.intensity = 30 + 230 * under;
    camera.visible = !air; train.visible = air && !dark && !river;   // the cab interior and the train's outside never share a frame (in the river shot the ghost stands in)
    ghost.visible = river; for (const m of ghostBore) m.visible = river;
    metra.visible = river; if (river) placeMetra(t);
    if (riverMirror) riverMirror.on = river;
    boats.visible = air; if (air) boats.userData.sail(river ? RIVER_K * (t - RIVER.from) : 0);
    const sbFront = southboundAt(t);
    southbound.visible = shot === 2 && sbFront + KISS_LENGTH < LENGTH - 5;
    if (southbound.visible) placeTrain(southbound, sbFront, otherAt, -1);
    airLamp.intensity = dark ? 30 : 0;
    if (air) {
      const S = SHOTS[shot];
      oncoming.visible = dark;
      airCam.fov = 40;
      if (shot === 0) {
        const u = drift((t - S.from) / (S.to - S.from));          // a slow push in over the shot
        const q = at(PORTAL + 30 - 10 * u, -27 + 4 * u);
        airCam.position.set(q.p.x, 40 - 6 * u, q.p.z);
        const look = PORTAL - 34 + 10 * u;
        airCam.lookAt(at(look, sideAt(look), 1).p);
      } else if (dark) {
        // a few metres ahead of the nose and a little to one side (its right, over the middle of the bore), drawing slowly
        // closer; the lit train stands in for ours
        const u = drift((t - S.from) / (S.to - S.from)), front = dist + NOSE, s = sideAt(front);
        airCam.fov = 46;
        airCam.position.copy(at(front + 10 - 3 * u, s + 2.4 - 0.6 * u, 2.9).p);
        airCam.lookAt(at(front - 1.5, s, 2.5).p);
        placeTrain(oncoming, front, sideAt, 1);
        oncoming.userData.glass.envMapRotation.y = dist / 26;     // the lamps' reflections cross the glass as the train moves
      } else if (SHOTS[shot].intro) {
        // the opening chase (CHASE): round the cab, on the level (so the camera doesn't tip with the track's grade)
        const [th, R, H, la, ls, lh] = chaseAt(t), c = at(dist, sideAt(dist)), u = smooth((t - (P59.t0 - 3)) / 4.5);
        const f = new THREE.Vector3(c.tan.x, 0, c.tan.z).normalize(), r = new THREE.Vector3().crossVectors(f, UP), a = th * Math.PI / 180;
        airCam.fov = 40 + 18 * smooth((t - (CHASE_END - INTRO_FADE - 1.2)) / (INTRO_FADE + 1.1));   // widening toward the cab's, for the dissolve
        airCam.position.copy(c.p).addScaledVector(f, R * Math.cos(a)).addScaledVector(r, R * Math.sin(a)).addScaledVector(UP, H);
        airCam.lookAt(c.p.clone().addScaledVector(f, la).addScaledVector(r, ls).addScaledVector(UP, lh));
        if (JOINED && t < 0) { const q = riseCam(t); airCam.fov = q.fov; airCam.position.copy(q.p); airCam.lookAt(q.look); }
        scene.fog.density = HAZE_DENSITY * (0.55 + 0.45 * u);    // a clearer day from up high
      } else if (river) {
        riverCam(t);
        scene.fog.density = HAZE_DENSITY * 0.6;                   // a clearer day from up here
      } else if (shot === 3) {
        // high over the east bank, a little south of the bridge, drifting toward it as the train crosses
        const u = drift((t - S.from) / (S.to - S.from)), mid = (BRIDGE.d0 + BRIDGE.d1) / 2;
        airCam.fov = 42;
        airCam.position.copy(at(mid - 70 + 25 * u, 62 - 8 * u).p).setY(58 - 6 * u);
        airCam.lookAt(at(mid + 10, 0, 2).p);
      } else {
        const e = ease((t - PULL_FROM) / (PULL_TO - PULL_FROM));
        // beside the ramp, drifting from near the portal toward the platforms as the train comes by
        const g = smooth((dist - (PORTAL2 - 60)) / (CH.stop - (PORTAL2 - 60)));
        const low = at(PORTAL2 + 90 + 140 * g, -42 - 8 * g).p.setY(33 + 15 * g);
        const car = at(dist - 14, sideAt(dist - 14), 2).p;        // the middle of the leading car
        airCam.position.copy(low).lerp(HIGH, e);
        airCam.lookAt(car.lerp(HIGH_LOOK, e));
        scene.fog.density = HAZE_DENSITY * (1 - 0.45 * e);        // a clearer day from up here, so the Loop reads
      }
      airCam.updateProjectionMatrix();
      scene.background.copy(scene.fog.color);
      sky.position.set(airCam.position.x, 0, airCam.position.z);
      if (!dark) {
        placeTrain(train, Math.min(dist + NOSE, LENGTH - 2), sideAt, 1);
        const frame = Math.round(t * FPS);
        if (SHADOWS) aimShadow(airCam, frame * 2 + 1);                 // hq: the box round the view (keyed apart from the cab's, for the dissolves)
        else {
          const md = Math.min(dist + NOSE, LENGTH - 2) - TRAIN_LONG / 2, mid = at(md, sideAt(md)).p;   // the shadow box, centred on the train
          sun.target.position.copy(mid); sun.position.copy(mid).addScaledVector(SUN_DIR, 200); sun.target.updateMatrixWorld();
          if (frame !== shadowFrame) { renderer.shadowMap.needsUpdate = true; shadowFrame = frame; }
        }
      }
      if (river) placeTrain(ghost, Math.min(dist + NOSE, LENGTH - 2), sideAt, 1);
      shadowCatcher.visible = !SHADOWS && !dark && !river;             // (in hq the ground and the ballast take the shadows themselves)
      if (cubeShot) cubeShot(); else { draw(airCam); if (river) drawGhost(); }   // (or the web page's 360 view: see cube)
      shadowCatcher.visible = false;
      return;
    }
    scene.background.copy(scene.fog.color);
    oncoming.visible = false;
    const eye = JOINED ? at(dist, sideAt(dist), 2.75) : at(dist, sideAt(dist) - 0.45, 2.25);   // (joined: where the newer films' cameras are)
    camera.position.copy(eye.p);
    camera.position.y += 0.006 * Math.sin(dist * 1.9) + 0.003 * Math.sin(dist * 9.7);   // a little life from the track
    camera.lookAt(JOINED ? at(dist + 23.2, sideAt(dist + 23.2), 2.35).p : at(dist + 30, sideAt(dist + 30) - 0.2, 1.75).p);
    camera.rotateOnWorldAxis(eye.tan, -bankAt(dist));             // the cab leans with the track
    sky.position.set(eye.p.x, 0, eye.p.z);
    if (SHADOWS && under < 1) aimShadow(camera, Math.round(t * FPS) * 2);   // hq: shadows round the cab's view too (before, only the shots from outside had any)
    draw(camera);
  }

  /* ---- minimap, top right: a follow-cam window on a baked street map
          (the telemetry-recap-video skill's plate), with the line, the
          stations, how far the train has come, and where it is now ---- */
  let drawSignals = () => {}, drawOpening = () => {};
  // when the opening map does what (film seconds): fades in, shows today's terminals, draws the tunnel on, shrinks onto the signals screen
  const OPENING = Object.fromEntries(Object.entries({ in: 0.2, today: 0.9, tunnel: 4.9, drawn: 7.4, shrink: 8.6, done: 9.9 }).map(([k, v]) => [k, INTRO + v]));
  if (mini) {
    const { img, geo } = mini, K = width / 1280;                 // sizes below are for a 1280-wide frame
    const M = geo.win_px, MS = 250 * K, PS = MS / M, PAD = 6 * K;   // the window is 250 px at 1280 wide, whatever the plate's own resolution
    const X = width - MS - 78 * K, Y = 40 * K;                    // clear of the cab's header and pillar
    const KX = 111320 * Math.cos(city.origin[1] * Math.PI / 180), KY = 111070, RAD = Math.PI / 180;
    const platePx = (x, z) => {                                   // local metres -> plate pixels (Web Mercator)
      const lon = city.origin[0] + x / KX, lat = city.origin[1] - z / KY;
      const mx = lon * 20037508.342789244 / 180, my = Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) * 6378137;
      return [(mx - geo.x0) * geo.px_per_merc, (geo.y1 - my) * geo.px_per_merc];
    };
    const MSTEP = 6, line = [];
    for (let d = 0; d <= MAP_END; d += MSTEP) { const p = at(d).p; line.push(platePx(p.x, p.z)); }
    const pins = CALLS.map((S) => { const p = at(S.d).p; return platePx(p.x, p.z); });
    // Beyond the north portal the line joins the "Low Line" (the existing tracks) and carries on north to Clybourn.
    const lonLatPx = (lon, lat) => platePx((lon - city.origin[0]) * KX, (city.origin[1] - lat) * KY);
    const lowJoin = lonLatPx(-87.645813, 41.894225);              // "Low Line connection" in lines.js
    // The landmarks the ride passes, each labelled on the side away from the line: [name, lon, lat]
    const SIGHTS = [["Obama Center", -87.585879, 41.786262], ["Museum of Science and Industry", -87.5829253, 41.7905495],
      ["McCormick Place", -87.6155, 41.8524], ["Soldier Field", -87.6167, 41.8623], ["Bally's Chicago", -87.6448, 41.8953]]
      .map(([name, lon, lat]) => {
        const p = lonLatPx(lon, lat);
        let near = line[0];
        for (const q of line) if (Math.hypot(q[0] - p[0], q[1] - p[1]) < Math.hypot(near[0] - p[0], near[1] - p[1])) near = q;
        return { name, p, right: p[0] >= near[0] };
      });
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
    // Downtown Metra's four terminals (stop positions from Metra's GTFS), where its trains end their runs today.
    // Each label sits to the east of its dot, clear of the new line (which passes to the west, under Clinton St).
    const TERMINALS = [["Ogilvie", -87.6405556, 41.8822222, -4], ["Union Station", -87.6388889, 41.8788889, 2],
      ["LaSalle St", -87.6322222, 41.8763889, 4], ["Millennium", -87.6230556, 41.8841667, 0]]
      .map(([name, lon, lat, dy]) => ({ name, p: lonLatPx(lon, lat), dy, onTunnel: name === "Ogilvie" || name === "Union Station" }));
    const iTun0 = Math.round(RAMP_START / MSTEP), iTun1 = Math.min(Math.round(RAMP_END / MSTEP), line.length - 1);   // the new piece: ramp to ramp
    // The window onto the plate the corner minimap shows: MS square, the train in the middle of it.
    const follow = (dist) => {
      const f = Math.min(dist / MSTEP, line.length - 1.001), i = Math.floor(f), u = f - i;
      const cx = line[i][0] + (line[i + 1][0] - line[i][0]) * u, cy = line[i][1] + (line[i + 1][1] - line[i][1]) * u;
      return { sx: Math.min(Math.max(cx - M / 2, 0), geo.w - M), sy: Math.min(Math.max(cy - M / 2, 0), geo.h - M), sw: M, sh: M, x: X, y: Y, w: MS, h: MS };
    };
    // The plate's window v.sx, sy, sw, sh drawn into the frame at v.x, y, w, h. Opacities in `o`: route, the
    // minimap's own line, stations and progress; existing, the tracks the line joins at each end (the opening
    // map); tunnel, how much of the new tunnel is drawn on, bold (0..1); terminals, how many of the four (0..4).
    // Drawn into the frame, or (c, k: its context and its scale) onto the signals screen; bare (0..1): without the card
    const frameCtx = ctx, frameK = K;
    const drawMap = (v, dist, o, c = frameCtx, k = frameK) => {
      const ctx = c, K = k, rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
      const { alpha = 1, route = 1, existing = 0, tunnel = 0, terminals = 0, xfer = 0, bare = 0 } = o;
      const sx = (p) => v.x + (p[0] - v.sx) * v.w / v.sw, sy = (p) => v.y + (p[1] - v.sy) * v.h / v.sh;
      const f = Math.min(dist / MSTEP, line.length - 1.001), i = Math.floor(f), u = f - i;
      const cx = line[i][0] + (line[i + 1][0] - line[i][0]) * u, cy = line[i][1] + (line[i + 1][1] - line[i][1]) * u;
      const path = (pts) => { ctx.beginPath(); pts.forEach((q, k) => { if (k) ctx.lineTo(sx(q), sy(q)); else ctx.moveTo(sx(q), sy(q)); }); };
      const stroke = (color, w) => { ctx.strokeStyle = color; ctx.lineWidth = w * K; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); };
      const label = (text, x, y, align = "left", size = 11, color = "#2c3e50") => {
        ctx.font = `700 ${size * K}px Helvetica, Arial, sans-serif`; ctx.textAlign = align; ctx.textBaseline = "middle";
        ctx.lineWidth = 3.5 * K; ctx.strokeStyle = "rgba(255,255,255,0.95)"; ctx.lineJoin = "round";
        ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y);
      };
      const dot = (q, fill, ring, r = 6) => {
        ctx.beginPath(); ctx.arc(sx(q), sy(q), r * K, 0, Math.PI * 2);
        ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 2.6 * K; ctx.strokeStyle = ring; ctx.stroke();
      };
      ctx.save();
      if (bare < 1) {
        ctx.globalAlpha = alpha * (1 - bare);
        ctx.shadowColor = "rgba(0,0,0,0.35)"; ctx.shadowBlur = 14 * K; ctx.shadowOffsetY = 3 * K;
        ctx.fillStyle = "rgba(255,255,255,0.93)"; rr(v.x - 6 * K, v.y - 6 * K, v.w + 12 * K, v.h + 12 * K, 22 * K); ctx.fill();
        ctx.shadowColor = "transparent";
      }
      ctx.globalAlpha = alpha;
      rr(v.x, v.y, v.w, v.h, 16 * K * (1 - bare)); ctx.clip();
      ctx.imageSmoothingQuality = "high";                         // above 1080p the plate is enlarged
      ctx.drawImage(img, v.sx, v.sy, v.sw, v.sh, v.x, v.y, v.w, v.h);
      if (existing > 0) {                                         // the Metra Electric and the Low Line, which the tunnel joins
        ctx.globalAlpha = alpha * existing;
        for (const pts of [line.slice(0, iTun0 + 1), line.slice(iTun1)]) {
          path(pts); stroke("rgba(255,255,255,0.9)", 7); path(pts); stroke("rgba(84,104,118,0.85)", 3.5);
        }
      }
      if (route > 0) {
        ctx.globalAlpha = alpha * route;
        path(line); stroke("rgba(255,255,255,0.9)", 7);           // the whole line: a light casing...
        path(line); stroke("rgba(84,104,118,0.85)", 3.5);         // ...and a grey line
        path([...line.slice(0, i + 1), [cx, cy]]); stroke("#0B7285", 5.5);   // travelled so far, in CrossTowner teal
        for (const S of SIGHTS) {                                  // landmarks: an amber diamond and its name
          const x = sx(S.p), y = sy(S.p), r = 5.5 * K;
          if (x < v.x - 150 * K || x > v.x + v.w + 150 * K || y < v.y - 20 * K || y > v.y + v.h + 20 * K) continue;
          ctx.beginPath(); ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath();
          ctx.fillStyle = "#d9822b"; ctx.fill(); ctx.lineWidth = 2 * K; ctx.strokeStyle = "#fff"; ctx.stroke();
          ctx.font = `700 ${10.5 * K}px Helvetica, Arial, sans-serif`;
          const tw = ctx.measureText(S.name).width;                 // (below it instead, kept inside the window, if it would run off)
          const fits = S.right ? x + 9 * K + tw < v.x + v.w - 6 * K : x - 9 * K - tw > v.x + 6 * K;
          if (fits) label(S.name, x + (S.right ? 9 : -9) * K, y, S.right ? "left" : "right", 10.5, "#8a4b0f");
          else label(S.name, Math.min(Math.max(x, v.x + 6 * K + tw / 2), v.x + v.w - 6 * K - tw / 2), y + 13 * K, "center", 10.5, "#8a4b0f");
        }
        for (const p of pins) dot(p, "#fff", "#2c3e50");          // stations
        {                                                          // where the new line meets the Low Line
          const jx = sx(lowJoin), jy = sy(lowJoin);
          ctx.beginPath(); ctx.moveTo(jx - 7 * K, jy - 5 * K); ctx.lineTo(jx + 7 * K, jy + 5 * K);
          ctx.lineWidth = 3 * K; ctx.strokeStyle = "#2c3e50"; ctx.lineCap = "round"; ctx.stroke();
          label("Low Line", jx + 13 * K, jy + 4 * K);
        }
      }
      if (tunnel > 0) {                                           // the new tunnel, drawn on from its south end
        const n = iTun0 + (iTun1 - iTun0) * Math.min(tunnel, 1), k = Math.floor(n), pts = line.slice(iTun0, k + 1);
        if (k < iTun1) pts.push([line[k][0] + (line[k + 1][0] - line[k][0]) * (n - k), line[k][1] + (line[k + 1][1] - line[k][1]) * (n - k)]);
        ctx.globalAlpha = alpha * Math.min(1, o.tunnelAlpha ?? 1);
        path(pts); stroke("rgba(255,255,255,0.95)", 12); path(pts); stroke("#0B7285", 7.5);
        const tag = smooth((tunnel - 0.75) / 0.25);                 // and its name, once it is most of the way there
        if (tag > 0) {
          const q = line[Math.round(iTun0 + (iTun1 - iTun0) * 0.55)];
          ctx.globalAlpha = alpha * tag * Math.min(1, o.tunnelAlpha ?? 1);
          label("New tunnel", sx(q) - 14 * K, sy(q), "right", 15, "#0B7285");
        }
      }
      TERMINALS.forEach((T, k) => {                               // today's terminals, one after another
        const a = Math.min(Math.max(terminals - k, 0), 1);
        if (a <= 0) return;
        const x = T.onTunnel ? xfer : 0;                          // with the tunnel drawn, the two it passes become transfers
        const tx = sx(T.p), ty = sy(T.p), lx = tx + 12 * K, ly = ty + T.dy * K;
        if (x < 1) {
          ctx.globalAlpha = alpha * a * (1 - x) * (o.terminalAlpha ?? 1);
          dot(T.p, "#f72f3a", "#fff", 6.5);
          ctx.fillStyle = "#fff"; ctx.fillRect(tx - 3.2 * K, ty - 1.1 * K, 6.4 * K, 2.2 * K);   // a "no through" bar
          label(T.name, lx, ly, "left", 13, "#b3141d");
        }
        if (x > 0) {                                              // a transfer: a white disc in a teal ring, two arrows passing
          ctx.globalAlpha = alpha * a * x * (o.transferAlpha ?? 1);
          dot(T.p, "#fff", "#0B7285", 7.5);
          ctx.strokeStyle = "#0B7285"; ctx.fillStyle = "#0B7285"; ctx.lineWidth = 1.6 * K; ctx.lineCap = "round";
          for (const [y, d] of [[-2.2, 1], [2.2, -1]]) {
            const y0 = ty + y * K, e = tx + d * 3.6 * K;
            ctx.beginPath(); ctx.moveTo(tx - d * 3.6 * K, y0); ctx.lineTo(e, y0); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(e + d * 0.8 * K, y0); ctx.lineTo(e - d * 1.8 * K, y0 - 1.7 * K); ctx.lineTo(e - d * 1.8 * K, y0 + 1.7 * K); ctx.closePath(); ctx.fill();
          }
          label(T.name, lx + 2 * K, ly, "left", 13, "#0B7285");
        }
      });
      ctx.globalAlpha = alpha;
      const tx = sx([cx, cy]), ty = sy([cx, cy]);                 // the train
      ctx.beginPath(); ctx.arc(tx, ty, 17 * K, 0, Math.PI * 2); ctx.fillStyle = "rgba(214,51,108,0.28)"; ctx.fill();
      ctx.beginPath(); ctx.arc(tx, ty, 8.5 * K, 0, Math.PI * 2); ctx.fillStyle = "#fff"; ctx.fill();
      ctx.lineWidth = 4.5 * K; ctx.strokeStyle = "#d6336c"; ctx.stroke();
      ctx.restore();
    };
    // The minimap on the signals screen (384 x 320 drawing units, under a header): the train in the middle, at SIG.k the
    // corner minimap's scale (its 250 px window at 1280 wide)
    const SIG = { w: 384, h: 320, head: 30, k: 1.4 };
    const sigView = (dist) => {
      const f = Math.min(dist / MSTEP, line.length - 1.001), i = Math.floor(f), u = f - i;
      const cx = line[i][0] + (line[i + 1][0] - line[i][0]) * u, cy = line[i][1] + (line[i + 1][1] - line[i][1]) * u;
      const w = SIG.w, h = SIG.h - SIG.head, sw = w * M / (250 * SIG.k), sh = h * M / (250 * SIG.k);
      return { sx: Math.min(Math.max(cx - sw / 2, 0), geo.w - sw), sy: Math.min(Math.max(cy - sh / 2, 0), geo.h - sh), sw, sh, x: 0, y: SIG.head, w, h };
    };
    if (signals && JOINED) {                                      // the newer films' plain map (their assets/dash.js), from this film's own streets, parks and water
      const near = (q) => { for (let i = 0; i < q.length; i += 2) for (let d = 0; d < LENGTH; d += 200) { const p = at(d).p; if (Math.abs(p.x - q[i]) < 800 && Math.abs(p.z - q[i + 1]) < 800) return true; } return false; };
      const small = new Path2D(), big = new Path2D(), park = new Path2D(), water = new Path2D(), route = new Path2D();
      const trace = (P, q, close) => { for (let i = 0; i + 1 < q.length; i += 2) i ? P.lineTo(q[i], q[i + 1]) : P.moveTo(q[i], q[i + 1]); if (close) P.closePath(); };
      for (const r of city.roads) if (r.w > 5 && near(r.p)) trace(r.w >= 11 ? big : small, r.p);
      for (const p of city.parks) if (near(p)) trace(park, p, true);
      for (const p of city.water) trace(water, p, true);
      const NZ = -16150, n2 = opts.facades?.north2, N = n2 && { small: new Path2D(), big: new Path2D(), park: new Path2D(), water: new Path2D() };   // (NZ: north of here, the Evanston film's own: assets/dash.js there)
      if (N) { for (const r of n2.roads) if (!["service", "footway", "path", "pedestrian", "cycleway", "steps"].includes(r.k)) trace(["trunk", "primary", "secondary", "tertiary"].includes(r.k) ? N.big : N.small, r.p); for (const a of n2.areas) { const P = a.k === "park" || a.k === "pitch" ? N.park : a.k === "water" ? N.water : null; if (P && a.p) trace(P, a.p, true); } }
      for (let d = 0; d <= MAP_END; d += 15) { const p = at(d).p; d ? route.lineTo(p.x, p.z) : route.moveTo(p.x, p.z); }
      const F = "Helvetica, Arial, sans-serif";
      drawSignals = (dist) => {
        const { c, tex } = signals, W = SIG.w, H = SIG.h, head = SIG.head, k = 0.3, p = at(dist).p, ox = W / 2, oy = head + (H - head) / 2;
        c.save(); c.fillStyle = "#e9ece6"; c.fillRect(0, 0, W, H); c.beginPath(); c.rect(0, head, W, H - head); c.clip(); c.save();
        c.translate(ox, oy); c.scale(k, k); c.translate(-p.x, -p.z); c.lineJoin = c.lineCap = "round";
        const layers = (M, z0, z1) => { c.save(); if (N) { c.beginPath(); c.rect(-1e5, z0, 2e5, z1 - z0); c.clip(); } c.fillStyle = "#bfd9b0"; c.fill(M.park); c.fillStyle = "#9cc9e6"; c.fill(M.water);
          c.strokeStyle = "#ffffff"; c.lineWidth = 13; c.stroke(M.small); c.strokeStyle = "#c3bfb2"; c.lineWidth = 27; c.stroke(M.big); c.strokeStyle = "#fff6d8"; c.lineWidth = 21; c.stroke(M.big); c.restore(); };
        if (!N || p.z > NZ - 1200) layers({ small, big, park, water }, NZ, 1e5); if (N && p.z < NZ + 1200) layers(N, -1e5, NZ);
        c.strokeStyle = "#fff"; c.lineWidth = 34; c.stroke(route); c.strokeStyle = "#7a8d97"; c.lineWidth = 19; c.stroke(route);
        c.strokeStyle = "#0b7285"; c.lineWidth = 26; c.beginPath(); for (let d = Math.max(0, dist - 1400), i = 0; d < dist; d += 15, i++) { const q = at(d).p; i ? c.lineTo(q.x, q.z) : c.moveTo(q.x, q.z); } c.lineTo(p.x, p.z); c.stroke(); c.restore();
        c.textBaseline = "middle"; c.textAlign = "left"; c.font = "700 19px " + F;
        for (const s of CALLS) {
          const q = at(s.stop).p, x = ox + (q.x - p.x) * k, y = oy + (q.z - p.z) * k; if (x < -60 || x > W + 20 || y < 0 || y > H + 20) continue;
          c.beginPath(); c.arc(x, y, 8, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 3.5; c.strokeStyle = "#2c3e50"; c.stroke();
          const tw = c.measureText(s.name).width, lx = x + 15 + tw > W - 4 ? x - 15 - tw : x + 15; c.lineWidth = 5; c.strokeStyle = "rgba(255,255,255,0.95)"; c.strokeText(s.name, lx, y - 13); c.fillStyle = "#24333d"; c.fillText(s.name, lx, y - 13);
        }
        c.beginPath(); c.arc(ox, oy, 19, 0, 7); c.fillStyle = "rgba(214,51,108,0.28)"; c.fill(); c.beginPath(); c.arc(ox, oy, 10, 0, 7); c.fillStyle = "#fff"; c.fill(); c.lineWidth = 5; c.strokeStyle = "#d6336c"; c.stroke(); c.restore();
        c.fillStyle = "#2b5391"; c.fillRect(0, 0, W, head); c.fillStyle = "#dbe9f8"; c.font = "600 20px " + F; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillText("Route", 14, 22); tex.needsUpdate = true;
      };
    } else if (signals) drawSignals = (dist) => {
      const { c, tex } = signals;
      c.save();
      drawMap(sigView(dist), dist, { bare: 1 }, c, SIG.k);
      c.fillStyle = "#2b5391"; c.fillRect(0, 0, SIG.w, SIG.head);
      c.fillStyle = "#dbe9f8"; c.font = "600 20px Helvetica, Arial, sans-serif"; c.textAlign = "left"; c.textBaseline = "alphabetic"; c.fillText("Route", 14, 22);
      c.restore();
      tex.needsUpdate = true;
    };
    // where the signals screen's drawing units land in the frame: an affine fit (canvas setTransform) to three of its
    // corners as the cab's camera sees them (it rides with the camera, so this holds whenever we're in the cab)
    const sigToFrame = () => {
      const { g, m } = signals; g.updateMatrix(); m.updateMatrix();
      const M4 = new THREE.Matrix4().multiplyMatrices(g.matrix, m.matrix);
      const px = (u, v) => { const q = new THREE.Vector3((u / SIG.w - 0.5) * 0.25, (0.5 - v / SIG.h) * 0.21, 0).applyMatrix4(M4).applyMatrix4(camera.projectionMatrix); return [(q.x + 1) / 2 * width, (1 - q.y) / 2 * height]; };
      const [p0, p1, p2] = [px(0, 0), px(SIG.w, 0), px(0, SIG.h)];
      return [(p1[0] - p0[0]) / SIG.w, (p1[1] - p0[1]) / SIG.w, (p2[0] - p0[0]) / SIG.h, (p2[1] - p0[1]) / SIG.h, p0[0], p0[1]];
    };
    // The opening: the whole plate, large, on the right. First today's four terminals, where every Metra train
    // stops and turns back; then the new tunnel draws on between the tracks it joins; then the map shrinks
    // onto the signals screen, onto the minimap's own window there, and fades into it.
    drawOpening = (t) => {
      // the part of the plate around the tunnel (geo.opening), not all of it, which runs on north to Clybourn
      const o = geo.opening || geo, sx0 = (o.x0 - geo.x0) * geo.px_per_merc, sy0 = (geo.y1 - o.y1) * geo.px_per_merc;
      const sw0 = (o.x1 - o.x0) * geo.px_per_merc, sh0 = (o.y1 - o.y0) * geo.px_per_merc;
      const dist = distAt(t), H = 600 * K, W = H * sw0 / sh0;
      const big = { sx: sx0, sy: sy0, sw: sw0, sh: sh0, x: width - W - 70 * K, y: (JOINED ? 84 : 56) * K, w: W, h: H };
      // (with no minimap to become, it fades away where it would have shrunk onto one). Shrinking, its corners slide
      // straight from the card's to the screen's map window's as the frame sees it (sigToFrame), the map drawn in a
      // window as big as the one, then the other, transformed onto them; it fades over the last third, as the screen
      // is seen at an angle, which the affine fit only approximates
      const m = signals ? ease((t - OPENING.shrink) / (OPENING.done - OPENING.shrink)) : 0;
      const fade = signals ? 1 - smooth((m - 0.65) / 0.35) : 1 - smooth((t - OPENING.shrink) / (OPENING.done - OPENING.shrink));
      const fin = signals ? sigView(dist) : big, v = { x: 0, y: 0 };
      for (const key of ["sx", "sy", "sw", "sh", "w", "h"]) v[key] = big[key] + (fin[key] - big[key]) * m;
      const T = m > 0 ? sigToFrame() : [1, 0, 0, 1, 0, 0], toFrame = (x, y) => [T[0] * x + T[2] * y + T[4], T[1] * x + T[3] * y + T[5]];
      const F = [toFrame(fin.x, fin.y), toFrame(fin.x + fin.w, fin.y), toFrame(fin.x, fin.y + fin.h)];
      const [p0, p1, p2] = [[big.x, big.y], [big.x + big.w, big.y], [big.x, big.y + big.h]].map((q, i) => [q[0] + (F[i][0] - q[0]) * m, q[1] + (F[i][1] - q[1]) * m]);
      const tun = smooth((t - OPENING.tunnel) / 0.6);             // 0 today, 1 with the tunnel
      ctx.save();
      ctx.setTransform((p1[0] - p0[0]) / v.w, (p1[1] - p0[1]) / v.w, (p2[0] - p0[0]) / v.h, (p2[1] - p0[1]) / v.h, p0[0], p0[1]);
      drawMap(v, dist, {
        alpha: smooth((t - OPENING.in) / 0.5) * fade,
        route: m, existing: tun * (1 - m),
        tunnel: Math.max(0, (t - OPENING.tunnel) / (OPENING.drawn - OPENING.tunnel)), tunnelAlpha: 1 - m,
        terminals: Math.max(0, (t - OPENING.today) / 0.32), terminalAlpha: (1 - 0.45 * tun) * (1 - m),
        xfer: smooth((t - OPENING.drawn) / 0.5), transferAlpha: 1 - m,     // Union Station and Ogilvie, once the tunnel is drawn
        bare: m,
      }, ctx, K + (SIG.k - K) * m);
      ctx.restore();
    };
  }

  /* ---- the story, for anyone meeting the idea for the first time: cards on the left, under the captions,
          each timed to something on screen (a stop, a shot) rather than to a fixed second. Facts from the
          site: the homepage, the popular-trips page and the O'Hare workforce analysis ---- */
  const TEAL = "#15a3bb", RED = "#f72f3a", GOLD = "#f4a300";
  const WHOLE_RIDE = Math.round((clockAt(arrive(CLY)) - clockAt(arrive(M18)) - realDwellOf(M18)) / 60);   // minutes, leaving 18th to arriving at Clybourn
  const STORY = [
    // the opening map's two halves
    { from: OPENING.today - 0.2, to: OPENING.tunnel, kicker: "TODAY", color: RED, keep: true,
      text: "Metra trains end their runs at four downtown terminals. To cross the region, you change trains." },
    { from: OPENING.tunnel + 0.1, to: OPENING.done, kicker: "WITH THE TUNNEL", color: TEAL, keep: true,
      text: "A new tunnel links the lines, so trains run through downtown. This X1 runs from South Chicago to Highland Park." },
    // and that it's a proposal (cards marked `keep` stay when the rest are left out: see drawStory)
    { from: OPENING.done + 0.3, to: OPENING.done + 6.3, kicker: "A PROPOSAL", color: GOLD, keep: true,
      text: "The CrossTowner and its new tunnel are proposed. This ride shows how they could work." },
    // the Metra Electric: 59th, Hyde Park, and where the X1 leaves it
    // over the opening chase: the train standing at 63rd beside Woodlawn Central's towers, and pulling out
    { from: JOINED ? -1 : 0.5, to: arrive(S63) + OPEN_STAND + 2.4, kicker: "WOODLAWN CENTRAL", color: TEAL,
      text: "The Apostolic Church of God plans homes, a hotel and shops around its church. First: two towers beside the 63rd St station." },
    // as the chase passes the campus, on the way to 59th (Steven, 2026-11-28)
    { from: arrive(S63) + OPEN_STAND + 3.4, to: arrive(SOUTH_STOPS[0]) + 0.2, kicker: "THE OBAMA CENTER", color: TEAL,
      text: "The Obama Presidential Center, in Jackson Park. 59th St, the next stop, is the Metra stop closest to it." },
    { from: arrive(SOUTH_STOPS[2]) - 1.5, to: arrive(SOUTH_STOPS[2]) + 4.5, kicker: "TODAY'S TRACKS", color: TEAL,
      text: "From Hyde Park to 18th St, the X1 runs on the Metra Electric, as it runs today, stopping where its trains stop." },
    ...(JOINED ? [{ from: arrive(SOUTH_STOPS[2]) + 4.8, to: arrive(SOUTH_STOPS[2]) + 11.4, kicker: "HYDE PARK TO EVANSTON", color: GOLD,
      trip: { from: "59th St", to: "Davis St", today: 73, with: 54 }, note: "CrossTowner Trip Planner, 8 AM, station to station" }] : []),
    { from: arrive(M18) + 0.4, to: arrive(M18) + DWELL + 0.6, kicker: "INTO THE TUNNEL", color: TEAL,
      text: "Just past 18th St, the X1 leaves the Metra Electric for a new tunnel under Roosevelt Rd and Clinton St." },
    { from: SHOTS[0].from + 0.3, to: SHOTS[0].from + 6.3, kicker: "PROPOSED", color: GOLD,
      text: "This tunnel doesn't exist yet. The Clinton\u2013Roosevelt Connector would run under Roosevelt Rd and Clinton St." },
    { from: arrive(STN[0]) + 0.4, to: arrive(STN[0]) + DWELL + 0.4, kicker: "NO TRANSFER", color: TEAL,
      text: "Riders from the South Side would reach the West Loop without changing trains." },
    // (after the river shot, whose name tags it would crowd; it runs on into the stop at Taylor/Clinton)
    { from: RIVER.to + 0.3, to: RIVER.to + 8.3, kicker: "REGIONAL RAIL", color: TEAL,
      text: "Frequent, all-day trains on Metra's tracks: the missing middle between the \u2018L\u2019 and commuter rail." },
    { from: VIEWS ? SHOTS[7].to - 0.4 : arrive(STN[2]) + 0.4, to: SHOTS[1].from + 0.2, kicker: "UNION STATION", color: TEAL,
      text: "Today, Metra trains here end their runs and turn back. With the tunnel, they could run through." },
    { from: SHOTS[1].from + 0.4, to: SHOTS[1].to + 1.6, kicker: "SIX ROUTES", color: TEAL,
      text: "X1 to X4 would share this new tunnel; X5 and X6 would run through Union Station. All six would use mostly existing Metra tracks." },
    { from: arrive(STN[3]) + DWELL + (JOINED ? 3.0 : 4.0), to: JOINED ? arrive(CH) + 0.6 : arrive(STN[3]) + DWELL + 12.0, kicker: "ONE TRIP, COMPARED", color: GOLD,
      trip: { from: "Rogers Park", to: "McCormick Place", today: 63, with: 39 }, note: "CrossTowner Trip Planner" },
    // (Steven, 2026-12-23: instead of the O'Hare jobs card. Homes: Halsted Pointe alone is 2,650, 2,186 in the November 2026
    // Plan Commission deck and 464 in its first tower. Jobs: analysis/r5r_casino_access.R, within 45 minutes 993,131 today,
    // 1,003,228 with CrossTowner but not this stop, 1,236,421 with it: +233,193, without workers who live outside Illinois)
    { from: PULL_FROM + 0.6, to: PULL_FROM + 7.6, kicker: "CHICAGO/HALSTED", color: GOLD,
      text: "Over 2,500 homes are on the way here. This stop would put over 230,000 more jobs within 45 minutes of them by transit.", note: "Analysis of U.S. Census LODES 2023 jobs data" },
    { from: JOINED ? SHOTS[3].to + 0.6 : HERO_END + 0.3, to: JOINED ? SHOTS[3].to + 7.1 : HERO_END + 7.3, kicker: "TODAY'S TRACKS", color: TEAL,
      text: JOINED ? "From Chicago/Halsted to Evanston, the X1 would run on Metra's Union Pacific North tracks, as they run today."
        : "North of Chicago/Halsted, the X1 would join Metra's Union Pacific North tracks, as they run today." },
    // Out of Division/Elston, by the Salt Shed (Steven, 2026-11-28: "evanston to salt shed, tk minutes faster"): the Trip
    // Planner's 8 AM data, run in Node with its own walking and matrix code (planner/app.js bestTotal), from Evanston's
    // Davis St station to the Salt Shed's front on Elston Ave (41.9063, -87.6597). Today 48: UP North to Clybourn, a
    // 20-minute walk (it was 56, with the #9 bus, until the planner began to count a walk under 21 minutes as within its
    // limit, 2026-11-29). With CrossTowner 38: the X4 to Division/Elston. The planner rounds the time saved to 9 minutes;
    // the card says 10, to match its own two numbers (Steven, 2026-12-23).
    // (joined: Star:Line's two, 2026-12-27, where the wire ends and at the crossovers; the Salt Shed's comes up as its roof does, ~246 s, and TODAY'S TRACKS moves past the Webster Ave bridge)
    ...(JOINED ? [{ from: HERO_END + 0.3, to: HERO_END + 6.4, kicker: "THE WIRE ENDS HERE", color: TEAL,
      text: "Trains could use overhead wire on the Metra Electric and in the tunnel, and batteries everywhere else, so service could start sooner." },
    { from: HERO_END + 12.8, to: arrive(CLY) - 0.6, kicker: "ONE TUNNEL, MORE LINES", color: GOLD,
      text: "CrossTowner trains on the UP Northwest line would also use the tunnel, via existing crossovers." }] : []),
    { from: HERO_END + (JOINED ? 6.6 : 7.5), to: JOINED ? HERO_END + 12.6 : arrive(CLY) - 1.2, kicker: "EVANSTON TO SALT SHED", color: GOLD,
      trip: { from: "Evanston (Davis St)", to: "Salt Shed", today: 48, with: 38, saved: 10 },
      note: "CrossTowner Trip Planner, 8 AM" },
    { from: arrive(NORTH_STOPS[1]) - 2.0, to: arrive(NORTH_STOPS[1]) + 4.5, kicker: "ON THE LEFT", color: TEAL,
      text: "Trains on the UP North keep to the left-hand track, a holdover from the Chicago & North Western, which built the line." },
    // Clybourn (by Foundry Park) to 18th (by Soldier Field), both sides the Trip Planner's whole trip, station to station
    // (2026-12-23; before that the CrossTowner side was only the film's own ride, under 20 minutes, against a whole trip today).
    // Not door to door: that swings from 56 vs 43 to 76 vs 49 with the point chosen at the stadium
    { from: arrive(CLY) + 0.4, to: Math.min(arrive(CLY) + DWELL + 3.4, SHOTS[3].from - 0.2), kicker: "FOUNDRY PARK TO SOLDIER FIELD", color: GOLD,
      trip: { from: "Foundry Park", to: "Soldier Field", today: 51, with: 22 },
      note: "CrossTowner Trip Planner, 8 AM, station to station" },
    // The ending, from Rogers Park to the stop at Howard/Clark: the whole trip (the Trip Planner's 8 AM figures, station to
    // station), one seat, and campus to campus. Since the run out of Rogers Park stays at 8x (Steven, 2026-11-28) it is
    // about 8 s, so Rogers Park's three are keyed back from the arrival at Howard/Clark (h): the last ends 2.4 s before the
    // train stops there, so the pull-in stays clear, and the first comes up as the train brakes into Rogers Park. The
    // fourth, "MORE JOBS IN REACH" (about 155,000 more jobs within an hour of 59th St, analysis/r5r_jobs_59th.R:
    // 1,122,206 today, 1,277,235 with CrossTowner), no longer fit and is gone, as Steven allowed. Howard/Clark's two:
    // its trip card END_CARD after the train stops there, then "Plan your own trip" as it stands with its doors open
    ...((h) => [
      { from: h - 17.8, to: h - 12.4, kicker: "HYDE PARK TO ROGERS PARK", color: GOLD,
        trip: { from: "59th St", to: "Rogers Park", today: 79, with: 49 },
        note: "CrossTowner Trip Planner, 8 AM, station to station" },
      { from: h - 12.2, to: h - 7.4, kicker: "ONE SEAT", color: TEAL,
        text: JOINED ? "No transfer needed! Today the same trip takes the Metra Electric, the Red Line, and 20 minutes of walking." : "No transfer needed! Today the same trip takes the Metra Electric, a 10-minute walk, and the Red Line." },
      { from: h - 7.2, to: h - 2.4, kicker: "CAMPUS TO CAMPUS", color: TEAL,
        text: "From the University of Chicago to Rogers Park, home of Loyola University, in one ride." },
      // Howard/Clark, once the train has stopped there: a trip from there (Steven, 2026-11-28; the Trip Planner's share link,
      // 8 AM, Clark & Howard to the Garfield Park Conservatory: tunnel.stevevance.net/planner/?ol=Clark+%26+Howard...&td=64&xd=49)
      { from: h + END_CARD, to: h + END_CARD + 6.0, kicker: "NORTH SIDE TO WEST SIDE", color: GOLD,
        trip: { from: "Howard/Clark", to: "Garfield Park Conservatory", today: 64, with: 49 },
        note: "CrossTowner Trip Planner, 8 AM" },
      { from: h + END_CARD + 6.2, to: DURATION - END_CREDITS - 1.0, cta: true },
    ].slice(0, JOINED ? 3 : 5))(arrive(HC)),
    ...(JOINED ? [{ from: arrive(HC) - 2.1, to: 1e9, kicker: "A NEW STOP", color: GOLD, text: "Howard/Clark would be a new stop, a short walk from the CTA's Howard station." }] : []),   // (Steven, 2026-12-27; the Evanston film goes on with it)                      // (joined, Howard/Clark has no cards: "Plan your own trip" comes at the end, in Evanston)
  ];
  // (keepOnly: just the cards marked `keep`, the opening's and the note that it's a proposal, for a film without the rest)
  const drawStory = (t, keepOnly = false) => {
    const card = STORY.find((q) => t >= q.from && t < q.to && (!keepOnly || q.keep));
    if (!card) return;
    const K = width / 1280 * 1.3, x0 = (JOINED ? 28.7 : 48) * K, y = (JOINED ? 104 : 186) * K, PAD = 15 * K, SANS = "Helvetica, Arial, sans-serif";
    const a = Math.min(1, (t - card.from) / 0.35, (card.to - t) / 0.35), slide = (1 - smooth((t - card.from) / 0.45)) * -22 * K, x = x0 + slide;
    ctx.save();
    ctx.globalAlpha = Math.max(0, a); ctx.textBaseline = "middle"; ctx.textAlign = "left";
    if (card.trip) {                                              // a trip, today and with CrossTowner: two bars, and the time it saves
      // The whole card drawn at 90% about its top-left corner, its background 10% more transparent than the other cards'
      // (Steven, 2026-12-13, watching v16: "about 10% smaller and 10% more transparent")
      ctx.translate(x, y); ctx.scale(0.9, 0.9); ctx.translate(-x, -y);
      const { from, to, today, with: withCT } = card.trip, saved = card.trip.saved ?? today - withCT, BAR = 250 * K, w = 470 * K, h = 192 * K;
      const grow = smooth((t - card.from - 0.3) / 0.9);            // the bars draw out from the left
      ctx.fillStyle = "rgba(8,14,18,0.79)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14 * K); ctx.fill();
      ctx.fillStyle = card.color; ctx.beginPath(); ctx.roundRect(x, y, 6 * K, h, [14 * K, 0, 0, 14 * K]); ctx.fill();
      const L = x + PAD + 8 * K;
      ctx.letterSpacing = `${2 * K}px`; ctx.font = `700 ${12 * K}px ${SANS}`; ctx.fillStyle = card.color; ctx.fillText(card.kicker, L, y + 22 * K); ctx.letterSpacing = "0px";
      ctx.font = `700 ${19 * K}px ${SANS}`; ctx.fillStyle = "#fff"; ctx.fillText(`${from} \u2192 ${to}`, L, y + 50 * K);
      const bar = (row, label, min, color, bold) => {
        const by = y + (80 + row * 34) * K, bw = BAR * min / today * grow;
        ctx.font = `600 ${14 * K}px ${SANS}`; ctx.fillStyle = "rgba(255,255,255,0.75)"; ctx.fillText(label, L, by);
        ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(L + 92 * K, by - 10 * K, Math.max(bw, 1), 20 * K, 10 * K); ctx.fill();
        ctx.font = `${bold ? 800 : 700} ${16 * K}px ${SANS}`; ctx.fillStyle = "#fff"; ctx.fillText(`${min} min`, L + 92 * K + bw + 10 * K, by + K);
      };
      bar(0, "Today", today, "#6b7a82", false);
      bar(1, "CrossTowner", withCT, TEAL, true);
      {                                                            // the time saved: a bright green pill with a tick, popping in once the bars are out
        const pop = smooth((t - card.from - 1.1) / 0.35), sc = 0.85 + 0.15 * pop, label = `${saved} minutes faster`;
        ctx.globalAlpha = Math.max(0, a) * pop;
        ctx.font = `800 ${18 * K}px ${SANS}`;
        const pw = ctx.measureText(label).width + 52 * K, ph = 30 * K, px = L - 2 * K, py = y + 150 * K - ph / 2;
        ctx.save(); ctx.translate(px, py + ph / 2); ctx.scale(sc, sc); ctx.translate(-px, -(py + ph / 2));
        ctx.shadowColor = "rgba(53,208,127,0.55)"; ctx.shadowBlur = 16 * K;
        ctx.fillStyle = "#3ee08a"; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, ph / 2); ctx.fill();
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "#05331a"; ctx.lineWidth = 3.2 * K; ctx.lineCap = "round"; ctx.lineJoin = "round";
        ctx.beginPath(); ctx.moveTo(px + 13 * K, py + ph / 2); ctx.lineTo(px + 19 * K, py + ph / 2 + 6 * K); ctx.lineTo(px + 30 * K, py + ph / 2 - 6 * K); ctx.stroke();
        ctx.fillStyle = "#05331a"; ctx.fillText(label, px + 38 * K, py + ph / 2 + K);
        ctx.restore();
      }
      ctx.globalAlpha = Math.max(0, a);
      ctx.font = `500 ${12 * K}px ${SANS}`; ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillText(card.note, L, y + 177 * K);
      ctx.restore();
      return;
    }
    if (card.cta) {                                               // the call to action, bigger
      const url = "explore.buildthetunnelchicago.org";   // (Steven, 2026-12-13: the site moved from tunnel.stevevance.net)
      ctx.font = `700 ${16 * K}px ${SANS}`; const wu = ctx.measureText(url).width + 34 * K;
      ctx.font = `800 ${34 * K}px ${SANS}`; const wt = ctx.measureText("Plan your own trip").width;
      const w = Math.max(wt, wu) + PAD * 2 + 8 * K, h = 150 * K;
      ctx.fillStyle = "rgba(8,14,18,0.88)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 16 * K); ctx.fill();
      ctx.fillStyle = TEAL; ctx.beginPath(); ctx.roundRect(x, y, 6 * K, h, [16 * K, 0, 0, 16 * K]); ctx.fill();
      ctx.letterSpacing = `${2 * K}px`; ctx.font = `700 ${12 * K}px ${SANS}`; ctx.fillStyle = TEAL; ctx.fillText("YOUR TURN", x + PAD + 8 * K, y + 26 * K); ctx.letterSpacing = "0px";
      ctx.font = `800 ${34 * K}px ${SANS}`; ctx.fillStyle = "#fff"; ctx.fillText("Plan your own trip", x + PAD + 6 * K, y + 66 * K);
      const hu = 36 * K, yu = y + 112 * K;
      ctx.fillStyle = "#a8dcff"; ctx.beginPath(); ctx.roundRect(x + PAD + 8 * K, yu - hu / 2, wu, hu, hu / 2); ctx.fill();
      ctx.font = `700 ${16 * K}px ${SANS}`; ctx.fillStyle = "#06202e"; ctx.fillText(url, x + PAD + 8 * K + 17 * K, yu + K);
      ctx.restore();
      return;
    }
    const MAXW = 390 * K, LINE = 25 * K;
    ctx.font = `600 ${19 * K}px ${SANS}`;
    const wrap = (most) => {
      const lines = [];
      for (const word of card.text.split(" ")) {
        const tryLine = lines.length ? lines[lines.length - 1] + " " + word : word;
        if (lines.length && ctx.measureText(tryLine).width <= most) lines[lines.length - 1] = tryLine; else lines.push(word);
      }
      return lines;
    };
    // No last line of just one word (Steven, 2026-12-22): a card up to a fifth wider if that saves the line, else narrower
    // lines, as many as before, until the last has two words
    let lines = wrap(MAXW);
    const alone = (l) => l.length > 1 && !l[l.length - 1].includes(" ");
    if (alone(lines)) {
      const sizes = Array.from({ length: 41 }, (_, i) => 1 + i * 0.005);
      lines = sizes.map((f) => wrap(MAXW * f)).find((l) => l.length < lines.length && !alone(l))
        || sizes.map((f) => wrap(MAXW * (2 - f))).find((l) => l.length === lines.length && !alone(l)) || lines;
    }
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + PAD * 2 + 8 * K;
    const h = 30 * K + lines.length * LINE + (card.note ? 22 * K : 0) + PAD + (JOINED ? 7 * K : 0), DY = JOINED ? 4.5 * K : 0;   // (joined: the newer films' spacing)
    ctx.fillStyle = "rgba(8,14,18,0.86)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14 * K); ctx.fill();
    ctx.fillStyle = card.color; ctx.beginPath(); ctx.roundRect(x, y, 6 * K, h, [14 * K, 0, 0, 14 * K]); ctx.fill();
    ctx.letterSpacing = `${2 * K}px`; ctx.font = `700 ${12 * K}px ${SANS}`; ctx.fillStyle = card.color;
    ctx.fillText(card.kicker, x + PAD + 8 * K, y + 22 * K); ctx.letterSpacing = "0px";
    ctx.font = `600 ${19 * K}px ${SANS}`; ctx.fillStyle = "#fff";
    lines.forEach((l, i) => ctx.fillText(l, x + PAD + 8 * K, y + 30 * K + LINE * (i + 0.5) + 4 * K + DY));
    if (card.note) { ctx.font = `500 ${12 * K}px ${SANS}`; ctx.fillStyle = "rgba(255,255,255,0.6)"; ctx.fillText(card.note, x + PAD + 8 * K, y + 30 * K + LINE * lines.length + 16 * K + DY); }
    ctx.restore();
  };

  /* ---- top left: how much faster than the timetable the film runs, and the timetable's clock ---- */
  // Open captions for the announcements, under the badge: what is being said, a sentence at a time.
  const drawCaption = (t) => {
    const cap = captions && captions.find((q) => t >= q.start && t < q.end);
    if (!cap) return;
    // the pills are drawn at the 1280-wide sizes (smaller than the story cards), on the cards' left margin and top inset
    const M = width / 1280, K = M * 0.95, map = t > OPENING.in - 0.4 && t < OPENING.done, y = JOINED ? (map ? 330 * M : 32 * M + 44 * K + 38 * K * (streetAt(t)?.a || 0)) : 44 * M + 34 * K + 10 * K + (30 * K + 8 * K) * (streetAt(t)?.a || 0), MAXW = 460 * K, LINE = 23 * K, PAD = 13 * K;   // (below a street's name, while one shows)
    ctx.save();
    ctx.font = `600 ${17 * K}px Helvetica, Arial, sans-serif`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    const lines = [];
    for (const word of cap.text.split(" ")) {
      const tryLine = lines.length ? lines[lines.length - 1] + " " + word : word;
      if (lines.length && ctx.measureText(tryLine).width <= MAXW) lines[lines.length - 1] = tryLine; else lines.push(word);
    }
    const ICON = 30 * K;                                          // room for the speaker, before the words
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + PAD * 2 + ICON, h = lines.length * LINE + PAD * 1.3, x = !JOINED ? 62.4 * M : map ? 37.3 * M : width - 32 * M - w;   // (joined: under the clock, clear of the stop's name and the cards; under the card while the opening map is up)
    ctx.globalAlpha *= Math.min(1, (t - cap.start) / 0.12, (cap.end - t) / 0.12);   // (times the caller's, which fades the HUD out at the end)
    ctx.fillStyle = "rgba(8,14,18,0.82)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 14 * K); ctx.fill();
    {                                                             // a speaker, sounding: it is the announcer talking
      const sx = x + PAD + 1 * K, sy = y + PAD * 0.65 + LINE * 0.5 + K;
      ctx.fillStyle = "#7fd3e0";
      ctx.beginPath(); ctx.moveTo(sx, sy - 3.5 * K); ctx.lineTo(sx + 4 * K, sy - 3.5 * K); ctx.lineTo(sx + 10 * K, sy - 8.5 * K);
      ctx.lineTo(sx + 10 * K, sy + 8.5 * K); ctx.lineTo(sx + 4 * K, sy + 3.5 * K); ctx.lineTo(sx, sy + 3.5 * K); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#7fd3e0"; ctx.lineWidth = 2 * K; ctx.lineCap = "round";
      for (const r of [5, 9.5]) { ctx.beginPath(); ctx.arc(sx + 10 * K, sy, r * K, -0.85, 0.85); ctx.stroke(); }
    }
    ctx.fillStyle = "#fff";
    lines.forEach((l, i) => ctx.fillText(l, x + PAD + ICON, y + PAD * 0.65 + LINE * (i + 0.5) + K));
    ctx.restore();
  };
  /* ---- the major streets the line crosses between its stops (assets/streets-named.js: OSM's named trunk, primary and
          secondary roads), each named for a moment under the speed badge as the train passes over (or under) it, on a
          green street-sign pill (Steven, 2026-11-27). Not in the tunnel or its ramps, where they can't be seen, nor within
          120 m of a stop's platform, where the stop has its own name. Each shows from STREET_PRE before the train
          reaches it to STREET_POST after, or until the next one; one that would show for less than STREET_MIN is left out ---- */
  const STREET_PRE = 0.5, STREET_POST = 1.6, STREET_MIN = 0.9;
  const STREET_X = (() => {
    const xs = [];
    for (const st of STREETS) {
      let prev = null;
      for (let i = 0; i + 1 < st.p.length; i += 2) {
        const q = lonLat(st.p[i], st.p[i + 1]), h = lineAt(q.x, q.z, 300);
        if (h && prev && Math.sign(h.lat) !== Math.sign(prev.lat) && Math.abs(h.d - prev.d) < 200) xs.push({ n: st.n, d: prev.d + (h.d - prev.d) * prev.lat / (prev.lat - h.lat) });
        prev = h || null;
      }
    }
    xs.sort((a, b) => a.d - b.d);
    const kept = [];
    for (const x of xs) {
      if (x.d < 0 || x.d > HC.platFrom - 120 || (x.d > RAMP_START - 20 && x.d < RAMP_END + 20)) continue;   // (none at Howard/Clark, as at ALL's stops)
      if (ALL.some((S) => x.d > S.platFrom - 120 && x.d < S.platTo + 120)) continue;
      if (kept.some((k) => k.n === x.n && Math.abs(k.d - x.d) < 120)) continue;   // (a divided road's other half)
      kept.push({ ...x, t: timeAtDist(x.d), over: EMB(x.d) > EMB_GAP });
    }
    const shown = [];
    kept.forEach((x, i) => {
      const end = Math.min(x.t + STREET_POST, i + 1 < kept.length ? kept[i + 1].t - STREET_PRE : Infinity);
      if (end - (x.t - STREET_PRE) >= STREET_MIN) shown.push({ ...x, from: x.t - STREET_PRE, to: end });
    });
    return shown;
  })();
  // The modelled places, for the web page's chapters (tools/chapters.mjs): where each is nearest the line (d), how far
  // off (m), and when the train passes there; `place`: its key in the page's places.json, where it has one
  const POIS = [["Woodlawn Central", ...WOODLAWN_CENTRAL_CENTRE], ["Obama Presidential Center", -87.585879, 41.786262], ["Museum of Science and Industry", -87.5829253, 41.7905495],
    ["Solstice on the Park", -87.585885, 41.793668], ["McCormick Place", -87.6155, 41.8524], ["Soldier Field", -87.616685, 41.862331],
    ["Museum Park", -87.6222, 41.8662], ["Willis Tower", -87.635895, 41.878885, "willis"], ["875 N Michigan", -87.623098, 41.898821],
    ["Bally's Chicago", -87.6455, 41.8945, "ballys"], ["Halsted Pointe", -87.64677, 41.89899, "halsted-pointe"],
    ["Prairie Material", -87.649, 41.8975, "prairie"], ["410 N Elizabeth", -87.659319, 41.88923, "elizabeth-410"],
    ["Target, Division and Larrabee", -87.64424, 41.90427], ["The Salt Shed", -87.659204, 41.90618, "salt-shed"],
    ["North Ave yard", -87.6612, 41.9083], ["NewCity", -87.6470, 41.9082, "new-city"], ["1840 N Marcey", -87.6571, 41.9151], ["Foundry Park", -87.66286, 41.91741, "foundry-park"]].map(([name, lon, lat, place]) => {
    const q = lonLat(lon, lat); let off = Infinity, d = 0;
    for (let dd = 0; dd < LENGTH; dd += 5) { const p = at(dd).p, k = Math.hypot(p.x - q.x, p.z - q.z); if (k < off) { off = k; d = dd; } }
    return { name, lonlat: [lon, lat], place: place || null, d: Math.round(d), off: Math.round(off), t: +timeAtDist(d).toFixed(2), tunnel: d > RAMP_START && d < RAMP_END };
  });
  // the street being passed at t, and how far its label is faded in (0..1)
  const streetAt = (t) => {
    const x = STREET_X.find((q) => t >= q.from && t < q.to);
    return x ? { x, a: Math.min(1, (t - x.from) / 0.15, (x.to - t) / 0.2) } : null;
  };
  // The river shot's name tags: each place's name on a pill over it, with a line down to it, coming up one after another
  // (none for the Target, the river, the power plant or the bridge: Steven, 2026-12-04, "don't label the target in the
  // river shot", "don't label the river, the power plant, or the bridge")
  const TAGS = [
    { name: "Chicago Fire stadium (under construction)", at: FIRE_STADIUM_78_CENTRE, y: 12 },
    { name: "Roosevelt Collection", at: ROOSEVELT_COLLECTION_CENTRE, y: 26 },
    { name: "1010 S Wells", at: WELLS_1010_CENTRE, y: 75 },
    { name: "River City", at: RIVER_CITY_CENTRE, y: 46, lift: 84 },
    { name: "Amtrak and Metra yards", at: [-87.6377, 41.8650], y: 6 },
  ].map((g) => ({ ...g, p: lonLat(...g.at) }));
  const tagAt = new THREE.Vector3();
  const drawTags = (t, air) => {
    const K = width / 1280 * 0.95, h = 28 * K;
    riverCam(t); airCam.updateMatrixWorld(); airCam.updateProjectionMatrix();
    ctx.save(); ctx.textBaseline = "middle"; ctx.textAlign = "center"; ctx.font = `700 ${15 * K}px Helvetica, Arial, sans-serif`;
    TAGS.forEach((g, i) => {
      const a = air * smooth((t - (RIVER.from + 0.7 + 0.3 * i)) / 0.5), lift = (g.lift || 40) * K;
      tagAt.set(g.p.x, g.y, g.p.z).project(airCam);
      if (a <= 0 || tagAt.z > 1) return;
      const w = ctx.measureText(g.name).width + 26 * K, y = (1 - tagAt.y) / 2 * height;
      const x = Math.min(Math.max((tagAt.x + 1) / 2 * width, w / 2 + 12 * K), width - w / 2 - 12 * K);   // (kept on the frame)
      ctx.globalAlpha = a;
      ctx.strokeStyle = "rgba(255,255,255,0.95)"; ctx.lineWidth = 1.5 * K; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - lift); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x, y, 3 * K, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(8,14,18,0.82)"; ctx.beginPath(); ctx.roundRect(x - w / 2, y - lift - h, w, h, h / 2); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.fillText(g.name, x, y - lift - h / 2 + K);
    });
    ctx.restore();
  };
  const drawStreet = (t) => {
    const sa = streetAt(t);
    if (!sa) return;
    const M = width / 1280, K = M * 0.95, h = 30 * K;
    ctx.save();
    ctx.globalAlpha *= sa.a;                                      // (times the caller's, which fades the HUD out at the end)
    ctx.font = `700 ${15 * K}px Helvetica, Arial, sans-serif`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    const w = ctx.measureText(sa.x.n).width + 28 * K, x = JOINED ? width - 32 * M - w : 62.4 * M, y = JOINED ? 32 * M + 34 * K + 10 * K : 44 * M + 34 * K + 10 * K;
    ctx.fillStyle = "#1c6b3c"; ctx.beginPath(); ctx.roundRect(x, y, w, h, 5 * K); ctx.fill();     // Chicago's street-sign green
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 1.5 * K; ctx.beginPath(); ctx.roundRect(x + 3 * K, y + 3 * K, w - 6 * K, h - 6 * K, 3 * K); ctx.stroke();
    ctx.fillStyle = "#fff"; ctx.fillText(sa.x.n, x + 14 * K, y + h / 2 + K);
    ctx.restore();
  };
  // joined: the stop's name on a plate, at the upper left, as in the newer films
  const drawPlate = (t, alpha) => {
    const on = (q) => Math.min(smooth((t - (JOINED && q.t0 === 0 ? RISE_IN : q.t0) + 1.6) / 0.5), q.final ? 1 : 1 - smooth((t - q.t0 - q.T) / 0.8)), q = stopPhases.reduce((a, b) => (on(b) > on(a) ? b : a)), a = on(q) * alpha; if (a <= 0.01) return;
    const k = height / 1080, F = "Helvetica, Arial, sans-serif", name = q.station.name, exit = q.final ? "Howard St & Clark St" : q.station.exitTo && q.station.exitTo !== name ? q.station.exitTo : "";
    ctx.save(); ctx.globalAlpha = a; ctx.textBaseline = "alphabetic"; ctx.font = "700 " + 46 * k + "px " + F; const tw = ctx.measureText(name).width; ctx.font = "500 " + 27 * k + "px " + F; const bw = Math.max(tw, ctx.measureText(exit).width) + 150 * k;
    ctx.fillStyle = "rgba(9,20,28,0.82)"; ctx.beginPath(); ctx.roundRect(56 * k, 56 * k, bw, 122 * k, 14 * k); ctx.fill();
    ctx.fillStyle = "#13808a"; ctx.beginPath(); ctx.roundRect(78 * k, 80 * k, 74 * k, 74 * k, 12 * k); ctx.fill(); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = "800 " + 38 * k + "px " + F; ctx.fillText("X1", 115 * k, 130 * k);
    ctx.textAlign = "left"; ctx.font = "700 " + 46 * k + "px " + F; ctx.fillText(name, 174 * k, (exit ? 118 : 133) * k); ctx.fillStyle = "#b9cbd4"; ctx.font = "500 " + 27 * k + "px " + F; ctx.fillText(exit, 174 * k, 158 * k); ctx.restore();
  };
  const drawBadge = (t) => {
    const M = width / 1280, K = M * 0.95, h = 34 * K; let x = 62.4 * M, y = 44 * M;
    const c = Math.max(0, clockAt(Math.min(t, RIDE))), hh = Math.floor(c / 3600) % 24, mm = Math.floor(c / 60) % 60, ss = Math.floor(c) % 60;
    const clock = `${((hh + 11) % 12) + 1}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")} ${hh < 12 ? "AM" : "PM"}`;
    ctx.save();
    ctx.font = `700 ${16 * K}px Helvetica, Arial, sans-serif`; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    const fin = stopPhases[stopPhases.length - 1], atEnd = !JOINED && t >= fin.t0;   // (standing at Howard/Clark: its own, slower clock)
    const a = `${Math.round(atEnd ? fin.k : speedupAt(distAt(Math.min(t, RIDE))))}\u00d7 speed`, wa = ctx.measureText(`${SPEEDUP_ENDS}\u00d7 speed`).width;
    ctx.font = `500 ${15 * K}px Helvetica, Arial, sans-serif`;
    const wb = ctx.measureText("00:00:00 AM").width, w = 34 * K + wa + 14 * K + wb + 16 * K; if (JOINED) { x = width - w - 32 * M; y = 32 * M; }
    ctx.fillStyle = "rgba(8,14,18,0.78)"; ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
    ctx.fillStyle = "#35d07f";                                    // a fast-forward mark
    for (const dx of [0, 9 * K]) { ctx.beginPath(); ctx.moveTo(x + 13 * K + dx, y + 10 * K); ctx.lineTo(x + 22 * K + dx, y + h / 2); ctx.lineTo(x + 13 * K + dx, y + h - 10 * K); ctx.fill(); }
    ctx.fillStyle = "#fff"; ctx.font = `700 ${16 * K}px Helvetica, Arial, sans-serif`; ctx.fillText(a, x + 38 * K, y + h / 2 + K);
    // while a stop's dissolve skips ahead, the clock lights up and a second pill says what the stop really takes
    // (only where the dissolve skips at least a second; the stop's own time on the pill). Howard/Clark, the last, skips
    // nothing: its pill shows from just after the train stops to the end, and the clock stays white
    const skipOf = (q) => { const m = q.t0 + q.mid; return q.final ? smooth((t - (q.t0 + 0.6)) / 0.4) : q.real - q.k * q.T < 1 ? 0 : smooth((t - (m - q.xf / 2 - 0.3)) / 0.3) * (1 - smooth((t - (m + q.xf / 2 + 0.5)) / 0.4)); };
    const skipStop = stopPhases.reduce((a, q) => (skipOf(q) > skipOf(a) ? q : a), stopPhases[0]), skipping = skipOf(skipStop), lit = skipStop.final ? 0 : skipping;
    ctx.fillStyle = lit > 0.5 ? "#f4c400" : "rgba(255,255,255,0.78)"; ctx.font = `${lit > 0.5 ? 700 : 500} ${15 * K}px Helvetica, Arial, sans-serif`; ctx.fillText(clock, x + 38 * K + wa + 14 * K, y + h / 2 + K);
    if (skipping > 0 && !JOINED) {
      const label = `${skipStop.real}-second stop`, y2 = y, x2 = x + w + 10 * K;
      const a0 = ctx.globalAlpha;                                 // (the caller's: the badge's fade in after the opening, and out at the end)
      ctx.globalAlpha = a0 * skipping; ctx.font = `700 ${15 * K}px Helvetica, Arial, sans-serif`;
      const w2 = 46 * K + ctx.measureText(label).width + 18 * K;
      ctx.fillStyle = "#f4c400"; ctx.beginPath(); ctx.roundRect(x2, y2, w2, h, h / 2); ctx.fill();
      ctx.fillStyle = "#1b1b1d";                                  // a skip-ahead mark: two arrows and a bar
      for (const dx of [0, 9 * K]) { ctx.beginPath(); ctx.moveTo(x2 + 13 * K + dx, y2 + 10 * K); ctx.lineTo(x2 + 22 * K + dx, y2 + h / 2); ctx.lineTo(x2 + 13 * K + dx, y2 + h - 10 * K); ctx.fill(); }
      ctx.fillRect(x2 + 32 * K, y2 + 10 * K, 2.5 * K, h - 20 * K);
      ctx.fillText(label, x2 + 44 * K, y2 + h / 2 + K);
      ctx.globalAlpha = a0;
    }
    ctx.restore();
  };

  // hq: every lit mesh within about 300 m of the line casts and takes shadows (stations, viaducts, canopies, the city's
  // buildings near the track), set here once the whole scene is built, so no module needs to know. Points every 25 m
  // along the line go into 300 m grid cells; a mesh counts if its bounding sphere comes within 300 m of one of them.
  // Left out: unlit (MeshBasicMaterial) and see-through meshes, the sky, and the cab's interior (camera's children),
  // whose roof would otherwise put the whole dashboard in shadow. In LIGHT the unlit ones (the city's buildings) cast too, the
  // ground takes shadows but casts none, and leaves cast but take none (on a crown of cards they'd only be noise).
  if (SHADOWS) {
    const NEAR = 300, cells = new Map(), key = (x, z) => Math.floor(x / NEAR) + "," + Math.floor(z / NEAR);
    for (let d = 0; d <= LENGTH; d += 25) { const p = at(d, 0).p, k = key(p.x, p.z); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(p); }
    const near = (c, r) => {                                       // within NEAR + r of the line?
      const cx = Math.floor(c.x / NEAR), cz = Math.floor(c.z / NEAR), n = Math.ceil(r / NEAR) + 1;
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const p of cells.get(cx + i + "," + (cz + j)) || []) if (Math.hypot(p.x - c.x, p.z - c.z) < NEAR + r) return true;
      return false;
    };
    const cab = new Set(); camera.traverse((o) => cab.add(o));
    const sph = new THREE.Sphere();
    scene.updateMatrixWorld(true);
    let marked = 0;
    scene.traverse((o) => {
      if (!o.isMesh || o === sky || cab.has(o)) return;
      const m = Array.isArray(o.material) ? o.material[0] : o.material;
      if (!m || m.isShadowMaterial || m.transparent || !m.depthWrite) return;
      if (LIGHT) {
        if (o.userData.ground) { o.receiveShadow = true; return; }
        if (!m.colorWrite) return;
        if (m.isMeshBasicMaterial) { if (o.geometry.attributes.position && !o.isInstancedMesh) { o.geometry.computeBoundingBox(); const h = o.geometry.boundingBox; o.castShadow = h.max.y - h.min.y > 1; } return; }
      } else if (m.isMeshBasicMaterial) return;
      if (o.isInstancedMesh) { if (!o.boundingSphere) o.computeBoundingSphere(); sph.copy(o.boundingSphere); }
      else { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); sph.copy(o.geometry.boundingSphere); }
      sph.applyMatrix4(o.matrixWorld);
      if (sph.radius > 5000) { if (JOINED && !o.userData.leaves && near(sph.center, sph.radius)) o.receiveShadow = true; return; }   // (the whole line's rails, ties and ballast: joined, they take shadows, as in the other two films, but cast none)
      if (!near(sph.center, sph.radius)) return;
      o.castShadow = true; o.receiveShadow = !o.userData.leaves; marked++;
    });
    console.log(`[direct] ${HQ ? "hq" : "light"}: ${marked} meshes cast and take shadows`);
  }

  // One output frame = SUBFRAMES renders spread over the shutter time, averaged.
  const airCanvas = document.createElement("canvas");
  airCanvas.width = width; airCanvas.height = height;
  const airCtx = airCanvas.getContext("2d");
  const laterCanvas = document.createElement("canvas");
  laterCanvas.width = width; laterCanvas.height = height;
  const laterCtx = laterCanvas.getContext("2d");
  function render(t) {
    const p = phaseAt(t), braking = !!p.run && speedAt(t + 0.05) < speedAt(t) - 0.02;
    // the doors open just after the train stops and close a moment before it leaves (at Howard/Clark, the last, they stay open)
    const doorsOpen = !!p.station && t - p.t0 > 0.3 && (p.final || t - p.t0 < p.T - 1.0);
    drawDisplay(realSpeedAt(t) * 2.23694, distAt(t), p.station || null, doorsOpen);   // the real speed, not the film's
    drawSignals(distAt(t));
    lampBrake.material.color.setHex(JOINED ? (p.station ? 0xd9483b : 0x3a3f42) : braking ? 0xf4a300 : 0x3a3f42);
    lampPower.material.color.setHex(!JOINED && (braking || p.station) ? 0x3a3f42 : 0x35d07f);
    lampDoors.material.color.setHex(doorsOpen ? 0xf4c400 : 0x35d07f);
    if (JOINED && (statusOpen !== !!doorsOpen || statusBrake !== !!(p.station || braking))) { statusOpen = !!doorsOpen; statusBrake = !!(p.station || braking); status.userData.redraw(); }
    const air = airWeight(t), shot = shotAt(t);
    // where the film runs faster than SPEEDUP, a shorter shutter, so a frame's blur (and the gap between its samples) is
    // no longer than at SPEEDUP: otherwise the overhead line's frames show as separate ghosts
    const shutter = SHUTTER * 4 / speedupAt(distAt(t));
    // and more samples where the train still moves more than ~0.3 m between them (at 79 mph and 8x, twice as many)
    // (a draft, index.html?draft, takes DRAFT_SAMPLES and no more: about 2.5 times as fast, its blur a double image)
    const samples = JOINED && t < 0 ? 8 : opts.draft ? DRAFT_SAMPLES : Math.max(SUBFRAMES, Math.ceil(speedAt(t) * shutter / FPS / 0.3));
    const accumulate = (c, sh) => {
      if (blur && !(sh >= 0 && SHOTS[sh].river)) {                  // (the river shot's ghost train is drawn over the picture, so it keeps the usual blur)
        const moves = speedAt(t) * shutter / FPS;
        return blur.accumulate(c, (at) => drawScene(at, sh), t, shutter / FPS, Math.max(opts.blur, Math.ceil(moves / BLUR_MOVE)));
      }
      for (let k = 0; k < samples; k++) {
        drawScene(t + ((k + 0.5) / samples - 0.5) * shutter / FPS, sh);
        c.globalAlpha = 1 / (k + 1);
        c.drawImage(gl, 0, 0);
      }
      c.globalAlpha = 1;
    };
    ctx.globalAlpha = 1;
    const xq = stopPhases.find((q) => !q.final && Math.abs(t - (q.t0 + q.mid)) < q.xf / 2);   // in a stop's dissolve? (none at the last)
    // One view (the cab's, sh = -1, or a shot's) drawn into c; in a stop's dissolve, the same view a minute on is laid over it.
    const view = (c, sh) => {
      if (!xq || (sh >= 0 && SHOTS[sh].board !== undefined)) return accumulate(c, sh);   // (the platform view has riders of its own)
      peopleForce = false; accumulate(c, sh);
      peopleForce = true; accumulate(laterCtx, sh); peopleForce = null;
      c.globalAlpha = smooth((t - (xq.t0 + xq.mid - xq.xf / 2)) / xq.xf); c.drawImage(laterCanvas, 0, 0); c.globalAlpha = 1;
    };
    if (air < 1) view(ctx, air > 0 ? SHOTS[shot].under ?? -1 : -1);
    if (air > 0) {                                                // dissolve to and from a shot from outside
      view(air < 1 ? airCtx : ctx, shot);
      if (air < 1) { ctx.globalAlpha = air; ctx.drawImage(airCanvas, 0, 0); ctx.globalAlpha = 1; }
    }
    // once the train has stopped at Howard/Clark, the view dims under its trip card and "Plan your own trip" (the run
    // in from Rogers Park and the arrival stay clear; without the cards there's nothing over the ending to dim for)
    if (air > 0 && SHOTS[shot].river) drawTags(t, air);
    const dim = CARDS && !JOINED ? 0.45 * smooth((t - (arrive(HC) + END_CARD)) / 1.5) : 0;
    if (dim > 0) { ctx.fillStyle = `rgba(0,0,0,${dim})`; ctx.fillRect(0, 0, width, height); }
    if (t >= 0 && t < OPENING.done) drawOpening(t);                         // (the minimap itself is on the signals screen: drawSignals)
    // the HUD's pills (speed and clock, the stop's length, the street, the captions) go out over the first 0.6 s of the
    // final fade, so none of them is left over the credits (Steven, 2026-11-28: "get rid of this in the credits")
    const hud = JOINED ? 1 : 1 - smooth((t - (DURATION - END_CREDITS - 1.9)) / 0.6);
    if (t > INTRO - INTRO_FADE && hud > 0) { ctx.save(); ctx.globalAlpha = smooth((t - (INTRO - INTRO_FADE)) / INTRO_FADE) * hud * (air > 0 && SHOTS[shot].board !== undefined ? 1 - air : 1); drawBadge(t); ctx.restore(); }
    if (t > INTRO && hud > 0) { ctx.save(); ctx.globalAlpha = hud; drawStreet(t); ctx.restore(); }
    if (CAPTIONS && hud > 0) { ctx.save(); ctx.globalAlpha = hud; drawCaption(t); ctx.restore(); }
    if (JOINED) drawPlate(t, air > 0 && SHOTS[shot].board !== undefined ? 1 - air : 1);
    if (CARDS) drawStory(t); else if (!WEB) drawStory(t, true);
    // the end: fade to black over two seconds, then the credits
    const fade = JOINED ? 0 : smooth((t - (DURATION - END_CREDITS - 1.9)) / 2.0);
    if (fade > 0) {
      const K = width / 1280, credit = smooth((t - (DURATION - END_CREDITS)) / 0.6);
      ctx.fillStyle = `rgba(0,0,0,${fade})`; ctx.fillRect(0, 0, width, height);
      // Three sections, well apart, set on a left margin rather than centred, each sliding in in turn:
      // the campaign (name, site, logos to the right), who made the planner and this film, and the
      // credits for the voice and the map. The last two hang from a label column on the left.
      const tc = t - (DURATION - END_CREDITS), SANS = "Helvetica, Arial, sans-serif";
      const BLUE = "#a8dcff", RED = "#f72f3a";                  // the CrossTowner logo's own blue and red
      const LEFT = 96 * K, RIGHT = width - 96 * K, COL = 420 * K;   // margins, and where the content column starts
      const slide = (delay) => { const u = Math.min(Math.max((tc - delay) / 0.7, 0), 1); return 1 - (1 - u) ** 3; };   // 0..1, easing out
      const text = (str, x, y, font, color, spacing = 0) => {
        ctx.font = font; ctx.fillStyle = color; ctx.letterSpacing = `${spacing * K}px`; ctx.fillText(str, x, y); ctx.letterSpacing = "0px";
      };
      const rule = (y, delay, alpha) => {                          // a line drawn across from the left margin to the right
        const g = slide(delay), x1 = LEFT + (RIGHT - LEFT) * g;
        if (g <= 0) return;
        ctx.globalAlpha = credit * alpha * Math.min(1, g * 3);
        ctx.strokeStyle = BLUE; ctx.fillStyle = BLUE; ctx.lineWidth = 2.5 * K; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(LEFT, y * K); ctx.lineTo(x1, y * K); ctx.stroke();
      };
      // the tunnel, faintly, off to the right behind the logos: rings that keep coming, as they did all ride
      ctx.globalAlpha = credit; ctx.lineWidth = 1.5 * K;
      for (let i = 0; i < 9; i++) {
        const u = ((i + tc * 0.22) % 9) / 9, r = (30 + 900 * u * u) * K;
        ctx.strokeStyle = `rgba(159,216,255,${(0.12 * (1 - u) + 0.015) * Math.min(1, u * 4)})`;   // the smallest rings stay out of the logos' way
        ctx.beginPath(); ctx.ellipse(1062 * K, 214 * K, r, r * 0.92, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.textBaseline = "middle";
      // 1. the campaign
      {
        const g = slide(0.1), dx = (g - 1) * 40 * K;
        ctx.globalAlpha = credit * g; ctx.textAlign = "left";
        text("CrossTowner", LEFT - 4 * K + dx, 172 * K, `800 ${92 * K}px ${SANS}`, "#fff");
        text("#BuildTheTunnel", LEFT - 4 * K + dx, 268 * K, `800 ${92 * K}px ${SANS}`, RED);
        // the official site, as a button
        ctx.font = `700 ${27 * K}px ${SANS}`; const url = "buildthetunnelchicago.org", wu = ctx.measureText(url).width + 56 * K, hu = 52 * K;
        ctx.fillStyle = BLUE; ctx.beginPath(); ctx.roundRect(LEFT + dx, 356 * K - hu / 2, wu, hu, hu / 2); ctx.fill();
        text(url, LEFT + 28 * K + dx, 357 * K, `700 ${27 * K}px ${SANS}`, "#06202e");
        if (logos) {                                               // the campaign's own marks, from buildthetunnelchicago.org, on the right margin
          const gl = slide(0.45), H = 104 * K, cap = `500 ${13 * K}px ${SANS}`;
          ctx.globalAlpha = credit * gl; ctx.textAlign = "right";
          [[logos.crosstowner, "CrossTowner Regional Rail", 150], [logos.starline, "Star:Line Chicago", 310]].forEach(([im, name, y]) => {
            const w = H * im.width / im.height, x = RIGHT - w + (1 - gl) * 40 * K;
            ctx.drawImage(im, x, y * K - H / 2, w, H);
            text(name, RIGHT + (1 - gl) * 40 * K, y * K + H / 2 + 16 * K, cap, "rgba(255,255,255,0.72)");
          });
        }
      }
      rule(432, 0.9, 1);
      // 2. who made the planner and the film
      {
        const g = slide(1.2), dx = (g - 1) * 30 * K;
        ctx.globalAlpha = credit * g; ctx.textAlign = "left";
        text("TRIP PLANNER + VIDEO", LEFT + dx, 474 * K, `600 ${13 * K}px ${SANS}`, "rgba(255,255,255,0.62)", 2.6);
        text("Steven Vance", COL + dx, 470 * K, `700 ${26 * K}px ${SANS}`, "#fff");
        text("explore.buildthetunnelchicago.org", COL + dx, 503 * K, `600 ${18 * K}px ${SANS}`, BLUE);
      }
      rule(542, 1.8, 0.45);
      // 3. what the film is made from: the voice, the maps and data, the software, and what its look draws on
      {
        const g = slide(2.1), dx = (g - 1) * 30 * K;
        ctx.globalAlpha = credit * g; ctx.textAlign = "left";
        text("CREDITS", LEFT + dx, 580 * K, `600 ${13 * K}px ${SANS}`, "rgba(255,255,255,0.62)", 2.6);
        const font = `400 ${13.5 * K}px ${SANS}`, dim = "rgba(255,255,255,0.7)";
        [["Announcements: Apple text to speech (macOS voice \u201cZoe\u201d)",
          "Buildings, streets and maps \u00a9 OpenStreetMap contributors",
          "Drawn with three.js; preview tooling: HyperFrames",
          "Trip times: CrossTowner Trip Planner (Conveyal R5)"],
         ["Station art: Art Institute of Chicago (public domain)",
          "Jobs: U.S. Census LODES 2023; stations: Metra GTFS",
          "Music: \u201cThis Time With Soul!\u201d by laerlooper, CC BY 2.5",
          "Fire stadium videos: Omni, Devodare_Chicago (YouTube)"]]
          .forEach((lines, c) => lines.forEach((l, i) => text(l, (c ? 810 : COL / K) * K + dx, (580 + i * 24) * K, font, dim)));
      }
      ctx.textAlign = "center";
      ctx.globalAlpha = 1;
    }
  }
  // Still views of the people at one station, for approving them without rendering the film:
  // close on the wheelchair user, the stroller, the bike, a family, a traveller and a couple, then
  // each platform from the track, then the way out (tools/stills.mjs p<i>@<station>); 15 to 18: close on four of
  // the crowd, one at a time.
  const previewCam = new THREE.PerspectiveCamera(42, width / height, 0.1, 10000);   // (far enough for the skyline: the Willis Tower is 2 km from Chicago/Halsted)
  scene.add(previewCam);
  function preview(i, station = 0, quiet = false) {
    const S = ALL[station], spots = peopleSpots.filter((o) => o.station === station);
    if (S.outdoor) { scene.fog.color.copy(HAZE); scene.fog.density = HAZE_DENSITY; scene.background.copy(HAZE); hemi.intensity = HEMI; sun.intensity = SUN_LIGHT; scene.environmentIntensity = 1; }
    else { scene.fog.color.copy(DARK); scene.fog.density = 0.0105; scene.background.copy(DARK); hemi.intensity = 0; sun.intensity = 0; scene.environmentIntensity = 0; }
    camera.visible = false; train.visible = false; oncoming.visible = false; meetTrain.visible = false;
    const close = (kind, n = 0) => {
      const o = spots.filter((q) => q.kind === kind)[n], sg = Math.sign(o.side), q = at(o.d + 2.1, o.side - sg * 2.9, PLAT_UP + 1.35);
      previewCam.fov = 42; previewCam.position.copy(q.p); previewCam.lookAt(at(o.d + 0.25, o.side, PLAT_UP + 0.8).p);
    };
    const wide = (sg, back) => {
      previewCam.fov = 58; previewCam.position.copy(at(S.stop - back, sg * 1.2, 2.6).p); previewCam.lookAt(at(S.stop + 16, sg * 5.6, 1.9).p);
    };
    const exit = () => {                                          // the way out on the train's own platform (an island's middle), from just behind the cab
      const mid = (d) => { const [lo, hi] = S.island.edges(d); return (lo + hi) / 2; };
      const [a, b] = S.island ? [mid(S.stop + 3), mid(S.stop + 16)] : [S.our * 5.0, S.our * 7.3];
      previewCam.fov = 55; previewCam.position.copy(at(S.stop + 3, a, 2.9).p); previewCam.lookAt(at(S.stop + 16, b, 0).p);
    };
    // the embankment (for checking it): from the street under the nearest bridge, and from above, off to one side
    const g = GAPS.reduce((m, q) => (Math.abs((q[0] + q[1]) / 2 - S.d) < Math.abs((m[0] + m[1]) / 2 - S.d) ? q : m), [Infinity, Infinity]), gd = (g[0] + g[1]) / 2;
    const street = (sg) => { previewCam.fov = 60; previewCam.position.copy(at(gd, sg * 30).p.setY(1.7)); previewCam.lookAt(at(gd, 0).p.setY(EMB(gd) - 1.5)); };
    const above = (sg) => { previewCam.fov = 50; previewCam.position.copy(at(S.d - 60, sg * 70).p.setY(45)); previewCam.lookAt(at(S.d + 40, 0).p.setY(EMB(S.d))); };
    [() => close("wheelchair"), () => close("stroller"), () => close("bike"), () => close("family"), () => close("traveller"), () => close("couple"),
      () => wide(1, 4), () => wide(-1, 4), exit, () => street(1), () => street(-1), () => above(1), () => above(-1),
      () => { const d = (CLY.d + BRIDGE.d0) / 2; previewCam.fov = 50; previewCam.position.copy(at(d - 25, 48).p.setY(1.7)); previewCam.lookAt(at(d + 15, 0).p.setY(3)); },
      () => { const d = (CLY.d + BRIDGE.d0) / 2; previewCam.fov = 50; previewCam.position.copy(at(d - 200, 90).p.setY(55)); previewCam.lookAt(at(d, 0).p.setY(3)); },
      ...[0, 1, 2, 3].map((n) => () => close("standing", n))][i % 19]();
    previewCam.updateProjectionMatrix();
    sky.position.set(previewCam.position.x, 0, previewCam.position.z);   // (the dome round this camera too, as drawScene does)
    if (quiet) return;                                             // (drawPlatform: only the light and air)
    if (SHADOWS) aimShadow(previewCam, NaN);                       // (hq: the shadow box round this view)
    draw(previewCam);
    ctx.globalAlpha = 1; ctx.drawImage(gl, 0, 0);
  }
  // Any view, for checking the scene (tools/stills.mjs v<d>,<lat>,<y>,<d2>,<lat2>,<y2>): from `lat` metres right of the
  // line `d` metres along, `y` metres up, toward the same at (d2, lat2, y2); or d = "stop<k>" for that stop's d.
  function view(d, lat, y, d2, lat2, y2) {
    preview(6, 0);                                                // (daylight, the train hidden)
    previewCam.fov = 55; previewCam.position.copy(at(d, lat).p.setY(y)); previewCam.lookAt(at(d2, lat2).p.setY(y2));
    // the sky dome centred on this camera: it was left wherever the last shot put it, kilometres off, so the camera saw the
    // far side of the 7 km dome from outside it, a pale streak down the sky (Steven, 2026-12-08: "a break or seam in the sky")
    sky.position.set(previewCam.position.x, 0, previewCam.position.z);
    previewCam.updateProjectionMatrix(); if (SHADOWS) aimShadow(previewCam, NaN); draw(previewCam); ctx.globalAlpha = 1; ctx.drawImage(gl, 0, 0);
  }
  /* ---- the view from the platform (index.html?platform; assets/platform-view.js, which opts.platform is): riders getting off
          and on, at Union Station (k = 0) and 59th (1), at the view's own second t (SHOTS 6 and 7). Built at its first picture. The station's usual crowd is hidden for it, as it has its own. ---- */
  let platformView = null;
  function drawPlatform(k, t) {
    if (!opts.platform) throw new Error("the platform view is off (?noplatform)");
    const S = [STN[2], FIRST][k], si = ALL.indexOf(S);
    if (!S) throw new Error("the platform view: 0 (Union Station) or 1 (59th)");
    platformView ??= opts.platform.createPlatformView({ THREE, at, sideAt, kit: peopleKit({ THREE, fine: true }), makeTrain: (lit) => makeTrain(lit, TO_NORTH), placeTrain, nose: NOSE, sill: PLAT_UP,
      stations: opts.platform.stationsFor({ union: STN[2], first: FIRST, gapUnion: Math.abs(PLAT_IN - Math.abs(sideAt(STN[2].stop))) , gapFirst: 1.7 }) });
    preview(S.outdoor ? 6 : 7, si, true);                               // (its light and air; the film's trains hidden)
    const usual = [...boarders[si], ...leavers[si], ...(S.island ? farBoarders[si] : []), ...strollers.filter((w) => w.si === si).map((w) => w.mesh)], was = usual.map((g) => g.visible);
    for (const m of OTHERS) m.train.visible = false;
    southbound.visible = metra.visible = ghost.visible = brownTrain.visible = false;
    for (const g of usual) g.visible = false;
    platformView.show(k, t, previewCam);
    if (!S.outdoor) hemi.intensity = platformView.light(k);
    sky.position.set(previewCam.position.x, 0, previewCam.position.z);
    if (SHADOWS) aimShadow(previewCam, NaN);
    draw(previewCam);
    platformView.hide(); usual.forEach((g, i) => { g.visible = was[i]; });
  }
  const platform = (k, t) => { drawPlatform(k, t); ctx.globalAlpha = 1; ctx.drawImage(gl, 0, 0); };   // (for stills: b0@3.5)
  const KXo = 111320 * Math.cos(city.origin[1] * Math.PI / 180), KYo = 111070;
  const toLonLat = (p) => [+(city.origin[0] + p.x / KXo).toFixed(6), +(city.origin[1] - p.z / KYo).toFixed(6)];
  const bearingOf = (v) => +((Math.atan2(v.x, -v.z) * 180 / Math.PI + 360) % 360).toFixed(1);   // degrees clockwise from north
  // The web page's 360 view (tools/cubemap.mjs): the scene as the film has it at t in outside shot `shot` (the train seen
  // from outside, the cab hidden), from `pos` ([d, side, up], as for at(); { lon, lat, up }, a point on the map `up` metres
  // above the ground; or null, the shot's own camera), as six square
  // 90-degree views with the front to the north. The faces are JPEG data URLs named as Photo Sphere Viewer's cubemap
  // adapter names them; `look` is the shot's own view (bearing and pitch in degrees, and its fov), to open the 360 view on.
  // With `tiles` (n), each face comes as an n x n grid instead (tiles[face][row][col], row 0 at the top), plus a small
  // whole face (base[face], `base` px) to show while the tiles load: for faces too big to draw at once. `ss`: each tile
  // is drawn that many times larger and shrunk, which smooths edges and the shimmer of distant windows. `only`: just
  // these faces (for big faces, a face at a time).
  let cubeShot = null;
  // [where it looks, its up] for each face of the 360 view: the top's foot and the bottom's head meet the front (cube, and
  // sceneGlb's sidecar, so tools/blender-pano.py aims its six cameras the same way)
  const CUBE_FACES = { front: [0, 0, -1, 0, 1, 0], right: [1, 0, 0, 0, 1, 0], back: [0, 0, 1, 0, 1, 0], left: [-1, 0, 0, 0, 1, 0],
    top: [0, 1, 0, 0, 0, 1], bottom: [0, -1, 0, 0, 0, -1] };
  // The scene as drawScene has it at t in shot `shot`, but instead of drawing it, fn(p, where) is called with the 360 view's
  // camera point (`pos` as for cube) and where = { at, look } (as cube returns them); fn's result is returned.
  function atShot(t, shot, pos, fn) {
    let res;
    cubeShot = () => {
      const dir = airCam.getWorldDirection(new THREE.Vector3());
      const look = { yaw: bearingOf(dir), pitch: +(Math.asin(dir.y) * 180 / Math.PI).toFixed(1), fov: airCam.fov };
      const p = !pos ? airCam.position.clone() : Array.isArray(pos) ? at(...pos).p
        : new THREE.Vector3((pos.lon - city.origin[0]) * KXo, pos.up, (city.origin[1] - pos.lat) * KYo);
      sky.position.set(p.x, 0, p.z);
      res = fn(p, { look, at: { lonlat: toLonLat(p), y: +p.y.toFixed(1), x: +p.x.toFixed(1), z: +p.z.toFixed(1) } });
    };
    try { drawScene(t, shot); } finally { cubeShot = null; }
    return res;
  }
  function cube(t, shot, pos = null, size = 2048, { tiles = 1, ss = 1, base = 1024, only = null } = {}) {
    const cam = new THREE.PerspectiveCamera(90, 1, 0.5, 12000), out = tiles > 1 ? { tiles: {}, base: {} } : { faces: {} };
    const ts = size / tiles, tile = document.createElement("canvas"), small = document.createElement("canvas");
    tile.width = tile.height = ts; small.width = small.height = base;
    const tg = tile.getContext("2d"), sg = small.getContext("2d");
    tg.imageSmoothingQuality = sg.imageSmoothingQuality = "high";
    const FACES = CUBE_FACES;
    const shoot = (p, where) => {
      Object.assign(out, where);
      renderer.setSize(ts * ss, ts * ss, false);
      sky.position.set(p.x, 0, p.z);
      for (const [k, [dx, dy, dz, ux, uy, uz]] of Object.entries(FACES)) {
        if (only && !only.includes(k)) continue;
        cam.position.copy(p); cam.up.set(ux, uy, uz); cam.lookAt(p.x + dx, p.y + dy, p.z + dz);
        const grid = [];
        for (let r = 0; r < tiles; r++) {
          grid.push([]);
          for (let c = 0; c < tiles; c++) {
            if (tiles > 1) cam.setViewOffset(size * ss, size * ss, c * ts * ss, r * ts * ss, ts * ss, ts * ss);
            draw(cam);
            tg.drawImage(gl, 0, 0, ts, ts);
            if (tiles > 1) { grid[r].push(tile.toDataURL("image/jpeg", 0.88)); sg.drawImage(tile, c * base / tiles, r * base / tiles, base / tiles, base / tiles); }
          }
        }
        cam.clearViewOffset();
        if (tiles > 1) { out.tiles[k] = grid; out.base[k] = small.toDataURL("image/jpeg", 0.85); }
        else out.faces[k] = tile.toDataURL("image/jpeg", 0.9);
      }
    };
    try { atShot(t, shot, pos, shoot); } finally { renderer.setSize(width, height, false); }
    return out;
  }
  // The same moment as cube() sees it, as a glTF binary for tools/blender-pano.py (tools/cubemap.mjs --glb): every mesh
  // drawn then whose bounds come within `radius` metres of the camera point, plus anything taller than `skyline` metres
  // further off (the skyline), without the sky dome or the shadow catcher. Each is copied with its world matrix baked
  // in, shifted so the camera stands at x = z = 0 (heights unchanged; `origin` is the shift). Instanced meshes go out as
  // EXT_mesh_gpu_instancing (the exporter's own); posed skinned meshes (people) are baked to plain meshes. Returns
  // { glb (ArrayBuffer), meta: { camera, origin, sunDir, faces, at, look, haze, counts } }, all in glTF's own axes
  // (three's: y up, -z north).
  async function sceneGlb(t, shot, pos = null, radius = 1500, { skyline = 60, dry = false, textures = true } = {}) {
    const { GLTFExporter } = await import("./vendor/addons/GLTFExporter.js");
    const TEX = ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "bumpMap", "alphaMap", "aoMap", "envMap", "lightMap"];
    const root = new THREE.Scene(), bare = new Map(), seen = new Set(), counts = { meshes: 0, instanced: 0, skinned: 0, skyline: 0, triangles: 0, mb: 0, textures: new Set() };
    // geometry g (drawn with world matrix mw) with only the triangles whose middle is within `radius` (on the ground) of p,
    // or which reach above `skyline`; unused vertices dropped; null if none are left
    const clip = (g, mw, p) => {
      const P = g.attributes.position, idx = g.index, nt = (idx ? idx.count : P.count) / 3, w = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
      const vi = (k) => (idx ? idx.getX(k) : k), groups = g.groups.length ? g.groups : [{ start: 0, count: nt * 3, materialIndex: 0 }];
      const remap = new Map(), keptIdx = [], newGroups = [];
      for (const gr of groups) {
        const s0 = keptIdx.length;
        for (let k = gr.start; k < gr.start + gr.count; k += 3) {
          let cx = 0, cz = 0, top = -Infinity;
          for (let j = 0; j < 3; j++) { w[j].fromBufferAttribute(P, vi(k + j)).applyMatrix4(mw); cx += w[j].x / 3; cz += w[j].z / 3; top = Math.max(top, w[j].y); }
          if (Math.hypot(cx - p.x, cz - p.z) >= radius && top <= skyline) continue;
          for (let j = 0; j < 3; j++) { const a = vi(k + j); if (!remap.has(a)) remap.set(a, remap.size); keptIdx.push(remap.get(a)); }
        }
        if (keptIdx.length > s0) newGroups.push({ start: s0, count: keptIdx.length - s0, materialIndex: gr.materialIndex });
      }
      if (!keptIdx.length) return null;
      const b = new THREE.BufferGeometry(), order = [...remap.keys()];
      for (const [k, a] of Object.entries(g.attributes)) {
        const arr = new a.array.constructor(order.length * a.itemSize);
        order.forEach((o2, i) => { for (let c = 0; c < a.itemSize; c++) arr[i * a.itemSize + c] = a.getComponent(o2, c); });
        b.setAttribute(k, new THREE.BufferAttribute(arr, a.itemSize, a.normalized));
      }
      b.setIndex(keptIdx);
      if (g.groups.length) for (const gr of newGroups) b.addGroup(gr.start, gr.count, gr.materialIndex);
      return b;
    };
    const meta = atShot(t, shot, pos, (p, where) => {
      scene.updateMatrixWorld(true);
      const sph = new THREE.Sphere(), box = new THREE.Box3(), v = new THREE.Vector3();
      scene.traverseVisible((o) => {
        if (!o.isMesh || o === sky || o === shadowCatcher) return;
        const mats = [].concat(o.material);
        if (mats.some((m) => m.isShadowMaterial || m.isShaderMaterial)) return;
        let g = o.geometry;
        if (!g.attributes.position) return;
        // its bounds in the world: the instances' for an instanced mesh, the geometry's otherwise
        if (o.isInstancedMesh) { o.computeBoundingSphere(); o.computeBoundingBox(); sph.copy(o.boundingSphere); box.copy(o.boundingBox); }
        else { if (!g.boundingSphere) g.computeBoundingSphere(); if (!g.boundingBox) g.computeBoundingBox(); sph.copy(g.boundingSphere); box.copy(g.boundingBox); }
        sph.applyMatrix4(o.matrixWorld); box.applyMatrix4(o.matrixWorld);
        const near = sph.center.distanceTo(p) - sph.radius < radius, tall = !near && box.max.y > skyline;
        if (!near && !tall) return;
        if (o.isSkinnedMesh) {                                   // its pose now, as a plain mesh
          const n = g.attributes.position.count, pa = new Float32Array(n * 3);
          for (let i = 0; i < n; i++) { o.getVertexPosition(i, v); pa[i * 3] = v.x; pa[i * 3 + 1] = v.y; pa[i * 3 + 2] = v.z; }
          const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.BufferAttribute(pa, 3));
          for (const k of ["uv", "color"]) if (g.attributes[k]) b.setAttribute(k, g.attributes[k]);
          if (g.index) b.setIndex(g.index);
          for (const gr of g.groups) b.addGroup(gr.start, gr.count, gr.materialIndex);
          b.computeVertexNormals(); g = b; counts.skinned++;
        }
        // (textures = false: the materials without their image maps, for a smaller, quicker export)
        // a big mesh (the ground, the merged city blocks) cut down to its triangles near the camera or above the skyline
        if (!o.isInstancedMesh && sph.radius > radius / 4) { g = clip(g, o.matrixWorld, p); if (!g) return; }
        let n = o.isInstancedMesh ? o.count : 1, im = null;
        if (o.isInstancedMesh) {                                 // and an instanced one down to its instances near the camera
          im = []; const mw = new THREE.Matrix4(), ib = g.boundingBox || (g.computeBoundingBox(), g.boundingBox), ctr = ib.getCenter(new THREE.Vector3());
          for (let i = 0; i < o.count; i++) {
            o.getMatrixAt(i, mw); mw.premultiply(o.matrixWorld); v.copy(ctr).applyMatrix4(mw);
            if (Math.hypot(v.x - p.x, v.z - p.z) < radius || v.y > skyline) im.push(i);
          }
          if (!im.length) return; n = im.length;
        }
        const plain = (mt) => { if (textures) return mt; if (!bare.has(mt)) { const c = mt.clone(); for (const k of TEX) c[k] = null; bare.set(mt, c); } return bare.get(mt); };
        const mat = Array.isArray(o.material) ? o.material.map(plain) : plain(o.material);
        const m = o.isInstancedMesh ? new THREE.InstancedMesh(g, mat, n) : new THREE.Mesh(g, mat);
        if (o.isInstancedMesh) {
          const mi = new THREE.Matrix4(), ci = new THREE.Color();
          im.forEach((i, j) => { o.getMatrixAt(i, mi); m.setMatrixAt(j, mi); if (o.instanceColor) { o.getColorAt(i, ci); m.setColorAt(j, ci); } });
          counts.instanced++;
        }
        m.name = o.name || o.parent?.name || "";
        m.matrixAutoUpdate = false; m.matrix.copy(o.matrixWorld); m.matrix.elements[12] -= p.x; m.matrix.elements[14] -= p.z;
        root.add(m); counts.meshes++; if (tall) counts.skyline++;
        if (!seen.has(g)) { seen.add(g); for (const a of Object.values(g.attributes)) counts.mb += (a.array?.byteLength || 0) / 1e6; if (g.index) counts.mb += g.index.array.byteLength / 1e6; }
        for (const mt of mats) for (const k of TEX) if (mt[k]?.isTexture) counts.textures.add(mt[k].uuid);
        counts.triangles += ((g.index ? g.index.count : g.attributes.position.count) / 3) * n;
      });
      return { ...where, camera: [0, +p.y.toFixed(3), 0], origin: [+p.x.toFixed(3), 0, +p.z.toFixed(3)], radius, skyline,
        sunDir: SUN_DIR.toArray().map((x) => +x.toFixed(5)), faces: CUBE_FACES,
        haze: { color: "#" + scene.fog.color.getHexString(), density: scene.fog.density } };
    });
    root.updateMatrixWorld(true);
    const glb = dry ? null : await new GLTFExporter().parseAsync(root, { binary: true, maxTextureSize: 2048 });
    return { glb, meta: { ...meta, counts: { ...counts, mb: Math.round(counts.mb), textures: counts.textures.size } } };
  }
  // What the web page needs (tools/export-web.mjs), in lon/lat and film seconds: the stops and the story cards; the train
  // (its cab) every `step` s from `from` to `to`, as [t, lon, lat, bearing, d, air] (air: 0 in the cab's view, 1 in a shot
  // from outside); and the alignment every 10 m, with the tunnel's portals as distances along it.
  function webData(from, to, step = 0.25) {
    const track = [];
    for (let i = 0; from + i * step <= to + 1e-6; i++) {
      const t = from + i * step, d = distAt(t), a = at(d, sideAt(d));
      track.push([+t.toFixed(2), ...toLonLat(a.p), bearingOf(a.tan), Math.round(d), +airWeight(t).toFixed(2)]);
    }
    const route = [];
    for (let d = 0; d < LENGTH; d += 10) route.push(toLonLat(at(d).p));
    route.push(toLonLat(at(LENGTH).p));
    return {
      from, to, step, length: LENGTH, portals: [PORTAL, PORTAL2], routeStep: 10, route, track,
      stops: stopPhases.map((q) => ({ name: q.station.name, t: +q.t0.toFixed(2), dwell: +q.T.toFixed(2), d: Math.round(q.station.stop), lonlat: toLonLat(at(q.station.stop).p) })),
      story: STORY.map((c) => ({ ...c, from: +c.from.toFixed(2), to: +c.to.toFixed(2) })),
      shots: SHOTS.map((s) => ({ from: +s.from.toFixed(2), to: +s.to.toFixed(2) })),
      hero: { pullFrom: +PULL_FROM.toFixed(2), pullTo: +PULL_TO.toFixed(2), end: +HERO_END.toFixed(2) },
    };
  }
  // for tools (tools/scene-lint.mjs): the scene, the people standing at stations, the alignment, the stations
  // (our two tracks: in the tunnel only the train's outline is checked, as its walls stand closer than a surface track's 8 ft)
  for (const k of [0, 1]) for (const [a, b, under] of [[S0, PORTAL], [PORTAL, PORTAL2, true], [PORTAL2, LENGTH]]) lintPaths.push({ name: `our ${k ? "east" : "west"} track${under ? " (tunnel)" : ""}`, lowWidth: 2.9, ...(under ? { clearance: 0 } : {}),
    points: Array.from({ length: Math.floor((b - a) / 5) + 1 }, (_, i) => [...at(a + i * 5, railAt(k, a + i * 5)).p.toArray(), bankAt(a + i * 5)]) });
  const debug = { THREE, scene, renderer, paths: lintPaths, wires: lintWires, wireEnds: [(p) => p.z > 10300, [-428.7, 5.7, -384, 20]], roads: (city?.roads || []).filter((r) => r.w > 5).map((r, i) => ({ name: r.n || `road ${i}`, width: r.w, points: Array.from({ length: r.p.length / 2 }, (_, k) => [r.p[k * 2], 0.05, r.p[k * 2 + 1]]) })), origin: city?.origin ?? null, peopleSpots, at, sky, previewCam, stations: ALL.map((S) => ({ name: S.name, d: S.d, stop: S.stop, mezzPlan: S.mezzPlan || null })) };
  return { scene, debug, render, preview, view, platform, cube, sceneGlb, webData, duration: DURATION, info: { get bar() { return CALLS.map((S) => +((S.stop - START) / (END - START)).toFixed(4)); }, get nearTrees() { const p = at(HC.stop + 60).p, o = []; for (const [, l] of LINE_LENS) for (const q of l) if (Math.hypot(q.x - p.x, q.z - p.z) < 60) o.push([q.x, q.z, q.h, q.r, q.c]); return { line: o, own: ownSpots.length }; }, get lastCam() { render(DURATION - 0.5); camera.updateMatrixWorld(true); return { p: camera.getWorldPosition(new THREE.Vector3()).toArray(), q: camera.getWorldQuaternion(new THREE.Quaternion()).toArray(), fov: camera.fov, tie: at(Math.round((HC.stop + 12) / TIE_EVERY) * TIE_EVERY, sideAt(HC.stop + 12), 0).p.toArray() }; }, get upLine() { const q = []; for (let d = CLY.stop - 150; d <= LENGTH; d += 5) { const p = at(d, 0).p; q.push([d, p.x, p.z, sideAt(d), otherAt(d), p.y, EMB(d)].map((v) => +v.toFixed(2))); } return { line: q, stations: ALL.filter((S) => S.stop > CLY.stop - 200).map((S) => [S.name, S.platFrom, S.platTo]) }; }, get main63() { return { north: main63.south(), here: main63.here() }; }, get plain() { return plainNear(); }, get trees() { return ownSpots.map((q) => [q.x, q.z, q.h, q.r, q.c].map((v) => +v.toFixed(2))); }, LENGTH, PORTAL, PORTAL2, chMezz: CH.mezzLifts ? { lifts: CH.mezzLifts, ...CH.mezzPlan } : null, speedup: SPEEDUP, ride: RIDE, clock: [clockAt(0), clockAt(RIDE)], stopTimes: phases.filter((ph) => ph.station).map((ph) => +ph.t0.toFixed(3)), stopDs: CALLS.map((S) => +S.stop.toFixed(2)), cards: STORY.map((c) => [+c.from.toFixed(1), +c.to.toFixed(1), c.kicker || "end"]), opening: Array.from({ length: 21 }, (_, i) => chasePose(i / 10)), lastEye: at(HC.stop).p.toArray().map((v) => +v.toFixed(2)), duration: DURATION, peakMph: phases.filter((ph) => ph.run).map((ph) => +(ph.run.peak * 2.23694).toFixed(1)), runSeconds: phases.filter((ph) => ph.run).map((ph) => Math.round(ph.run.T)),
    curves: curveLimits.map((q) => ({ from: Math.round(q.from), to: Math.round(q.to), radius: Math.round(q.radius), mph: +q.mph.toFixed(1) })), overhead: [SHOTS[0].from, SHOTS[0].to], shots: SHOTS.map((q) => [q.from, Math.min(q.to, DURATION), !!q.dark]), meet: MEET_T, tunnel: [timeAtDist(PORTAL), timeAtDist(PORTAL2)], river: [RIVER.from, RIVER.to],   // (shots' dark: the one in the tunnel)
    mph: Array.from({ length: Math.ceil(DURATION * 10) }, (_, i) => +(realSpeedAt(i / 10) * 2.23694).toFixed(1)),   // every 0.1 s, for the sound of the train
    spots: Object.fromEntries([["lakeside", [-87.612514, 41.852671]], ["addison", BROWN_ADDISON[0][0]]].map(([k, [lon, lat]]) => {
      const x = (lon - city.origin[0]) * 111320 * Math.cos(city.origin[1] * Math.PI / 180), z = (city.origin[1] - lat) * 111070, d = planD({ x, z });
      const a = at(d, 0, 0).p, b = at(d + 1, 0, 0).p, r = at(d, 1, 0).p;      // the side +1 direction, to read lat's sign
      return [k, [Math.round(d), +((x - a.x) * (r.x - a.x) + (z - a.z) * (r.z - a.z)).toFixed(1)]];
    })),
    streets: STREET_X.map((x) => [x.n, Math.round(x.d), +x.t.toFixed(2), x.over ? "over" : "under"]), pois: POIS, pullTo: +PULL_TO.toFixed(2),
    dwell: DWELL, cover: COVER, gaps: GAPS, overs: OVERS.map((o) => [o.name, o.d]), calls: CALLS.map((S) => [S.name, S.d]), bridge: [BRIDGE.d0, BRIDGE.d1], upnwEnd: UPNW_END, junction: { join: JOIN_D, ogilvie: OGE, freightEnd: LOW.END, north: northFrom, off: OFF }, rampStart: RAMP_START, rampEnd: RAMP_END, banked: (() => { const r = []; let from = null; bankTable.forEach((v, i) => { const on = Math.abs(v) > 0.004; if (on && from === null) from = i; if (!on && from !== null) { r.push([from * BANK_STEP, i * BANK_STEP, +Math.max(...bankTable.slice(from, i).map(Math.abs)).toFixed(3), Math.sign(bankTable[from + 1])]); from = null; } }); return r; })(),
    stations: CALLS.map((S) => ({ name: S.name, d: S.d, off: S.best, platFrom: S.platFrom, platTo: S.platTo, stop: S.stop })),
    train: { nose: NOSE, length: TRAIN_LONG, cars: TRAIN_CONSIST.map((c) => c.len), battery: BATTERY, wireEnd: WIRE_END, panDown: PAN_DOWN, bridge: [BRIDGE.d0, BRIDGE.d1] },   // (the cab's eye is `stop`; tools/web-panos.sh finds the last car from these)
    arrivals: phases.filter((ph) => ph.station).map((ph) => ({ name: ph.station.name, t: ph.t0, dwell: ph.T, ...(ph.final ? { final: true } : {}) })), wholeRide: WHOLE_RIDE } };
}
