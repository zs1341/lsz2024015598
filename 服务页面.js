// 获取搜索按钮的DOM元素
const searchButton = document.getElementById('searchButton');

// 获取搜索框的DOM元素
const searchBox = document.getElementById('searchBox');

// 获取搜索按钮内的图标元素
const searchIcon = searchButton.querySelector('i');

// 为搜索按钮添加点击事件监听器
searchButton.addEventListener('click', function() {
  // 判断搜索框的display属性是否为'none'或空（即是否隐藏）
  if (searchBox.style.display === 'none' || searchBox.style.display === '') {
    // 如果搜索框是隐藏的，则设置其display属性为'block'，使其显示
    searchBox.style.display = 'block';
    // 从图标类中移除'fa-search'，即移除搜索图标
    searchIcon.classList.remove('fa-search');
    // 为图标类添加'fa-times'，即添加一个'X'图标
    searchIcon.classList.add('fa-times');
  } else {
    // 如果搜索框是显示的，则设置其display属性为'none'，使其隐藏
    searchBox.style.display = 'none';
    // 从图标类中移除'fa-times'，即移除'X'图标
    searchIcon.classList.remove('fa-times');
    // 为图标类添加'fa-search'，即添加搜索图标
    searchIcon.classList.add('fa-search');
  }
});

// 当DOM内容加载完成后，执行以下函数
document.addEventListener('DOMContentLoaded', function() {
  // 获取第一个下拉菜单的DOM元素
  const dropdown = document.querySelector('.dropdown');
  // 获取第一个下拉菜单内容的DOM元素
  const dropdownContent = document.querySelector('.dropdown-content1');
  // 获取第一个下拉菜单按钮的DOM元素
  const dropdownButton = document.querySelector('.dropdown button');

  // 为下拉按钮添加鼠标移入事件监听器
  dropdownButton.addEventListener('mouseenter', function() {
    // 当鼠标移入按钮时，设置下拉菜单内容的display属性为'block'，使其显示
    dropdownContent.style.display = 'block';
  });

  // 为下拉菜单添加鼠标移出事件监听器
  dropdown.addEventListener('mouseleave', function() {
    // 当鼠标移出菜单时，设置下拉菜单内容的display属性为'none'，使其隐藏
    dropdownContent.style.display = 'none';
  });
});

// 当DOM内容加载完成后，执行以下函数
document.addEventListener('DOMContentLoaded', function() {
  // 获取第二个下拉菜单的DOM元素
  const dropdown = document.querySelector('.dropdown');
  // 获取第二个下拉菜单内容的DOM元素
  const dropdownContent = document.querySelector('.dropdown-content2');
  // 获取第二个下拉菜单按钮的DOM元素
  const dropdownButton = document.querySelector('.dropdown button');

  // 为下拉按钮添加鼠标移入事件监听器
  dropdownButton.addEventListener('mouseenter', function() {
    // 当鼠标移入按钮时，设置下拉菜单内容的display属性为'block'，使其显示
    dropdownContent.style.display = 'block';
  });

  // 为下拉菜单添加鼠标移出事件监听器
  dropdown.addEventListener('mouseleave', function() {
    // 当鼠标移出菜单时，设置下拉菜单内容的display属性为'none'，使其隐藏
    dropdownContent.style.display = 'none';
  });
});
// 监听滚动事件，显示或隐藏按钮
window.addEventListener('scroll', () => {
  if (window.scrollY > 200) { // 当滚动超过200像素时显示按钮
      backToTopButton.classList.add('show');
  } else {
      backToTopButton.classList.remove('show');
  }
});

// 自定义滚动到顶部的函数
function scrollToTop(duration) {
  const start = window.scrollY;
  const startTime = performance.now();
  const step = (timestamp) => {
      const elapsed = timestamp - startTime;
      const progress = elapsed / duration;
      const easedProgress = easeInOutCubic(progress);
      window.scrollTo(0, start * (1 - easedProgress));
      if (progress < 1) {
          requestAnimationFrame(step);
      }
  };
  requestAnimationFrame(step);
}

// 使用三次方的缓动函数
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// 点击按钮回到顶部
backToTopButton.addEventListener('click', () => {
  scrollToTop(1000); // 设置滚动时间为1000毫秒（1秒）
});