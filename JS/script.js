const form=document.getElementById("formData");

if(form){
form.addEventListener("submit",function(e){
e.preventDefault();

const nama=document.getElementById("nama").value.trim();
const nim=document.getElementById("nim").value.trim();
const layanan=document.getElementById("layanan").value;
const keterangan=document.getElementById("keterangan").value.trim();

if(nama==""||nim==""||layanan==""){
alert("Semua data wajib diisi!");
return;
}

const data={
nama,
nim,
layanan,
keterangan
};

let list=JSON.parse(localStorage.getItem("mahasiswa"))||[];
list.push(data);
localStorage.setItem("mahasiswa",JSON.stringify(list));

alert("Data berhasil disimpan!");
form.reset();
});
}

function tampilData(){
const tableBody=document.getElementById("tableBody");
if(!tableBody)return;

let list=JSON.parse(localStorage.getItem("mahasiswa"))||[];
tableBody.innerHTML="";

list.forEach((item,index)=>{
tableBody.innerHTML+=`
<tr>
<td>${index+1}</td>
<td>${item.nama}</td>
<td>${item.nim}</td>
<td>${item.layanan}</td>
<td>${item.keterangan}</td>
<td>
<button class="delete" onclick="hapusData(${index})">Hapus</button>
</td>
</tr>
`;
});
}

function hapusData(index){
let list=JSON.parse(localStorage.getItem("mahasiswa"))||[];
if(confirm("Yakin ingin menghapus data?")){
list.splice(index,1);
localStorage.setItem("mahasiswa",JSON.stringify(list));
tampilData();
}
}

tampilData();

const search=document.getElementById("search");

if(search){
search.addEventListener("keyup",function(){
let filter=this.value.toLowerCase();
let rows=document.querySelectorAll("#tableBody tr");

rows.forEach(row=>{
let text=row.innerText.toLowerCase();
row.style.display=text.includes(filter)?"":"none";
});
});
}