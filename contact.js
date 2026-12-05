// Writes the personal email address into the contact page when it loads, so that it
// does not appear as plain text in the HTML that address-harvesting bots read.
(function () {
  var parts = ['moc.liamg', 'e.nalpakarual'];
  var address = parts[1].split('').reverse().join('') + '@' + parts[0].split('').reverse().join('');
  var link = document.createElement('a');
  link.href = 'mailto:' + address;
  link.textContent = address;
  document.getElementById('personal-email').appendChild(link);
})();
