// 3D 卡片悬浮效果
document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.card-3d');

  cards.forEach(card => {
    // 添加光泽层
    const shine = document.createElement('div');
    shine.classList.add('card-shine');
    card.appendChild(shine);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // 计算旋转角度（最大 8 度）
      const rotateX = ((y - centerY) / centerY) * -8;
      const rotateY = ((x - centerX) / centerX) * 8;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

      // 更新光泽位置
      const shineX = (x / rect.width) * 100;
      const shineY = (y / rect.height) * 100;
      card.style.setProperty('--shine-x', shineX + '%');
      card.style.setProperty('--shine-y', shineY + '%');
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
  });
});
