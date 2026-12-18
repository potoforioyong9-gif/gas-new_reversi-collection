function renderBoard(board) {
  let sheet =SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Game");

  let displayData=board.map(row => {
    return row.map(cell=>{
      if(cell ===1)return"●";
      if(cell ===2)return"○";
      return "";
    });
  });

  let range=sheet.getRange(2,2,8,8);
  range.setValues(displayData);

  range.setBackground("#2e7d32");
  range.setHorizontalAlignment("center");
  range.setVerticalAlignment("middle");
  range.setFontSize(24);
  range.setFontColor("#000000");
  range.setBorder(
    true,//top
    true,//left
    true,//bottom
    true,//right
    true,//vertical(縦の区切り線)
    true,//horizontal(横の区切り線)
    "#1b5e20",//線の色(少し濃い緑)
    SpreadsheetApp.BorderStyle.SOLID
  );

  const cellSize=48;
  for(let i=0;i<8;i++){
    sheet.setRowHeight(2+i,cellSize);
    sheet.setColumnWidth(2+i,cellSize);
  }
}

function animateInitialPieces(sheet,placements,delayMs){
  const startRow=2;//B2標準
  const startCol=2;
  const wait=delayMs || 180;

  placements.forEach(p=>{
    const cell = sheet.getRange(startRow+p.row,startCol+p.col);
    const mark = p.value === 1 ? "●" : "○";

    //置く直前のちょっとした強調（任意）
    cell.setBackground("#43a047");
    SpreadsheetApp.flush();
    Utilities.sleep(Math.floor(wait/2));

    //コマを置いて元の緑に戻す
    cell.setValue(mark);
    cell.setBackground("#2e7d32");
    SpreadsheetApp.flush();
    Utilities.sleep(wait);
  })
}
