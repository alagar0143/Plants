let plants=[
    {id:1,price:500,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'round'},
    {id:2,price:300,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'round'},
    {id:3,price:900,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'round'},
    {id:4,price:600,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'round'},
    {id:5,price:500,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'round'},
    {id:6,price:200,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'round'},
    {id:7,price:550,imgurl:'./2.png',pName:'Mexican Cactus' ,type:'squre'},
    {id:8,price:200,imgurl:'./2.png',pName:'Mexican Cactus',type:'squre'},
    {id:9,price:100,imgurl:'./2.png',pName:'Mexican Cactus',type:'squre'},
    {id:10,price:500,imgurl:'./2.png',pName:'Mexican Cactus',type:'squre'},
    {id:11,price:100,imgurl:'./2.png',pName:'Mexican Cactus',type:'squre'},
    {id:12,price:500,imgurl:'./2.png',pName:'Mexican Cactus',type:'squre'}
]
let shopicon= document.querySelector('.pro-table');
let sub=document.querySelector('.sub-page');
let paypage=document.querySelector('.page')
// console.log(sub);
let loginPage=document.querySelector('.profile-page')
// Login Page 
function login(x){
    console.log(x);
    
    loginPage.innerHTML=''
    if(x=='Sign In'){
        loginPage.innerHTML+=`
        <div class='page'>
            <section>
                <label for='Fname'>User Name : </label>
                <input type='text' id='Fname'/>
            </section>
            <section>
                <label for='pass'>Password : </label>
                <input type='password' id='pass' />
            </section>
            <section>
                <label for="email">Email : </label>
                <input type="email" id="email"/>
            </section>
            <button onclick='sumitlogin()'> Sumit </botton>
            <button onclick="login('o')"> Back </botton>
        </div>
        `
    }
    else if(x=='Sign Up'){
        loginPage.innerHTML+=`
        <div class='page'>
            <section>
                <label for="Fname"> First Name : </label>
                <input type="text" id="Fname"/>
            </section>
        <!---    <section>
                <label for="Lname"> Last Name : </label>
                <input type="text" id="Lname"/>
            </section>-->
            <section>
                <label for="pass"> Password : </label>
                <input type="password" id="pass"/>
            </section>
            <section>
                <label for="Cpass"> Cfm Password : </label>
                <input type="password" id="Cpass"/>
            </section>
            <section>
                <label for="email">Email : </label>
                <input type="email" id="email"/>
            </section>
            <button onclick='sumitlogin()'> Sumit </botton>
            <button onclick="login('o')"> Back </botton>
        </div>
        `
    }
    else{
        loginPage.innerHTML+=`
            <p> Please enter your Details </p>
            <button onclick="login(innerText)"> Sign In </button>
            <button onclick="login(innerText)"> Sign Up </button>
        `
    }
}
function sumitlogin(x){
    console.log(x);
    let userName=document.getElementById('Fname').value
    loginPage.innerHTML=`
        <section>
            <h4>    Name </h4>
            <p>  ${userName}</p>
            <h4>    Email </h4>
            <p>  ${document.getElementById('email').value}  </p>
        </section>
        `
    console.log(loginPage.innerHTML);
    
}
function cartopen(fun){
    console.log(fun);
    
    if(fun=='open'){
        shopicon.style='right:0px'
    }
    else if(fun=='close'){
        shopicon.style='right:-100%'
    }
    else if(fun=='sub'){
        sub.style='left:0%'
    }
    else if(fun=='subback'){
        sub.style='left:-200%'
    }
    else if(fun=='subpay'){
        sub.innerHTML=''
        sub.style='left:-200%;';
        document.getElementById('sub').innerText='Subcribed'
        document.getElementById('sub').style='background:green;color:white';
        sub.innerHTML+=`
        <h1>    You Already Paided a plan </h1>
        <button class="pay-back"  onclick="cartopen('subback')"> Back </button>
        `;
    }
    else if(fun=='loginout'){
        loginPage.style='right:-500%;top:40px'
    }
    else if(fun=='login'){
        loginPage.style='right:0;top:40px'
    }
}
let products=document.querySelector('.plant-img')
    products.innerHTML='';
plants.forEach((items)=>{
    console.log(items);
    products.innerHTML+=`
                    <div class="card">
                        <img src=${items.imgurl} alt=""/>
                        <h3>${items.pName}</h3>
                        <p>${items.price}</p>
                        <button> Add To Card </button>
                    </div>
                    `

    
})
// let cardTable= document.querySelector('.pro-card')
//     cardTable.innerHTML='';
// function demo(a){
//     cardTable.innerHTML+=`
//     <div id="card">
//         <img src="${a.imgurl}" alt=""/>
//         <div class="action">
//             <button>+</button>
//             <h3 class="qut">1</h3>
//             <button>-</button>
//         </div>
//         <h3>200</h3>
//     </div>
//     `
    
// }
