#!/usr/bin/env node

/**
 * GeoPort 部署测试脚本
 * 用于验证 Vercel 部署是否成功
 */

const https = require('https');
const http = require('http');

// 配置
const config = {
    baseUrl: process.argv[2] || 'http://localhost:3000',
    timeout: 10000
};

console.log(`🧪 开始测试 GeoPort 部署: ${config.baseUrl}`);

// 测试用例
const tests = [
    {
        name: '健康检查',
        path: '/api/health',
        method: 'GET',
        expected: { status: 'ok' }
    },
    {
        name: 'Web 界面访问',
        path: '/',
        method: 'GET',
        expected: 'html'
    },
    {
        name: 'API 设置定位',
        path: '/api/v1/set-location',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo_token'
        },
        data: {
            latitude: 39.9042,
            longitude: 116.4074,
            device_id: 'test_device',
            source: 'test'
        },
        expected: { success: true }
    },
    {
        name: 'API 停止定位',
        path: '/api/v1/stop-location',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer demo_token'
        },
        data: {
            device_id: 'test_device',
            source: 'test'
        },
        expected: { success: true }
    }
];

// HTTP 请求函数
function makeRequest(options, data = null) {
    return new Promise((resolve, reject) => {
        const isHttps = options.protocol === 'https:';
        const client = isHttps ? https : http;
        
        const req = client.request(options, (res) => {
            let body = '';
            
            res.on('data', (chunk) => {
                body += chunk;
            });
            
            res.on('end', () => {
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: body
                });
            });
        });
        
        req.on('error', reject);
        req.setTimeout(config.timeout, () => {
            req.destroy();
            reject(new Error('请求超时'));
        });
        
        if (data) {
            req.write(JSON.stringify(data));
        }
        
        req.end();
    });
}

// 运行测试
async function runTests() {
    let passed = 0;
    let failed = 0;
    
    for (const test of tests) {
        try {
            console.log(`\n🔍 测试: ${test.name}`);
            
            const url = new URL(config.baseUrl + test.path);
            const options = {
                hostname: url.hostname,
                port: url.port || (url.protocol === 'https:' ? 443 : 80),
                path: url.pathname + url.search,
                method: test.method,
                protocol: url.protocol,
                headers: test.headers || {}
            };
            
            const response = await makeRequest(options, test.data);
            
            // 检查响应
            if (response.statusCode >= 200 && response.statusCode < 300) {
                if (test.expected === 'html') {
                    if (response.body.includes('<html') || response.body.includes('<!DOCTYPE')) {
                        console.log(`✅ ${test.name} - 通过`);
                        passed++;
                    } else {
                        console.log(`❌ ${test.name} - 失败: 不是有效的 HTML`);
                        failed++;
                    }
                } else if (typeof test.expected === 'object') {
                    try {
                        const data = JSON.parse(response.body);
                        const hasExpected = Object.keys(test.expected).every(key => 
                            data.hasOwnProperty(key) && data[key] === test.expected[key]
                        );
                        
                        if (hasExpected) {
                            console.log(`✅ ${test.name} - 通过`);
                            console.log(`   响应: ${JSON.stringify(data, null, 2)}`);
                            passed++;
                        } else {
                            console.log(`❌ ${test.name} - 失败: 响应不匹配`);
                            console.log(`   期望: ${JSON.stringify(test.expected)}`);
                            console.log(`   实际: ${JSON.stringify(data)}`);
                            failed++;
                        }
                    } catch (e) {
                        console.log(`❌ ${test.name} - 失败: 无效的 JSON 响应`);
                        console.log(`   响应: ${response.body}`);
                        failed++;
                    }
                }
            } else {
                console.log(`❌ ${test.name} - 失败: HTTP ${response.statusCode}`);
                console.log(`   响应: ${response.body}`);
                failed++;
            }
            
        } catch (error) {
            console.log(`❌ ${test.name} - 失败: ${error.message}`);
            failed++;
        }
    }
    
    // 测试结果
    console.log(`\n📊 测试结果:`);
    console.log(`✅ 通过: ${passed}`);
    console.log(`❌ 失败: ${failed}`);
    console.log(`📈 成功率: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);
    
    if (failed === 0) {
        console.log(`\n🎉 所有测试通过！GeoPort 部署成功！`);
        process.exit(0);
    } else {
        console.log(`\n⚠️  有 ${failed} 个测试失败，请检查部署配置`);
        process.exit(1);
    }
}

// 运行测试
runTests().catch(error => {
    console.error(`💥 测试运行失败: ${error.message}`);
    process.exit(1);
});