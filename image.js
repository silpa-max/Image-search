const acessKey="OrfYscxO88TBk_d7nIy3P5ZKMDmVwY3yZZFNbDOeFUY"
const searchForm=document.getElementById("search.form");
const searchBox=document.getElementById("search.box");
const searchResult=document.getElementById("search.result");
/*const searchForm=document.getElementById("search.form");*/
let keyword="";
let page=1;
async function searchImages() {
    keyword=searchBox.value;
    const url=`https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${acessKey}&per_page=12`;
    const response= await fetch(url);
    const data =await response.json();
    const results= data.results;
    results.map((result) =>{
        const image= document.createElement("img");
        image.src=result.urls.small;
        const imageLink=document.createElement("a");
        imageLink.href=result.links.html;
        imageLink.target="_blank";
        imageLink.appendChild(image);
        searchResult.appendChild(imageLink);
    })
    
}
searchForm.addEventListener("submit",(e) =>{
    e.preventDefault();
    page=1;
    searchImages();
})