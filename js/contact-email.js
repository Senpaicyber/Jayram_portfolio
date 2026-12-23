(function () {
  var form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var fields = new FormData(form);
    var body = 'Name: ' + fields.get('name') + '\n\n' + fields.get('message');
    window.location.href = 'mailto:jaymagar74@gmail.com?subject=' + encodeURIComponent('Portfolio contact') + '&body=' + encodeURIComponent(body);
  });
})();
