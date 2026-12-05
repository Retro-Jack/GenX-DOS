/* Contact form — builds a mailto: for the visitor's own email app. No data
   leaves the page and nothing is sent from the server: the browser hands the
   pre-filled message to whatever mail client the visitor has, and they send it.

   The recipient is assembled here rather than written into the page markup, so
   a naive address scraper crawling the HTML does not find it. The subject and
   body are percent-encoded, and CR/LF is stripped from the subject, so nothing
   typed into the form can inject extra headers into the compose window. */
(function () {
  'use strict';
  var form = document.getElementById('contact');
  if (!form) return;
  var status = document.getElementById('status');

  // admin@genx-dos.fun, in pieces.
  var TO = ['admin', '@', 'genx-dos', '.', 'fun'].join('');

  function say(msg) {
    if (status) status.textContent = msg;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var name = form.elements.name.value.trim();
    var subject = form.elements.subject.value.trim().replace(/[\r\n]+/g, ' ');
    var message = form.elements.message.value.trim();

    if (!message) {
      say('Type a message first.');
      form.elements.message.focus();
      return;
    }

    var subjectLine = subject || 'GenX-DOS contact';
    var body = (name ? 'From: ' + name + '\n\n' : '') + message;

    var url =
      'mailto:' +
      TO +
      '?subject=' +
      encodeURIComponent(subjectLine) +
      '&body=' +
      encodeURIComponent(body);

    say(
      'Opening your email app… if nothing happens, your browser has no mail handler set.',
    );
    window.location.href = url;
  });
})();
