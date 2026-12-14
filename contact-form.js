// Contact form: sends to /api/contact and shows the result.
(function(){
    var form = document.getElementById('contactForm');
    var submitBtn = document.getElementById('cf-submit');
    var status = document.getElementById('cf-status');
    var defaultStatus = status.textContent;

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = document.getElementById('cf-name').value;
      var email = document.getElementById('cf-email').value;
      var message = document.getElementById('cf-message').value;
      var website = document.getElementById('cf-website').value;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      status.textContent = defaultStatus;
      status.style.color = '';

      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, message: message, website: website })
      })
        .then(function(res){
          return res.json().then(function(data){ return { ok: res.ok, data: data }; });
        })
        .then(function(result){
          if (result.ok) {
            form.reset();
            status.textContent = 'Sent. Thanks, we\'ll get back to you soon.';
            status.style.color = 'var(--accent)';
          } else {
            status.textContent = (result.data.error || 'Something went wrong.') + ' You can also email inquiries@wavegrouphq.com directly.';
            status.style.color = 'var(--err)';
          }
        })
        .catch(function(){
          status.textContent = 'Could not reach the server. Please try again or email inquiries@wavegrouphq.com directly.';
          status.style.color = 'var(--err)';
        })
        .finally(function(){
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send message';
        });
    });
  })();
