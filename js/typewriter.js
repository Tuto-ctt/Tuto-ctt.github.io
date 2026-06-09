// 打字机效果
class Typewriter {
  constructor(element, texts, options = {}) {
    this.element = element;
    this.texts = texts;
    this.typeSpeed = options.typeSpeed || 100;
    this.deleteSpeed = options.deleteSpeed || 50;
    this.pauseDuration = options.pauseDuration || 2000;
    this.currentIndex = 0;
    this.currentText = '';
    this.isDeleting = false;
    this.timeoutId = null;

    // 创建光标
    this.cursor = document.createElement('span');
    this.cursor.className = 'typewriter-cursor';
    this.cursor.textContent = '|';
    this.element.parentNode.insertBefore(this.cursor, this.element.nextSibling);

    this.tick();
  }

  tick() {
    const fullText = this.texts[this.currentIndex];

    if (this.isDeleting) {
      this.currentText = fullText.substring(0, this.currentText.length - 1);
    } else {
      this.currentText = fullText.substring(0, this.currentText.length + 1);
    }

    this.element.textContent = this.currentText;

    let delay = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

    if (!this.isDeleting && this.currentText === fullText) {
      delay = this.pauseDuration;
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentText === '') {
      this.isDeleting = false;
      this.currentIndex = (this.currentIndex + 1) % this.texts.length;
      delay = 500;
    }

    this.timeoutId = setTimeout(() => this.tick(), delay);
  }

  destroy() {
    if (this.timeoutId) clearTimeout(this.timeoutId);
    if (this.cursor && this.cursor.parentNode) {
      this.cursor.parentNode.removeChild(this.cursor);
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const typewriterEl = document.getElementById('typewriter-text');
  if (typewriterEl) {
    new Typewriter(typewriterEl, [
      'AI 应用开发者',
      'Prompt 工程师',
      '开源爱好者',
      '创意探索者'
    ], {
      typeSpeed: 120,
      deleteSpeed: 60,
      pauseDuration: 2000
    });
  }
});
