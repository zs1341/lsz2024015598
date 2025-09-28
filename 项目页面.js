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


// 当文档加载完成时，执行回调函数
document.addEventListener('DOMContentLoaded', () => {
    // 获取所有的轮播内容元素
    const slides = document.querySelectorAll('.carousel-content');
    // 获取所有的控制按钮元素
    const buttons = document.querySelectorAll('.control-button');
    // 获取轮播滑块的容器元素
    const slidesContainer = document.querySelector('.carousel-slide');
    // 当前显示的轮播项索引，默认为0
    let currentIndex = 0;
    // 轮播项的总数
    const totalSlides = slides.length;
    // 用于自动播放的定时器变量，初始为空
    let autoPlayInterval;
  
    // 定义一个函数，用于显示指定索引的轮播项
    function showSlide(index) {
      // 遍历所有轮播项，根据索引toggle 'active' 类
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        // 同时toggle对应按钮的 'active' 类
        buttons[i].classList.toggle('active', i === index);
      });
      // 根据当前索引移动轮播容器，实现轮播效果
      slidesContainer.style.transform = `translateX(${-index * (100 / totalSlides)}%)`;
    }
  
    // 定义一个函数，用于显示下一个轮播项
    function nextSlide() {
      // 更新当前索引为下一个，如果已经到最后一个，则回到第一个
      currentIndex = (currentIndex + 1) % totalSlides;
      // 显示当前索引的轮播项
      showSlide(currentIndex);
    }
  
    // 定义一个函数，用于开始自动播放轮播
    function startAutoPlay() {
      // 如果没有定时器正在运行，则创建一个新的定时器
      if (!autoPlayInterval) {
        autoPlayInterval = setInterval(nextSlide, 5000); // 每5秒切换到下一个轮播项
      }
    }
  
    // 定义一个函数，用于停止自动播放轮播
    function stopAutoPlay() {
      // 如果有定时器正在运行，则清除定时器
      clearInterval(autoPlayInterval);
      // 重置autoPlayInterval为空
      autoPlayInterval = null;
    }
  
    // 为每个按钮添加点击事件监听器
    buttons.forEach(button => {
      button.addEventListener('click', (e) => {
        // 获取按钮data-index属性的值，并转换为整数
        const index = parseInt(e.target.dataset.index, 10);
        // 更新当前索引为被点击按钮对应的索引
        currentIndex = index;
        // 显示对应索引的轮播项
        showSlide(currentIndex);
        // 停止自动播放，保持用户控制的流畅性
        stopAutoPlay();
        // 注释：这里可以选择在一段时间后自动重启自动播放，或者在用户进行其他操作时重启
      });
    });
  
    // 初始化时启动自动播放
    startAutoPlay();
  
    // 为轮播容器和按钮添加鼠标事件监听器，用于暂停和恢复自动播放
    const carouselContainer = document.querySelector('.carousel-container');
    [carouselContainer, ...buttons].forEach(el => {
      let isMouseInside = false;
  
      el.addEventListener('mouseover', (e) => {
        // 当鼠标移入时，设置isMouseInside为true，并停止自动播放
        isMouseInside = true;
        stopAutoPlay();
      });
  
      el.addEventListener('mouseout', (e) => {
        // 当鼠标移出时，设置isMouseInside为false，并延迟100毫秒后检查是否需要重启自动播放
        isMouseInside = false;
        setTimeout(() => {
          if (!isMouseInside) {
            // 如果鼠标不在容器内，则重启自动播放
            startAutoPlay();
          }
        }, 100); // 延迟时间可以根据需要调整
      });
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