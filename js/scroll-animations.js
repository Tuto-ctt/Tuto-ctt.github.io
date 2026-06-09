// 滚动动画 - Intersection Observer
document.addEventListener('DOMContentLoaded', () => {
  const animatedElements = document.querySelectorAll('[data-animate]');

  if (animatedElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
  }

  // 技能进度条动画
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  if (skillBars.length) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute('data-width');
          if (targetWidth) {
            bar.style.width = targetWidth;
            bar.classList.add('animated');
          }
          skillObserver.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => skillObserver.observe(bar));
  }

  // 标签云逐个入场
  const skillsCloud = document.querySelector('.skills-cloud');
  if (skillsCloud) {
    const tags = skillsCloud.querySelectorAll('.tag');
    tags.forEach(tag => tag.classList.add('tag-animate'));

    const cloudObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const tags = entry.target.querySelectorAll('.tag-animate');
          tags.forEach((tag, index) => {
            setTimeout(() => {
              tag.classList.add('is-visible');
            }, index * 60);
          });
          cloudObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    cloudObserver.observe(skillsCloud);
  }
});
