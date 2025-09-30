const rows=document.getElementById("rowsbody");
const btns=document.querySelectorAll(".nav-link");

const images2=[
    {
        price:"2EGP",
        name:"Pronto 0.7mm",
        img:"img/اقلام/صورة واتساب بتاريخ 2025-09-30 في 14.44.15_f47a11d3.jpg"
    },
    {
        price:"2.5EGP",
        name:"Roto 1.0mm",
         img:"img/اقلام/صورة واتساب بتاريخ 2025-09-30 في 14.44.15_f53e6eca.jpg"
    }
   
];

const images3=[
    {
         price:"7.5EGP",
        name:"الوان خشب",
        img: "img/penscolor/IMG-20250928-WA0005.jpg"
    },
    {
       price:"15EGP",
        name:"PRIMA FLASH MED",
        img: "img/penscolor/IMG-20250928-WA0011.jpg"
    }
    
];


const images4=[
    {
        price:"10EGP بالعلبه",
        name:"prima color الوان فلوماستر",
        img: "img/marker/IMG-20250928-WA0004.jpg"
    },
    {
         price:"8EGP",
        name:"UNIK قلم صبوره",
        img:"img/marker/صورة واتساب بتاريخ 2025-09-30 في 14.44.15_31621b0f.jpg"
    }
];


const images5=[
    {
         price:"3EGP",
        name:"مسطره",
        img: "img/ruler/IMG-20250928-WA0001.jpg"
    }
  
    
];


const images6=[
    {
        price:"3EGP",
        name:"برايه ",
        img: "img/pencil scharpener/sharpener.jpg"
    },
    {
         price:"7.5EGP",
        name:"برايه حديد",
         img: "img/pencil scharpener/IMG-20250928-WA0006.jpg"
    }
    
]


const images=[
    {
        price:"7EGP",
        name:"ورقه 56 مسطر عربي",
        img:"img/كرارسات/IMG-20250928-WA0009.jpg"
    },
     {
        price:"7EGP",
          name:"ورقه 56 مسطر عربي",
        img:"img/كرارسات/IMG-20250928-WA0012.jpg"
    },
      {
        price:"7EGP",
          name:"ورقه 56 مسطر عربي",
        img:"img/كرارسات/IMG-20250928-WA0013.jpg"
    },
      {
        price:"7EGP",
          name:"ورقه 56 مسطر عربي",
        img:"img/كرارسات/IMG-20250928-WA0014.jpg"
    },
      {
        price:"7EGP",
          name:"ورقه 56 مسطر عربي",
        img:"img/كرارسات/IMG-20250928-WA0015.jpg"
    }

];

const too=[images,images2,images3,images4,images5,images6];

function display(tschool){
    let box="";
for(let i=0;i<tschool.length;i++){
     box+=` <div class="col-md-3 g-4">
                 <div class="card  h-100">
  <img src="${tschool[i].img}" class="card-img-top" alt="">
  <div class="card-body">
    <p class="card-text">${tschool[i].name}</p>
     <p class="card-text">${tschool[i].price}</p>
  </div>
</div>
            </div>
    `;
    
}
rows.innerHTML=box;
}
display(images);

for(let i=0;i<btns.length;i++){
    btns[i].addEventListener("click",function(){
        //let tools=e.target.innerHTML;
       // if(tools === "NoteBook") display(images);
       // else if(tools === "Pens") display(images2);
       // else if(tools === "Pens Color") display(images3);
       // else if(tools === "Markers") display(images4);
       // else if(tools === "Ruler") display(images5);
       // else if(tools === "Pencil Sharpener") display(images6);
       display(too[i]);
    })
}