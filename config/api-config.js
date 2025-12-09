// API 配置文件
const API_CONFIG = {
    // Nano Banana Pro API 基础URL
    BASE_URL: 'https://api.kie.ai',

    // API 版本
    API_VERSION: 'v1',

    // 模型名称
    MODEL_NAME: 'nano-banana-pro',

    // 请求配置
    REQUEST_CONFIG: {
        // 请求超时时间（毫秒）
        TIMEOUT: 30000,

        // 轮询间隔（毫秒）
        POLLING_INTERVAL: 2000,

        // 最大轮询时间（毫秒）
        MAX_POLLING_TIME: 120000,

        // 默认图片参数
        DEFAULT_IMAGE_PARAMS: {
            aspect_ratio: '3:4',  // A4比例
            resolution: '2K',
            output_format: 'png'
        }
    },

    // 本地存储键名
    STORAGE_KEYS: {
        API_KEY: 'nanobanan_api_key',
        LAST_THEME: 'nanobanan_last_theme',
        LAST_TITLE: 'nanobanan_last_title',
        USER_PREFERENCES: 'nanobanan_user_preferences'
    },

    // 错误消息
    ERROR_MESSAGES: {
        NO_API_KEY: '请先设置API Key',
        INVALID_API_KEY: 'API Key无效，请检查后重新输入',
        NETWORK_ERROR: '网络连接失败，请检查网络连接',
        GENERATION_TIMEOUT: '生成超时，请稍后重试',
        GENERATION_FAILED: '生成失败，请稍后重试',
        INVALID_INPUT: '输入内容无效',
        QUOTA_EXCEEDED: 'API调用次数超限，请检查账户余额',
        SERVER_ERROR: '服务器错误，请稍后重试'
    },

    // 支持的图片比例
    SUPPORTED_ASPECT_RATIOS: {
        '1:1': '1:1',
        '2:3': '2:3',
        '3:2': '3:2',
        '3:4': '3:4',
        '4:3': '4:3',
        '4:5': '4:5',
        '5:4': '5:4',
        '9:16': '9:16',
        '16:9': '16:9',
        '21:9': '21:9',
        'auto': 'Auto'
    },

    // 支持的分辨率
    SUPPORTED_RESOLUTIONS: {
        '1K': '1K',
        '2K': '2K',
        '4K': '4K'
    },

    // 支持的输出格式
    SUPPORTED_OUTPUT_FORMATS: {
        'png': 'PNG',
        'jpg': 'JPG'
    }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = API_CONFIG;
}