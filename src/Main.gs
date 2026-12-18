function initGame() {
  let board = [];
  for (let i = 0; i < 8; i++) {
    let row = [];
    for (let j = 0; j < 8; j++) {
      row.push(0);
    }
    board.push(row);
  }

  // ※将来的にはここに「真ん中に黒と白を置く処理」を追加します

  renderBoard(board);
  const initialPlacements=[
    {row:3,col:3,value:2},
    {row:3,col:4,value:1},
    {row:4,col:3,value:1},
    {row:4,col:4,value:2}
  ]
  //boardに初期値を反映
  initialPlacements.forEach(p=> {
    board[p.row][p.col]=p.value;
  });
  //animateInitialPieces(sheet,initialPlacements,100)で順番に表示
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Game");
  if(sheet){
    animateInitialPieces(sheet,initialPlacements,100)
  }
}
