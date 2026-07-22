export type ExhibitImage = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  sourceUrl: string;
};

const localImage = (id: string) => `./exhibits/${id}.jpg`;

export const exhibitMedia: Record<string, ExhibitImage> = {
  "great-court": {
    src: localImage("great-court"), alt: "大英博物馆大中庭与玻璃穹顶", credit: "Magpieturtle", license: "CC BY 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Interior_of_the_British_museum.jpg",
  },
  "rosetta-stone": {
    src: localImage("rosetta-stone"), alt: "大英博物馆展出的罗塞塔石碑", credit: "Hans Hillewaert", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rosetta_Stone.JPG",
  },
  "ramesses-ii": {
    src: localImage("ramesses-ii"), alt: "拉美西斯二世巨型头像", credit: "Szilas", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Colossal_bust_of_Ramesses_II_in_the_British_Museum.jpg",
  },
  "black-obelisk": {
    src: localImage("black-obelisk"), alt: "沙尔马那塞尔三世黑色方尖碑", credit: "Gary Todd", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Neo-Assyrian_Black_Limestone_Obelisk_of_Shalmaneser_III,_Nimrud,_825_BC.jpg",
  },
  "lion-hunt": {
    src: localImage("lion-hunt"), alt: "亚述巴尼拔猎狮浮雕局部", credit: "Osama Shukir Muhammed Amin", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Assyrian_king_Ashurbanipal,_detail_of_a_lion-hunt_scene_from_Ninevah,_Iraq._British_Museum,_London.jpg",
  },
  "shiva-nataraja": {
    src: localImage("shiva-nataraja"), alt: "大英博物馆的湿婆舞王铜像", credit: "Sanjay ach", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lord_Shiva_Nataraja_at_the_British_Museum.jpg",
  },
  "tang-tomb-figures": {
    src: localImage("tang-tomb-figures"), alt: "大英博物馆展出的唐代墓葬俑", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chinese_Tang_tomb_figures,_British_Museum_4.jpg",
  },
  "admonitions-scroll": {
    src: localImage("admonitions-scroll"), alt: "《女史箴图》第五场景局部", credit: "顾恺之（传）", license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Admonitions_Scroll_Scene_5.jpg",
  },
  "nereid-monument": {
    src: localImage("nereid-monument"), alt: "大英博物馆内的涅瑞伊得斯纪念碑", credit: "APK", license: "CC BY 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nereid_Monument,_British_Museum_-_1.jpg",
  },
  "parthenon": {
    src: localImage("parthenon"), alt: "大英博物馆展出的帕特农神庙雕塑", credit: "Carole Raddato", license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_Parthenon_sculptures,_British_Museum_(14063376069).jpg",
  },
  "portland-vase": {
    src: localImage("portland-vase"), alt: "深蓝色玻璃制波特兰花瓶", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Portland_Vase_3.jpg",
  },
  "lewis-chessmen": {
    src: localImage("lewis-chessmen"), alt: "大英博物馆展出的刘易斯棋子", credit: "Paul Hudson", license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_(48931019038).jpg",
  },
  "sutton-hoo": {
    src: localImage("sutton-hoo"), alt: "萨顿胡船葬出土的原始头盔", credit: "Michel wal", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Original_Sutton_Hoo_Helmet.jpg",
  },
  "mold-gold-cape": {
    src: localImage("mold-gold-cape"), alt: "青铜时代的莫尔德黄金斗篷", credit: "Andreas Praefcke", license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mold_cape_British_Museum_img01.jpg",
  },
  "astrolabe": {
    src: localImage("astrolabe"), alt: "大英博物馆的中世纪希伯来星盘", credit: "BabelStone", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Hebrew_astrolabe.jpg",
  },
  "cyrus-cylinder": {
    src: localImage("cyrus-cylinder"), alt: "刻有楔形文字的居鲁士圆柱", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cyrus_Cylinder.jpg",
  },
  "royal-game-ur": {
    src: localImage("royal-game-ur"), alt: "镶嵌贝壳图案的乌尔王室棋盘", credit: "BabelStone", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Royal_Game_of_Ur.jpg",
  },
  "standard-of-ur": {
    src: localImage("standard-of-ur"), alt: "乌尔军旗和平面镶嵌画", credit: "LeastCommonAncestor", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Standard_of_Ur_-_Peace.jpg",
  },
  "flood-tablet": {
    src: localImage("flood-tablet"), alt: "记载洪水故事的楔形文字泥板", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Flood_Tablet_1.jpg",
  },
  "oxus-treasure": {
    src: localImage("oxus-treasure"), alt: "奥克瑟斯宝藏中的阿契美尼德金器", credit: "Szilas", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Oxus_treasure_-_gold_vessels.jpg",
  },
  "hunefer-book-dead": {
    src: localImage("hunefer-book-dead"), alt: "《胡内弗亡灵书》心脏称量场景", credit: "Jon Bodsworth", license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:BD_Hunefer.jpg",
  },
  "gebelain-man": {
    src: localImage("gebelain-man"), alt: "大英博物馆的盖博莱恩史前自然木乃伊", credit: "Fæ", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gebelein_predynastic_mummy_British_Museum_EA_32751.jpg",
  },
  "mummy-katebet": {
    src: localImage("mummy-katebet"), alt: "阿蒙歌者卡特贝特的木乃伊", credit: "Bram Souffreau", license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mummy_of_Katebet,_British_Museum.jpg",
  },
  "hoa-hakananai-a": {
    src: localImage("hoa-hakananai-a"), alt: "拉帕努伊石像 Hoa Hakananai'a", credit: "APK", license: "CC BY 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Hoa_Hakananai%27a_-_British_Museum.jpg",
  },
  "benin-bronzes": {
    src: localImage("benin-bronzes"), alt: "大英博物馆展出的贝宁王国黄铜浮雕板", credit: "Andreas Praefcke", license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Cast_brass_plaques_from_Benin_City_at_British_Museum.jpg",
  },
  "double-headed-serpent": {
    src: localImage("double-headed-serpent"), alt: "绿松石马赛克双头蛇", credit: "Sara Branch", license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Double_Headed_Turquoise_Serpent.jpg",
  },
  "holy-thorn-reliquary": {
    src: localImage("holy-thorn-reliquary"), alt: "金色珐琅圣荆棘圣物匣", credit: "Johnbod", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Holy_Thorn_Reliquary.jpg",
  },
  "david-vases": {
    src: localImage("david-vases"), alt: "成对陈列的大维德青花瓷瓶", credit: "Szilas", license: "Public domain",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:The_David_Vases.jpg",
  },
  "korean-moon-jar": {
    src: localImage("korean-moon-jar"), alt: "朝鲜王朝白瓷月亮罐", credit: "Ismoon", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Moon_jar._18thC.Joseon_Dynasty.British_Museum.jpg",
  },
  "samurai-armour": {
    src: localImage("samurai-armour"), alt: "大英博物馆展出的毛利家族武士盔甲", credit: "14GTR", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Suit_of_Mori_family_Samurai_armour,_British_Museum_01.jpg",
  },
  "olduvai-handaxe": {
    src: localImage("olduvai-handaxe"), alt: "大英博物馆展出的奥杜威手斧", credit: "BabelStone", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Olduvai_handaxe.jpg",
  },
  "gayer-anderson-cat": {
    src: localImage("gayer-anderson-cat"), alt: "端坐的盖尔–安德森青铜猫", credit: "Peter D. Tillman", license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gayer-Anderson_Cat,_British_Museum.jpg",
  },
  "winged-bull": {
    src: localImage("winged-bull"), alt: "大英博物馆的亚述人首翼牛守护神", credit: "Txllxt TxllxT", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:London_-_Great_Russell_Street_-_British_Museum_-_Colossal_statues_of_winged_human-headed_bulls_from_the_North-West_Palace_of_Ashurnasirpal_II,_Nimrud_859BC.jpg",
  },
  "lachish-reliefs": {
    src: localImage("lachish-reliefs"), alt: "拉吉围城浮雕中的攻城与俘虏场景", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lachish_Relief,_British_Museum_3.jpg",
  },
  "sophilos-dinos": {
    src: localImage("sophilos-dinos"), alt: "索菲洛斯陶盆上的婚礼队伍与动物纹带", credit: "ArchaiOptix", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sophilos_-_ABV_40_16bis_-_wedding_of_Peleus_and_Thetis_-_animal_friezes_-_London_BM_1971-1101-1_-_11.jpg",
  },
  "discobolus": {
    src: localImage("discobolus"), alt: "大英博物馆的汤利掷铁饼者雕像", credit: "Valerio Perticone", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Discobulus.jpg",
  },
  "mausoleum-halicarnassus": {
    src: localImage("mausoleum-halicarnassus"), alt: "哈利卡纳苏斯陵墓的巨型雕塑", credit: "Carole Raddato", license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mausoleum_at_Halicarnassus,_British_Museum_(8245644642).jpg",
  },
  "ife-head": {
    src: localImage("ife-head"), alt: "伊费王者铜合金头像", credit: "Vassil", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Room_25_Head_of_a_king_Ife_17022019_5147.jpg",
  },
  "tree-of-life": {
    src: localImage("tree-of-life"), alt: "由退役枪械制作的莫桑比克生命之树", credit: "Jean-Pierre Dalbéra", license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:L%27Arbre_de_vie_(British_Museum)_(8721976885).jpg",
  },
  "akan-drum": {
    src: localImage("akan-drum"), alt: "在西非制作、在弗吉尼亚收藏的阿坎鼓", credit: "Johnbod", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Brit_Mus_13sept10_brooches_etc_062.jpg",
  },
  "yaxchilan-lintel": {
    src: localImage("yaxchilan-lintel"), alt: "亚奇兰24号门楣上的王室放血仪式", credit: "Michel wal", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Yaxchilan_Lintel_24.jpg",
  },
  "xipe-totec-mask": {
    src: localImage("xipe-totec-mask"), alt: "希佩·托特克双层面孔石面具", credit: "Smuconlaw", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Deity_mask_of_Xipe_Totec_(c_1400%E2%80%931521,_Mexico)_from_the_British_Museum_collection,_National_Museum_of_Singapore_-_20160214.jpg",
  },
  "amaravati-sculptures": {
    src: localImage("amaravati-sculptures"), alt: "阿玛拉瓦蒂大佛塔的白色石雕板", credit: "14GTR", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Dome_slab_from_Amaravati,_British_Museum_02.jpg",
  },
  "gandhara-buddha": {
    src: localImage("gandhara-buddha"), alt: "犍陀罗灰色片岩坐佛", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Seated_Buddha,_British_Museum_1.jpg",
  },
  "indus-seal": {
    src: localImage("indus-seal"), alt: "刻有独角兽般动物与短文字的印度河印章", credit: "Geni", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:AHOTW_Indus_stamp-seal_cropped.jpg",
  },
  "pieces-of-eight": {
    src: localImage("pieces-of-eight"), alt: "一枚西班牙八里亚尔银币的正反面", credit: "Oxfordshire County Council / Anni Byard", license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Post-medieval_coin,_Eight_Real_piece_-_Spanish_dollar_(FindID_474867).jpg",
  },
  "mechanical-galleon": {
    src: localImage("mechanical-galleon"), alt: "鎏金机械帆船钟与船上人物", credit: "David Biggins", license: "CC BY-SA 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ship_Clock_at_British_Museum.jpg",
  },
  "lycurgus-cup": {
    src: localImage("lycurgus-cup"), alt: "会随光线由绿色变为红色的莱库古斯杯", credit: "Vassil", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_The_Lycurgus_Cup_07_15022019_4359.jpg",
  },
  "jade-terrapin": {
    src: localImage("jade-terrapin"), alt: "大英博物馆的印度玉龟", credit: "Szilas", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jade_terrapin_in_the_British_Museum.jpg",
  },
  "hinton-st-mary-mosaic": {
    src: localImage("hinton-st-mary-mosaic"), alt: "欣顿圣玛丽马赛克中央的青年头像", credit: "JMiall", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Roundel_mosaic_christ_hinton_st_mary_british_museum_edit.JPG",
  },
  "mildenhall-dish": {
    src: localImage("mildenhall-dish"), alt: "米尔登霍尔宝藏中的大银盘", credit: "JMiall", license: "CC BY-SA 3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mildenhall_treasure_great_dish_british_museum.JPG",
  },
  "basse-yutz-flagons": {
    src: localImage("basse-yutz-flagons"), alt: "饰有鸭形壶嘴和红珊瑚的巴斯–于茨酒壶", credit: "BabelStone", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Basse_Yutz_flagons.jpg",
  },
  "lindow-man": {
    src: localImage("lindow-man"), alt: "由泥炭沼泽保存的林多人", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lindow_Man_1.jpg",
  },
  "ain-sakhri-lovers": {
    src: localImage("ain-sakhri-lovers"), alt: "两人相拥轮廓的艾因萨赫里史前雕像", credit: "Joyofmuseums", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ain_Sakhri_Lovers_-_British_Museum_-_Joy_of_Museums.jpg",
  },
  "queen-of-night": {
    src: localImage("queen-of-night"), alt: "有翼、鸟爪并立于狮上的夜之女王浮雕", credit: "BabelStone", license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:British_Museum_Queen_of_the_Night.jpg",
  },
  "nebamun-paintings": {
    src: localImage("nebamun-paintings"), alt: "内巴蒙墓室壁画中的沼泽狩猎场面", credit: "SpeakingArch", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fowling_in_the_marshes,_fragment_of_wall_painting_from_the_Tomb_of_Nebamun,_1350_BCE,_18th_Dynasty._Thebes,_Upper_Egypt,_British_Museum,_London.jpg",
  },
  "mummified-cat": {
    src: localImage("mummified-cat"), alt: "大英博物馆展出的古埃及猫木乃伊", credit: "Paul Hudson", license: "CC BY 2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mummified_cat_(2081405917).jpg",
  },
  "sphinx-taharqo": {
    src: localImage("sphinx-taharqo"), alt: "库施国王塔哈尔卡的花岗岩狮身人面像", credit: "Prioryman", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sphinx_of_Taharqo.jpg",
  },
  "warren-cup": {
    src: localImage("warren-cup"), alt: "沃伦银杯及其高浮雕装饰", credit: "Mike Peel", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Warren_Cup_2.jpg",
  },
  "ru-ware-bowl": {
    src: localImage("ru-ware-bowl"), alt: "珀西瓦尔·大维德收藏中的北宋汝窑青瓷", credit: "Johnbod", license: "CC BY-SA 4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ru_ware,_Percival_David_Collection_DSCF3047.jpg",
  },
};
