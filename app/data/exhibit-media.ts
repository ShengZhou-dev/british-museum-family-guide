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
};
