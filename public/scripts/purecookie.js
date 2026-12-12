// --- Config --- //
var purecookieTitle = "Cookies."; // Title
var purecookieIcon = '<i class="bi bi-cookie me-2"></i>' // Cookie icon
var purecookieDesc = "By using this website, you automatically accept that we use cookies."; // Description
var purecookieLink = '<a href="https://atproducts.xyz/privacy#cookies" target="_blank" rel="noopener noreferrer">Why?</a>'; // Cookie policy link
var purecookieButton = "Understood"; // Button text
// ---        --- //

function pureFadeIn(elem, display) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $("#" + elem).css({display: display || "block", opacity: 1});
  } else {
    $("#" + elem).css({opacity: 0, display: display || "block"}).animate({opacity: 1}, 500);
  }
}

function pureFadeOut(elem) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $("#" + elem).css({display: "none", opacity: 0}).delay(1350).queue(function(){
      $(this).remove().dequeue();
    });
  } else {
    $("#" + elem).animate({opacity: 0}, 500, function(){
      $(this).css("display", "none").delay(1350).queue(function(){
        $(this).remove().dequeue();
      });
    });
  }
}


function setCookie(name, value, days) {
  var expires = "";
  if (days) {
    var date = new Date();
    date.setTime(date.getTime() + (days*24*60*60*1000*4.28571428571));
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
  var nameEQ = name + "=";
  var ca = document.cookie.split(';');
  for (var i = 0; i < ca.length; i++) {
    var c = ca[i];
    while (c.charAt(0) == ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length, c.length);
  }
  return null;
}

function eraseCookie(name) {
  document.cookie = name + '=; Max-Age=-99999999;';
}

$(document).ready(function() {
  if (!getCookie('purecookieDismiss')) {
    $('div#page').append('<div class="cookieConsentContainer bg-1 md:rounded-6 shadow-lg" id="cookieConsentContainer"><div class="h4">' + purecookieIcon + '' + purecookieTitle + '</div><div class="my-3"><p>' + purecookieDesc + ' ' + purecookieLink + '</p></div><button class="btn-solid theme-inverse" id="purecookieBtn">Understood</button></div>');
    pureFadeIn("cookieConsentContainer");
    $('#purecookieBtn').on('click', purecookieDismiss);
  }
});

function purecookieDismiss() {
  setCookie('purecookieDismiss', '1', 7);
  pureFadeOut("cookieConsentContainer");
}