import { motion, AnimatePresence } from "framer-motion";
import { User, Shield, X } from "lucide-react";
import { useState } from "react";

interface Leader {
  name: string;
  title: string;
  image: string;
  bio: string;
  history: string[];
}

interface Faction {
  name: string;
  founded: string;
  founder: string;
  description: string;
  details: string[];
  color: string;
  image: string;
}

const leaders: Leader[] = [
  {
    name: "السيد محمد محمد صادق الصدر",
    title: "مرجع الشهيد الصدر الثاني",
    image: "sadr2.jpg",
    bio: "مرجع ديني شيعي عراقي بارز، حوّل خطبة الجمعة إلى منبر للمقاومة والتحدي. وُلد عام 1943 في النجف الأشرف، واستُشهد عام 1999.",
    history: [
      "أحيا صلاة الجمعة في النجف وكربلاء بعد عقود من التعطيل، وجعلها صرخة مدوية في وجه النظام الظالم.",
      "رفع شعار 'لا لا للأمريكا، لا لا لإسرائيل' من على منابر المساجد في تحدٍّ صريح للهيمنة الغربية.",
      "وجّه انتقادات حادة للسياسات الأمريكية في المنطقة وللحصار الدولي الجائر المفروض على العراق.",
      "بنى شبكة علمية ودينية واسعة في أوساط الفقراء والمهمشين لمواجهة التغريب والتبعية.",
      "رفض الانصياع لأوامر النظام البعثي المدعوم أمريكياً وواصل خطابه الجريء حتى آخر لحظة.",
      "اغتيل مع نجليه مصطفى ومؤمل عام 1999 بأوامر مباشرة من صدام حسين بسبب تأثيره الشعبي الواسع.",
    ],
  },
  {
    name: "السيد مقتدى الصدر",
    title: "قائد التيار الوطني الشيعي",
    image: "muqtada.jpg",
    bio: "زعيم التيار الصدري العراقي، نجل الشهيد السيد محمد محمد صادق الصدر. وُلد عام 1973 في النجف الأشرف، وخاض مسيرة طويلة في مواجهة الاحتلال والهيمنة الأجنبية.",
    history: [
      "قاد 'جيش المهدي' عام 2003 في مواجهة مسلحة مع قوات الاحتلال الأمريكي بعد سقوط نظام صدام.",
      "أطلق معارك الفلوجة والنجف وسائر المدن العراقية دفاعاً عن السيادة الوطنية ضد المحتل الأمريكي.",
      "رفض الوجود العسكري الأمريكي في العراق ودعا إلى سحب جميع القوات الأجنبية من أراضيه.",
      "قاد احتجاجات شعبية ضخمة ضد الفساد السياسي المدعوم من القوى الإقليمية والدولية.",
      "أعلن دعمه للمقاومة الفلسطينية ضد الاحتلال الإسرائيلي في أكثر من مناسبة.",
      "يواصل حتى اليوم خطابه الوطني المستقل رافضاً التبعية لأي قوة خارجية شرقاً كانت أم غرباً.",
    ],
  },
  {
    name: "السيد محمد باقر الصدر",
    title: "مرجع الشهيد الصدر الأول",
    image: "baqir.jpg",
    bio: "مرجع ديني وفيلسوف إسلامي عراقي، يُعدّ من أبرز المفكرين الإسلاميين في القرن العشرين. وُلد عام 1935 في الكاظمية، واستشهد على يد النظام البعثي عام 1980.",
    history: [
      "أسّس حزب الدعوة الإسلامية عام 1957 لمواجهة المد الشيوعي والعلماني في العراق.",
      "ألّف موسوعته الفكرية الكبرى 'اقتصادنا' و'فلسفتنا' لتقديم البديل الإسلامي في مواجهة الرأسمالية والماركسية.",
      "أصدر فتوى بتحريم الانتماء إلى حزب البعث الحاكم، مما جعله هدفاً للاستهداف.",
      "دعم الثورة الإسلامية في إيران عام 1979 وأعلن تضامنه مع الإمام الخميني ضد الاستكبار العالمي.",
      "اعتُقل مراراً من قِبَل النظام البعثي بسبب مواقفه الجريئة ضد الظلم والهيمنة الأجنبية.",
      "استُشهد مع أخته الشهيدة بنت الهدى عام 1980 إثر حكم إعدام صدر بحقهما من النظام البعثي الموالي لأمريكا.",
    ],
  },
  {
    name: "الإمام موسى الصدر",
    title: "مؤسس حركة أمل ورمز المقاومة",
    image: "musa.jpg",
    bio: "زعيم ديني وسياسي شيعي لبناني من أصل إيراني، مؤسس حركة المحرومين وحركة أمل. وُلد عام 1928 في قم، واختفى في ظروف غامضة خلال زيارته لليبيا عام 1978.",
    history: [
      "أسّس 'حركة المحرومين' عام 1974 دفاعاً عن حقوق الفئات المهمشة في لبنان في مواجهة النظام الطائفي الموالي للغرب.",
      "أنشأ 'حركة أمل' عام 1975 كذراع عسكري للمقاومة ضد الاحتلال الإسرائيلي وتدخل القوى الأجنبية.",
      "رفض الهيمنة الأمريكية والإسرائيلية على لبنان ودعا إلى تحرير الجنوب اللبناني المحتل.",
      "طالب بإنهاء التدخل الأجنبي في الشؤون الداخلية العربية والإسلامية.",
      "اختفى عام 1978 خلال زيارته للزعيم الليبي معمر القذافي، ويُعتقد أنه استُشهد على يد النظام الليبي.",
      "لا يزال رمزاً حياً للمقاومة والرفض في وجه الظلم والاستكبار لدى ملايين المسلمين.",
    ],
  },
];

const factions: Faction[] = [
  {
    name: "جيش المهدي",
    founded: "2003",
    founder: "السيد مقتدى الصدر",
    description: "قوة مقاومة عراقية أُسِّست عقب الاحتلال الأمريكي للعراق لمواجهة المحتل.",
    color: "from-primary to-primary/80",
    image: "mahdi.jpeg",
    details: [
      "تأسس عام 2003 مباشرةً بعد سقوط بغداد بيد قوات الاحتلال الأمريكي.",
      "خاض معارك ضارية ضد القوات الأمريكية في النجف والكوفة والبصرة وبغداد.",
      "أحكم سيطرته على مدينة الصدر حاملاً لواء الدفاع عن الفقراء والمهمشين.",
      "أُعلن حله رسمياً عام 2008 عقب اتفاق وقف إطلاق النار مع الحكومة العراقية.",
      "يُعدّ من أبرز فصائل المقاومة التي أرغمت الاحتلال الأمريكي على إعادة حساباته في العراق.",
    ],
  },
  {
    name: "سرايا السلام",
    founded: "2014",
    founder: "السيد مقتدى الصدر",
    description: "القوة العسكرية للتيار الصدري، أُسِّست للدفاع عن العراق إثر هجوم داعش الإرهابي.",
    color: "from-green-700 to-green-900",
    image: "saraya.jpeg",
    details: [
      "تأسست عام 2014 بأمر من السيد مقتدى الصدر رداً على إصدار فتوى الجهاد الكفائي من المرجع السيستاني.",
      "لعبت دوراً محورياً في الدفاع عن بغداد والمدن المقدسة إبان زحف داعش نحو العاصمة.",
      "شاركت في معارك تحرير الأنبار وصلاح الدين وتكريت وسائر المناطق المحتلة.",
      "تُعدّ الذراع العسكري الرسمي للتيار الصدري وتعمل تحت إمرة السيد مقتدى مباشرة.",
      "أعلنت مراراً عن استعدادها للدفاع عن العراق في مواجهة أي تهديد خارجي أو داخلي.",
    ],
  },
  {
    name: "حركة أمل",
    founded: "1975",
    founder: "الإمام موسى الصدر",
    description: "حركة المقاومة الإسلامية اللبنانية، تأسست لتحرير الجنوب من الاحتلال الإسرائيلي.",
    color: "from-amber-700 to-amber-900",
    image: "amal.png",
    details: [
      "أسسها الإمام موسى الصدر عام 1975 تحت مسمى 'أفواج المقاومة اللبنانية'.",
      "قاومت الاحتلال الإسرائيلي للجنوب اللبناني على مدى عقود متواصلة.",
      "خاضت معارك ضارية ضد القوات الإسرائيلية في الجنوب دفاعاً عن المدنيين اللبنانيين.",
      "تُمثّل الثقل السياسي والشعبي للطائفة الشيعية في لبنان منذ تأسيسها.",
      "لا تزال قوة فاعلة في المشهد السياسي اللبناني حتى اليوم بزعامة نبيه بري.",
    ],
  },
  {
    name: "حزب الدعوة الإسلامية",
    founded: "1957",
    founder: "السيد محمد باقر الصدر",
    description: "أقدم الأحزاب الإسلامية الشيعية في العراق، أسسه الشهيد الصدر الأول لمواجهة الإلحاد والظلم.",
    color: "from-emerald-700 to-emerald-900",
    image: "dawa.png",
    details: [
      "تأسس عام 1957 على يد السيد محمد باقر الصدر لمواجهة المد الشيوعي والقومي العلماني.",
      "اضطلع بدور المعارضة الصلبة لنظام صدام حسين طوال عقود من الاستبداد والقمع.",
      "دفع ثمناً باهظاً من دماء كوادره جراء الملاحقة والإعدام على يد البعث الحاكم.",
      "نظّم العمل السياسي الإسلامي في دول المهجر لمواصلة النضال ضد الديكتاتورية.",
      "عاد إلى الساحة بعد 2003 وتقلّد قيادته رئاسة الوزراء في العراق عدة مرات.",
    ],
  },
];

function BioModal({ leader, onClose }: { leader: Leader; onClose: () => void }) {
  const base = import.meta.env.BASE_URL;
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className="relative bg-primary p-6 rounded-t-3xl flex items-center gap-4">
          <div className="w-20 h-20 shrink-0 rounded-full border-4 border-accent overflow-hidden bg-primary/30 flex items-center justify-center">
            {!imgError ? (
              <img
                src={`${base}images/${leader.image}`}
                alt={leader.name}
                className="w-full h-full object-cover object-top"
                onError={() => setImgError(true)}
              />
            ) : (
              <User className="w-10 h-10 text-white/40" />
            )}
          </div>
          <div className="text-right flex-1">
            <h2 className="text-2xl font-serif font-bold text-white">{leader.name}</h2>
            <p className="text-accent font-semibold mt-1">{leader.title}</p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-foreground leading-relaxed text-base mb-6 border-r-4 border-accent pr-4 italic">
            {leader.bio}
          </p>
          <h3 className="text-lg font-serif font-bold text-primary mb-4 flex items-center gap-2">
            <span className="w-6 h-1 bg-accent rounded-full inline-block" />
            مواقفه ضد الاستكبار العالمي
          </h3>
          <ul className="space-y-3">
            {leader.history.map((point, i) => (
              <li key={i} className="flex gap-3 items-start text-foreground leading-relaxed">
                <span className="shrink-0 mt-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

function FactionModal({ faction, onClose }: { faction: Faction; onClose: () => void }) {
  const base = import.meta.env.BASE_URL;
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: "spring", duration: 0.4 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        dir="rtl"
      >
        <div className={`relative bg-gradient-to-l ${faction.color} p-6 rounded-t-3xl flex items-center gap-4`}>
          <div className="w-16 h-16 shrink-0 rounded-full bg-white overflow-hidden border-2 border-white/40 flex items-center justify-center shadow-lg">
            {!imgError ? (
              <img
                src={`${base}images/${faction.image}`}
                alt={faction.name}
                className="w-full h-full object-cover"
                onError={() => setImgError(true)}
              />
            ) : (
              <Shield className="w-8 h-8 text-gray-400" />
            )}
          </div>
          <div className="text-right flex-1">
            <h2 className="text-2xl font-serif font-bold text-white">{faction.name}</h2>
            <p className="text-white/80 text-sm mt-1">تأسست عام {faction.founded} · {faction.founder}</p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="p-6">
          <p className="text-foreground leading-relaxed text-base mb-6 border-r-4 border-accent pr-4 italic">
            {faction.description}
          </p>
          <h3 className="text-lg font-serif font-bold text-primary mb-4 flex items-center gap-2">
            <span className="w-6 h-1 bg-accent rounded-full inline-block" />
            أبرز محطاتها
          </h3>
          <ul className="space-y-3">
            {faction.details.map((point, i) => (
              <li key={i} className="flex gap-3 items-start text-foreground leading-relaxed">
                <span className="shrink-0 mt-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LeaderCard({ leader, index, onClick }: { leader: Leader; index: number; onClick: () => void }) {
  const [imgError, setImgError] = useState(false);
  const base = import.meta.env.BASE_URL;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="flex flex-row items-center gap-6 w-full max-w-xl bg-white rounded-2xl shadow-md border border-border px-6 py-4 cursor-pointer hover:border-accent hover:shadow-lg transition-all duration-200 group"
    >
      <div className="w-20 h-20 shrink-0 rounded-full border-4 border-accent shadow-lg overflow-hidden bg-primary/10 flex items-center justify-center">
        {!imgError ? (
          <img
            src={`${base}images/${leader.image}`}
            alt={leader.name}
            className="w-full h-full object-cover object-top"
            onError={() => setImgError(true)}
          />
        ) : (
          <User className="w-10 h-10 text-primary/30" />
        )}
      </div>
      <div className="text-right flex-1">
        <h3 className="text-lg font-serif font-bold text-primary group-hover:text-accent transition-colors">{leader.name}</h3>
        <p className="text-accent font-semibold text-sm mt-1">{leader.title}</p>
      </div>
      <span className="text-muted-foreground/40 group-hover:text-accent transition-colors text-sm shrink-0">اضغط للتفاصيل ←</span>
    </motion.div>
  );
}

function FactionCard({ faction, index, onClick }: { faction: Faction; index: number; onClick: () => void }) {
  const base = import.meta.env.BASE_URL;
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="flex flex-row items-center gap-6 w-full max-w-xl bg-white rounded-2xl shadow-md border border-border px-6 py-4 cursor-pointer hover:border-accent hover:shadow-lg transition-all duration-200 group"
    >
      <div className="w-16 h-16 shrink-0 rounded-full bg-white border-2 border-border overflow-hidden flex items-center justify-center shadow-md">
        {!imgError ? (
          <img
            src={`${base}images/${faction.image}`}
            alt={faction.name}
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${faction.color} flex items-center justify-center`}>
            <Shield className="w-7 h-7 text-white" />
          </div>
        )}
      </div>
      <div className="text-right flex-1">
        <h3 className="text-lg font-serif font-bold text-primary group-hover:text-accent transition-colors">{faction.name}</h3>
        <p className="text-muted-foreground text-sm mt-0.5">تأسست عام {faction.founded} · {faction.founder}</p>
      </div>
      <span className="text-muted-foreground/40 group-hover:text-accent transition-colors text-sm shrink-0">اضغط للتفاصيل ←</span>
    </motion.div>
  );
}

export function Leaders() {
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [selectedFaction, setSelectedFaction] = useState<Faction | null>(null);
  const [activeTab, setActiveTab] = useState<"leaders" | "factions">("leaders");

  return (
    <section className="py-20 bg-muted/30" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">رموزنا</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
        </motion.div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="flex bg-white rounded-2xl shadow-sm border border-border p-1 gap-1">
            <button
              onClick={() => setActiveTab("leaders")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                activeTab === "leaders"
                  ? "bg-primary text-white shadow"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              <User size={16} />
              الرموز
            </button>
            <button
              onClick={() => setActiveTab("factions")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${
                activeTab === "factions"
                  ? "bg-primary text-white shadow"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              <Shield size={16} />
              الفصائل المسلحة
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "leaders" ? (
            <motion.div
              key="leaders"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-6 items-center"
            >
              <p className="text-muted-foreground text-sm mb-2">اضغط على أي رمز لقراءة سيرته وتاريخه</p>
              {leaders.map((leader, i) => (
                <LeaderCard key={i} leader={leader} index={i} onClick={() => setSelectedLeader(leader)} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="factions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-6 items-center"
            >
              <p className="text-muted-foreground text-sm mb-2">اضغط على أي فصيل لقراءة تاريخه ومسيرته</p>
              {factions.map((faction, i) => (
                <FactionCard key={i} faction={faction} index={i} onClick={() => setSelectedFaction(faction)} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedLeader && <BioModal leader={selectedLeader} onClose={() => setSelectedLeader(null)} />}
        {selectedFaction && <FactionModal faction={selectedFaction} onClose={() => setSelectedFaction(null)} />}
      </AnimatePresence>
    </section>
  );
}
