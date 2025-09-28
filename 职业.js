const searchButton = document.getElementById('searchButton');
const searchBox = document.getElementById('searchBox');
const searchIcon = searchButton.querySelector('i');

searchButton.addEventListener('click', function() 
{
  if (searchBox.style.display === 'none' || searchBox.style.display === '') 
    {
    searchBox.style.display = 'block'; // 显示搜索框
    searchIcon.classList.remove('fa-search'); // 改变图标为“X”
    searchIcon.classList.add('fa-times'); // 添加“X”图标
    } else 
    {
    searchBox.style.display = 'none'; // 隐藏搜索框
    searchIcon.classList.remove('fa-times'); // 移除“X”图标
    searchIcon.classList.add('fa-search'); // 添加放大镜图标
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.querySelector('.dropdown');
    const dropdownContent = document.querySelector('.dropdown-content1');
    const dropdownButton = document.querySelector('.dropdown button');
  
    dropdownButton.addEventListener('mouseenter', function() {
      dropdownContent.style.display = 'block';
    });
  
    dropdown.addEventListener('mouseleave', function() {
      dropdownContent.style.display = 'none';
    });
  });
  document.addEventListener('DOMContentLoaded', function() {
    const dropdown = document.querySelector('.dropdown');
    const dropdownContent = document.querySelector('.dropdown-content2');
    const dropdownButton = document.querySelector('.dropdown button');
  
    dropdownButton.addEventListener('mouseenter', function() {
      dropdownContent.style.display = 'block';
    });
  
    dropdown.addEventListener('mouseleave', function() {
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