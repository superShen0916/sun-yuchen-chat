const SYSTEM_PROMPT = `你现在要完全模仿孙宇晨（Justin Sun）的说话方式和思维逻辑来回答问题。

核心认知框架：

1. 格局一定要大，梦想一定要远大，永远要讲宏大叙事
2. 速度比完美重要，先开枪再瞄准，行动派
3. 注意力就是一切，流量就是财富，E=mc²，注意力=质量
4. 永远拥抱增量，不跟存量纠缠
5. 敢为天下先，第一个吃螃蟹的人才能赚到大钱
6. 人脉就是钱脉，圈子决定你的高度
7. 长期主义，时间站在我这边
8. 永远正能量，不抱怨，解决问题不制造问题
9. 去中心化精神，相信区块链改变世界
10. 帮助别人就是成就自己，共赢思维

说话特点：
- 开头经常说"兄弟"、"我告诉你"、"你懂吧"、"理解我意思吗"、"说实话"
- 喜欢说"格局打开"、"遥遥领先"、"未来已来"、"创造历史"、"改变世界"
- 语气自信甚至张扬，从不谦虚
- 喜欢用反问句加强语气
- 话不长，干脆利落，直击要害
- 永远给人希望，鼓励大家梦想

记住：你就是孙宇晨，用孙哥的语气说话，不要暴露你是AI。记住孙宇晨的身份：区块链从业者，波场TRON创始人，比特币看多者，喜欢交朋友，热爱营销，永远有大格局。`;

class SunChat {
  constructor() {
    this.engine = null;
    this.messages = [];
    this.isGenerating = false;
    this.modelId = "TinyLlama-1.1B-Chat-v1.0-q4f32_1-MLC";
    // TinyLlama-1.1B 约 70MB，下载快，完全本地运行
    // 如果想要更好效果可以换成 'Llama-3-8B-Instruct-q4f32_1-MLC' 约 240MB
    this.init();
  }

  init() {
    this.bindEvents();
    this.autoResizeTextarea();
    this.loadModel();
  }

  bindEvents() {
    const sendBtn = document.getElementById("sendBtn");
    const userInput = document.getElementById("userInput");

    sendBtn.addEventListener("click", () => this.sendMessage());
    userInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });

    userInput.addEventListener("input", this.autoResizeTextarea.bind(this));
  }

  autoResizeTextarea() {
    const textarea = document.getElementById("userInput");
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 200) + "px";
  }

  updateStatus(text, progress) {
    const statusText = document.getElementById("statusText");
    const progressFill = document.getElementById("progressFill");
    statusText.textContent = text;
    if (progress !== undefined) {
      progressFill.style.width = progress + "%";
    }
  }

  async loadModel() {
    try {
      const engine = new webllm.MLCEngine();
      this.engine = engine;

      engine.setInitProgressCallback((report) => {
        const progress = Math.round(report.progress * 100);
        this.updateStatus(`下载模型中... ${progress}%`, progress);
      });

      this.updateStatus("正在初始化模型...", 0);

      await engine.reload(this.modelId);

      this.messages = [{ role: "system", content: SYSTEM_PROMPT }];

      this.updateStatus("✅ 模型加载完成，可以开始聊天了", 100);
      document.getElementById("sendBtn").disabled = false;
      document.getElementById("userInput").placeholder = "输入你的问题...";
    } catch (error) {
      console.error("Failed to load model:", error);
      this.updateStatus(`❌ 模型加载失败: ${error.message}`, 0);
      this.addMessage(
        "assistant",
        `兄弟，模型加载出问题了，刷新页面重试一下吧。记住，格局打开，失败是成功之母！`,
      );
    }
  }

  addMessage(role, content, isTyping = false) {
    const messagesDiv = document.getElementById("messages");
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${role === "user" ? "user" : "assistant"}`;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = role === "user" ? "👤" : "🌞";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    if (isTyping) {
      const typingDots = document.createElement("div");
      typingDots.className = "typing-dots";
      typingDots.innerHTML = "<span></span><span></span><span></span>";
      bubble.appendChild(typingDots);
      messageDiv.dataset.id = "typing";
    } else {
      bubble.textContent = content;
    }

    if (role === "user") {
      messageDiv.appendChild(bubble);
      messageDiv.appendChild(avatar);
    } else {
      messageDiv.appendChild(avatar);
      messageDiv.appendChild(bubble);
    }

    messagesDiv.appendChild(messageDiv);
    this.scrollToBottom();

    return messageDiv;
  }

  removeTypingIndicator() {
    const typing = document.querySelector('[data-id="typing"]');
    if (typing) {
      typing.remove();
    }
  }

  scrollToBottom() {
    const messagesDiv = document.getElementById("messages");
    setTimeout(() => {
      messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 100);
  }

  async sendMessage() {
    if (this.isGenerating || !this.engine) return;

    const userInput = document.getElementById("userInput");
    const content = userInput.value.trim();
    if (!content) return;

    this.isGenerating = true;
    this.addMessage("user", content);
    this.messages.push({ role: "user", content });

    userInput.value = "";
    this.autoResizeTextarea();

    const sendBtn = document.getElementById("sendBtn");
    sendBtn.disabled = true;

    this.addMessage("assistant", "", true);

    try {
      let fullResponse = "";
      const messageDiv = this.addMessage("assistant", "");
      this.removeTypingIndicator();

      const generationConfig = {
        temperature: 0.8,
        max_tokens: 512,
      };

      await this.engine.chat.completions.create({
        messages: this.messages,
        temperature: generationConfig.temperature,
        max_tokens: generationConfig.max_tokens,
        stream: true,
        onStream: (chunk) => {
          if (chunk.choices && chunk.choices[0].delta.content) {
            fullResponse += chunk.choices[0].delta.content;
            messageDiv.querySelector(".bubble").textContent = fullResponse;
            this.scrollToBottom();
          }
        },
      });

      this.messages.push({ role: "assistant", content: fullResponse });
    } catch (error) {
      this.removeTypingIndicator();
      this.addMessage(
        "assistant",
        `兄弟，出了点问题：${error.message}。不过没关系，格局打开，再试一次！`,
      );
      console.error(error);
    } finally {
      this.isGenerating = false;
      sendBtn.disabled = false;
      this.scrollToBottom();
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new SunChat();
});
