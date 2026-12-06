[out:json][timeout:60];
(
  way["building"](41.8460,-87.6250,41.8580,-87.6070);
  relation["building"](41.8460,-87.6250,41.8580,-87.6070);
  way["building:part"](41.8460,-87.6250,41.8580,-87.6070);
  way["railway"~"rail|platform"](41.8460,-87.6250,41.8580,-87.6070);
  way["public_transport"="platform"](41.8460,-87.6250,41.8580,-87.6070);
);
out tags geom;
