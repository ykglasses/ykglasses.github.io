// ===== 产品数据（来源：Leo Huang 提供的作品集真实型号）=====
// 分类：sport=运动款 / sunglass=太阳镜款 / optical=光学商务款
//
// 【如何编辑】每行一个产品，改对应字段即可，其余不用动：
//   model       = 型号（如 "YK-C01"）
//   cat         = 分类（sport / sunglass / optical）
//   img         = 主图路径（在 assets/images/ 下）
//   nameZh/nameEn   = 中文名 / 英文名
//   descZh/descEn   = 一句话简介（中文/英文）
//   detailZh/detailEn = 详细描述（可选，点开详情弹窗显示，可写多句）
//   spec        = 规格参数（可选，数组，每条 {zh:"中文", en:"English"}）
//   gallery     = 细节图数组（可选，多张图，如 ["assets/images/p02.jpg","assets/images/p03.jpg"]）
//                 —— 第一张建议放主图，点开详情后可左右切换
const PRODUCTS = [
  { id: 18, model: "YK-C01",      cat: "sport",    img: "assets/images/yk-c01-main.jpg", nameZh: "骑行运动款", nameEn: "Cycling Sport",      descZh: "彩虹镀膜骑行运动款", descEn: "Iridescent cycling sports model",
    detailZh: "YK-C01 户外骑行款 AI 智能眼镜，彩虹镀膜彩色太阳镜片，UV400 防护。开放式音频，磁吸充电，适合骑行与日常佩戴。",
    detailEn: "YK-C01 outdoor cycling AI smart glasses with iridescent UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656B3", en: "Chipset: Bluetrum 5656B3" },
      { zh: "电池：150mAh，输入 5V 0.2A", en: "Battery: 150mAh, input 5V 0.2A" },
      { zh: "播放：6 小时 / 通话：5 小时", en: "Playback: 6h / Talk: 5h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：16.0×6.5×16.0cm，黑色", en: "Size: 16.0×6.5×16.0cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：38 RMB（EXW 出厂价）", en: "Ex-works price: RMB 38 (EXW)" }
    ],
    gallery: ["assets/images/yk-c01-main.jpg", "assets/images/yk-c01-detail.jpg", "assets/images/yk-c01-spec.png"]
  },
  { id: 1,  model: "YK-09绿色",      cat: "sport",    img: "assets/images/yk09-green-main.jpg", nameZh: "绿色镜片运动款", nameEn: "Green Lens Sport",   descZh: "蓝绿渐变镜片运动款", descEn: "Blue-green gradient sports model",
    detailZh: "YK09 户外款 AI 智能眼镜，蓝绿渐变彩色太阳镜片，UV400 防护。开放式音频，磁吸充电，适合运动骑行与日常佩戴。",
    detailEn: "YK09 outdoor-style AI smart glasses with blue-green gradient UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656B3", en: "Chipset: Bluetrum 5656B3" },
      { zh: "电池：150mAh，输入 5V 0.2A", en: "Battery: 150mAh, input 5V 0.2A" },
      { zh: "播放：6 小时 / 通话：5 小时", en: "Playback: 6h / Talk: 5h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：15.9×5.2×16.1cm，黑色", en: "Size: 15.9×5.2×16.1cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：38 RMB（EXW 出厂价）", en: "Ex-works price: RMB 38 (EXW)" }
    ],
    gallery: ["assets/images/yk09-green-main.jpg", "assets/images/yk09-spec.png", "assets/images/yk09-lifestyle.jpg"]
  },
  { id: 2,  model: "YK-09灰色",       cat: "sport",    img: "assets/images/p03.jpg", nameZh: "灰色镜片运动款", nameEn: "Gray Lens Sport",          descZh: "深灰镜片运动款", descEn: "Dark gray lens sports model",
    detailZh: "YK09 户外款 AI 智能眼镜，深灰太阳镜片，UV400 防护。开放式音频，磁吸充电，适合运动骑行与日常佩戴。",
    detailEn: "YK09 outdoor-style AI smart glasses with dark gray UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656B3", en: "Chipset: Bluetrum 5656B3" },
      { zh: "电池：150mAh，输入 5V 0.2A", en: "Battery: 150mAh, input 5V 0.2A" },
      { zh: "播放：6 小时 / 通话：5 小时", en: "Playback: 6h / Talk: 5h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：15.9×5.2×16.1cm，黑色", en: "Size: 15.9×5.2×16.1cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：38 RMB（EXW 出厂价）", en: "Ex-works price: RMB 38 (EXW)" }
    ],
    gallery: ["assets/images/p03.jpg", "assets/images/yk09-spec.png", "assets/images/yk09-lifestyle.jpg"]
  },
  { id: 6,  model: "YK-11 Black", cat: "optical",  img: "assets/images/p16.jpg", nameZh: "黑色半框光学镜", nameEn: "Black Half-Rim Optical",  descZh: "黑色半框光学镜", descEn: "Black half-rim optical",
    detailZh: "YK11-2025 光学商务款 AI 智能眼镜，黑色半框，PC 防蓝光镜片。开放式音频，磁吸充电，适合办公与日常佩戴。",
    detailEn: "YK11-2025 optical business-style AI smart glasses with black half-rim and PC blue-light-blocking lenses. Open-ear audio, magnetic charging, ideal for work and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：100mAh×2，输入 5V 0.2A", en: "Battery: 100mAh×2, input 5V 0.2A" },
      { zh: "播放：10 小时 / 通话：9 小时", en: "Playback: 10h / Talk: 9h" },
      { zh: "材质：ABS+PC，PC 镜片 / 防蓝光", en: "Material: ABS+PC, PC lens / blue-light blocking" },
      { zh: "尺寸：14.5×3.8×17.5cm，黑色", en: "Size: 14.5×3.8×17.5cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000 副，50 副/箱", en: "MOQ: 1000 pcs, 50 pcs/carton" },
      { zh: "出厂价：75 RMB（EXW 出厂价）", en: "Ex-works price: RMB 75 (EXW)" }
    ],
    gallery: ["assets/images/p16.jpg", "assets/images/yk11-spec.png", "assets/images/yk11-lifestyle.jpg"]
  },
  { id: 3,  model: "C02-2",       cat: "sport",    img: "assets/images/p04.jpg", nameZh: "白框彩虹镀膜款", nameEn: "White Frame Iridescent",  descZh: "白框彩虹镀膜镜片", descEn: "White frame rainbow coating",
    detailZh: "YK-C02 系列户外骑行款 AI 智能眼镜，白框彩虹镀膜彩色太阳镜片，UV400 防护。开放式音频，磁吸充电，适合骑行与日常佩戴。",
    detailEn: "YK-C02 series outdoor cycling AI smart glasses with white frame and iridescent UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：10 小时 / 通话：9 小时", en: "Playback: 10h / Talk: 9h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：16.0×6.5×16.0cm，黑色/白色", en: "Size: 16.0×6.5×16.0cm, black/white" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：63 RMB（EXW 出厂价）", en: "Ex-works price: RMB 63 (EXW)" }
    ],
    gallery: ["assets/images/p04.jpg", "assets/images/ykc02b-spec.png"]
  },
  { id: 4,  model: "C02-3",       cat: "sport",    img: "assets/images/p05.jpg", nameZh: "橙红镜片运动款", nameEn: "Orange-Red Sport",       descZh: "橙红镜片运动款", descEn: "Orange-red lens sport",
    detailZh: "YK-C02 系列户外骑行款 AI 智能眼镜，橙红彩色太阳镜片，UV400 防护。开放式音频，磁吸充电，适合骑行与日常佩戴。",
    detailEn: "YK-C02 series outdoor cycling AI smart glasses with orange-red UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：10 小时 / 通话：9 小时", en: "Playback: 10h / Talk: 9h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：16.0×6.5×16.0cm，黑色/白色", en: "Size: 16.0×6.5×16.0cm, black/white" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：63 RMB（EXW 出厂价）", en: "Ex-works price: RMB 63 (EXW)" }
    ],
    gallery: ["assets/images/p05.jpg", "assets/images/ykc02b-spec.png"]
  },
  { id: 5,  model: "C02-1",       cat: "sport",    img: "assets/images/p11.jpg", nameZh: "彩虹骑行款", nameEn: "Iridescent Cycling",     descZh: "彩虹镀膜骑行运动款", descEn: "Iridescent cycling sports model",
    detailZh: "YK-C02 系列户外骑行款 AI 智能眼镜，彩虹镀膜彩色太阳镜片，UV400 防护。开放式音频，磁吸充电，适合骑行与日常佩戴。",
    detailEn: "YK-C02 series outdoor cycling AI smart glasses with iridescent UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：10 小时 / 通话：9 小时", en: "Playback: 10h / Talk: 9h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：16.0×6.5×16.0cm，黑色/白色", en: "Size: 16.0×6.5×16.0cm, black/white" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：63 RMB（EXW 出厂价）", en: "Ex-works price: RMB 63 (EXW)" }
    ],
    gallery: ["assets/images/p11.jpg", "assets/images/ykc02b-spec.png"]
  },
  { id: 7,  model: "YK-10 Silver", cat: "optical", img: "assets/images/p07.jpg", nameZh: "银色金属半框", nameEn: "Silver Metal Half-Rim",   descZh: "银色金属半框", descEn: "Silver metal half-rim",
    detailZh: "YK10-2025 商务光学款 AI 智能眼镜，银色金属半框，PC 防蓝光镜片。开放式音频，磁吸充电，适合办公与日常佩戴。",
    detailEn: "YK10-2025 optical business-style AI smart glasses with silver metal half-rim and PC blue-light-blocking lenses. Open-ear audio, magnetic charging, ideal for work and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：100mAh×2，输入 5V 0.2A", en: "Battery: 100mAh×2, input 5V 0.2A" },
      { zh: "播放：10 小时 / 通话：9 小时", en: "Playback: 10h / Talk: 9h" },
      { zh: "材质：ABS+PC，PC 镜片 / 防蓝光", en: "Material: ABS+PC, PC lens / blue-light blocking" },
      { zh: "尺寸：14.5×3.8×17.5cm，黑色", en: "Size: 14.5×3.8×17.5cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000 副，50 副/箱", en: "MOQ: 1000 pcs, 50 pcs/carton" },
      { zh: "出厂价：75 RMB（EXW 出厂价）", en: "Ex-works price: RMB 75 (EXW)" }
    ],
    gallery: ["assets/images/p07.jpg", "assets/images/yk10-spec.png"]
  },
  { id: 8,  model: "YK12 Optical", cat: "optical",  img: "assets/images/p08.jpg", nameZh: "透明框商务光学镜", nameEn: "Clear Frame Business",   descZh: "透明框商务光学镜", descEn: "Clear frame business optical",
    detailZh: "YK-12 Ultra 商务光学款 AI 智能眼镜，透明框，PC 防蓝光镜片。开放式音频，磁吸充电，适合办公与日常佩戴。",
    detailEn: "YK-12 Ultra optical business-style AI smart glasses with clear frame and PC blue-light-blocking lenses. Open-ear audio, magnetic charging, ideal for work and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：80mAh×2，输入 5V 0.2A", en: "Battery: 80mAh×2, input 5V 0.2A" },
      { zh: "播放：8 小时 / 通话：7 小时", en: "Playback: 8h / Talk: 7h" },
      { zh: "材质：ABS+PC，PC 镜片 / 防蓝光", en: "Material: ABS+PC, PC lens / blue-light blocking" },
      { zh: "尺寸：16.0×6.5×16.0cm，黑色", en: "Size: 16.0×6.5×16.0cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50 只/箱", en: "MOQ: 1000pcs, 50 pcs/carton" },
      { zh: "出厂价：95 RMB（EXW 出厂价）", en: "Ex-works price: RMB 95 (EXW)" }
    ],
    gallery: ["assets/images/p08.jpg", "assets/images/yk12-spec.png"]
  },
  { id: 9,  model: "YK08-FC-156", cat: "optical",  img: "assets/images/p09.jpg", nameZh: "黑色全框方形", nameEn: "Black Full-Rim Square",  descZh: "黑色全框方形", descEn: "Black full-rim square",
    detailZh: "YK08-FC156 商务经典款 AI 智能眼镜，黑色全框方形，PC 防蓝光镜片。开放式音频，磁吸充电，适合办公与日常佩戴。",
    detailEn: "YK08-FC156 classic business AI smart glasses with black full-rim square frame and PC blue-light-blocking lenses. Open-ear audio, magnetic charging, ideal for work and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：9 小时 / 通话：7 小时", en: "Playback: 9h / Talk: 7h" },
      { zh: "材质：ABS+PC，PC 镜片 / 防蓝光", en: "Material: ABS+PC, PC lens / blue-light blocking" },
      { zh: "尺寸：14.8×5.9×16.0cm，黑色", en: "Size: 14.8×5.9×16.0cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000 副，50 副/箱", en: "MOQ: 1000 pcs, 50 pcs/carton" },
      { zh: "出厂价：65 RMB（EXW 出厂价）", en: "Ex-works price: RMB 65 (EXW)" }
    ],
    gallery: ["assets/images/p09.jpg", "assets/images/yk08fc156-spec.png"]
  },
  { id: 10, model: "YK08-2067",   cat: "optical",  img: "assets/images/p01.jpg", nameZh: "圆形黑框商务款", nameEn: "Round Black Business",   descZh: "圆形黑框", descEn: "Round black frame",
    detailZh: "YK08-2067 AI 智能太阳眼镜，黑色圆形镜框，UV400 防护。开放式音频，磁吸充电，适合日常佩戴。",
    detailEn: "YK08-2067 AI smart sunglasses with black round frame and UV400 protection. Open-ear audio, magnetic charging, ideal for daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：9 小时 / 通话：7 小时", en: "Playback: 9h / Talk: 7h" },
      { zh: "材质：ABS+PC，太阳镜片，UV400", en: "Material: ABS+PC, sun lens, UV400" },
      { zh: "尺寸：15.9×5.9×16.1cm，黑色", en: "Size: 15.9×5.9×16.1cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000 副，50 副/箱", en: "MOQ: 1000 pcs, 50 pcs/carton" },
      { zh: "出厂价：55 RMB（EXW 出厂价）", en: "Ex-works price: RMB 55 (EXW)" }
    ],
    gallery: ["assets/images/p01.jpg", "assets/images/yk08-2067-spec.png", "assets/images/yk08-2067-detail.png", "assets/images/yk08-2067-detail2.jpg"]
  },
  { id: 11, model: "YK08-2046",   cat: "optical",  img: "assets/images/yk08-2046-main.png", nameZh: "磁吸墨镜夹片款", nameEn: "Magnetic Clip-On",       descZh: "磁吸翻盖墨镜夹片款", descEn: "Magnetic flip clip-on",
    detailZh: "YK08-2046 AI 智能太阳眼镜，磁吸翻盖墨镜夹片，UV400 防护，可配近视镜片。开放式音频，磁吸充电，适合日常佩戴。",
    detailEn: "YK08-2046 AI smart sunglasses with magnetic flip clip-on, UV400 protection and myopia-lens compatible. Open-ear audio, magnetic charging, ideal for daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：9 小时 / 通话：7 小时", en: "Playback: 9h / Talk: 7h" },
      { zh: "材质：ABS+PC，太阳镜片，UV400，可配近视镜片", en: "Material: ABS+PC, sun lens, UV400, myopia-lens compatible" },
      { zh: "尺寸：15.9×5.9×16.1cm，黑色", en: "Size: 15.9×5.9×16.1cm, black" },
      { zh: "重量：145g", en: "Weight: 145g" },
      { zh: "起订量：1000pcs，50 副/箱", en: "MOQ: 1000pcs, 50 pcs/carton" },
      { zh: "出厂价：63 RMB（EXW 出厂价）", en: "Ex-works price: RMB 63 (EXW)" }
    ],
    gallery: ["assets/images/yk08-2046-main.png", "assets/images/yk08-2046-spec.png", "assets/images/yk08-2046-detail.jpg"]
  },
  { id: 12, model: "YK-C02",   cat: "optical",  img: "assets/images/p06.jpg", nameZh: "圆框眼镜", nameEn: "Round Frame",             descZh: "圆框眼镜", descEn: "Round frame glasses",
    detailZh: "YK-C02 系列户外骑行款 AI 智能眼镜，彩虹镀膜彩色太阳镜片，UV400 防护。开放式音频，磁吸充电，适合骑行与日常佩戴。",
    detailEn: "YK-C02 series outdoor cycling AI smart glasses with iridescent UV400 sun lenses. Open-ear audio, magnetic charging, ideal for cycling and daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：10 小时 / 通话：9 小时", en: "Playback: 10h / Talk: 9h" },
      { zh: "材质：ABS+PC，彩色太阳镜片，UV400", en: "Material: ABS+PC, tinted sun lens, UV400" },
      { zh: "尺寸：16.0×6.5×16.0cm，黑色/白色", en: "Size: 16.0×6.5×16.0cm, black/white" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：63 RMB（EXW 出厂价）", en: "Ex-works price: RMB 63 (EXW)" }
    ],
    gallery: ["assets/images/p06.jpg", "assets/images/ykc02b-spec.png"]
  },
  { id: 13, model: "YK08-2023",   cat: "optical",  img: "assets/images/yk08-2023-main.png", nameZh: "方框墨镜", nameEn: "Square Sunglasses",      descZh: "方框墨镜", descEn: "Square sunglasses",
    detailZh: "YK08-2023 AI 智能太阳眼镜，黑色方框，UV400 防护。开放式音频，磁吸充电，适合日常佩戴。",
    detailEn: "YK08-2023 AI smart sunglasses with black square frame and UV400 protection. Open-ear audio, magnetic charging, ideal for daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：9 小时 / 通话：7 小时", en: "Playback: 9h / Talk: 7h" },
      { zh: "材质：ABS+PC，太阳镜片，UV400", en: "Material: ABS+PC, sun lens, UV400" },
      { zh: "尺寸：15.9×5.9×16.1cm，黑色", en: "Size: 15.9×5.9×16.1cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000 副，50 副/箱", en: "MOQ: 1000 pcs, 50 pcs/carton" },
      { zh: "出厂价：60 RMB（EXW 出厂价）", en: "Ex-works price: RMB 60 (EXW)" }
    ],
    gallery: ["assets/images/yk08-2023-main.png", "assets/images/yk08-2023-spec.png", "assets/images/yk08-2023-detail.png"]
  },
  { id: 14, model: "YK08-2028",   cat: "sunglass", img: "assets/images/yk08-2028-main.png", nameZh: "黑色墨镜", nameEn: "Black Sunglasses",       descZh: "黑色墨镜", descEn: "Black sunglasses",
    detailZh: "YK08-2028 AI 智能太阳眼镜，黑色粗框，UV400 防护。开放式音频，磁吸充电，适合日常佩戴。",
    detailEn: "YK08-2028 AI smart sunglasses with black chunky frame and UV400 protection. Open-ear audio, magnetic charging, ideal for daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：9 小时 / 通话：7 小时", en: "Playback: 9h / Talk: 7h" },
      { zh: "材质：ABS+PC，太阳镜片，UV400", en: "Material: ABS+PC, sun lens, UV400" },
      { zh: "尺寸：15.9×5.9×16.1cm，黑色", en: "Size: 15.9×5.9×16.1cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000 副，50 副/箱", en: "MOQ: 1000 pcs, 50 pcs/carton" },
      { zh: "出厂价：60 RMB（EXW 出厂价）", en: "Ex-works price: RMB 60 (EXW)" }
    ],
    gallery: ["assets/images/yk08-2028-main.png", "assets/images/p13.jpg", "assets/images/yk08-2028-spec.png", "assets/images/yk08-2028-detail.png"]
  },
  { id: 15, model: "YK08-H5656",  cat: "sunglass", img: "assets/images/yk08-h5656-main.png", nameZh: "黑色墨镜", nameEn: "Black Sunglasses",       descZh: "黑色墨镜", descEn: "Black sunglasses",
    detailZh: "YK08-H5656 AI 智能太阳眼镜，黑色方框，UV400 防护。开放式音频，磁吸充电，适合日常佩戴。",
    detailEn: "YK08-H5656 AI smart sunglasses with black square frame and UV400 protection. Open-ear audio, magnetic charging, ideal for daily wear.",
    spec: [
      { zh: "芯片：Bluetrum 5656C2", en: "Chipset: Bluetrum 5656C2" },
      { zh: "电池：90mAh×2，输入 5V 0.2A", en: "Battery: 90mAh×2, input 5V 0.2A" },
      { zh: "播放：9 小时 / 通话：7 小时", en: "Playback: 9h / Talk: 7h" },
      { zh: "材质：ABS+PC，太阳镜片，UV400", en: "Material: ABS+PC, sun lens, UV400" },
      { zh: "尺寸：15.9×5.9×16.1cm，黑色", en: "Size: 15.9×5.9×16.1cm, black" },
      { zh: "重量：138g", en: "Weight: 138g" },
      { zh: "起订量：1000pcs，50PCS/箱", en: "MOQ: 1000pcs, 50pcs/carton" },
      { zh: "出厂价：60 RMB（EXW 出厂价）", en: "Ex-works price: RMB 60 (EXW)" }
    ],
    gallery: ["assets/images/yk08-h5656-main.png", "assets/images/yk08-h5656-spec.png"]
  },
  { id: 16, model: "YK08-2067 Sun", cat: "sunglass", img: "assets/images/p15.jpg", nameZh: "黑色方框墨镜", nameEn: "Black Square Sunglasses", descZh: "黑色方框墨镜", descEn: "Black square sunglasses" },
  { id: 17, model: "YK08 Aviator", cat: "sunglass", img: "assets/images/p17.jpg", nameZh: "金色飞行员款", nameEn: "Gold Aviator",           descZh: "金色飞行员款墨镜", descEn: "Gold aviator sunglasses" },
  { id: 19, model: "YK08-4718", cat: "sunglass", img: "assets/images/yk08-4718-main.png", nameZh: "金色金属框飞行员款", nameEn: "Gold Metal Aviator", descZh: "金色金属框茶色镜片", descEn: "Gold metal frame, brown lenses",
    detailZh: "YK08-4718 AI 智能太阳眼镜，金色金属框，茶色镜片，经典飞行员款设计。开放式音频，磁吸充电，适合日常佩戴。",
    detailEn: "YK08-4718 AI smart sunglasses with gold metal frame, brown lenses and classic aviator design. Open-ear audio, magnetic charging, ideal for daily wear.",
    spec: [
      { zh: "充电：约 2 小时", en: "Charging: approx. 2h" },
      { zh: "通话：约 7 小时", en: "Talk time: approx. 7h" },
      { zh: "播放：约 9 小时", en: "Playback: approx. 9h" },
      { zh: "待机：约 72 小时", en: "Standby: approx. 72h" }
    ],
    gallery: ["assets/images/yk08-4718-main.png"]
  },
];
