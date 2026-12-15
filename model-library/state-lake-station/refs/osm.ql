[out:json][timeout:60];
(
  way["railway"~"subway|rail|platform"](41.8853,-87.6302,41.8862,-87.6260);
  way["public_transport"="platform"](41.8853,-87.6302,41.8862,-87.6260);
  way["building"~"train_station|roof|transportation"](41.8853,-87.6302,41.8862,-87.6260);
  way["highway"~"^(primary|secondary|tertiary)$"](41.8853,-87.6302,41.8862,-87.6260);
  node["railway"="subway_entrance"](41.8853,-87.6302,41.8862,-87.6260);
);
convert item ::=::,::geom=geom(),name=t["name"],railway=t["railway"],building=t["building"],highway=t["highway"],layer=t["layer"],level=t["level"];
out geom;
