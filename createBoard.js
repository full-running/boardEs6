'use strict';

const btnWriteBoard = document.querySelector('#btnWriteBoard');
btnWriteBoard.addEventListener('click',()=>{

  const currentTitle = document.querySelector('#textTitle');
  let sendTitle = currentTitle.value;
  console.log(sendTitle);

  const currentTextArea = document.querySelector('#textArea');
  let sendText = currentTextArea.value;
  console.log(sendText);

  const boardData = {
    id:Date.now(),
    title:sendTitle,
    content:sendText,
  }

  // 기존 데이터 불러오기
  const existingData = JSON.parse(localStorage.getItem('boards')) || [];

  // 새 데이터 추가
  existingData.push(boardData);

  // 다시 localStorage에 저장
  localStorage.setItem('boards', JSON.stringify(existingData));

  // 확인용 출력
  console.log('저장된 전체 데이터:', existingData);

  currentTitle.value = '';
  currentTextArea.value = '';

  location.href = './index.html';
})
