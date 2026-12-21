/*
  The family tree on the home page.
  To add or change someone, edit the PEOPLE list below and reload the page.

  Each person can have:
    id        a short, unique word with no spaces; other people point to it
    name      the name shown on the tree
    also      another name, shown smaller under it
    years     shown under their name in the side panel
    relation  how they are related to Guka
    about     a line or two about them
    quote     a line from Without Fear or Favour, shown in the side panel
    parents   the ids of their parents
    partners  the ids of anyone to show beside them as their partner

  A new grandchild needs one line in PEOPLE, with their Kikuyu name, such as
    {id:"name_parent", name:"Name", relation:"Guka's grandchild", parents:["gathuo"]},
  and their id added to the "Grandchildren" row of GENERATIONS at the bottom.
  The id just has to be unique: the name and the parent's id together keep it so.
*/

const PEOPLE = [
  {id:"mukuha", name:"Mukuha", years:"Born about 1800", relation:"Guka's great-grandfather",
   about:"He moved the family from Murang'a to Nyeri “simply because some birds (Magogo-Crows) had been making noises in the trees around his home.” He swore never again to sacrifice to the devil, and the clan keeps that rule today. Guka dedicated Dare to Stand Alone to him."},
  {id:"muhara", name:"Muhara", years:"Born about 1850", relation:"Guka's grandfather", parents:["mukuha"], partners:["wanjugu0"],
   about:"When he was born his mother died, and the baby was left in the bush with her body. “But somehow the hyenas would not eat the baby.” Another mother, nursing a baby of her own, took him in."},
  {id:"wanjugu0", name:"Wanjugu", relation:"Guka's grandmother", partners:["muhara"],
   about:"Muhara's wife, and the mother of Guka's father, Gathuo."},
  {id:"gathuo0", name:"Gathuo", also:"also called Kirori", years:"About 1880 – 1982", relation:"Guka's father", parents:["muhara","wanjugu0"], partners:["wangari0"],
   about:"A hard worker who walked to Maasai land near Ngong with loads of red ochre to barter for livestock. He had three wives. He died at Guka's home in 1982, aged 102, as he had wished.",
   quote:"When the sun rose he used to say it was God who had woken up."},
  {id:"wangari0", name:"Wangari", also:"Kabaya", years:"About 1898 – 1999", relation:"Guka's mother", partners:["gathuo0"],
   about:"Gathuo's wife and the mother of seven children, Guka the third of her sons. She lived with Guka in her last years and died in 1999, aged 101."},

  {id:"wagana", name:"Wagana", also:"Gikuhi", relation:"Guka's brother", parents:["gathuo0","wangari0"],
   about:"His mother's eldest son."},
  {id:"wanjugu1", name:"Wanjugu", relation:"Guka's sister", parents:["gathuo0","wangari0"],
   about:"She used to boast of having carried her baby brothers, back when nappies “had not reached our part of the world”. She died in 1998.",
   quote:"Wanjugu was the only relative who visited me during my six years at High School."},
  {id:"nyonji", name:"Nyonji", relation:"Guka's brother", parents:["gathuo0","wangari0"],
   about:"He died in May 2005."},
  {id:"mindo", name:"Duncan Mindo", also:"Guka", years:"Born 1939", relation:"Guka himself", parents:["gathuo0","wangari0"],
   about:"Herd boy, Alliance boy, State Counsel, advocate, church elder, farmer and writer. At school he changed his name from Kamindo to Mindo “for the simple reason that I did not want to sound a small person.”",
   quote:"Very soon there will be Mindos all over the place."},
  {id:"muciri", name:"Muciri", relation:"Guka's brother", parents:["gathuo0","wangari0"],
   about:"Born after Guka. “He was my follower and remained at home throughout his life.”"},
  {id:"marikio", name:"Marikio", relation:"Guka's brother", parents:["gathuo0","wangari0"],
   about:"One of Guka's younger brothers."},
  {id:"waigi", name:"Waigi", relation:"Guka's brother", parents:["gathuo0","wangari0"],
   about:"The youngest of Wangari's children.",
   quote:"Since Waigi left no family of his own, I hope I have immortalized him in these pages."},

  {id:"wanjiru", name:"Wanjiru", relation:"Guka's daughter", parents:["mindo"],
   about:"The eldest. On a church walk from Nakuru to Njoro she was the youngest walker and raised the most money, “mainly because I pledged a lot of money for her per mile thinking that she could not go very far.”"},
  {id:"gathuo", name:"Gathuo", relation:"Guka's son", parents:["mindo"],
   about:"Named after his grandfather, Gathuo. Four of the children have August birthdays, which were celebrated together with four cakes."},
  {id:"gatimu", name:"Gatimu", relation:"Guka's son", parents:["mindo"]},
  {id:"wambui", name:"Wambui", relation:"Guka's daughter", parents:["mindo"],
   about:"A pastor."},
  {id:"wanjugu2", name:"Wanjugu", relation:"Guka's daughter", parents:["mindo"],
   about:"Named after Guka's sister Wanjugu."},
  {id:"kirori", name:"Kirori", relation:"Guka's son", parents:["mindo"],
   about:"He shares a name with his grandfather Gathuo, who was also called Kirori."},
  {id:"wangari", name:"Wangari", relation:"Guka's daughter", parents:["mindo"],
   about:"She shares a name with her grandmother, Wangari."},

  /* Grandchildren go by their Kikuyu names only. */
  {id:"wangui_wanjiru", name:"Wangui", relation:"Guka's grandchild", parents:["wanjiru"]},
  {id:"wambui_wanjiru", name:"Wambui", relation:"Guka's grandchild", parents:["wanjiru"]},
  {id:"mindo_gathuo", name:"Mindo", relation:"Guka's grandchild", parents:["gathuo"]},
  {id:"gitonga_gathuo", name:"Gitonga", relation:"Guka's grandchild", parents:["gathuo"]},
  {id:"wanjiru_gatimu", name:"Wanjiru", relation:"Guka's grandchild", parents:["gatimu"]},
  {id:"wanjugu_gatimu", name:"Wanjugu", relation:"Guka's grandchild", parents:["gatimu"]},
  {id:"wanjiku_wambui", name:"Wanjiku", relation:"Guka's grandchild", parents:["wambui"]},
  {id:"tugi_wambui", name:"Tugi", relation:"Guka's grandchild", parents:["wambui"]},
  {id:"wairimu_wanjugu", name:"Wairimu", relation:"Guka's grandchild", parents:["wanjugu2"]},
  {id:"wanjiru_wanjugu", name:"Wanjiru", relation:"Guka's grandchild", parents:["wanjugu2"]},
  {id:"mindo_kirori", name:"Mindo Kirori", relation:"Guka's grandchild", parents:["kirori"]},
  {id:"mindo_wangari", name:"Mindo", relation:"Guka's grandchild", parents:["wangari"]}
];

/* The rows of the "Everyone" view, oldest first. */
const GENERATIONS = [
  ["Great-grandfather", ["mukuha"]],
  ["Grandparents", ["muhara","wanjugu0"]],
  ["Parents", ["gathuo0","wangari0"]],
  ["Guka, his sister and brothers", ["wagana","wanjugu1","nyonji","mindo","muciri","marikio","waigi"]],
  ["His children", ["wanjiru","gathuo","gatimu","wambui","wanjugu2","kirori","wangari"]],
  ["Grandchildren", ["wangui_wanjiru","wambui_wanjiru","mindo_gathuo","gitonga_gathuo","wanjiru_gatimu","wanjugu_gatimu","wanjiku_wambui","tugi_wambui","wairimu_wanjugu","wanjiru_wanjugu","mindo_kirori","mindo_wangari"]]
];
