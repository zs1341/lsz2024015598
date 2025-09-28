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
document.addEventListener('DOMContentLoaded', function() {
    // 获取ID为'timeline-content-container'的元素
    const container = document.getElementById('timeline-content-container');
    // 用于标记是否正在拖动
    let isDragging = false;
    // 用于记录当前的X坐标位置
    let currentX = 0;
    // 用于记录上一次的X坐标位置
    let lastX = 0;
    // 用于存储请求动画帧的ID
    let RAF;
    // 获取所有的'timeline-content'类元素
    const items = Array.from(container.getElementsByClassName('timeline-content'));
    // 计算单个项目的宽度，包括左右外边距
    const itemWidth = items[0].offsetWidth + parseInt(getComputedStyle(items[0]).marginLeft) + parseInt(getComputedStyle(items[0]).marginRight);
  
    // 为容器添加鼠标按下事件监听器
    container.addEventListener('mousedown', function(e) {
      isDragging = true; // 标记开始拖动
      currentX = parseFloat(container.style.transform.replace('translate3d(', '').replace('px, 0, 0)', '')) || 0; // 获取当前的X坐标位置
      lastX = e.pageX; // 记录鼠标按下时的X坐标位置
      document.addEventListener('mousemove', onMouseMove); // 添加鼠标移动事件监听器
      document.addEventListener('mouseup', onMouseUp); // 添加鼠标释放事件监听器
    });
  
    // 定义鼠标移动时的事件处理函数
    function onMouseMove(e) {
      if (!isDragging) return; // 如果没有拖动，则不执行任何操作
      const deltaX = e.pageX - lastX; // 计算X坐标的变化量
      currentX += deltaX; // 更新当前的X坐标位置
      lastX = e.pageX; // 更新上一次的X坐标位置
      updatePosition(); // 更新容器的位置
    }
  
    // 定义鼠标释放时的事件处理函数
    function onMouseUp(e) {
      isDragging = false; // 标记拖动结束
      document.removeEventListener('mousemove', onMouseMove); // 移除鼠标移动事件监听器
      document.removeEventListener('mouseup', onMouseUp); // 移除鼠标释放事件监听器
      snapToItem(); // 执行对齐操作
    }
  
    // 更新容器的位置
    function updatePosition() {
      container.style.transform = `translate3d(${currentX}px, 0, 0)`; // 根据当前X坐标位置设置容器的变换
    }
  
    // 执行对齐操作
    function snapToItem() {
      // 确定拖动的方向
      const dragDirection = currentX > 0 ? 'right' : 'left';
  
      // 根据拖动方向执行项目交换
      if (dragDirection === 'right') {
        swapItemsRight(); // 向右拖动时交换项目
      } else if (dragDirection === 'left') {
        swapItemsLeft(); // 向左拖动时交换项目
      }
  
      // 重置容器的位置
      animate(-currentX, 0, () => {
        container.style.transform = 'translate3d(0, 0, 0)'; // 重置变换
        currentX = 0; // 重置当前X坐标位置
      });
    }
  
    // 向右拖动时交换项目
    function swapItemsRight() {
      const children = Array.from(container.children); // 获取容器的所有子元素
      // 将第三个项目移动到最前，第一个项目移动到中间，第二个项目移动到最后
      container.insertBefore(children[2], container.firstChild);
      container.insertBefore(children[0], children[1]);
      container.appendChild(children[1]);
    }
  
    // 向左拖动时交换项目
    function swapItemsLeft() {
      const children = Array.from(container.children); // 获取容器的所有子元素
      // 将第一个项目移动到最后，第三个项目移动到最前，第二个项目移动到中间
      container.appendChild(children[0]);
      container.insertBefore(children[2], container.firstChild);
      container.insertBefore(children[1], children[2]);
    }
  
    // 执行动画效果
    function animate(start, end, callback) {
      const duration = 300; // 动画持续时间，单位为毫秒
      let startTime = null; // 动画开始的时间戳
      function step(timestamp) {
        if (!startTime) startTime = timestamp; // 如果是第一次执行，则记录开始时间
        const progress = Math.min((timestamp - startTime) / duration, 1); // 计算动画进度
        const newX = start + (end - start) * progress; // 计算新的位置
        container.style.transform = `translate3d(${newX}px, 0, 0)`; // 更新容器的位置
        if (progress < 1) {
          RAF = requestAnimationFrame(step); // 如果动画未完成，则继续执行动画
        } else {
          RAF && cancelAnimationFrame(RAF); // 如果动画完成，则取消动画帧
          callback(); // 执行回调函数
        }
      }
      RAF = requestAnimationFrame(step); // 请求动画帧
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