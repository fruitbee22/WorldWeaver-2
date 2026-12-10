export const locations={farm:{name:"Farm",routes:{road:10}},road:{name:"Hollowbrook road",routes:{farm:10,village:15}},village:{name:"Market plaza",routes:{road:15}},residential:{name:"Residential quarter",routes:{}},park:{name:"Community park",routes:{}}};
for(let i=1;i<=3;i++)locations["mine"+i]={name:"Mine · Floor "+i,routes:{}};

locations.barn={name:"Barn",routes:{}};locations.coop={name:"Chicken coop",routes:{}};
