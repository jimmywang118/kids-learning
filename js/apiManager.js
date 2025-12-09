// API管理器类 - 处理与Nano Banana Pro API的交互
class APIManager {
    constructor() {
        this.baseUrl = API_CONFIG.BASE_URL;
        this.apiKey = null;
        this.pollingInterval = 2000; // 轮询间隔2秒
        this.maxPollingTime = 120000; // 最大轮询时间2分钟
        this.abortController = null;
    }

    // 设置API Key
    setApiKey(apiKey) {
        this.apiKey = apiKey;
        // 同时保存到localStorage
        localStorage.setItem('nanobanan_api_key', apiKey);
    }

    // 从localStorage获取API Key
    getApiKey() {
        if (!this.apiKey) {
            this.apiKey = localStorage.getItem('nanobanan_api_key');
            console.log('从localStorage获取API Key:', this.apiKey ? '存在' : '不存在');
        }
        return this.apiKey;
    }

    // 清除API Key
    clearApiKey() {
        this.apiKey = null;
        localStorage.removeItem('nanobanan_api_key');
    }

    // 检查API Key是否存在
    hasApiKey() {
        const apiKey = this.getApiKey();
        return apiKey !== null && apiKey !== '' && apiKey.trim() !== '';
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('API Key未设置，请先设置API Key');
        }

        // 准备请求数据
        const requestData = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: options.aspectRatio || '3:4', // A4比例
                resolution: options.resolution || '2K',
                output_format: options.outputFormat || 'png'
            }
        };

        // 如果提供了回调URL，添加到请求中
        if (options.callbackUrl) {
            requestData.callBackUrl = options.callbackUrl;
        }

        try {
            const response = await fetch(`${this.baseUrl}/api/v1/jobs/createTask`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(requestData)
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.msg || `请求失败: ${response.status}`);
            }

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(data.msg || '创建任务失败');
            }

            return data.data.taskId;
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('网络连接失败，请检查网络连接');
            }
            throw error;
        }
    }

    // 查询任务状态
    async queryTask(taskId) {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('API Key未设置');
        }

        try {
            const response = await fetch(
                `${this.baseUrl}/api/v1/jobs/recordInfo?taskId=${taskId}`,
                {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${apiKey}`
                    }
                }
            );

            if (!response.ok) {
                throw new Error(`查询失败: ${response.status}`);
            }

            const data = await response.json();

            if (data.code !== 200) {
                throw new Error(data.msg || '查询任务状态失败');
            }

            return data.data;
        } catch (error) {
            if (error instanceof TypeError && error.message.includes('fetch')) {
                throw new Error('网络连接失败，请检查网络连接');
            }
            throw error;
        }
    }

    // 轮询任务结果
    async pollForResult(taskId, onProgress) {
        const startTime = Date.now();
        this.abortController = new AbortController();

        return new Promise((resolve, reject) => {
            const poll = async () => {
                // 检查是否超时
                if (Date.now() - startTime > this.maxPollingTime) {
                    reject(new Error('生成超时，请稍后重试'));
                    return;
                }

                // 检查是否被取消
                if (this.abortController.signal.aborted) {
                    reject(new Error('操作已取消'));
                    return;
                }

                try {
                    const result = await this.queryTask(taskId);

                    // 报告进度
                    if (onProgress) {
                        onProgress(result.state, result);
                    }

                    // 判断任务状态
                    switch (result.state) {
                        case 'success':
                            // 解析结果
                            const resultJson = JSON.parse(result.resultJson || '{}');
                            if (resultJson.resultUrls && resultJson.resultUrls.length > 0) {
                                resolve({
                                    imageUrl: resultJson.resultUrls[0],
                                    costTime: result.costTime,
                                    completeTime: result.completeTime
                                });
                            } else {
                                reject(new Error('生成完成但未获取到图片'));
                            }
                            break;

                        case 'fail':
                            reject(new Error(result.failMsg || '生成失败'));
                            break;

                        case 'waiting':
                        case 'running':
                            // 继续轮询
                            setTimeout(poll, this.pollingInterval);
                            break;

                        default:
                            reject(new Error(`未知任务状态: ${result.state}`));
                    }
                } catch (error) {
                    reject(error);
                }
            };

            // 开始轮询
            poll();
        });
    }

    // 取消当前任务
    cancelCurrentTask() {
        if (this.abortController) {
            this.abortController.abort();
            this.abortController = null;
        }
    }

    // 生成图片（整合流程）
    async generateImage(prompt, options = {}) {
        const onProgress = options.onProgress || (() => {});

        try {
            // 第一步：创建任务
            onProgress('creating', { message: '创建生成任务...' });
            const taskId = await this.createTask(prompt, options);

            // 第二步：轮询结果
            onProgress('polling', { message: '等待生成结果...' });
            const result = await this.pollForResult(taskId, (state, data) => {
                let message = '';
                switch (state) {
                    case 'waiting':
                        message = '任务排队中...';
                        break;
                    case 'running':
                        message = '正在生成图片...';
                        break;
                    case 'success':
                        message = '生成完成！';
                        break;
                    default:
                        message = '处理中...';
                }
                onProgress(state, { message, data });
            });

            return result;
        } catch (error) {
            throw error;
        }
    }

    // 下载图片
    downloadImage(imageUrl, filename) {
        // 创建a标签
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = filename || '识字小报.png';
        link.target = '_blank';

        // 触发下载
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    // 验证API Key格式
    validateApiKey(apiKey) {
        if (!apiKey || typeof apiKey !== 'string') {
            return { isValid: false, message: 'API Key不能为空' };
        }

        if (apiKey.length < 10) {
            return { isValid: false, message: 'API Key长度不正确' };
        }

        // 检查是否包含基本字符
        if (!/^[a-zA-Z0-9]+$/.test(apiKey)) {
            return { isValid: false, message: 'API Key格式不正确' };
        }

        return { isValid: true, message: 'API Key格式正确' };
    }
}

// 创建全局实例
const apiManager = new APIManager();

// 导出到全局作用域（用于浏览器环境）
if (typeof window !== 'undefined') {
    window.APIManager = APIManager;
    window.apiManager = apiManager;
}

// 导出供其他模块使用（用于Node.js环境）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { APIManager, apiManager };
}