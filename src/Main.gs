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
}
