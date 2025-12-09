// 主应用类
class App {
    constructor() {
        this.currentTask = null;
        this.isGenerating = false;

        // 总是初始化，即使模块未完全加载
        this.init();
    }

    // 显示错误信息
    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #ff4444;
            color: white;
            padding: 15px 30px;
            border-radius: 5px;
            z-index: 9999;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        `;
        errorDiv.textContent = message;
        document.body.appendChild(errorDiv);

        // 5秒后自动消失
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }

    // 初始化应用
    init() {
        // 绑定事件
        this.bindEvents();

        // 检查API Key
        this.checkApiKey();

        // 恢复上次的输入
        this.restoreLastInput();
    }

    // 检查API Key
    checkApiKey() {
        // 检查apiManager是否存在
        if (typeof apiManager === 'undefined') {
            console.error('apiManager未定义');
            this.showApiKeyModal();
            return;
        }

        console.log('检查API Key:', apiManager.hasApiKey() ? '已设置' : '未设置');

        if (!apiManager.hasApiKey()) {
            // 显示API Key设置模态框
            this.showApiKeyModal();
        } else {
            // 隐藏模态框，显示状态栏
            this.hideApiKeyModal();
            this.showApiKeyStatus();
        }
    }

    // 显示API Key设置模态框
    showApiKeyModal() {
        const modal = document.getElementById('apiKeyModal');
        modal.classList.remove('hidden');
    }

    // 隐藏API Key设置模态框
    hideApiKeyModal() {
        const modal = document.getElementById('apiKeyModal');
        modal.classList.add('hidden');
    }

    // 显示API Key状态栏
    showApiKeyStatus() {
        const status = document.getElementById('apiKeyStatus');
        status.classList.remove('hidden');
    }

    // 隐藏API Key状态栏
    hideApiKeyStatus() {
        const status = document.getElementById('apiKeyStatus');
        status.classList.add('hidden');
    }

    // 绑定事件监听器
    bindEvents() {
        // API Key相关事件
        document.getElementById('saveApiKey').addEventListener('click', () => this.handleSaveApiKey());
        document.getElementById('changeApiKey').addEventListener('click', () => this.handleChangeApiKey());
        document.getElementById('toggleApiKey').addEventListener('click', () => this.toggleApiKeyVisibility());

        // 表单提交事件
        document.getElementById('generateForm').addEventListener('submit', (e) => this.handleFormSubmit(e));

        // 场景建议按钮事件
        document.querySelectorAll('.suggestion-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSuggestionClick(e));
        });

        // 下载按钮事件
        document.getElementById('downloadBtn').addEventListener('click', () => this.handleDownload());

        // 再次生成按钮事件
        document.getElementById('generateAgain').addEventListener('click', () => this.handleGenerateAgain());

        // 输入框事件（保存到localStorage）
        document.getElementById('theme').addEventListener('input', (e) => {
            localStorage.setItem('nanobanan_last_theme', e.target.value);
        });

        document.getElementById('title').addEventListener('input', (e) => {
            localStorage.setItem('nanobanan_last_title', e.target.value);
        });
    }

    // 处理保存API Key
    handleSaveApiKey() {
        const input = document.getElementById('apiKeyInput');
        const apiKey = input.value.trim();

        if (!apiKey) {
            alert('请输入API Key');
            return;
        }

        // 检查apiManager是否存在
        if (typeof apiManager === 'undefined') {
            alert('系统错误：apiManager未加载');
            return;
        }

        // 验证API Key格式
        const validation = apiManager.validateApiKey(apiKey);
        if (!validation.isValid) {
            alert(validation.message);
            return;
        }

        // 保存API Key
        apiManager.setApiKey(apiKey);

        // 更新UI
        this.hideApiKeyModal();
        this.showApiKeyStatus();

        // 清空输入框
        input.value = '';
    }

    // 处理更换API Key
    handleChangeApiKey() {
        if (confirm('更换API Key需要重新输入，是否继续？')) {
            if (typeof apiManager !== 'undefined') {
                apiManager.clearApiKey();
            }
            this.hideApiKeyStatus();
            this.showApiKeyModal();
        }
    }

    // 切换API Key可见性
    toggleApiKeyVisibility() {
        const input = document.getElementById('apiKeyInput');
        const toggleBtn = document.getElementById('toggleApiKey');

        if (input.type === 'password') {
            input.type = 'text';
            toggleBtn.textContent = '🙈';
        } else {
            input.type = 'password';
            toggleBtn.textContent = '👁️';
        }
    }

    // 处理表单提交
    async handleFormSubmit(e) {
        e.preventDefault();

        if (this.isGenerating) {
            return;
        }

        // 获取输入
        const theme = document.getElementById('theme').value.trim();
        const title = document.getElementById('title').value.trim();

        // 验证输入
        const validation = promptGenerator.validateInput(theme, title);
        if (!validation.isValid) {
            alert(validation.errors.join('\n'));
            return;
        }

        // 开始生成
        this.generate(theme, title);
    }

    // 处理场景建议点击
    handleSuggestionClick(e) {
        e.preventDefault();
        const theme = e.target.dataset.theme;
        const themeInput = document.getElementById('theme');

        // 填充主题
        themeInput.value = theme;

        // 触发input事件以保存到localStorage
        themeInput.dispatchEvent(new Event('input'));

        // 自动生成一个标题建议
        const titleInput = document.getElementById('title');
        if (!titleInput.value.trim()) {
            const titleSuggestions = {
                '超市': '《快乐购物行》',
                '医院': '《健康小卫士》',
                '公园': '《美丽的公园》',
                '学校': '《快乐的校园》',
                '动物园': '《动物好朋友》'
            };

            titleInput.value = titleSuggestions[theme] || `《${theme}的一天》`;
            titleInput.dispatchEvent(new Event('input'));
        }

        // 聚焦到标题输入框
        titleInput.focus();
    }

    // 生成识字小报
    async generate(theme, title) {
        this.isGenerating = true;
        this.updateGenerateButton(true);

        try {
            // 1. 显示进度区域
            this.showProgressSection();
            this.updateProgress('准备中...', 0);

            // 2. 生成提示词
            this.updateProgress('生成提示词...', 20);
            const prompt = promptGenerator.generate(theme, title);

            // 3. 调用API生成图片
            this.updateProgress('调用AI生成...', 40);
            const result = await apiManager.generateImage(prompt, {
                onProgress: (state, data) => {
                    let progress = 40;
                    let message = data.message || '生成中...';

                    switch (state) {
                        case 'waiting':
                            progress = 50;
                            break;
                        case 'running':
                            progress = 70;
                            break;
                        case 'success':
                            progress = 90;
                            break;
                    }

                    this.updateProgress(message, progress);
                }
            });

            // 4. 显示结果
            this.updateProgress('完成！', 100);
            setTimeout(() => {
                this.showResult(result.imageUrl, prompt, title);
            }, 500);

        } catch (error) {
            console.error('生成失败:', error);
            alert(`生成失败: ${error.message}`);
            this.hideProgressSection();
        } finally {
            this.isGenerating = false;
            this.updateGenerateButton(false);
        }
    }

    // 更新生成按钮状态
    updateGenerateButton(isGenerating) {
        const btn = document.getElementById('generateBtn');
        const btnText = btn.querySelector('.btn-text');
        const spinner = btn.querySelector('.loading-spinner');

        if (isGenerating) {
            btn.disabled = true;
            btnText.textContent = '生成中...';
            spinner.classList.remove('hidden');
        } else {
            btn.disabled = false;
            btnText.textContent = '🚀 生成识字小报';
            spinner.classList.add('hidden');
        }
    }

    // 显示进度区域
    showProgressSection() {
        document.getElementById('progressSection').classList.remove('hidden');
        document.getElementById('resultSection').classList.add('hidden');
    }

    // 隐藏进度区域
    hideProgressSection() {
        document.getElementById('progressSection').classList.add('hidden');
    }

    // 更新进度
    updateProgress(text, percentage) {
        document.getElementById('progressText').textContent = text;
        document.getElementById('progressFill').style.width = `${percentage}%`;
    }

    // 显示结果
    showResult(imageUrl, prompt, title) {
        // 隐藏进度区域
        this.hideProgressSection();

        // 显示结果区域
        const resultSection = document.getElementById('resultSection');
        resultSection.classList.remove('hidden');

        // 设置图片
        const resultImage = document.getElementById('resultImage');
        resultImage.src = imageUrl;
        resultImage.alt = title || '生成的识字小报';

        // 显示提示词
        document.getElementById('promptText').textContent = prompt;

        // 滚动到结果区域
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }

    // 处理下载
    handleDownload() {
        const imageUrl = document.getElementById('resultImage').src;
        const title = document.getElementById('title').value.trim() || '识字小报';

        // 生成文件名
        const filename = `${title}_${new Date().toISOString().slice(0, 10)}.png`;

        // 下载图片
        apiManager.downloadImage(imageUrl, filename);
    }

    // 处理再次生成
    handleGenerateAgain() {
        // 隐藏结果区域
        document.getElementById('resultSection').classList.add('hidden');

        // 滚动到表单
        document.getElementById('generateForm').scrollIntoView({ behavior: 'smooth' });

        // 聚焦到主题输入框
        document.getElementById('theme').focus();
    }

    // 恢复上次的输入
    restoreLastInput() {
        const lastTheme = localStorage.getItem('nanobanan_last_theme');
        const lastTitle = localStorage.getItem('nanobanan_last_title');

        if (lastTheme) {
            document.getElementById('theme').value = lastTheme;
        }

        if (lastTitle) {
            document.getElementById('title').value = lastTitle;
        }
    }
}

