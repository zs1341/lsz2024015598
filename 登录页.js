const searchButton = document.getElementById('searchButton');
const searchBox = document.getElementById('searchBox');
const searchIcon = searchButton.querySelector('i');

searchButton.addEventListener('click', function() {
  if (searchBox.style.display === 'none' || searchBox.style.display === '') {
    searchBox.style.display = 'block'; // 显示搜索框
    searchIcon.classList.remove('fa-search'); // 改变图标为“X”
    searchIcon.classList.add('fa-times'); // 添加“X”图标
  } else {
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