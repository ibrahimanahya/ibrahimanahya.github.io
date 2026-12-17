// Mockup helper: ?lang=ar swaps every [data-ar] element's text and sets RTL.
(function(){
  var ar = new URLSearchParams(location.search).get('lang') === 'ar';
  if (!ar) return;
  document.documentElement.lang = 'ar'; document.documentElement.dir = 'rtl';
  document.querySelectorAll('[data-ar]').forEach(function(el){ el.textContent = el.getAttribute('data-ar'); });
})();
