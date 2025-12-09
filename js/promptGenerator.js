// 提示词生成器类
class PromptGenerator {
    constructor() {
        // 提示词模板
        this.template = `请生成一张儿童识字小报，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《{{标题}}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 {{主题/场景}} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「{{主题/场景}}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 {{主题/场景}} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 {{主题/场景}} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
{{核心词汇列表}}

**2. 常见物品/工具：**
{{物品词汇列表}}

**3. 环境与装饰：**
{{环境词汇列表}}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
    }

    // 生成完整的提示词
    generate(theme, title) {
        // 获取主题相关词汇
        const words = getThemeWords(theme);

        // 构建词汇列表
        const coreWords = this.buildWordList(words.core, 5);
        const itemWords = this.buildWordList(words.items, 8);
        const envWords = this.buildWordList(words.environment, 5);

        // 替换模板中的变量
        let prompt = this.template
            .replace(/\{\{主题\/场景\}\}/g, theme)
            .replace(/\{\{标题\}\}/g, title)
            .replace(/\{\{核心词汇列表\}\}/g, coreWords)
            .replace(/\{\{物品词汇列表\}\}/g, itemWords)
            .replace(/\{\{环境词汇列表\}\}/g, envWords);

        return prompt;
    }

    // 构建词汇列表字符串
    buildWordList(words, maxCount) {
        // 限制词汇数量
        const selectedWords = words.slice(0, maxCount);

        // 将词汇转换为带编号的列表
        const wordList = selectedWords.map((word, index) => {
            return `${index + 1}. ${word}`;
        }).join('\n');

        return wordList;
    }

    // 生成简化版提示词（用于调试或预览）
    generateSimple(theme, title) {
        const words = getThemeWords(theme);
        const coreWords = words.core.slice(0, 5).join('、');
        const itemWords = words.items.slice(0, 5).join('、');
        const envWords = words.environment.slice(0, 3).join('、');

        return `儿童识字小报《${title}》

核心词汇：${coreWords}
物品：${itemWords}
环境：${envWords}

要求：卡通插画风格，适合5-9岁儿童，每个物体都标注拼音和汉字`;
    }

    // 验证输入参数
    validateInput(theme, title) {
        const errors = [];

        if (!theme || theme.trim().length === 0) {
            errors.push('主题不能为空');
        }

        if (!title || title.trim().length === 0) {
            errors.push('标题不能为空');
        }

        if (theme && theme.length > 50) {
            errors.push('主题长度不能超过50个字符');
        }

        if (title && title.length > 100) {
            errors.push('标题长度不能超过100个字符');
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }

    // 获取可用主题列表
    getAvailableThemes() {
        return Object.keys(WordBank);
    }

    // 生成主题建议
    getThemeSuggestions(theme) {
        const suggestions = [];
        const themeLower = theme.toLowerCase();

        for (const key in WordBank) {
            if (key.toLowerCase().includes(themeLower) ||
                themeLower.includes(key.toLowerCase())) {
                suggestions.push(key);
            }
        }

        return suggestions;
    }
}

// 创建全局实例
const promptGenerator = new PromptGenerator();

// 导出到全局作用域（用于浏览器环境）
if (typeof window !== 'undefined') {
    window.PromptGenerator = PromptGenerator;
    window.promptGenerator = promptGenerator;
}

// 导出供其他模块使用（用于Node.js环境）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { PromptGenerator, promptGenerator };
}