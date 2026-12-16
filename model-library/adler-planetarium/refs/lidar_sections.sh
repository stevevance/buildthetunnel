#!/bin/sh
# Two sections through the Adler's dome (centre of OSM way 686342956, -87.60680, 41.86636), 2022 LiDAR, 2 m step.
S=~/.claude/skills/cook-county-lidar/scripts/lidar_profile.py
D=$(dirname "$0")
python3 $S --line="-87.6084,41.86636;-87.6054,41.86636" --step 2 --out $D/lidar-ew.csv > $D/lidar-ew.txt
python3 $S --line="-87.60680,41.8650;-87.60680,41.8678" --step 2 --out $D/lidar-ns.csv > $D/lidar-ns.txt
