const https = require('https');
const http = require('http');

// 从命令行参数获取URL，如果没有提供则使用默认值
const testUrl = process.argv[2] || 'http://localhost:3000';

console.log(`🧪 开始测试部署: ${testUrl}`);
console.log('=' .repeat(50));

// 解析URL
const url = new URL(testUrl);
const isHttps = url.protocol === 'https:';
const client = isHttps ? https : http;

// 测试用例
const tests = [
    {
        name: '健康检查',
        path: '/api/health',
        method: 'GET'
    },
    {
        name: 'Web界面',
        path: '/',
        method: 'GET'
    },
    {
        name: '服务器统计',
        path: '/api/stats',
        method: 'GET'
    },
    {
        name: '设置定位API',
        path: '/api/v1/set-location',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo_token'
        },
        data: JSON.stringify({
            latitude: 39.9042,
            longitude: 116.4074,
            device_id: 'test-device',
            source: 'deploy-test'
        })
    },
    {
        name: '获取状态API',
        path: '/api/v1/status',
        method: 'GET',
        headers: {
            'Authorization': 'Bearer demo_token',
            'X-Device-ID': 'test-device'
        }
    },
    {
        name: '停止定位API',
        path: '/api/v1/stop-location',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo_token'
        },
        data: JSON.stringify({
            device_id: 'test-device'
        })
    },
    {
        name: '快捷指令文件',
        path: '/shortcuts/GeoPortLocation.shortcut',
        method: 'GET'
    }
];

// 执行测试
async function runTest(test) {
    return new Promise((resolve) => {
        const options = {
            hostname: url.hostname,
            port: url.port || (isHttps ? 443 : 80),
            path: test.path,
            method: test.method,
            headers: test.headers || {},
            timeout: 10000
        };

        const req = client.request(options, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                const success = res.statusCode >= 200 && res.statusCode < 300;
                let responseData = data;
                
                // 尝试解析JSON响应
                try {
                    if (res.headers['content-type']?.includes('application/json')) {
                        responseData = JSON.parse(data);
                    }
                } catch (e) {
                    // 保持原始数据
                }
                
                resolve({
                    success,
                    statusCode: res.statusCode,
                    data: responseData,
                    headers: res.headers
                });
            });
        });

        req.on('error', (error) => {
            resolve({
                success: false,
                error: error.message
            });
        });

        req.on('timeout', () => {
            req.destroy();
            resolve({
                success: false,
                error: '请求超时'
            });
        });

        if (test.data) {
            req.write(test.data);
        }
        
        req.end();
    });
}

// 运行所有测试
async function runAllTests() {
    let passedTests = 0;
    let totalTests = tests.length;
    const results = [];

    for (const test of tests) {
        process.stdout.write(`📋 ${test.name}... `);
        
        const result = await runTest(test);
        results.push({ test: test.name, result });
        
        if (result.success) {
            console.log(`✅ 通过 (${result.statusCode})`);
            passedTests++;
            
            // 显示一些有用的信息
            if (test.name === '健康检查' && result.data) {
                try {
                    const healthData = typeof result.data === 'string' ? JSON.parse(result.data) : result.data;
                    console.log(`   平台: ${healthData.platform || 'unknown'}`);
                    console.log(`   活跃会话: ${healthData.activeSessions || 0}`);
                } catch (e) {
                    // 忽略解析错误
                }
            }
        } else {
            console.log(`❌ 失败 (${result.statusCode || 'ERROR'})`);
            if (result.error) {
                console.log(`   错误: ${result.error}`);
            }
        }
    }

    console.log('=' .repeat(50));
    console.log(`📊 测试结果: ${passedTests}/${totalTests} 通过`);
    
    if (passedTests === totalTests) {
        console.log('🎉 所有测试通过！部署成功！');
        console.log('');
        console.log('📋 部署信息:');
        console.log(`🌐 Web控制面板: ${testUrl}`);
        console.log(`📱 API基础地址: ${testUrl}/api/v1`);
        console.log(`📁 快捷指令文件: ${testUrl}/shortcuts/`);
        console.log('');
        console.log('🔗 快捷指令下载链接:');
        console.log(`   GeoPortLocation: ${testUrl}/shortcuts/GeoPortLocation.shortcut`);
        console.log(`   GeoPortStop: ${testUrl}/shortcuts/GeoPortStop.shortcut`);
        console.log(`   GeoPortQuickLocations: ${testUrl}/shortcuts/GeoPortQuickLocations.shortcut`);
        console.log('');
        console.log('⚙️  下一步:');
        console.log('1. 在iPhone上下载并安装快捷指令文件');
        console.log('2. 在快捷指令中更新API地址为上述地址');
        console.log('3. 访问Web控制面板开始使用');
    } else {
        console.log('⚠️  部分测试失败，请检查部署配置');
        console.log('');
        console.log('🔍 失败的测试:');
        results.forEach(({ test, result }) => {
            if (!result.success) {
                console.log(`   - ${test}: ${result.error || result.statusCode}`);
            }
        });
        process.exit(1);
    }
}

// 显示使用说明
if (process.argv.includes('--help') || process.argv.includes('-h')) {
    console.log('使用方法:');
    console.log('  node deploy-test.js [URL]');
    console.log('');
    console.log('示例:');
    console.log('  node deploy-test.js https://your-app.vercel.app');
    console.log('  node deploy-test.js http://localhost:3000');
    console.log('');
    console.log('如果不提供URL，将默认测试 http://localhost:3000');
    process.exit(0);
}

runAllTests().catch(console.error);