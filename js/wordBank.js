// 词汇数据库 - 存储各场景下的汉字词汇
const WordBank = {
    // 超市场景
    "超市": {
        core: [
            "shōu yín yuán 收银员 cashier",
            "huò jià 货架 shelf",
            "gòu wù chē 购物车 shopping cart",
            "yín tái 银台 checkout counter",
            "bǎo ān 保安 security guard"
        ],
        items: [
            "píng guǒ 苹果 apple",
            "niú nǎi 牛奶 milk",
            "miàn bāo 面包 bread",
            "dàn gǎo 蛋糕 cake",
            "shuǐ guǒ 水果 fruit",
            "shū cài 蔬菜 vegetables",
            "yǐn liào 饮料 drinks",
            "qiāo kè lì 巧克力 chocolate",
            "bǐng gān 饼干 cookies",
            "tǔ dòu 土豆 potato"
        ],
        environment: [
            "chū kǒu 出口 exit",
            "rù kǒu 入口 entrance",
            "zhào míng 灯光 lighting",
            "qiáng bì 墙壁 wall",
            "zhǐ shí zhǐ 指示牌 sign",
            "chuāng hu 窗户 window",
            "dà mén 大门 door",
            "lā jī tǒng 垃圾桶 trash can"
        ]
    },

    // 医院场景
    "医院": {
        core: [
            "yī shēng 医生 doctor",
            "hù shì 护士 nurse",
            "bìng rén 病人 patient",
            "yào fáng 药房 pharmacy",
            "zhěn suǒ 诊所 clinic"
        ],
        items: [
            "yī liáo qi xiè 医疗器械 medical equipment",
            "tǐ wēn jì 体温计 thermometer",
            "yào pǐn 药品 medicine",
            "bìng chuáng 病床 hospital bed",
            "zhěn tou 枕头 pillow",
            "bēi zi 杯子 cup",
            "yī fu 衣服 clothes",
            "kǒu zhào 口罩 mask",
            "shǒu tào 手套 gloves",
            "jiǎn chá bào gào 检查报告 medical report"
        ],
        environment: [
            "dà tíng 大厅 lobby",
            "guà hào chù 挂号处 registration desk",
            "děng hòu qū 等候区 waiting area",
            "zǒu láng 走廊 corridor",
            "cè suǒ 厕所 restroom",
            "diàn tī 电梯 elevator",
            "xǐ shǒu chí 洗手池 sink",
            "xiāo dú jì 消毒剂 disinfectant"
        ]
    },

    // 公园场景
    "公园": {
        core: [
            "xiān huā 鲜花 flower",
            "dà shù 大树 tree",
            "lǜ cǎo dì 绿草地 lawn",
            "cháng yǐ 长椅 bench",
            "lù rén 路人 pedestrian"
        ],
        items: [
            "qiū qiān 秋千 swing",
            "huá tī 滑梯 slide",
            "xiǎo qiáo 小桥 bridge",
            "xiǎo niǎo 小鸟 little bird",
            "hú dié 蝴蝶 butterfly",
            "fēng zheng 风筝 kite",
            "zì xíng chē 自行车 bicycle",
            "pí qiú 皮球 ball",
            "yú chí 鱼池 pond",
            "huā tán 花坛 flower bed"
        ],
        environment: [
            "tài yáng 太阳 sun",
            "bái yún 白云 cloud",
            "xiǎo lù 小路 path",
            "shí zǐ lù 石子路 stone path",
            "lù dēng 路灯 streetlight",
            "wèi shēng jiān 卫生间 restroom",
            "zhǐ shí pái 指示牌 sign",
            "mù lán gān 木栏杆 railing"
        ]
    },

    // 学校场景
    "学校": {
        core: [
            "lǎo shī 老师 teacher",
            "xué sheng 学生 student",
            "jiào shì 教室 classroom",
            "hēi bǎn 黑板 blackboard",
            "zhuō yǐ 桌椅 desk"
        ],
        items: [
            "kè běn 课本 textbook",
            "gāng bǐ 钢笔 pen",
            "zuò yè běn 作业本 notebook",
            "wén jù hé 文具盒 pencil case",
            "shū bāo 书包 schoolbag",
            "yī zhuō yǐ 一桌椅 desk and chair",
            "shì jiè dì tú 世界地图 map",
            "dì qiú yí 地球仪 globe",
            "měi shù huà 美术画 drawing",
            "zuò yè 作业 homework"
        ],
        environment: [
            "xiào mén 校门 school gate",
            "cāo chǎng 操场 playground",
            "tú shū guǎn 图书馆 library",
            "shí táng 食堂 cafeteria",
            "zǒu láng 走廊 hallway",
            "chuāng hu 窗户 window",
            "jiào shì mén 教室门 door",
            "xiào yuán lù dēng 校园路灯 streetlight"
        ]
    },

    // 动物园场景
    "动物园": {
        core: [
            "dà xióng māo 大熊猫 panda",
            "lǎo hǔ 老虎 tiger",
            "shī zi 狮子 lion",
            "hóu zi 猴子 monkey",
            "cháng jǐng lù 长颈鹿 giraffe"
        ],
        items: [
            "xiǎo niǎo 小鸟 little bird",
            "tù zi 兔子 rabbit",
            "sōng shǔ 松鼠 squirrel",
            "xiàng 大象 elephant",
            "hé mǎ 河马 hippo",
            "kǒng què 孔雀 peacock",
            "niǎo wō 鸟窝 bird nest",
            "luò tuo 骆驼 camel",
            "xi yì 蜥蜴 lizard",
            "hǎi tún 海豚 dolphin"
        ],
        environment: [
            "dòng wù lóng 动物笼 cage",
            "yóu yǒng chí 游泳池 pond",
            "lǜ cǎo dì 绿草地 lawn",
            "dà shù 大树 tree",
            "luò shí tou 落石 stone",
            "zhǐ shí pái 指示牌 sign",
            "xiǎo mù qiáo 小木桥 bridge",
            "shí zǐ lù 石子路 path"
        ]
    },

    // 家庭场景
    "家庭": {
        core: [
            "yé ye 爷爷 grandpa",
            "nǎi nai 奶奶 grandma",
            "wài gōng 外公 maternal grandpa",
            "wài pó 外婆 maternal grandma",
            "bà ba 爸爸 dad",
            "mā ma 妈妈 mom",
            "shū shu 叔叔 uncle",
            "shěn shěn 婶婶 aunt",
            "gē ge 哥哥 older brother",
            "jiě jie 姐姐 older sister",
            "mèi mei 妹妹 younger sister",
            "dì di 弟弟 younger brother",
            "xiǎo bǎo 小宝 baby",
            "xiǎo jiā 小佳 child"
        ],
        items: [
            "chǒng wù gǒu 宠物狗 puppy",
            "chǒng wù māo 宠物猫 kitten",
            "kě ài tù 可爱兔 bunny",
            "long niǎo 笼鸟 bird",
            "guān yú gǎng 观鱼缸 fish tank",
            "yǎng huā pén 养花盆 flower pot",
            "dà diàn shì 大电视 TV",
            "diàn nǎo zhuō 电脑桌 computer",
            "shōu yīn jī 收音机 radio",
            "zhào piàn xiàng 照片相框 photo frame",
            "dà shū jià 大书架 bookshelf",
            "ér tóng wán jù 儿童玩具 toys",
            "bō lán qiú chí 波浪球池 ball pit",
            "mù tou jī mù 木头积木 building blocks"
        ],
        environment: [
            "kè tīng 客厅 living room",
            "wò shì 卧室 bedroom",
            "chú fáng 厨房 kitchen",
            "cān tīng 餐厅 dining room",
            "dú shū fáng 读书房 study room",
            "xǐ shǒu jiān 洗手间 bathroom",
            "yáng guāng tái 阳光台 balcony",
            "qì chē kù 汽车车库 garage",
            "hòu huā yuàn 后花园 backyard"
        ]
    },

    // 生日场景
    "生日": {
        core: [
            "shòu xīng 寿星 birthday person",
            "dàn gǎo 蛋糕 cake",
            "là zhú 蜡烛 candle",
            "lǐ wù 礼物 gift",
            "qì qiú 气球 balloon"
        ],
        items: [
            "shēng kuài cài 生日菜 birthday dishes",
            "miàn tiáo 面条 noodles",
            "táng guǒ 糖果 candy",
            "qiǎo kè lì 巧克力 chocolate",
            "bǐng gān 饼干 cookies",
            "guǒ zhī 果汁 juice",
            "hóng bāo 红包 red envelope",
            "kǎ piàn 卡片 card",
            "huā 花朵 flower",
            "cǎi dài 彩带 ribbon"
        ],
        environment: [
            "shēng rì zhuō 生日桌 table",
            "qìng zhù yǐ 庆祝椅 chair",
            "cǎi dēng 彩灯 light",
            "chuāng hu 窗户 window",
            "huà bì 墙壁 wall",
            "shēng rì huā pén 生日花盆 flower pot",
            "là zhú tái 蜡烛台 candle holder",
            "kuài lè yīn yuè 快乐音乐 music"
        ]
    },

    // 美食场景
    "美食": {
        core: [
            "miàn tiáo 面条 noodles",
            "mǐ fàn 米饭 rice",
            "bāo zi 包子 bun",
            "jiǎo zi 饺子 dumplings",
            "táng cù rǔ 糖醋里脊 sweet and sour pork"
        ],
        items: [
            "xiāng cháng jī tuǐ 香炸鸡腿 chicken leg",
            "kǎo yú 烤鱼 fish",
            "hóng shāo niú ròu 红烧牛肉 beef",
            "hóng shāo zhū ròu 红烧猪肉 pork",
            "qīng chǎo tǔ dòu sī 清炒土豆丝 shredded potatoes",
            "liáng bàn huáng guā 凉拌黄瓜 cucumber",
            "xī hóng shì 西红柿 tomato",
            "chǎo jī dàn 炒鸡蛋 egg",
            "má là dòu fu 麻辣豆腐 tofu",
            "qīng chǎo shū cài 清炒蔬菜 vegetables"
        ],
        environment: [
            "zhù kuài zi 竹筷子 chopsticks",
            "cí wǎn 瓷碗 bowl",
            "cí pán zi 瓷盘子 plate",
            "fàn zhuō 饭桌 table",
            "yī zhuō yǐ 一桌椅 chair",
            "zhǐ cān jīn 纸餐巾 napkin",
            "bō lí bēi 玻璃杯 glass",
            "tiě guō 铁锅 pot",
            "chǎo cāo 炒勺 spatula",
            "tiáo wèi pí 调味品 seasoning"
        ]
    },

    // 餐厅场景
    "餐厅": {
        core: [
            "fú wù yuán 服务员 waiter",
            "chú shī 厨师 chef",
            "kè rén 客人 guest",
            "lǎo bǎn 老板 boss",
            "cài dān 菜单 menu"
        ],
        items: [
            "kuài zi 筷子 chopsticks",
            "wǎn 碗 bowl",
            "pán zi 盘子 plate",
            "zhuō zi 桌子 table",
            "yǐ zi 椅子 chair",
            "cān jīn 餐巾 napkin",
            "shuǐ bēi 水杯 glass",
            "chá hú 茶壶 teapot",
            "jiǔ 酒 wine",
            "guǒ zhī 果汁 juice"
        ],
        environment: [
            "cān zhuō 餐桌 dining table",
            "chuāng hu 窗户 window",
            "mén 门 door",
            "diàn zhǎo 店招 shop sign",
            "jià gé 价格 price",
            "cè suǒ 厕所 restroom",
            "xǐ shǒu chí 洗手池 sink"
        ]
    },

    // 交通场景
    "交通": {
        core: [
            "qì chē 汽车 car",
            "gōng jiāo chē 公交车 bus",
            "chū zū chē 出租车 taxi",
            "dì tiě 地铁 subway",
            "huǒ chē 火车 train"
        ],
        items: [
            "lù dēng 路灯 streetlight",
            "jiāo tōng biāo 交通标 traffic sign",
            "hóng lǜ dēng 红绿灯 traffic light",
            "rén xíng dào 人行道 sidewalk",
            "tiān qiáo 天桥 overpass",
            "dì xià tōng dào 地下通道 underpass",
            "tíng chē chǎng 停车场 parking lot",
            "jiāo jīng 交警 traffic police",
            "chāo sù yí 超速仪 speed camera",
            "hòu shì jìng 后视镜 rearview mirror"
        ],
        environment: [
            "mǎ lù 马路 road",
            "jiē dào 街道 street",
            "lù kǒu 路口 intersection",
            "gāo jià 高架 elevated road",
            "qiáo 桥 bridge",
            "suì dào 隧道 tunnel"
        ]
    },

    // 市场场景
    "市场": {
        core: [
            "mài cài 卖菜 vegetable seller",
            "mài zhū 卖猪 pork seller",
            "mài yú 卖鱼 fish seller",
            "mài jī 卖鸡 chicken seller",
            "mài dàn 卖蛋 egg seller",
            "gù kè 顾客 customer",
            "tān fǎn 摊贩 vendor"
        ],
        items: [
            "qīng cài 青菜 green vegetables",
            "bái cài 白菜 cabbage",
            "hú luó bo 胡萝卜 carrot",
            "tǔ dòu 土豆 potato",
            "xī hóng shì 西红柿 tomato",
            "huáng guā 黄瓜 cucumber",
            "jī dàn 鸡蛋 egg",
            "xiān huā 鲜花 fresh flower",
            "guǒ shuǐ 水果 fruit"
        ],
        environment: [
            "tān wèi 摊位 stall",
            "dà péng 大棚 canopy",
            "chèng 称 scale",
            "sù liào dài 塑料袋 plastic bag",
            "zhú lán 竹篮 bamboo basket",
            "jù luò 聚落 market"
        ]
    },

    // 节日场景
    "节日": {
        core: [
            "chūn jié 春节 Spring Festival",
            "guò nián 过年 New Year",
            "yuán xiāo 元宵 Lantern Festival",
            "duān wǔ 端午 Dragon Boat Festival",
            "zhōng qiū 中秋 Mid-Autumn Festival",
            "guó qìng 国庆 National Day",
            "shèng dàn 圣诞 Christmas",
            "xīn nián 新年 New Year"
        ],
        items: [
            "biān pāo 鞭炮 firecrackers",
            "dēng lóng 灯笼 lantern",
            "zòng zi 粽子 zongzi",
            "yuán bǎo 元宝 gold ingot",
            "yā suàn 大蒜 garlic",
            "yuè bǐng 月饼 mooncake",
            "shèng dàn shù 圣诞树 Christmas tree",
            "lǐ wù 礼物 gift",
            "hóng bāo 红包 red envelope"
        ],
        environment: [
            "jiē dào 街道 street",
            "wū yán 屋檐 eaves",
            "dà mén 大门 main door",
            "huā dēng 花灯 decorative lights",
            "chūn lián 春联 couplets",
            "nián huà 年画 New Year painting",
            "jié rì zhuāng shì 节日装饰 festival decorations"
        ]
    }
};

// 获取场景词汇的方法
function getThemeWords(theme) {
    // 直接查找
    if (WordBank[theme]) {
        const words = WordBank[theme];

        // 解析词汇格式：中文 拼音 英文
        const parseWord = (item) => {
            const parts = item.split(' ');
            const chinese = parts[0];

            // 找到拼音部分（连续的小写字母和声调符号）
            let pinyin = '';
            let english = '';
            let pinyinEnd = 1;

            for (let i = 1; i < parts.length; i++) {
                // 如果是拼音（包含声调符号的小写字母）
                if (parts[i].match(/^[a-zāáǎāēéěēīíǐīōóǒōūúǔūǖǘǚǜ]+$/)) {
                    pinyin += (pinyin ? ' ' : '') + parts[i];
                    pinyinEnd = i + 1;
                } else {
                    break;
                }
            }

            // 剩余部分作为英文
            english = parts.slice(pinyinEnd).join(' ');

            return {
                chinese: chinese,
                pinyin: pinyin || chinese,
                english: english || chinese,
                ipa: generateIPA(english || chinese)
            };
        };

        return {
            core: words.core.map(parseWord),
            items: words.items.map(parseWord),
            environment: words.environment.map(parseWord)
        };
    }

    // 模糊匹配（如复数形式）
    const themeLower = theme.toLowerCase();
    for (const key in WordBank) {
        if (key.toLowerCase() === themeLower ||
            key.toLowerCase().includes(themeLower) ||
            themeLower.includes(key.toLowerCase())) {
            const words = WordBank[key];

            // 使用相同的解析函数
            const parseWord = (item) => {
                const parts = item.split(' ');
                const chinese = parts[0];
                let pinyin = '';
                let english = '';
                let pinyinEnd = 1;

                for (let i = 1; i < parts.length; i++) {
                    if (parts[i].match(/^[a-zāáǎāēéěēīíǐīōóǒōūúǔūǖǘǚǜ]+$/)) {
                        pinyin += (pinyin ? ' ' : '') + parts[i];
                        pinyinEnd = i + 1;
                    } else {
                        break;
                    }
                }

                english = parts.slice(pinyinEnd).join(' ');

                return {
                    chinese: chinese,
                    pinyin: pinyin || chinese,
                    english: english || chinese,
                    ipa: generateIPA(english || chinese)
                };
            };

            return {
                core: words.core.map(parseWord),
                items: words.items.map(parseWord),
                environment: words.environment.map(parseWord)
            };
        }
    }

    // 如果没有找到，返回通用词汇
    return getDefaultWords();
}

// 生成英语单词的国际音标（用于单词库）
function generateIPA(word) {
    // 简单的英文单词到IPA映射表
    const ipaMap = {
        'cashier': '/kæˈʃɪər/',
        'shelf': '/ʃɛlf/',
        'shopping': '/ˈʃɑpɪŋ/',
        'cart': '/kɑrt/',
        'checkout': '/ˈtʃɛkaʊt/',
        'counter': '/ˈkaʊntər/',
        'security': '/sɪˈkjʊrəti/',
        'guard': '/ɡɑrd/',
        'apple': '/ˈæpl/',
        'milk': '/mɪlk/',
        'bread': '/brɛd/',
        'cake': '/keɪk/',
        'fruit': '/frut/',
        'vegetables': '/ˈvɛdʒtəbəlz/',
        'drinks': '/drɪŋks/',
        'chocolate': '/ˈtʃɑklət/',
        'cookies': '/ˈkʊkiz/',
        'potato': '/pəˈteɪtoʊ/',
        'exit': '/ˈɛksɪt/',
        'entrance': '/ˈɛntrəns/',
        'light': '/laɪt/',
        'wall': '/wɔl/',
        'sign': '/saɪn/',
        'window': '/ˈwɪndoʊ/',
        'door': '/dɔr/',
        'trash': '/træʃ/',
        'can': '/kæn/',
        'doctor': '/ˈdɑktər/',
        'nurse': '/nɜrs/',
        'patient': '/ˈpeɪʃənt/',
        'pharmacy': '/ˈfɑrməsi/',
        'clinic': '/ˈklɪnɪk/',
        'medical': '/ˈmɛdɪkəl/',
        'equipment': '/ɪˈkwɪpmənt/',
        'thermometer': '/θərˈmɑmətər/',
        'medicine': '/ˈmɛdɪsən/',
        'hospital': '/ˈhɑspɪtəl/',
        'bed': '/bɛd/',
        'pillow': '/ˈpɪloʊ/',
        'cup': '/kʌp/',
        'clothes': '/kloʊðz/',
        'mask': '/mæsk/',
        'gloves': '/ɡlʌvz/',
        'report': '/rɪˈpɔrt/',
        'lobby': '/ˈlɑbi/',
        'registration': '/ˌrɛdʒɪˈstreɪʃən/',
        'desk': '/dɛsk/',
        'waiting': '/ˈweɪtɪŋ/',
        'area': '/ˈɛriə/',
        'corridor': '/ˈkɔrɪdər/',
        'restroom': '/ˈrɛstrum/',
        'elevator': '/ˈɛləveɪtər/',
        'sink': '/sɪŋk/',
        'disinfectant': '/ˌdɪsɪnˈfɛktənt/',
        'flower': '/ˈflaʊər/',
        'tree': '/tri/',
        'lawn': '/lɔn/',
        'bench': '/bɛntʃ/',
        'pedestrian': '/pəˈdɛstriən/',
        'swing': '/swɪŋ/',
        'slide': '/slaɪd/',
        'bridge': '/brɪdʒ/',
        'bird': '/bɜrd/',
        'butterfly': '/ˈbʌtərflaɪ/',
        'kite': '/kaɪt/',
        'bicycle': '/ˈbaɪsɪkəl/',
        'ball': '/bɔl/',
        'pond': '/pɑnd/',
        'sun': '/sʌn/',
        'cloud': '/klaʊd/',
        'path': '/pæθ/',
        'stone': '/stoʊn/',
        'lighthouse': '/ˈlaɪthaʊs/',
        'railing': '/ˈreɪlɪŋ/',
        'teacher': '/ˈtitʃər/',
        'student': '/ˈstudənt/',
        'classroom': '/ˈklæsrum/',
        'blackboard': '/ˈblækbɔrd/',
        'desk': '/dɛsk/',
        'book': '/bʊk/',
        'pen': '/pɛn/',
        'notebook': '/ˈnoʊtbʊk/',
        'pencil': '/ˈpɛnsəl/',
        'schoolbag': '/ˈskulbæɡ/',
        'map': '/mæp/',
        'globe': '/ɡloʊb/',
        'drawing': '/ˈdrɔɪŋ/',
        'homework': '/ˈhoʊmwɜrk/',
        'gate': '/ɡeɪt/',
        'playground': '/ˈpleɪɡraʊnd/',
        'library': '/ˈlaɪbreri/',
        'cafeteria': '/ˌkæfəˈtɪriə/',
        'hallway': '/ˈhɔlweɪ/',
        'streetlight': '/ˈstritlaɪt/',
        'panda': '/ˈpændə/',
        'tiger': '/ˈtaɪɡər/',
        'lion': '/ˈlaɪən/',
        'monkey': '/ˈmʌŋki/',
        'giraffe': '/dʒəˈræf/',
        'rabbit': '/ˈræbɪt/',
        'squirrel': '/ˈskwɜrəl/',
        'elephant': '/ˈɛlɪfənt/',
        'hippo': '/ˈhɪpoʊ/',
        'peacock': '/ˈpikɑk/',
        'nest': '/nɛst/',
        'camel': '/ˈkæməl/',
        'lizard': '/ˈlɪzərd/',
        'dolphin': '/ˈdɑlfɪn/',
        'cage': '/keɪdʒ/',
        'grandpa': '/ˈɡrænpɑ/',
        'grandma': '/ˈɡrænmɑ/',
        'maternal': '/məˈtɜrnəl/',
        'dad': '/dæd/',
        'mom': '/mɑm/',
        'uncle': '/ˈʌŋkəl/',
        'aunt': '/ænt/',
        'brother': '/ˈbrʌðər/',
        'sister': '/ˈsɪstər/',
        'baby': '/ˈbeɪbi/',
        'child': '/tʃaɪld/',
        'puppy': '/ˈpʌpi/',
        'kitten': '/ˈkɪtn/',
        'bunny': '/ˈbʌni/',
        'tank': '/tæŋk/',
        'pot': '/pɑt/',
        'TV': '/ˌtiˈvi/',
        'computer': '/kəmˈpjutər/',
        'radio': '/ˈreɪdioʊ/',
        'frame': '/freɪm/',
        'bookshelf': '/ˈbʊkʃɛlf/',
        'toys': '/tɔɪz/',
        'pit': '/pɪt/',
        'blocks': '/blɑks/',
        'living': '/ˈlɪvɪŋ/',
        'room': '/rum/',
        'bedroom': '/ˈbɛdrum/',
        'kitchen': '/ˈkɪtʃən/',
        'dining': '/ˈdaɪnɪŋ/',
        'study': '/ˈstʌdi/',
        'bathroom': '/ˈbæθrum/',
        'balcony': '/ˈbælkəni/',
        'garage': '/ɡəˈrɑʒ/',
        'backyard': '/ˈbækjɑrd/',
        'birthday': '/ˈbɜrθdeɪ/',
        'person': '/ˈpɜrsən/',
        'candle': '/ˈkændəl/',
        'gift': '/ɡɪft/',
        'balloon': '/bəˈlun/',
        'dishes': '/ˈdɪʃɪz/',
        'noodles': '/ˈnudəlz/',
        'candy': '/ˈkændi/',
        'envelope': '/ˈɛnvəˌloʊp/',
        'card': '/kɑrd/',
        'ribbon': '/ˈrɪbən/',
        'table': '/ˈteɪbəl/',
        'chair': '/tʃɛr/',
        'holder': '/ˈhoʊldər/',
        'music': '/ˈmjuzɪk/',
        'noodles': '/ˈnudəlz/',
        'rice': '/raɪs/',
        'bun': '/bʌn/',
        'dumplings': '/ˈdʌmplɪŋz/',
        'pork': '/pɔrk/',
        'chicken': '/ˈtʃɪkɪn/',
        'fish': '/fɪʃ/',
        'beef': '/bif/',
        'shredded': '/ˈʃrɛdɪd/',
        'cucumber': '/ˈkjukʌmbər/',
        'tomato': '/təˈmeɪtoʊ/',
        'egg': '/ɛɡ/',
        'tofu': '/ˈtoʊfu/',
        'chopsticks': '/ˈtʃɑpstɪks/',
        'bowl': '/boʊl/',
        'plate': '/pleɪt/',
        'napkin': '/ˈnæpkɪn/',
        'glass': '/ɡlæs/',
        'teapot': '/ˈtipɑt/',
        'wine': '/waɪn/',
        'waiter': '/ˈweɪtər/',
        'chef': '/ʃɛf/',
        'guest': '/ɡɛst/',
        'boss': '/bɔs/',
        'menu': '/ˈmɛnju/',
        'dining': '/ˈdaɪnɪŋ/',
        'shop': '/ʃɑp/',
        'price': '/praɪs/',
        'car': '/kɑr/',
        'bus': '/bʌs/',
        'taxi': '/ˈtæksi/',
        'subway': '/ˈsʌbweɪ/',
        'train': '/treɪn/',
        'traffic': '/ˈtræfɪk/',
        'sidewalk': '/ˈsaɪdwɔk/',
        'overpass': '/ˈoʊvərpæs/',
        'underpass': '/ˈʌndərpæs/',
        'parking': '/ˈpɑrkɪŋ/',
        'lot': '/lɑt/',
        'police': '/pəˈlis/',
        'speed': '/spid/',
        'camera': '/ˈkæmərə/',
        'rearview': '/ˈrɪrvju/',
        'road': '/roʊd/',
        'street': '/strit/',
        'intersection': '/ˌɪntərˈsɛkʃən/',
        'elevated': '/ˈɛləveɪtɪd/',
        'tunnel': '/ˈtʌnəl/',
        'seller': '/ˈsɛlər/',
        'vendor': '/ˈvɛndər/',
        'green': '/ɡrin/',
        'cabbage': '/ˈkæbɪdʒ/',
        'carrot': '/ˈkærət/',
        'fresh': '/frɛʃ/',
        'stall': '/stɔl/',
        'canopy': '/ˈkænəpi/',
        'scale': '/skeɪl/',
        'bag': '/bæɡ/',
        'basket': '/ˈbæskɪt/',
        'market': '/ˈmɑrkɪt/',
        'festival': '/ˈfɛstɪvəl/',
        'firecrackers': '/ˈfaɪərˌkrækərz/',
        'lantern': '/ˈlæntərn/',
        'zongzi': '/ˈzɔŋztsi/',
        'ingot': '/ˈɪŋɡət/',
        'gold': '/ɡoʊld/',
        'garlic': '/ˈɡɑrlɪk/',
        'mooncake': '/ˈmunkeɪk/',
        'eaves': '/ivz/',
        'main': '/meɪn/',
        'decorative': '/ˈdɛkəreɪtɪv/',
        'couplets': '/ˈkʌpləts/',
        'painting': '/ˈpeɪntɪŋ/',
        'decorations': '/ˌdɛkəˈreɪʃənz/'
    };

    return ipaMap[word.toLowerCase()] || `/${word}/`;
}

// 默认通用词汇
function getDefaultWords() {
    return {
        core: [
            { chinese: "人们", pinyin: "rén men", english: "people", ipa: "/ˈpipl/" },
            { chinese: "物品", pinyin: "wù pǐn", english: "object", ipa: "/ˈɑbdʒekt/" },
            { chinese: "地方", pinyin: "dì fang", english: "place", ipa: "/pleɪs/" },
            { chinese: "时间", pinyin: "shí jiān", english: "time", ipa: "/taɪm/" },
            { chinese: "事情", pinyin: "shì qing", english: "matter", ipa: "/ˈmætər/" }
        ],
        items: [
            { chinese: "饮用水", pinyin: "yǐn yòng shuǐ", english: "water", ipa: "/ˈwɔtər/" },
            { chinese: "火焰", pinyin: "huǒ yàn", english: "fire", ipa: "/faɪər/" },
            { chinese: "大树", pinyin: "dà shù", english: "tree", ipa: "/tri/" },
            { chinese: "鲜花", pinyin: "xiān huā", english: "flower", ipa: "/ˈflaʊər/" },
            { chinese: "绿草", pinyin: "lǜ cǎo", english: "grass", ipa: "/ɡræs/" }
        ],
        environment: [
            { chinese: "天空", pinyin: "tiān kōng", english: "sky", ipa: "/skaɪ/" },
            { chinese: "地面", pinyin: "dì miàn", english: "ground", ipa: "/ɡraʊnd/" },
            { chinese: "高山", pinyin: "gāo shān", english: "mountain", ipa: "/ˈmaʊntən/" },
            { chinese: "河流", pinyin: "hé liú", english: "river", ipa: "/ˈrɪvər/" }
        ]
    };
}

// 导出到全局作用域（用于浏览器环境）
if (typeof window !== 'undefined') {
    window.WordBank = WordBank;
    window.getThemeWords = getThemeWords;
    window.getDefaultWords = getDefaultWords;
}

// 导出词汇库（用于Node.js环境）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { WordBank, getThemeWords, getDefaultWords };
}