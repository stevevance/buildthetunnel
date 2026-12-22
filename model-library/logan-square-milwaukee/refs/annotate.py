#!/usr/bin/env python3
"""Adds what was read from photos and records to measurements.json. Run after measure.py. Usage: python3 -I annotate.py measurements.json"""
import json,sys
f=sys.argv[1]; d=json.load(open(f))
A={ # way: model, include, floors, year, architect, materials/colors, coverage front/side/rear/roof
163892703:('grace-furniture-row','yes',5,1914,'J. H. Duneford','red brick front in a cream terra cotta frame, terra cotta ground floor with 3 big bays; dark steel-braced southeast wall; tan common brick elsewhere; steel sign frame on roof','good/good/good/good'),
163892735:('grace-furniture-row','yes',3,None,None,'brown-red patterned brick, cream terra cotta trim with diamonds, 2 bays; tan brick rear','good/hidden/fair/good'),
163892777:('grace-furniture-row','yes',3,None,None,'gray stone front, paired white windows, plain parapet panel; tan brick rear with fire escape','good/hidden/good/good'),
163892792:('grace-furniture-row','yes',2,None,None,'tan-yellow brick, one wide upper window, dark shopfront','good/hidden/poor/good'),
163892811:('grace-furniture-row','yes',2,None,None,'dark red-brown brick, wide upper window band, stone parapet trim, dark shopfront','good/hidden/poor/good'),
163892832:('grace-furniture-row','yes',3,None,None,'dark red brick, 3 upper windows, raised stone-trimmed parapet with a diamond','good/fair/poor/good'),
163892867:('grace-furniture-row','yes',1,None,None,'dark one-story shopfront, white roof','fair/hidden/poor/good'),
163900041:('grace-furniture-row','yes, plain',1,None,None,'small alley building, plain','none/none/poor/good'),
163897838:('grace-furniture-row','yes, plain',1,None,None,'small rear building, plain','none/none/poor/good'),
163892883:('logan-theatre','yes',3,1915,'Walter W. Ahlschlager','red-brown brick, cream terra cotta strips, curved gable over the lobby, herringbone brick panels, marquee; tan brick sides; bowstring-truss auditorium at the back','good/fair/poor/good'),
163892975:('la-placita-station','yes',1,None,None,'flat roof, bright blue fascia, off-white soffit and posts, stained gravel top','good on all sides'),
1508643374:('la-placita-station','yes',1,None,None,'glass and pale metal framed stair and escalator enclosure','good on all sides'),
1110335656:('la-placita-station','yes',1,None,None,'white elevator housing with ribbed roof edge at the south end','good on all sides'),
163892671:('la-placita-station','yes',1,None,None,'west entrance: glass walls, blue fascia with white band','good/poor/none/good'),
1175512983:('la-placita-station','as a bus shelter',None,None,None,'City bus shelter, glass and dark metal; no LiDAR return','fair'),
163892654:('la-placita-buildings','yes',3,None,None,'orange-buff brick, bay windows, pale stone trim, cornice with garlands, dark shopfront','good/good/fair/good'),
163892771:('la-placita-buildings','yes',3,None,None,'orange-buff brick, two bay-window wings around a narrow court; tan side wall','good/good/fair/good'),
163892840:('la-placita-buildings','yes',2,1896,None,'tan and pink-buff brick, corner bay window, dark shopfront; tan side wall (mural on it)','good/good/poor/good'),
163892874:('la-placita-buildings','yes',2,None,None,'orange-buff brick, full-height angled bay, dark red cornice, front steps','good/fair/poor/good'),
163892903:('la-placita-buildings','yes',2,1905,None,'refaced front: dark gray brick, pale stone bands, tan panels','good/fair/poor/good'),
163892923:('la-placita-buildings','yes',2,None,None,'yellow-tan brick, curved parapet, black shopfront','good/fair/poor/good'),
163892952:('la-placita-buildings','yes',2,1901,None,'orange-red brick, stepped gable with a round medallion, pale quoins','good/hidden/poor/good'),
163892970:('la-placita-buildings','yes',4,1929,None,'tan brick with cream terra cotta strips and battlement parapet, 2 shops and a center door','good/fair/fair/good'),
163893009:('la-placita-buildings','yes',2,1905,None,'red brick, 2 upper windows, wide shop window','good/fair/poor/good'),
163893027:('la-placita-buildings','yes',2,None,None,'white-painted brick above dark gray-blue, striped awnings; busy roof','good/good/poor/good'),
163893057:('none','doubtful, leave out',2,2006,None,'white walls, black windows; across Schubert Ave','good/good/none/good'),
163892908:('none','doubtful, user decides',2,1915,None,'tan brick corner building and a barrel-roofed one with a mural; across the new Kedzie Ave from the station','good/good/fair/good'),
163892942:('none','leave out',2,1900,None,'north side of Milwaukee Ave','fair')}
for b in d['buildings']:
    m,i,fl,y,ar,mt,cv=A[b['osm_way']]; b.update(model=m,include=i,floors_seen=fl,year=y,architect=ar,materials=mt,coverage_front_side_rear_roof=cv)
    b['street_front_edges_m']=[e['len'] for e in b['edges'] if e['len']>3 and ((120<e['bearing']%180<145) if 'Milwaukee' in b['name'] else (e['bearing']%180<8 or e['bearing']%180>172))]
    print(b['name'],b['street_front_edges_m'])
d['curbs_read_by_eye_from_cook_2025_aerial_xy']=dict(accuracy_m=0.8,note='north corner and Milwaukee edge were unfinished in that aerial',plaza_west_curb=[[42.3,32.2],[42.3,14.3],[40.7,2.3],[29.5,-14.8],[39.9,-29.8]],station_island_east_curb_x=32.5,station_island_south_end=[26.5,-5.9],red_bus_lane=dict(west=32.5,east=36.4,north=45,south=2.4))
json.dump(d,open(f,'w'),indent=0)
