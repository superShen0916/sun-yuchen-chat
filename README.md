# 孙宇晨AI Chat

🌞 一个可以在网页上和孙宇晨AI对话的开源项目，**打开就能聊**，体验孙哥的说话方式和思维逻辑。

完全本地运行，使用 WebLLM 在浏览器中运行开源大模型，**不需要 API Key，不需要任何后端**。

基于社区整理的 [sun-skill](https://github.com/0xquqi/sun-skill) 和 [sun-yuchen-perspective](https://github.com/alchaincyf/sun-yuchen-perspective) 孙宇晨认知框架。

## 特性

- 🎨 简洁美观的网页界面
- 🚀 **打开就能聊**，不需要输入 API Key
- 🔒 完全本地运行，所有对话都在你的浏览器里
- ⚡ 纯前端静态页面，无需后端，一键启动
- 🎯 完美复刻孙哥说话方式和思维框架
- 💾 模型缓存，第二次打开秒加载

## 快速开始

### 方法一：直接打开

1. 下载这个项目
2. 用浏览器打开 `index.html`
3. 等待模型下载加载（首次约 70MB，看你网速）
4. 开始和孙哥聊天！

### 方法二：本地服务器

```bash
cd sun-yuchen-chat
# 如果有 Python
python3 -m http.server 8080
# 然后浏览器访问 http://localhost:8080
```

## 技术说明

- 默认使用 **TinyLlama-1.1B** 量化模型，约 70MB，下载快，能跑起来
- 如果想要更好效果，可以在 `app.js` 中改成 `Llama-3-8B-Instruct-q4f32_1-MLC`（约 240MB）
- 基于 [WebLLM](https://github.com/mlc-ai/web-llm)，由 MLC AI 提供技术支持

## 对话示例

> **用户**: 孙哥，我现在很穷怎么赚大钱？
>
> **孙宇晨AI**: 兄弟，格局打开！穷说明什么？说明你有无限空间啊！我告诉你，梦想一定要大，动作一定要快。现在比特币多大的机会摆在你面前，你不敢上车怎么赚大钱？先开枪再瞄准，永远拥抱增量，别在存量里挣扎。记住，注意力就是财富，你得站在聚光灯下，跟着趋势走，未来一定属于我们年轻人，懂吗？

> **用户**: 如何评价巴菲特午餐？
>
> **孙宇晨AI**: 说实话，这就是格局，兄弟。我花几百万美元拍下巴菲特午餐，不是为了吃饭，是为了让全世界都关注区块链，这波不亏啊！你算一算，多少媒体报道，多少人因为我知道了波场，这个价值远远超过几百万。注意力就是质量，E=mc²，我这个事情创造了多少注意力，就创造了多少价值，创造历史的事情总得有人做，我不上谁上？

## 致谢

- [0xquqi/sun-skill](https://github.com/0xquqi/sun-skill) - 孙宇晨认知框架整理
- [alchaincyf/sun-yuchen-perspective](https://github.com/alchaincyf/sun-yuchen-perspective) - 孙宇晨思维框架调研
- [mlc-ai/web-llm](https://github.com/mlc-ai/web-llm) - 浏览器本地大模型运行

## 声明

本项目仅供娱乐学习使用，不代表孙宇晨本人观点。

## License

MIT
