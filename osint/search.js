(function(){
  var input = document.getElementById('search');
  if (!input) return;
  var items = document.querySelectorAll('li');
  var sections = document.querySelectorAll('section');
  input.addEventListener('input', function() {
    var q = this.value.toLowerCase().trim();
    items.forEach(function(li) {
      var text = li.textContent.toLowerCase();
      li.classList.toggle('hidden', q.length > 0 && !text.includes(q));
    });
    sections.forEach(function(sec) {
      var visible = sec.querySelectorAll('li:not(.hidden)');
      sec.style.display = visible.length === 0 ? 'none' : '';
    });
  });
})();
