document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.carousel-content');
    const buttons = document.querySelectorAll('.control-button');
    const slidesContainer = document.querySelector('.carousel-slide');
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoPlayInterval;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
            buttons[i].classList.toggle('active', i === index);
        });
        slidesContainer.style.transform = `translateX(${-index * (100 / totalSlides)}%)`;
    }

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        showSlide(currentIndex);
    }

    function startAutoPlay() {
        if (!autoPlayInterval) { // 确保没有重复的定时器
            autoPlayInterval = setInterval(nextSlide, 5000); // 5秒
        }
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null; // 清除引用，避免潜在的内存泄漏
    }

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const index = parseInt(e.target.dataset.index, 10);
            currentIndex = index;
            showSlide(currentIndex);
            // 停止自动播放，但不在点击后立即重启，以保持用户控制的流畅性
            stopAutoPlay();
            // 可以在一段时间后自动重启自动播放，或者用户进行其他操作时重启
            // 这里为了简单起见，我们不立即重启
        });
    });

    // 初始启动自动播放
    startAutoPlay();

    // 鼠标事件监听器，用于暂停和恢复自动播放
    const carouselContainer = document.querySelector('.carousel-container');
    [carouselContainer, ...buttons].forEach(el => {
        let isMouseInside = false;

        el.addEventListener('mouseover', (e) => {
            isMouseInside = true;
            stopAutoPlay();
        });

        el.addEventListener('mouseout', (e) => {
            isMouseInside = false;
            // 使用setTimeout来延迟自动播放的重启，以避免在鼠标快速进出时频繁启动和停止
            setTimeout(() => {
                if (!isMouseInside) {
                    startAutoPlay();
                }
            }, 100); // 延迟时间可以根据需要调整
        });
    });
});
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
  // 获取所有进度条元素
const progressBars = document.querySelectorAll('.progress-bar');

// 定义进度条的目标偏移量
const targetOffsets = [89.53, 179.07, 268.60]; // 75%, 50%, 25%

// 监听滚动事件
window.addEventListener('scroll', () => {
    // 获取进度条容器的位置
    const circleImages = document.querySelector('.circle-images');
    const rect = circleImages.getBoundingClientRect();

    // 如果进度条容器进入视口
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
        progressBars.forEach((bar, index) => {
            // 设置进度条的偏移量
            bar.style.strokeDashoffset = targetOffsets[index];
        });
    }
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