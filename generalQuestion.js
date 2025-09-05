
// Dark mode toggle
const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('click', function() {
  document.body.classList.toggle('dark-mode');
  if(document.body.classList.contains('dark-mode')) {
    darkModeToggle.textContent = '☀️ ';
  } else {
    darkModeToggle.textContent = '🌙 ';
  }
});
// using selectors inside the element
//traversing the dom

const questions = document.querySelectorAll('.question')

questions.forEach(function(question){
    const btn = question.querySelector('.question-btn')
    btn.addEventListener('click',function(){
         
        questions.forEach(function(item){
      if(item !== question){
        item.classList.remove("show-text")
      }
        })


        question.classList.toggle("show-text")
    })
});



