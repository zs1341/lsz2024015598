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

var slideIndex1 = 1;
showSlides1(slideIndex1);
function plusSlides1(n) {
    showSlides1(slideIndex1 += n);
}
function currentSlide(n) {
    showSlides1(slideIndex1 = n);
}
function showSlides1(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides2");
    var dots = document.getElementsByClassName("dot");
    if (n > slides.length) { slideIndex1 = 1 }
    if (n < 1) { slideIndex1 = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex1 - 1].style.display = "flex";
    dots[slideIndex1 - 1].className += " active";
}

var slideIndex = 1;
var slideshowInterval;

// 初始化时显示第一张幻灯片并启动自动轮播
window.onload = function() {
    showSlides(slideIndex);
    startSlideshow();
    
    // 获取所有幻灯片的父容器，并添加鼠标事件监听器
    var slidesContainer = document.querySelector('.slides-container1'); // 假设你的幻灯片在一个带有类名 'slides-container' 的 div 中
    if (slidesContainer) {
        slidesContainer.addEventListener('mouseover', stopSlideshow);
        slidesContainer.addEventListener('mouseout', startSlideshow);
    }
}

function plusSlides(n) {
    stopSlideshow(); // 暂停自动播放
    showSlides(slideIndex += n);
    startSlideshow(); // 重新启动自动播放
}

function currentSlide(n) {
    stopSlideshow(); // 暂停自动播放
    showSlides(slideIndex = n);
    startSlideshow(); // 重新启动自动播放
}

function showSlides(n) {
    var i;
    var slides = document.getElementsByClassName("mySlides1");
    var dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    slides[slideIndex-1].style.display = "flex";  
    dots[slideIndex-1].className += " active";
}

function startSlideshow() {
    slideshowInterval = setInterval(function() {
        showSlides(slideIndex += 1);
    }, 7000);
}

function stopSlideshow() {
    clearInterval(slideshowInterval);
}

const counters = [
    { element: document.getElementById('counter1'), targetValue: 62000 },
    { element: document.getElementById('counter2'), targetValue: 24600 },
    { element: document.getElementById('counter3'), targetValue: 1200 },
    { element: document.getElementById('counter4'), targetValue: 12000 }
  ];

  const duration = 3000; // 持续时间，单位为毫秒
  const intervalTime = 100; // 更新间隔时间，单位为毫秒

  counters.forEach((counter, index) => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        startCounter(counter, index === 0);
        observer.disconnect(); // 停止监听
      }
    }, { threshold: 0.5 }); // 调整threshold以确定何时触发

    observer.observe(counter.element);
  });

  function startCounter(counter, addPlusSign) {
    let currentValue = 0;
    const totalSteps = duration / intervalTime; // 总步数
    const step = counter.targetValue / totalSteps; // 每步增加的数值

    const interval = setInterval(() => {
      currentValue += step;
      if (currentValue >= counter.targetValue) {
        clearInterval(interval);
        counter.element.textContent = counter.targetValue;
      } else {
        counter.element.textContent = Math.round(currentValue);
      }
      if (addPlusSign) {
        const plusSign = document.querySelector('.plus-sign');
        if (!plusSign) {
          const plusSign = document.createElement('span');
          plusSign.className = 'plus-sign';
          plusSign.textContent = '+';
          counter.element.appendChild(plusSign);
        } else {
          plusSign.textContent = '+'; // 确保加号是最新的
        }
      }
    }, intervalTime);
  }

  const backToTopButton = document.getElementById('back-to-top');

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