AOS.init();

$(window).on("load", function(){
  $("#preloader").fadeOut();
});

$(window).scroll(function(){
  let s = $(this).scrollTop();
  $('nav').toggleClass('scrolled', s>50);
  $('#backToTop').fadeToggle(s>300);
});

$('#backToTop').click(function(){
  $('html,body').animate({scrollTop:0},600);
});

var $grid = $('.grid').isotope();

$('.filters button').on('click', function(){
  $grid.isotope({ filter: $(this).attr('data-filter') });
});

$('.work-item').click(function(){
  $('#modalImg').attr('src', $(this).data('img'));
  $('#workModal').modal('show');
});

/* DARK MODE */
const btn = document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){
  document.body.classList.add("dark-mode");
  btn.innerHTML='<i class="bi bi-sun"></i>';
}

btn.onclick = ()=>{
  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){
    localStorage.setItem("theme","dark");
    btn.innerHTML='<i class="bi bi-sun"></i>';
  } else {
    localStorage.setItem("theme","light");
    btn.innerHTML='<i class="bi bi-moon"></i>';
  }
};