'use strict';


const result = JSON.parse(localStorage.getItem('boards')) || [];
const tableBody = document.querySelector('#tableBody');


result.forEach((item,index) =>{
  console.log(item);

  const tr = document.createElement('tr');
  const tdTitle = document.createElement('td');
  tdTitle.textContent = item.title;
  const tdContent = document.createElement('td');
  tdContent.textContent = item.content;

  tr.setAttribute('id',index)
  tr.appendChild(tdTitle);
  tr.appendChild(tdContent);

  tableBody.appendChild(tr);
})

const btnWrite = document.querySelector('#btnWrite');
btnWrite.addEventListener('click',function(){

  location.href = './createBoard.html';
})
