// 简化的初始化脚本
(function() {
    console.log('开始初始化应用...');

    // 检查必要的模块
    const modules = {
        'API_CONFIG': window.API_CONFIG,
        'getThemeWords': window.getThemeWords,
        'promptGenerator': window.promptGenerator,
        'apiManager': window.apiManager,
        'App': window.App
    };

    let allLoaded = true;
    for (const [name, module] of Object.entries(modules)) {
        if (typeof module === 'undefined') {
            console.error(`${name} 未加载`);
            allLoaded = false;
        } else {
            console.log(`${name} ✓`);
        }
    }

    if (!allLoaded) {
        console.error('部分模块未加载');
        return;
    }

    // 初始化应用
    try {
        new App();
        console.log('应用初始化成功');
    } catch (error) {
        console.error('应用初始化失败:', error);
    }
})();